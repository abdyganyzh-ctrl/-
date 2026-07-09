import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Image as ImageIcon, Star, Clock, MapPin, Sparkles, ShieldCheck } from 'lucide-react';
import { BARBERS } from '../data';
import { TRANSLATIONS, getLocalizedBarbers } from '../translations';

export default function Hero() {
  const { setActiveTab, language } = useApp();
  const t = TRANSLATIONS[language];
  const localizedBarbers = getLocalizedBarbers(BARBERS, language);

  return (
    <section className="relative overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24">
      {/* Curved background lighting */}
      <div className="absolute -top-40 -right-40 h-[400px] w-[400px] rounded-full bg-[#7C3AED]/10 blur-[120px] z-0" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#7C3AED]/5 blur-[120px] z-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-none border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-3 py-1 font-mono text-xs font-semibold text-[#7C3AED]">
              <Sparkles className="h-3 w-3" />
              <span>{t.heroTag}</span>
            </div>

            <h2 
              className="font-serif text-4xl tracking-widest text-[#181124] sm:text-5xl md:text-6xl uppercase leading-none"
              dangerouslySetInnerHTML={{ __html: t.heroTitle }}
            />

            <p className="mx-auto lg:mx-0 max-w-xl font-sans text-base text-[#5A5266] leading-relaxed">
              {t.heroDesc}
            </p>

            {/* Quick stats / Features */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="rounded-none border border-[#DDD8E6] bg-white/90 backdrop-blur-sm p-3 flex flex-col justify-center shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#7C3AED]">100%</span>
                <span className="font-sans text-xs text-[#7A7185]">{t.satisfiedClients}</span>
              </div>
              <div className="rounded-none border border-[#DDD8E6] bg-white/90 backdrop-blur-sm p-3 flex flex-col justify-center shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#7C3AED]">5.0★</span>
                <span className="font-sans text-xs text-[#7A7185]">{t.barberRating}</span>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-none border border-[#DDD8E6] bg-white/90 backdrop-blur-sm p-3 flex flex-col justify-center shadow-sm">
                <span className="font-mono text-2xl font-bold text-[#7C3AED]">10%</span>
                <span className="font-sans text-xs text-[#7A7185]">{t.bonusFromVisit}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-book-btn"
                onClick={() => setActiveTab('booking')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-none bg-[#7C3AED] px-8 py-4 font-sans text-xs uppercase tracking-widest font-extrabold text-white transition-all hover:bg-[#6D28D9] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="h-4 w-4" />
                {t.bookNow}
              </button>
              <button
                id="hero-gallery-btn"
                onClick={() => setActiveTab('gallery')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-none border border-[#DDD8E6] bg-white px-8 py-4 font-sans text-xs uppercase tracking-widest font-bold text-[#181124] hover:border-[#7C3AED] transition-all"
              >
                <ImageIcon className="h-4 w-4" />
                {t.viewGallery}
              </button>
            </div>

            {/* Quick Contacts Info Footer */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 border-t border-[#DDD8E6]/60 font-sans text-xs text-[#5A5266]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#7C3AED]" />
                {t.bishkekAddress}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#7C3AED]" />
                {t.dailyHours}
              </span>
            </div>

          </div>

          {/* Graphical Right Panel (Premium Barber Highlight Cards) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Back card decoration */}
              <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-[#7C3AED] to-[#A855F7] opacity-10 blur-xl" />
              
              {/* Main Visual Frame */}
              <div className="relative rounded-sm border border-[#DDD8E6] bg-white p-6 shadow-2xl">
                <h4 className="font-serif text-sm italic font-bold text-[#181124] uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>{t.ourBarbers}</span>
                  <span className="font-mono text-xs text-[#7C3AED]">★ 5.0</span>
                </h4>
                
                <div className="space-y-4">
                  {localizedBarbers.map((barber) => (
                    <div 
                      key={barber.id}
                      className="group flex items-center gap-4 rounded-sm border border-[#DDD8E6] bg-[#FAF9FC] p-3 transition-colors hover:border-[#7C3AED]/30"
                    >
                      <img
                        src={barber.avatar}
                        alt={barber.name}
                        className="h-14 w-14 rounded-sm object-cover border border-[#DDD8E6] transition-transform group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="font-serif italic text-sm font-bold text-[#181124] truncate group-hover:text-[#7C3AED] transition-colors">
                            {barber.name}
                          </h5>
                          <span className="flex items-center gap-0.5 text-xs font-bold text-[#7C3AED]">
                            <Star className="h-3 w-3 fill-[#7C3AED] text-[#7C3AED]" />
                            {barber.rating}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-[#5A5266]">{barber.specialty}</p>
                        <p className="font-sans text-[10px] text-[#7A7185] truncate mt-0.5">{barber.skills.slice(0, 3).join(' • ')}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-sm border border-[#7C3AED]/15 bg-[#7C3AED]/5 p-3 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-serif italic text-xs font-bold text-[#181124]">{t.qualityGuarantee}</h6>
                    <p className="font-sans text-[10px] text-[#5A5266] leading-normal">
                      {t.qualityGuaranteeDesc}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
