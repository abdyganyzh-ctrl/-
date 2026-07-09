import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import ClientDashboard from './components/ClientDashboard';
import BarberDashboard from './components/BarberDashboard';
import MapSection from './components/MapSection';
import ChatBot from './components/ChatBot';
import AIPhoto from './components/AIPhoto';
import { Scissors, Phone, MapPin, Clock, Star, Heart, Award } from 'lucide-react';
import { TRANSLATIONS } from './translations';

function AppContent() {
  const { activeTab, setActiveTab, language } = useApp();
  const t = TRANSLATIONS[language];

  return (
    <div 
      className="min-h-screen text-[#181124] font-sans flex flex-col justify-between"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(250, 249, 252, 0.85), rgba(250, 249, 252, 0.92)), url('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=1920')",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Header Navigation */}
      <Header />

      {/* Main Container Content */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="space-y-4">
            <Hero />
            
            {/* Quick Promo section on Home tab */}
            <section className="bg-[#FAF9FC]/90 backdrop-blur-sm py-16 border-t border-[#DDD8E6]">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Feature 1 */}
                  <div className="rounded-sm border border-[#DDD8E6] bg-white p-6 space-y-3 hover:border-[#7C3AED]/30 transition-colors shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                      <Scissors className="h-6 w-6" />
                    </div>
                    <h4 className="font-serif italic text-lg font-bold text-[#181124]">{t.perfectShape}</h4>
                    <p className="font-sans text-xs text-[#5A5266] leading-relaxed">
                      {t.perfectShapeDesc}
                    </p>
                  </div>

                  {/* Feature 2 */}
                  <div className="rounded-sm border border-[#DDD8E6] bg-white p-6 space-y-3 hover:border-[#7C3AED]/30 transition-colors shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                      <Award className="h-6 w-6" />
                    </div>
                    <h4 className="font-serif italic text-lg font-bold text-[#181124]">{t.clubPrivileges}</h4>
                    <p className="font-sans text-xs text-[#5A5266] leading-relaxed">
                      {t.clubPrivilegesDesc}
                    </p>
                  </div>

                  {/* Feature 3 */}
                  <div className="rounded-sm border border-[#DDD8E6] bg-white p-6 space-y-3 hover:border-[#7C3AED]/30 transition-colors shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                      <Clock className="h-6 w-6" />
                    </div>
                    <h4 className="font-serif italic text-lg font-bold text-[#181124]">{t.onlineBooking}</h4>
                    <p className="font-sans text-xs text-[#5A5266] leading-relaxed">
                      {t.onlineBookingDesc}
                    </p>
                  </div>

                </div>

                {/* Brief teaser to look at full lists */}
                <div className="mt-16 text-center">
                  <p className="font-sans text-sm text-[#7A7185] mb-4">
                    {t.teaserText}
                  </p>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => setActiveTab('services')}
                      className="rounded-none border border-[#DDD8E6] bg-white px-5 py-2.5 font-sans text-xs uppercase tracking-widest text-[#181124] hover:border-[#7C3AED] transition-colors"
                    >
                      {t.teaserPrice}
                    </button>
                    <button
                      onClick={() => setActiveTab('gallery')}
                      className="rounded-none bg-[#7C3AED] px-5 py-2.5 font-sans text-xs uppercase tracking-widest text-white font-bold hover:bg-[#6D28D9] transition-colors"
                    >
                      {t.teaserStyles}
                    </button>
                  </div>
                </div>

              </div>
            </section>

            {/* Google Interactive Map & Contacts Section */}
            <MapSection />
          </div>
        )}

        {activeTab === 'services' && <ServicesList />}
        {activeTab === 'gallery' && <Gallery />}
        {activeTab === 'ai-photo' && <AIPhoto />}
        {activeTab === 'booking' && <BookingForm />}
        {activeTab === 'cabinet' && <ClientDashboard />}
        {activeTab === 'admin' && <BarberDashboard />}
      </main>

      {/* Footer Area */}
      <footer className="border-t border-[#DDD8E6] bg-[#F5F3F7]/95 backdrop-blur-sm py-12 text-[#7A7185] font-sans text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Info */}
            <div className="space-y-3 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7C3AED] text-white font-bold shadow-sm">
                  <Scissors className="h-4 w-4" />
                </div>
                <strong className="font-serif text-[#7C3AED] tracking-widest uppercase text-sm">ОРДО BARBER</strong>
              </div>
              <p className="text-[#7A7185] leading-relaxed text-[11px]">
                {t.brandDesc}
              </p>
              
              {/* WhatsApp & Instagram Links */}
              <div className="flex items-center justify-center md:justify-start gap-2 pt-2" id="footer-social-links">
                <a 
                  href="https://wa.me/996703995996" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/30 font-sans text-[10px] uppercase font-bold tracking-wider transition-colors"
                  id="link-whatsapp-footer"
                >
                  <svg className="h-3.5 w-3.5 fill-[#128C7E]" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.83.001-2.624-1.023-5.091-2.884-6.957C16.591 1.963 14.128.939 11.999.939c-5.444 0-9.866 4.416-9.869 9.834-.001 1.761.461 3.481 1.337 5.016l-1.012 3.7 3.791-.993zm11.302-6.1c-.265-.133-1.571-.775-1.815-.863-.243-.088-.42-.133-.596.133-.177.265-.685.863-.84 1.04-.154.177-.309.2-.574.067-.265-.133-1.12-.413-2.133-1.317-.788-.703-1.32-1.571-1.474-1.837-.154-.265-.016-.409.118-.542.121-.119.265-.309.398-.464.133-.154.177-.265.265-.442.088-.177.044-.332-.022-.464-.067-.133-.596-1.437-.815-1.969-.215-.518-.452-.447-.62-.447-.16-.007-.344-.007-.528-.007-.184 0-.485.07-.74.354-.254.283-.972.951-.972 2.319 0 1.369.994 2.693 1.137 2.881.143.188 1.958 2.989 4.744 4.191.663.286 1.18.457 1.583.585.666.211 1.272.181 1.751.11.534-.08 1.571-.641 1.792-1.26.221-.619.221-1.15.154-1.26-.066-.109-.243-.199-.508-.33z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>
                
                <a 
                  href="https://instagram.com/ordo_barber" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E1306C]/10 hover:bg-[#E1306C]/20 text-[#C13584] border border-[#E1306C]/30 font-sans text-[10px] uppercase font-bold tracking-wider transition-colors"
                  id="link-instagram-footer"
                >
                  <svg className="h-3.5 w-3.5 fill-[#C13584]" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-2 text-center md:text-left">
              <strong className="text-[#7C3AED] font-serif italic tracking-widest block mb-2">{t.navigation}</strong>
              <ul className="space-y-1.5">
                <li>
                  <button onClick={() => setActiveTab('home')} className="hover:text-[#7C3AED] text-[#5A5266] transition-colors text-left">
                    {t.home}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('services')} className="hover:text-[#7C3AED] text-[#5A5266] transition-colors text-left">
                    {t.services}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('gallery')} className="hover:text-[#7C3AED] text-[#5A5266] transition-colors text-left">
                    {t.gallery}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('ai-photo')} className="hover:text-[#7C3AED] text-[#5A5266] transition-colors text-left">
                    {language === 'ky' ? 'AI Сүрөт' : language === 'en' ? 'AI Photo' : 'AI Фото'}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('booking')} className="hover:text-[#7C3AED] text-[#5A5266] transition-colors text-left">
                    {t.booking}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="space-y-2 text-center md:text-left">
              <strong className="text-[#7C3AED] font-serif italic tracking-widest block mb-2">{t.contacts}</strong>
              <ul className="space-y-2">
                <li className="flex items-center justify-center md:justify-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" />
                  <span className="text-[#5A5266]">{t.bishkekAddress}</span>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" />
                  <a href="tel:+996703995996" className="text-[#5A5266] hover:text-[#7C3AED] transition-colors">+996 (703) 995-996</a>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" />
                  <span className="text-[#5A5266]">{t.dailyHours}</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Club */}
            <div className="space-y-2 text-center md:text-left">
              <strong className="text-[#7C3AED] font-serif italic tracking-widest block mb-2">{t.clubTitle}</strong>
              <p className="leading-relaxed text-[11px] text-[#7A7185]">
                {t.clubDesc}
              </p>
              <div className="pt-1.5">
                <button
                  onClick={() => setActiveTab('cabinet')}
                  className="rounded-none bg-white border border-[#DDD8E6] hover:border-[#7C3AED] px-4 py-1.5 font-bold text-[#7C3AED] text-[10px] uppercase tracking-wider transition-all"
                >
                  {t.joinClub}
                </button>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-[#DDD8E6]/60 text-center text-[#7A7185] text-[10px]">
            <p>© 2026 ОРДО BARBER. {t.rightsReserved}</p>
          </div>
        </div>
      </footer>
      <ChatBot />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
