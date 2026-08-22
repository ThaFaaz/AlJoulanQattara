import React from 'react';
import { Phone, MessageSquare, ShoppingBag, Car, Globe, MapPin, Sparkles } from 'lucide-react';
import { MAIN_BRANCH } from '../data/branchesData';

interface NavbarProps {
  language: 'en' | 'ar';
  onToggleLanguage: () => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenCarService: () => void;
  onOpenAIAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onToggleLanguage,
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenCarService,
  onOpenAIAssistant
}) => {
  const isAr = language === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 shadow-2xl" id="site-header">
      {/* Top micro announcement bar */}
      <div className="bg-[#050505] text-[#E5E5E5]/80 px-4 py-1.5 text-xs font-light tracking-widest border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
            <span className="text-[11px] uppercase tracking-wider">
              {isAr
                ? 'مفتوح الآن في العين حتى 2:30 صباحاً | خدمة السيارات متوفرة مباشرة'
                : 'Open in Al Ain until 02:30 AM • Direct Car Window Service'}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[11px] tracking-wider">
            <a
              href={MAIN_BRANCH.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059] transition-colors flex items-center gap-1 opacity-70 hover:opacity-100"
            >
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              <span>{isAr ? 'شارع الأسعدة، الخريص' : 'Al Khrais / Al Jimi, Al Ain'}</span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`tel:${MAIN_BRANCH.phone.replace(/\s+/g, '')}`}
              className="hover:text-[#C5A059] transition-colors flex items-center gap-1 opacity-70 hover:opacity-100 font-mono"
            >
              <Phone className="w-3 h-3 text-[#C5A059]" />
              <span>{MAIN_BRANCH.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 border border-[#C5A059] bg-[#121212] flex items-center justify-center text-[#C5A059] transition-all duration-300 group-hover:bg-[#C5A059] group-hover:text-black">
              <span className="font-serif-luxury font-bold text-lg tracking-widest">AJ</span>
            </div>
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif-luxury font-bold text-xl tracking-[0.2em] text-[#C5A059]">
                  AL JOULAN
                </span>
                <span className="text-[10px] tracking-widest uppercase px-1.5 py-0.5 border border-[#C5A059]/30 text-[#C5A059]/80 font-arabic">
                  كافتيريا الجولان
                </span>
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#E5E5E5]/40 font-light">
                {isAr ? 'طعم الأصالة في العين • منذ 1998' : 'Cafeteria & Restaurant • Est. 1998'}
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E5E5E5]/70">
            <a href="#menu" className="hover:text-[#C5A059] transition-colors">
              {isAr ? 'قائمة الطعام' : 'The Menu'}
            </a>
            <button
              onClick={onOpenCarService}
              className="flex items-center gap-1.5 text-[#E5E5E5]/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              <Car className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{isAr ? 'طلب للسيارة' : 'Car Service'}</span>
            </button>
            <button
              onClick={onOpenAIAssistant}
              className="flex items-center gap-1.5 text-[#C5A059] hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{isAr ? 'مستشار الشهية AI' : 'Craving AI'}</span>
            </button>
            <a href="#location" className="hover:text-[#C5A059] transition-colors">
              {isAr ? 'الموقع والأوقات' : 'Locations'}
            </a>
            <a href="#reviews" className="hover:text-[#C5A059] transition-colors">
              {isAr ? 'آراء الزبائن' : 'Reviews'}
            </a>
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              onClick={onToggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-wider font-medium border border-white/15 hover:border-[#C5A059] hover:text-[#C5A059] text-[#E5E5E5]/80 bg-[#121212] transition-colors cursor-pointer"
              title="Change Language"
              id="lang-toggle-btn"
            >
              <Globe className="w-3 h-3 text-[#C5A059]" />
              <span>{isAr ? 'English' : 'عربي'}</span>
            </button>

            {/* Direct WhatsApp button */}
            <a
              href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                isAr ? 'مرحبا كافتيريا الجولان، أود الاستفسار والطلب' : 'Hello Al Joulan Cafeteria, I would like to place an order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-wider font-medium border border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40 transition-colors"
              id="whatsapp-header-btn"
            >
              <MessageSquare className="w-3 h-3" />
              <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="h-10 px-4 border border-[#C5A059] bg-[#0F0F0F] hover:bg-[#C5A059] hover:text-black text-[#C5A059] transition-all flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest cursor-pointer"
              id="cart-header-btn"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAr ? 'الطلب' : 'Order'}</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.2 bg-[#C5A059] text-black font-bold text-[10px] rounded-xs">
                  {cartCount}
                </span>
              )}
              {cartTotal > 0 && (
                <span className="hidden md:inline font-mono text-[11px] pl-1 border-l border-current">
                  {cartTotal.toFixed(1)} AED
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
