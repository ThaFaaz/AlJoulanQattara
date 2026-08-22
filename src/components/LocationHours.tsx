import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Phone, MessageSquare, Car, Check, Copy, ExternalLink } from 'lucide-react';
import { MAIN_BRANCH } from '../data/branchesData';

interface LocationHoursProps {
  language: 'en' | 'ar';
}

export const LocationHours: React.FC<LocationHoursProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [copiedCoords, setCopiedCoords] = useState(false);

  const handleCopyCoords = () => {
    navigator.clipboard.writeText(`${MAIN_BRANCH.coordinates.lat}, ${MAIN_BRANCH.coordinates.lng}`);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <section className="py-20 bg-[#0A0A0A] border-t border-b border-white/10 text-[#E5E5E5]" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{isAr ? 'موقع الكافتيريا في العين' : 'Visit Al Joulan in Al Ain'}</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-white tracking-tight">
            {isAr ? 'الموقع وساعات العمل والتوصيل' : 'Find Us & Operating Hours'}
          </h2>
          <p className="text-[#E5E5E5]/60 text-sm sm:text-base mt-2 font-light">
            {isAr
              ? 'موقع متميز في مدينة العين مع مواقف سيارات واسعة وخدمة طلب سريعة حتى باب سيارتك'
              : 'Conveniently located with spacious curb parking for fast car window service and quick late-night pickups.'}
          </p>
        </div>

        {/* 2 Column Layout: Details & Live Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card */}
          <div className="lg:col-span-5 bg-[#0F0F0F] p-8 border border-white/10 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Branch Title & Open Badge */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    {isAr ? MAIN_BRANCH.nameAr : MAIN_BRANCH.nameEn}
                  </h3>
                  <p className="text-xs font-mono text-[#C5A059] mt-1">
                    Al Khrais / Al Jimi District • Al Ain
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono uppercase tracking-wider shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{isAr ? 'مفتوح الآن' : 'Open Now'}</span>
                </span>
              </div>

              {/* Exact Address */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-[#E5E5E5]/80">
                <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">
                    {isAr ? MAIN_BRANCH.addressAr : MAIN_BRANCH.addressEn}
                  </p>
                  <p className="text-xs font-mono text-[#E5E5E5]/50 mt-1">
                    GPS: {MAIN_BRANCH.coordinates.lat}, {MAIN_BRANCH.coordinates.lng}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-[#E5E5E5]/80">
                <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-white">
                    {isAr ? MAIN_BRANCH.hoursAr : MAIN_BRANCH.hoursEn}
                  </p>
                  <p className="text-xs text-[#C5A059] mt-1 font-light">
                    {isAr ? 'خدمة متواصلة طوال أيام الأسبوع' : 'Open 7 days a week, serving early afternoon to late night.'}
                  </p>
                </div>
              </div>

              {/* Phone & Hotline */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-[#E5E5E5]/80">
                <Phone className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono font-bold text-white">{MAIN_BRANCH.phone}</p>
                  <p className="text-xs text-[#E5E5E5]/50 mt-0.5 font-light">
                    {isAr ? 'للطلبات والاستفسار السريع' : 'Direct Kitchen Hotline & Phone Orders'}
                  </p>
                </div>
              </div>

              {/* Delivery Areas list */}
              <div className="space-y-2 pt-3 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] block">
                  {isAr ? 'مناطق التوصيل السريع في العين:' : 'Fast Delivery Coverage Zones:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {MAIN_BRANCH.deliveryAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-[#141414] border border-white/10 text-[#E5E5E5]/70 text-xs font-mono"
                    >
                      {area.split(' (')[0]}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
              <a
                href={MAIN_BRANCH.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-lg"
                id="maps-directions-btn"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{isAr ? 'الاتجاهات في الخريطة' : 'Open in Maps'}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyCoords}
                className="py-3 px-3 bg-[#141414] hover:bg-[#1c1c1c] border border-white/15 text-[#E5E5E5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                id="copy-coords-btn"
              >
                {copiedCoords ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>{isAr ? 'تم النسخ!' : 'Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نسخ الإحداثيات' : 'Copy GPS'}</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Interactive Google Maps Frame */}
          <div className="lg:col-span-7 bg-[#0F0F0F] overflow-hidden border border-white/10 shadow-2xl relative min-h-[400px] flex flex-col">
            
            {/* Top Bar for Map */}
            <div className="bg-[#121212] text-white px-5 py-3 flex items-center justify-between text-xs font-mono border-b border-white/10 z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping"></span>
                <span className="text-[#E5E5E5]/80">Al Joulan Cafeteria (24.2478967, 55.7534816)</span>
              </div>
              <a
                href={MAIN_BRANCH.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5A059] hover:underline flex items-center gap-1 uppercase tracking-wider text-[11px]"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Embedded Responsive Map */}
            <div className="flex-1 relative w-full h-full min-h-[320px]">
              <iframe
                title="Al Joulan Cafeteria Location Map"
                src={`https://maps.google.com/maps?q=${MAIN_BRANCH.coordinates.lat},${MAIN_BRANCH.coordinates.lng}&z=17&output=embed`}
                className="w-full h-full border-0 absolute inset-0 filter invert-[90%] hue-rotate-180 contrast-90 brightness-95"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Bottom quick overlay info */}
            <div className="bg-[#121212]/95 backdrop-blur-xs text-[#E5E5E5]/70 px-5 py-2.5 text-xs font-mono flex items-center justify-between z-10 border-t border-white/10">
              <span>🚗 Dedicated Curbside Space for Car Window Orders</span>
              <a
                href={`tel:${MAIN_BRANCH.phone.replace(/\s+/g, '')}`}
                className="text-[#C5A059] font-medium hover:underline"
              >
                Call: {MAIN_BRANCH.phone}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
