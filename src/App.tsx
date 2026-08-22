import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { LocationHours } from './components/LocationHours';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CarServiceModal } from './components/CarServiceModal';
import { CartDrawer } from './components/CartDrawer';
import { AICravingAssistant } from './components/AICravingAssistant';
import { CartItem } from './types';
import { Car, ShoppingBag, Sparkles, Phone, MessageSquare } from 'lucide-react';
import { MAIN_BRANCH } from './data/branchesData';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('joulan_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCarServiceOpen, setIsCarServiceOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  // Sync cart with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('joulan_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      // Check if identical item with exact same options exists
      const existingIndex = prev.findIndex(
        (ci) =>
          ci.item.id === item.item.id &&
          ci.selectedBread === item.selectedBread &&
          ci.spiceLevel === item.spiceLevel &&
          JSON.stringify(ci.selectedOptions) === JSON.stringify(item.selectedOptions) &&
          ci.specialNotes === item.specialNotes
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        updated[existingIndex].itemTotal += item.itemTotal;
        return updated;
      } else {
        return [...prev, item];
      }
    });
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((ci) => {
        if (ci.cartItemId === cartItemId) {
          const unitPrice = ci.itemTotal / ci.quantity;
          return {
            ...ci,
            quantity: newQty,
            itemTotal: unitPrice * newQty,
          };
        }
        return ci;
      })
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#0A0A0A] text-[#E5E5E5] selection:bg-[#C5A059] selection:text-black ${
        language === 'ar' ? 'font-arabic' : 'font-sans'
      }`}
    >
      {/* Top Navbar */}
      <Navbar
        language={language}
        onToggleLanguage={toggleLanguage}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCarService={() => setIsCarServiceOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
      />

      {/* Hero Header */}
      <Hero
        language={language}
        onExploreMenu={scrollToMenu}
        onOpenCarService={() => setIsCarServiceOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
      />

      {/* Main Interactive Menu */}
      <MenuSection
        language={language}
        onAddToCart={handleAddToCart}
      />

      {/* Branch Location & Google Maps */}
      <LocationHours language={language} />

      {/* Customer Reviews & Feedback */}
      <ReviewsSection language={language} />

      {/* Footer */}
      <Footer
        language={language}
        onOpenCarService={() => setIsCarServiceOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
      />

      {/* Floating Bottom Quick Action Bar on Mobile/Tablet */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden flex items-center justify-between gap-2 bg-[#0F0F0F]/95 backdrop-blur-md text-[#E5E5E5] p-2.5 border border-white/20 shadow-2xl">
        <button
          onClick={() => setIsCarServiceOpen(true)}
          className="flex-1 py-2.5 px-3 bg-[#141414] border border-white/10 text-[#C5A059] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Car className="w-3.5 h-3.5" />
          <span>{language === 'ar' ? 'طلب للسيارة' : 'Car Service'}</span>
        </button>

        <button
          onClick={() => setIsAIAssistantOpen(true)}
          className="p-2.5 bg-[#141414] border border-[#C5A059]/40 text-[#C5A059] flex items-center justify-center cursor-pointer"
          title="AI Assistant"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="flex-1 py-2.5 px-3 bg-[#C5A059] text-black font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{cartCount > 0 ? `${cartTotal.toFixed(1)} AED` : (language === 'ar' ? 'السلة' : 'Cart')}</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 bg-black text-[#C5A059] text-[10px] font-mono font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Modals & Drawers */}
      <CarServiceModal
        isOpen={isCarServiceOpen}
        onClose={() => setIsCarServiceOpen(false)}
        language={language}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onOpenMenu={scrollToMenu}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        language={language}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AICravingAssistant
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
        language={language}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
