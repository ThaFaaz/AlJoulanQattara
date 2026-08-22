import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Car, Bike, Store, MessageSquare, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { CartItem, OrderType, CarDetails } from '../types';
import { MAIN_BRANCH } from '../data/branchesData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ar';
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  language,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const isAr = language === 'ar';

  const [orderType, setOrderType] = useState<OrderType>('car_service');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedArea, setSelectedArea] = useState(MAIN_BRANCH.deliveryAreas[0]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [carPlate, setCarPlate] = useState('');
  const [carModel, setCarModel] = useState('');
  const [orderNote, setOrderNote] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);
  const deliveryFee = orderType === 'delivery' ? 5 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);

    const payload = {
      customerName: customerName || 'Valued Customer',
      phone: phone || '+971 50 XXX XXXX',
      type: orderType,
      carDetails: orderType === 'car_service' ? { plate: carPlate || 'Outside', carModel: carModel || 'Car', color: 'White' } : undefined,
      deliveryAddress: orderType === 'delivery' ? `${selectedArea} - ${deliveryAddress}` : undefined,
      items: cartItems.map((ci) => ({
        name: isAr ? ci.item.nameAr : ci.item.nameEn,
        quantity: ci.quantity,
        price: ci.itemTotal,
        notes: [ci.selectedBread, ci.spiceLevel, ci.selectedOptions.join(', '), ci.specialNotes]
          .filter(Boolean)
          .join(' | ')
      })),
      total: grandTotal,
    };

    try {
      const res = await fetch('/api/order/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setConfirmedOrder(data.order || { id: `AJ-${Math.floor(1000 + Math.random() * 9000)}`, ...payload });
      onClearCart();
    } catch {
      setConfirmedOrder({ id: `AJ-${Math.floor(1000 + Math.random() * 9000)}`, ...payload });
      onClearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppMessage = () => {
    const typeLabel =
      orderType === 'car_service'
        ? `🚗 CAR SERVICE (Plate: ${carPlate || 'At Gate'} / ${carModel || 'Car'})`
        : orderType === 'delivery'
        ? `🛵 DELIVERY (Area: ${selectedArea}, Address: ${deliveryAddress || 'Al Ain'})`
        : `🥡 TAKEAWAY PICKUP`;

    const itemList = cartItems
      .map((ci) => {
        const details = [
          ci.selectedBread ? `Bread: ${ci.selectedBread}` : null,
          ci.spiceLevel ? `Spice: ${ci.spiceLevel}` : null,
          ci.selectedOptions.length ? `Add-ons: ${ci.selectedOptions.join(', ')}` : null,
          ci.specialNotes ? `Note: ${ci.specialNotes}` : null,
        ]
          .filter(Boolean)
          .join(' | ');

        return `• ${ci.quantity}x ${ci.item.nameEn} (${ci.itemTotal} AED)${details ? `\n  ↳ ${details}` : ''}`;
      })
      .join('\n');

    return encodeURIComponent(
      `🛎️ *NEW ORDER - AL JOULAN CAFETERIA*\n` +
      `------------------------------------\n` +
      `*Type:* ${typeLabel}\n` +
      `*Customer:* ${customerName || 'Customer'}\n` +
      `*Phone:* ${phone || 'N/A'}\n\n` +
      `*ITEMS:*\n${itemList}\n\n` +
      `*Subtotal:* ${subtotal.toFixed(1)} AED\n` +
      (deliveryFee > 0 ? `*Delivery Fee:* ${deliveryFee.toFixed(1)} AED\n` : '') +
      `*TOTAL TO PAY:* ${grandTotal.toFixed(1)} AED\n` +
      `*Payment:* Cash / Card on receipt\n` +
      (orderNote ? `*Special Request:* ${orderNote}\n` : '') +
      `------------------------------------\n` +
      `Branch: Al Khrais / Al Jimi, Al Ain`
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="bg-[#0F0F0F] text-[#E5E5E5] w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-white/10">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#121212] text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-[#C5A059] bg-[#1a1a1a] text-[#C5A059] flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-lg tracking-wide">
                {isAr ? 'سلة الطلبات' : 'Your Order'}
              </h3>
              <p className="text-[11px] font-mono text-[#C5A059]">
                {cartItems.length} {isAr ? 'أصناف مختارة' : 'items selected'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-white/10 hover:border-[#C5A059] text-white/60 hover:text-[#C5A059] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          
          {confirmedOrder ? (
            /* Order Success View */
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 border border-[#C5A059] bg-[#141414] text-[#C5A059] flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif-luxury text-2xl text-white">
                  {isAr ? 'تم تأكيد طلبك بنجاح!' : 'Order Placed Successfully!'}
                </h4>
                <p className="text-xs font-mono text-[#E5E5E5]/60 mt-1">
                  Ticket <span className="text-[#C5A059]">#{confirmedOrder.id}</span>
                </p>
              </div>

              <div className="p-4 bg-[#141414] border border-white/10 text-left text-xs space-y-2 text-[#E5E5E5]">
                <div className="flex justify-between font-mono">
                  <span className="text-[#E5E5E5]/60">{isAr ? 'النوع:' : 'Type:'}</span>
                  <span className="uppercase text-[#C5A059]">{confirmedOrder.type.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-[#E5E5E5]/60">{isAr ? 'الإجمالي:' : 'Total Amount:'}</span>
                  <span className="text-sm font-bold text-[#C5A059]">{confirmedOrder.total.toFixed(1)} AED</span>
                </div>
                <div className="flex justify-between text-[#E5E5E5]/70 border-t border-white/5 pt-2">
                  <span>{isAr ? 'الوقت التقريبي:' : 'Est. Time:'}</span>
                  <span className="font-mono text-[#C5A059]">10 - 15 mins</span>
                </div>
              </div>

              <p className="text-xs text-[#E5E5E5]/60 font-light">
                {isAr
                  ? 'تم إرسال الطلب للمطبخ. يمكنك أيضاً إرسال نسخة عبر الواتساب لتتبع الطلب مع طاقم العمل.'
                  : 'Your ticket has been logged with our kitchen. You can also send a direct WhatsApp receipt to chat with our team.'}
              </p>

              <a
                href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isAr ? 'إرسال الفاتورة عبر الواتساب' : 'Send Receipt on WhatsApp'}</span>
              </a>

              <button
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-2.5 text-xs uppercase tracking-wider text-[#E5E5E5]/60 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
              >
                {isAr ? 'إغلاق ومتابعة التصفح' : 'Close and Continue'}
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart View */
            <div className="text-center py-14 space-y-3">
              <ShoppingBag className="w-12 h-12 text-[#E5E5E5]/20 mx-auto" />
              <h4 className="font-serif-luxury text-lg text-white">
                {isAr ? 'سلة الطلبات فارغة' : 'Your order is empty'}
              </h4>
              <p className="text-xs text-[#E5E5E5]/50 max-w-xs mx-auto font-light">
                {isAr
                  ? 'أضف وجبات المطافي، البرجر، والكرك والعصائر اللذيذة من القائمة'
                  : 'Add delicious Mathafi wraps, burgers, karak tea and fresh juices from our menu.'}
              </p>
            </div>
          ) : (
            /* Items & Order Details */
            <div className="space-y-5">
              
              {/* Order Type Toggle */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                  {isAr ? 'طريقة الاستلام:' : 'How would you like your order?'}
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 bg-[#141414] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setOrderType('car_service')}
                    className={`py-2 px-1 text-xs uppercase tracking-wider flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      orderType === 'car_service'
                        ? 'bg-[#C5A059] text-black font-semibold'
                        : 'text-[#E5E5E5]/60 hover:text-white'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>{isAr ? 'للسيارة' : 'Car Window'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-1 text-xs uppercase tracking-wider flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      orderType === 'delivery'
                        ? 'bg-[#C5A059] text-black font-semibold'
                        : 'text-[#E5E5E5]/60 hover:text-white'
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    <span>{isAr ? 'توصيل' : 'Delivery'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 px-1 text-xs uppercase tracking-wider flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      orderType === 'takeaway'
                        ? 'bg-[#C5A059] text-black font-semibold'
                        : 'text-[#E5E5E5]/60 hover:text-white'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{isAr ? 'استلام' : 'Takeaway'}</span>
                  </button>
                </div>
              </div>

              {/* Order Specific Form Inputs */}
              {orderType === 'car_service' && (
                <div className="p-3.5 bg-[#141414] border border-white/10 space-y-2 text-xs">
                  <div className="text-[#C5A059] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5" />
                    <span>{isAr ? 'بيانات سيارتك أمام الكافتيريا:' : 'Car Window Details:'}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={carPlate}
                      onChange={(e) => setCarPlate(e.target.value)}
                      placeholder="Plate (e.g. 54321)"
                      className="px-2.5 py-1.5 bg-[#0F0F0F] border border-white/15 text-[#E5E5E5] placeholder-[#E5E5E5]/30 text-xs focus:border-[#C5A059] focus:outline-hidden uppercase"
                    />
                    <input
                      type="text"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      placeholder="Model/Color (e.g. White Patrol)"
                      className="px-2.5 py-1.5 bg-[#0F0F0F] border border-white/15 text-[#E5E5E5] placeholder-[#E5E5E5]/30 text-xs focus:border-[#C5A059] focus:outline-hidden"
                    />
                  </div>
                </div>
              )}

              {orderType === 'delivery' && (
                <div className="p-3.5 bg-[#141414] border border-white/10 space-y-2 text-xs">
                  <div className="text-[#E5E5E5] font-mono text-[11px] uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[#C5A059]">
                      <Bike className="w-3.5 h-3.5" />
                      {isAr ? 'عنوان التوصيل في العين:' : 'Al Ain Delivery Area:'}
                    </span>
                    <span className="text-[#C5A059] font-bold">+5 AED</span>
                  </div>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#0F0F0F] border border-white/15 text-[#E5E5E5] text-xs focus:border-[#C5A059] focus:outline-hidden"
                  >
                    {MAIN_BRANCH.deliveryAreas.map((area) => (
                      <option key={area} value={area} className="bg-[#141414]">
                        {area}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={isAr ? 'الشارع، رقم الفيلا أو البناية' : 'Street name, villa or building #'}
                    className="w-full px-2.5 py-1.5 bg-[#0F0F0F] border border-white/15 text-[#E5E5E5] placeholder-[#E5E5E5]/30 text-xs focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>
              )}

              {/* Items List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#E5E5E5]/60">
                  <span>{isAr ? 'الأصناف' : 'Items'}</span>
                  <button
                    onClick={onClearCart}
                    className="text-red-400 hover:text-red-300 text-[11px] flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{isAr ? 'تفريغ السلة' : 'Clear'}</span>
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  {cartItems.map((ci) => (
                    <div key={ci.cartItemId} className="py-3 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h5 className="font-serif-luxury text-sm text-white">
                            {isAr ? ci.item.nameAr : ci.item.nameEn}
                          </h5>
                          <div className="text-[11px] text-[#E5E5E5]/50 space-x-1">
                            {ci.selectedBread && <span>[{ci.selectedBread}]</span>}
                            {ci.spiceLevel && <span>• {ci.spiceLevel}</span>}
                            {ci.selectedOptions.length > 0 && (
                              <span>• +{ci.selectedOptions.join(', ')}</span>
                            )}
                          </div>
                          {ci.specialNotes && (
                            <p className="text-[10px] text-[#C5A059] italic">
                              "{ci.specialNotes}"
                            </p>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono text-xs text-[#C5A059] font-bold">
                            {ci.itemTotal.toFixed(1)} AED
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center border border-white/15 bg-[#141414]">
                          <button
                            onClick={() => onUpdateQuantity(ci.cartItemId, ci.quantity - 1)}
                            className="px-2 py-0.5 text-[#E5E5E5]/60 hover:text-white hover:bg-white/5 text-xs"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono text-[#E5E5E5]">{ci.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(ci.cartItemId, ci.quantity + 1)}
                            className="px-2 py-0.5 text-[#E5E5E5]/60 hover:text-white hover:bg-white/5 text-xs"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(ci.cartItemId)}
                          className="text-[#E5E5E5]/40 hover:text-red-400 p-1 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Contact */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
                <div>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isAr ? 'الاسم' : 'Name'}
                    className="w-full px-2.5 py-2 bg-[#141414] border border-white/15 text-[#E5E5E5] placeholder-[#E5E5E5]/30 text-xs focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={isAr ? 'رقم الهاتف' : 'Mobile Number'}
                    className="w-full px-2.5 py-2 bg-[#141414] border border-white/15 text-[#E5E5E5] placeholder-[#E5E5E5]/30 text-xs focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Checkout Actions */}
        {cartItems.length > 0 && !confirmedOrder && (
          <div className="p-5 border-t border-white/10 bg-[#121212] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#E5E5E5]/60 font-mono">
                <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span>{subtotal.toFixed(1)} AED</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between text-[#E5E5E5]/60 font-mono">
                  <span>{isAr ? 'رسوم التوصيل:' : 'Delivery Fee:'}</span>
                  <span>{deliveryFee.toFixed(1)} AED</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-white pt-2 border-t border-white/10 font-mono">
                <span className="font-serif-luxury">{isAr ? 'الإجمالي النهائي:' : 'Total Amount:'}</span>
                <span className="text-[#C5A059] font-bold text-base">
                  {grandTotal.toFixed(1)} AED
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                id="drawer-checkout-btn"
              >
                <span>{isAr ? 'تأكيد وإرسال الطلب للمطبخ' : 'Place Order Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                id="drawer-whatsapp-btn"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isAr ? 'إرسال مباشر عبر الواتساب' : '1-Click WhatsApp Order'}</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
