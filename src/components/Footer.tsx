import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Car, ExternalLink, Heart } from 'lucide-react';
import { MAIN_BRANCH } from '../data/branchesData';

interface FooterProps {
  language: 'en' | 'ar';
  onOpenCarService: () => void;
  onOpenAIAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenCarService,
  onOpenAIAssistant,
}) => {
  const isAr = language === 'ar';

  return (
    <footer className="bg-[#070707] text-[#E5E5E5] pt-14 pb-10 border-t border-white/10" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#C5A059] bg-[#121212] flex items-center justify-center text-[#C5A059] font-serif-luxury font-bold text-lg">
                AJ
              </div>
              <div>
                <span className="font-serif-luxury text-xl text-white tracking-wide block">
                  Al Joulan Cafeteria
                </span>
                <span className="text-xs text-[#C5A059] font-arabic">
                  كافتيريا الجولان • العين
                </span>
              </div>
            </div>

            <p className="text-xs text-[#E5E5E5]/60 leading-relaxed font-light">
              {isAr
                ? 'كافتيريا الجولان في مدينة العين - وجهتك المفضلة لوجبات المطافي الحارة، سندويشات البراتا المقرمشة، العصائر الطبيعية الطازجة وشاي الكرك الملكي بالزعفران منذ سنوات.'
                : 'Serving the authentic Al Ain fast food culture: signature Mathafi parotta rolls, flame grilled charcoal burgers, fresh layered smoothies, and boiling saffron karak chai.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={MAIN_BRANCH.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-[#121212] hover:bg-[#1c1c1c] text-[#C5A059] text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 border border-white/15 hover:border-[#C5A059] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>

              <a
                href={`https://wa.me/${MAIN_BRANCH.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 border border-emerald-500/40 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[#C5A059] text-xs uppercase tracking-[0.2em]">
              {isAr ? 'روابط سريعة' : 'Quick Menu'}
            </h4>
            <ul className="space-y-2 text-xs text-[#E5E5E5]/60 font-light">
              <li>
                <a href="#menu" className="hover:text-[#C5A059] transition-colors">
                  {isAr ? 'سندويشات المطافي' : 'Mathafi & Wraps'}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C5A059] transition-colors">
                  {isAr ? 'برجر وكلوب ساندوتش' : 'Clubs & Burgers'}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C5A059] transition-colors">
                  {isAr ? 'عصير عبود والطبقات' : 'Fresh Juices'}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C5A059] transition-colors">
                  {isAr ? 'شاي كرك بالزعفران' : 'Karak Tea Hot'}
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenCarService}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  {isAr ? 'خدمة السيارات' : 'Car Window Orders'}
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAIAssistant}
                  className="hover:text-white text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  {isAr ? 'مستشار الشهية AI' : 'Craving AI Assistant'}
                </button>
              </li>
            </ul>
          </div>

          {/* Delivery Areas */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[#C5A059] text-xs uppercase tracking-[0.2em]">
              {isAr ? 'مناطق التوصيل في العين' : 'Al Ain Delivery Zones'}
            </h4>
            <ul className="grid grid-cols-2 gap-1.5 text-[11px] text-[#E5E5E5]/60 font-light">
              {MAIN_BRANCH.deliveryAreas.map((area, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="text-[#C5A059]">•</span>
                  <span>{area.split(' (')[0]}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] font-mono text-[#C5A059] pt-2">
              ⚡ 20-30 min delivery across Al Ain
            </p>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[#C5A059] text-xs uppercase tracking-[0.2em]">
              {isAr ? 'الاتصال والفرع' : 'Branch & Contact'}
            </h4>
            <div className="space-y-2.5 text-xs text-[#E5E5E5]/70 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{MAIN_BRANCH.addressEn}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className="font-mono">Daily: 12:00 PM – 02:30 AM</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <a href={`tel:${MAIN_BRANCH.phone.replace(/\s+/g, '')}`} className="hover:text-[#C5A059] font-mono font-medium">
                  {MAIN_BRANCH.phone}
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E5E5E5]/40 gap-3 font-mono">
          <p>© {new Date().getFullYear()} Al Joulan Cafeteria (كافتيريا الجولان) - Al Ain, UAE.</p>
          <div className="flex items-center gap-4">
            <a
              href={MAIN_BRANCH.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059] flex items-center gap-1 transition-colors"
            >
              <span>View On Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
