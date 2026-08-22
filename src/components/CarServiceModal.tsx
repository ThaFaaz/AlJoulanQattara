import React, { useState } from 'react';
import { Car, X, Phone, MessageSquare, CheckCircle, Navigation, Clock, Shield } from 'lucide-react';
import { MAIN_BRANCH } from '../data/branchesData';
import { CartItem, CarDetails } from '../types';

interface CarServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ar';
  cartItems: CartItem[];
  cartTotal: number;
  onOpenMenu: () => void;
}

export const CarServiceModal: React.FC<CarServiceModalProps> = ({
  isOpen,
  onClose,
  language,
  cartItems,
  cartTotal,
  onOpenMenu
}) => {
  const isAr = language === 'ar';

  const [plateNumber, setPlateNumber] = useState('');
  const [emirateCode, setEmirateCode] = useState('Abu Dhabi');
  const [carModel, setCarModel] = useState('');
  const [carColor, setCarColor] = useState('White');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSendCarOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const carDetails: CarDetails = {
      plateNumber: plateNumber || 'Parked Outside',
      emirateCode,
      carModel: carModel || 'Sedan / SUV',
      carColor,
    };

    const orderPayload = {
      customerName: customerName || 'Valued Guest',
      phone,
      type: 'car_service',
      carDetails,
      items: cartItems.map((ci) => ({
        name: isAr ? ci.item.nameAr : ci.item.nameEn,
        quantity: ci.quantity,
        price: ci.itemTotal,
        notes: [ci.selectedBread, ci.spiceLevel, ci.selectedOptions.join(', '), ci.specialNotes]
          .filter(Boolean)
          .join(' | ')
      })),
      total: cartTotal,
    };

    try {
      const response = await fetch('/api/order/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });
      const data = await response.json();
      setSubmittedOrder(data.order || { id: 'AJ-' + Math.floor(1000 + Math.random() * 9000), ...orderPayload });
    } catch (err) {
      setSubmittedOrder({ id: 'AJ-' + Math.floor(1000 + Math.random() * 9000), ...orderPayload });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppCarText = () => {
    const itemsList = cartItems
      .map(
        (ci) =>
          `• ${ci.quantity}x ${ci.item.nameEn} (${ci.itemTotal} AED)${
            ci.selectedBread ? ` [${ci.selectedBread}]` : ''
          }`
      )
      .join('\n');

    return encodeURIComponent(
      `🚗 *CAR SERVICE ORDER - AL JOULAN CAFETERIA*\n` +
      `--------------------------------\n` +
      `Car: ${carModel || 'Car'} (${carColor}) - ${emirateCode} [${plateNumber || 'Outside'}]\n` +
      `Name: ${customerName || 'Customer'}\n` +
      `Phone: ${phone || 'N/A'}\n\n` +
      `*ORDER ITEMS:*\n${itemsList || '1x Mathafi Special Combo\n1x Saffron Karak Tea'}\n\n` +
      `*Total:* ${cartTotal > 0 ? cartTotal.toFixed(1) : '24.0'} AED\n` +
      `*Payment:* Cash or Card at car window\n` +
      `*Location:* Al Joulan Cafeteria Al Ain (Opposite Al Jood School)`
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F0F0F] border border-white/20 max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        
        {/* Header */}
        <div className="bg-[#121212] text-white p-6 border-b border-white/10 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/60 hover:text-[#C5A059] w-8 h-8 flex items-center justify-center cursor-pointer border border-white/10 hover:border-[#C5A059]"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border border-[#C5A059] bg-[#1a1a1a] flex items-center justify-center text-[#C5A059]">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-xl text-white">
                {isAr ? 'خدمة الطلب للسيارة (Car Window Service)' : 'Direct Car Window Service'}
              </h3>
              <p className="text-xs text-[#C5A059] font-light mt-0.5">
                {isAr
                  ? 'اصفط سيارتك أمام الكافتيريا، وسنحضر طلبك ساخناً حتى نافذة سيارتك'
                  : 'Park outside Al Joulan Cafeteria & we bring your hot order directly to your car window.'}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          
          {submittedOrder ? (
            /* Order Submitted Success View */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 border border-[#C5A059] bg-[#141414] text-[#C5A059] flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-2xl font-serif-luxury text-white">
                  {isAr ? 'تم استلام طلب السيارة بنجاح!' : 'Car Order Received!'}
                </h4>
                <p className="text-xs text-[#E5E5E5]/60 mt-1 font-mono">
                  Order ID: <span className="text-[#C5A059]">{submittedOrder.id}</span>
                </p>
              </div>

              <div className="p-5 bg-[#141414] border border-white/10 text-left text-xs space-y-2.5 text-[#E5E5E5] max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#E5E5E5]/60">{isAr ? 'السيارة:' : 'Vehicle:'}</span>
                  <span className="font-mono text-white">
                    {submittedOrder.carDetails?.carColor} {submittedOrder.carDetails?.carModel} ({submittedOrder.carDetails?.emirateCode} {submittedOrder.carDetails?.plateNumber})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#E5E5E5]/60">{isAr ? 'المجموع:' : 'Total Amount:'}</span>
                  <span className="font-mono font-bold text-[#C5A059] text-sm">
                    {submittedOrder.total ? submittedOrder.total.toFixed(1) : cartTotal.toFixed(1)} AED
                  </span>
                </div>
                <div className="flex justify-between text-[#E5E5E5]/70 border-t border-white/5 pt-2">
                  <span>{isAr ? 'وقت التجهيز المتوقع:' : 'Estimated Preparation:'}</span>
                  <span className="font-mono text-[#C5A059]">8 - 12 Minutes</span>
                </div>
              </div>

              <p className="text-xs text-[#E5E5E5]/60 font-light max-w-md mx-auto">
                {isAr
                  ? 'فريق الكافتيريا يجهز طلبك الآن. عند وصولك أمام الكافتيريا يمكنك الضغط على المنبه أو إرسال رسالة واتساب وسنحضر الطلب لك فوراً.'
                  : 'Our kitchen is preparing your fresh order. When parked, honk lightly or send a quick WhatsApp and our server will arrive with your hot meal & payment terminal.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}?text=${getWhatsAppCarText()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-emerald-950/80 border border-emerald-500/50 hover:bg-emerald-900 text-emerald-300 font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isAr ? 'إرسال التنبيه عبر الواتساب' : 'Alert Staff via WhatsApp'}</span>
                </a>

                <a
                  href={`tel:${MAIN_BRANCH.phone.replace(/\s+/g, '')}`}
                  className="px-5 py-3 bg-[#141414] hover:bg-[#202020] border border-white/20 text-[#E5E5E5] font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span>{isAr ? 'اتصال بالكافتيريا' : 'Call Counter'}</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setSubmittedOrder(null);
                  onClose();
                }}
                className="text-xs text-[#E5E5E5]/50 hover:text-[#C5A059] uppercase tracking-wider pt-3 cursor-pointer"
              >
                {isAr ? 'إغلاق والعودة للموقع' : 'Close and return'}
              </button>
            </div>
          ) : (
            /* Order Setup Form */
            <form onSubmit={handleSendCarOrder} className="space-y-5">
              
              {/* Order Items Preview */}
              <div className="p-4 bg-[#141414] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#C5A059]">
                  <span>{isAr ? 'أصناف الطلب المحددة:' : 'Selected Items in Cart:'}</span>
                  <span className="font-bold">{cartTotal.toFixed(1)} AED</span>
                </div>

                {cartItems.length === 0 ? (
                  <div className="text-center py-3 text-xs text-[#E5E5E5]/50">
                    <p>{isAr ? 'سلتك فارغة حالياً.' : 'Your cart is currently empty.'}</p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenMenu();
                      }}
                      className="mt-1 text-[#C5A059] underline cursor-pointer"
                    >
                      {isAr ? 'اختر وجبتك من القائمة' : 'Pick items from Menu'}
                    </button>
                  </div>
                ) : (
                  <div className="max-h-28 overflow-y-auto divide-y divide-white/5 text-xs text-[#E5E5E5]/80">
                    {cartItems.map((item) => (
                      <div key={item.cartItemId} className="py-1.5 flex justify-between">
                        <span>
                          {item.quantity}x {isAr ? item.item.nameAr : item.item.nameEn}
                        </span>
                        <span className="font-mono text-[#C5A059]">{item.itemTotal.toFixed(1)} AED</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Car & Plate Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                  <Car className="w-4 h-4 text-[#C5A059]" />
                  <span>{isAr ? 'تفاصيل سيارتك:' : 'Your Vehicle Details:'}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                      {isAr ? 'الإمارة:' : 'Emirate:'}
                    </label>
                    <select
                      value={emirateCode}
                      onChange={(e) => setEmirateCode(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] focus:border-[#C5A059] focus:outline-hidden"
                    >
                      <option value="Abu Dhabi" className="bg-[#141414]">Abu Dhabi (أبوظبي / العين)</option>
                      <option value="Dubai" className="bg-[#141414]">Dubai (دبي)</option>
                      <option value="Sharjah" className="bg-[#141414]">Sharjah (الشارقة)</option>
                      <option value="Ajman" className="bg-[#141414]">Ajman (عجمان)</option>
                      <option value="RAK" className="bg-[#141414]">Ras Al Khaimah (رأس الخيمة)</option>
                      <option value="Fujairah" className="bg-[#141414]">Fujairah (الفجيرة)</option>
                      <option value="UAQ" className="bg-[#141414]">Umm Al Quwain (أم القيوين)</option>
                      <option value="Oman" className="bg-[#141414]">Oman Plate (لوحة عمان)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                      {isAr ? 'رقم اللوحة / الرمز:' : 'Plate Number / Code:'}
                    </label>
                    <input
                      type="text"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value)}
                      placeholder="e.g. 54321 / Code 5"
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                      {isAr ? 'نوع وموديل السيارة:' : 'Car Make & Model:'}
                    </label>
                    <input
                      type="text"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      placeholder="e.g. Patrol / Land Cruiser / Camry"
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                      {isAr ? 'لون السيارة:' : 'Car Color:'}
                    </label>
                    <select
                      value={carColor}
                      onChange={(e) => setCarColor(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] focus:border-[#C5A059] focus:outline-hidden"
                    >
                      <option value="White" className="bg-[#141414]">White (أبيض)</option>
                      <option value="Black" className="bg-[#141414]">Black (أسود)</option>
                      <option value="Silver/Grey" className="bg-[#141414]">Silver / Grey (فضي / رمادي)</option>
                      <option value="Red/Burgundy" className="bg-[#141414]">Red / Burgundy (أحمر)</option>
                      <option value="Blue" className="bg-[#141414]">Blue (أزرق)</option>
                      <option value="Gold/Bronze" className="bg-[#141414]">Gold / Bronze (ذهبي)</option>
                      <option value="Other" className="bg-[#141414]">Other Color</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Customer Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                    {isAr ? 'اسم العميل:' : 'Your Name (Optional):'}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Mohammed"
                    className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E5E5E5]/60 mb-1">
                    {isAr ? 'رقم الهاتف للتأكيد:' : 'Mobile Number:'}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 5X XXX XXXX"
                    className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="flex-1 py-3 px-4 bg-[#C5A059] hover:bg-[#d4b472] disabled:opacity-50 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  id="submit-car-order-btn"
                >
                  <Car className="w-4 h-4" />
                  <span>{isAr ? 'تأكيد طلب السيارة الآن' : 'Confirm Car Order'}</span>
                </button>

                <a
                  href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}?text=${getWhatsAppCarText()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isAr ? 'طلب مباشر عبر الواتساب' : '1-Click WhatsApp'}</span>
                </a>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
