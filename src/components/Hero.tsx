import React from 'react';
import { Star, Clock, Car, ShieldCheck, ArrowRight, Utensils, MapPin, Sparkles } from 'lucide-react';
import { HERO_BANNER_IMAGE, MATHAFI_IMAGE, DRINKS_IMAGE } from '../data/menuData';
import { MAIN_BRANCH } from '../data/branchesData';

interface HeroProps {
  language: 'en' | 'ar';
  onExploreMenu: () => void;
  onOpenCarService: () => void;
  onOpenAIAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  language,
  onExploreMenu,
  onOpenCarService,
  onOpenAIAssistant,
}) => {
  const isAr = language === 'ar';

  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] text-[#E5E5E5] border-b border-white/10 py-12 lg:py-20" id="hero-section">
      {/* Decorative subtle ambient gold lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#C5A059]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#C5A059]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Text & Action Column */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Top Local Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#141414] border border-[#C5A059]/30 text-[#C5A059] text-xs tracking-widest uppercase">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#C5A059]"></span>
              </span>
              <span className="font-medium text-[11px]">
                {isAr
                  ? 'العين • تأسست 1998 — الخريص / الجيمي | حتى 2:30 صباحاً'
                  : 'Est. 1998 — Al Ain, UAE • Al Khrais / Al Jimi'}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-serif-luxury font-light text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12]">
                {isAr ? (
                  <>
                    تذوّق عراقة <br />
                    <span className="italic text-[#C5A059] font-normal">الأصالة والنكهة</span> في العين
                  </>
                ) : (
                  <>
                    Taste the <br />
                    <span className="italic text-[#C5A059] font-normal">Authentic</span> Tradition.
                  </>
                )}
              </h1>
              <p className="text-[#C5A059] font-serif-luxury italic text-lg sm:text-xl tracking-wide opacity-90">
                {isAr ? 'كافتيريا الجولان • سندويشات مطافي، زنجر كلوب، عصير عبود وشاي الكرك الذهبي' : 'Al Joulan • Signature Mathafi, Zinger Clubs, Layered Smoothies & Karak'}
              </p>
            </div>

            {/* Paragraph / Value prop */}
            <p className="text-[#E5E5E5]/60 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
              {isAr
                ? 'تجربة استثنائية لأشهر نكهات كافتيريات العين. من سندويشات البراتا المقرمشة ومطافي الدجاج بالخلطة السرية إلى شاي الكرك الساخن وعصائر الفواكه الطازجة. استمتع بخدمة السيارات المباشرة أو التوصيل السريع.'
                : "Experience the legendary flavors of Al Ain's finest cafeteria. From our signature Hassan Matar & crispy Mathafi rolls to hand-pulled Saffron Karak tea, we serve true culinary heritage in every bite."}
            </p>

            {/* Fast Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreMenu}
                className="h-12 px-7 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] flex items-center gap-2.5 transition-all shadow-lg hover:shadow-[#C5A059]/20 cursor-pointer"
                id="hero-menu-btn"
              >
                <Utensils className="w-4 h-4" />
                <span>{isAr ? 'استعراض القائمة كاملة' : 'Explore Menu'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onOpenCarService}
                className="h-12 px-6 bg-[#121212] hover:bg-[#1c1c1c] text-[#E5E5E5] border border-white/20 hover:border-[#C5A059] hover:text-[#C5A059] text-xs sm:text-sm uppercase tracking-[0.15em] font-medium flex items-center gap-2 transition-all cursor-pointer"
                id="hero-car-service-btn"
              >
                <Car className="w-4 h-4 text-[#C5A059]" />
                <span>{isAr ? 'خدمة السيارات' : 'Car Service'}</span>
              </button>

              <button
                onClick={onOpenAIAssistant}
                className="h-12 px-5 bg-[#0F0F0F] hover:bg-[#181818] text-[#C5A059] border border-[#C5A059]/40 hover:border-[#C5A059] text-xs uppercase tracking-wider font-medium flex items-center gap-2 transition-colors cursor-pointer"
                id="hero-ai-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{isAr ? 'مستشار الذكاء الاصطناعي' : 'Craving AI'}</span>
              </button>
            </div>

            {/* Feature Badges & Rating */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-5 text-left">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-[#C5A059]/30 bg-[#121212] flex items-center justify-center shrink-0 text-[#C5A059]">
                  <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                </div>
                <div>
                  <div className="text-sm font-serif-luxury text-white">4.4 / 5.0 ★</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#E5E5E5]/40">1,000+ Reviews</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-[#C5A059]/30 bg-[#121212] flex items-center justify-center shrink-0 text-[#C5A059]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-serif-luxury text-white">10-15 Min</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#E5E5E5]/40">Fresh & Fast</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-[#C5A059]/30 bg-[#121212] flex items-center justify-center shrink-0 text-[#C5A059]">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-serif-luxury text-white">Car Window</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#E5E5E5]/40">Curbside Service</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-[#C5A059]/30 bg-[#121212] flex items-center justify-center shrink-0 text-[#C5A059]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-serif-luxury text-white">From 1.5 AED</div>
                  <div className="text-[10px] uppercase tracking-widest text-[#E5E5E5]/40">Chai & Snacks</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Food Photo Frame */}
              <div className="relative overflow-hidden border border-white/15 bg-[#0F0F0F] aspect-16/11 group shadow-2xl">
                <img
                  src={HERO_BANNER_IMAGE}
                  alt="Al Joulan Cafeteria UAE feast spread with Mathafi, burgers, fries, karak tea and juices"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                      Al Ain Signature
                    </span>
                    <h3 className="font-serif-luxury italic text-lg text-white">
                      Mathafi Special Combo + Karak
                    </h3>
                  </div>
                  <div className="px-3 py-1 bg-[#C5A059] text-black font-mono font-bold text-xs tracking-wider">
                    24.00 AED
                  </div>
                </div>
              </div>

              {/* Floating Mini card 1: Karak */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-[#121212] p-3 border border-white/10 shadow-2xl items-center gap-3 max-w-xs">
                <img
                  src={DRINKS_IMAGE}
                  alt="Karak Tea"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 object-cover border border-white/10"
                />
                <div>
                  <div className="text-xs font-serif-luxury text-white">Saffron Karak Chai</div>
                  <div className="text-[11px] text-[#C5A059] font-mono">2.00 AED • Assam & Saffron</div>
                </div>
              </div>

              {/* Floating Mini card 2: Mathafi wrap */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-[#121212] px-3.5 py-2 border border-[#C5A059]/40 shadow-2xl items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping"></div>
                <div className="text-[11px] uppercase tracking-wider font-mono text-[#C5A059]">
                  400+ Wraps Daily
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
