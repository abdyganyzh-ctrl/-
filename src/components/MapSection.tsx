import React from 'react';
import { MapPin, Clock, Phone, ExternalLink, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../translations';

export default function MapSection() {
  const { language } = useApp();
  const t = TRANSLATIONS[language];

  return (
    <section className="bg-transparent py-16 border-t border-[#DDD8E6]" id="map-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-none bg-[#7C3AED]/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] border border-[#7C3AED]/20">
            {t.mapTitle}
          </span>
          <h2 className="font-serif italic text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181124] uppercase mt-2">
            {language === 'ky' ? 'Карта жана Байланыш' : language === 'en' ? 'Map & Contacts' : 'Карта и Контакты'}
          </h2>
          <div className="mt-2 h-0.5 w-16 bg-[#7C3AED] mx-auto" />
          <p className="font-sans text-xs sm:text-sm text-[#7A7185] mt-3">
            {language === 'ky' ? 'Биздин жайгашкан жерибиз жана байланыш маалыматтарыбыз' : language === 'en' ? 'Our physical location and contact coordinates' : 'Наше точное местоположение и контакты'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8">
          
          {/* Left Column: Contact cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            
            {/* Address Card */}
            <div className="bg-white border border-[#DDD8E6] p-5 flex gap-4 shadow-sm hover:border-[#7C3AED]/30 transition-all">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="block font-sans text-[10px] text-[#7A7185] uppercase tracking-widest font-bold">{t.address}</span>
                <strong className="block font-serif text-base font-bold text-[#181124] mt-0.5">ОРДО BARBER</strong>
                <p className="font-sans text-xs text-[#5A5266] mt-1.5 leading-relaxed">
                  {t.bishkekAddress}
                </p>
                <p className="font-sans text-[11px] text-[#7A7185] mt-0.5 italic">
                  {t.landmark}
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white border border-[#DDD8E6] p-5 flex gap-4 shadow-sm hover:border-[#7C3AED]/30 transition-all">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-sans text-[10px] text-[#7A7185] uppercase tracking-widest font-bold">{t.hours}</span>
                <strong className="block font-serif text-base font-bold text-[#181124] mt-0.5">
                  {language === 'ky' ? 'Иштөө тартиби' : language === 'en' ? 'Working Hours' : 'Режим работы'}
                </strong>
                <p className="font-sans text-xs text-[#181124] font-semibold mt-1.5">
                  {t.dailyHours}
                </p>
                <p className="font-sans text-[11px] text-[#7A7185] mt-0.5">
                  {t.noWeekend}
                </p>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white border border-[#DDD8E6] p-5 flex gap-4 shadow-sm hover:border-[#7C3AED]/30 transition-all">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                <Phone className="h-5 w-5" />
              </div>
              <div className="w-full">
                <span className="block font-sans text-[10px] text-[#7A7185] uppercase tracking-widest font-bold">{t.phone}</span>
                <a 
                  href="tel:+996703995996" 
                  className="block font-sans text-base text-[#181124] hover:text-[#7C3AED] font-bold transition-colors mt-0.5"
                >
                  +996 (703) 995-996
                </a>
                
                {/* Social buttons */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <a
                    href="https://wa.me/996703995996"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center inline-flex items-center justify-center gap-1.5 border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 text-[#128C7E] py-1.5 px-2 font-sans text-[10px] uppercase tracking-wider font-extrabold transition-all"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="https://instagram.com/ordo_barber"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center inline-flex items-center justify-center gap-1.5 border border-[#E1306C]/30 bg-[#E1306C]/5 hover:bg-[#E1306C]/10 text-[#C13584] py-1.5 px-2 font-sans text-[10px] uppercase tracking-wider font-extrabold transition-all"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Beautiful Simple 2GIS Map Iframe (7 cols) */}
          <div className="lg:col-span-7 border border-[#DDD8E6] relative overflow-hidden h-[380px] sm:h-[450px] lg:h-auto bg-[#FAF9FC] shadow-sm flex flex-col">
            <div className="w-full h-full relative">
              <iframe 
                src="https://2gis.kg/widgets/pos/74.56731,42.855225/16/" 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                style={{ border: 0, minHeight: '340px' }} 
                allowFullScreen
                title="ORDO BARBER 2GIS Map"
              />
              
              {/* Overlay HUD labels */}
              <div className="absolute bottom-4 right-4 bg-[#181124]/90 text-white font-mono text-[9px] py-1.5 px-3 uppercase tracking-widest backdrop-blur-sm z-10 border border-white/5">
                2GIS Map Widget
              </div>

              <a
                href="https://2gis.kg/bishkek/search/%D0%93%D0%B0%D0%B3%D0%B0%D1%80%D0%B8%D0%BD%D0%B0%20189%2F5"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-1.5 px-3 font-sans text-[10px] uppercase tracking-widest font-extrabold transition-all shadow-md flex items-center gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                {t.open2gis}
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
