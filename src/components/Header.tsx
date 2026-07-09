import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Scissors, User as UserIcon, Calendar, LogOut, Award, ShieldAlert, Globe } from 'lucide-react';
import AuthModal from './AuthModal';
import { TRANSLATIONS } from '../translations';

export default function Header() {
  const { currentUser, login, logout, activeTab, setActiveTab, language, setLanguage } = useApp();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const handleCabinetClick = () => {
    if (currentUser) {
      setActiveTab('cabinet');
    } else {
      setIsAuthOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DDD8E6] bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <button 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 text-left hover:opacity-90 focus:outline-none"
          id="nav-logo-btn"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3F7] text-[#7C3AED] border border-[#DDD8E6] shadow-md">
            <Scissors className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-lg tracking-widest text-[#181124] uppercase">
              ОРДО <span className="text-[#7C3AED]">BARBER</span>
            </h1>
            <p className="font-mono text-[9px] tracking-widest text-[#7A7185] uppercase">{t.logoSub}</p>
          </div>
        </button>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            id="nav-home-btn"
            onClick={() => setActiveTab('home')}
            className={`font-sans text-xs uppercase tracking-widest transition-colors hover:text-[#7C3AED] ${
              activeTab === 'home' ? 'text-[#7C3AED] font-bold' : 'text-[#5A5266]'
            }`}
          >
            {t.home}
          </button>
          <button
            id="nav-services-btn"
            onClick={() => setActiveTab('services')}
            className={`font-sans text-xs uppercase tracking-widest transition-colors hover:text-[#7C3AED] ${
              activeTab === 'services' ? 'text-[#7C3AED] font-bold' : 'text-[#5A5266]'
            }`}
          >
            {t.services}
          </button>
          <button
            id="nav-gallery-btn"
            onClick={() => setActiveTab('gallery')}
            className={`font-sans text-xs uppercase tracking-widest transition-colors hover:text-[#7C3AED] ${
              activeTab === 'gallery' ? 'text-[#7C3AED] font-bold' : 'text-[#5A5266]'
            }`}
          >
            {t.gallery}
          </button>
          <button
            id="nav-ai-photo-btn"
            onClick={() => setActiveTab('ai-photo')}
            className={`font-sans text-xs uppercase tracking-widest transition-colors hover:text-[#7C3AED] flex items-center gap-1.5 ${
              activeTab === 'ai-photo' ? 'text-[#7C3AED] font-bold' : 'text-[#5A5266]'
            }`}
          >
            <span>{language === 'ky' ? 'AI Сүрөт' : language === 'en' ? 'AI Photo' : 'AI Фото'}</span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C3AED] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#7C3AED]"></span>
            </span>
          </button>
          <button
            id="nav-booking-btn"
            onClick={() => setActiveTab('booking')}
            className="flex items-center gap-1.5 border border-[#7C3AED] text-[#7C3AED] uppercase text-[10px] tracking-widest px-4 py-2 hover:bg-[#7C3AED] hover:text-white transition-colors rounded-none font-bold"
          >
            <Calendar className="h-3.5 w-3.5" />
            {t.booking}
          </button>
        </nav>

        {/* Auth / Profile Area */}
        <div className="flex items-center gap-4">
          
          {/* Language Selector */}
          <div className="flex rounded-none border border-[#DDD8E6] bg-white p-0.5 shadow-sm">
            <button
              onClick={() => setLanguage('ky')}
              className={`px-1.5 py-0.5 font-mono text-[9px] font-bold transition-all ${
                language === 'ky'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#5A5266] hover:text-[#7C3AED]'
              }`}
            >
              KY
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={`px-1.5 py-0.5 font-mono text-[9px] font-bold transition-all ${
                language === 'ru'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#5A5266] hover:text-[#7C3AED]'
              }`}
            >
              RU
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-1.5 py-0.5 font-mono text-[9px] font-bold transition-all ${
                language === 'en'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#5A5266] hover:text-[#7C3AED]'
              }`}
            >
              EN
            </button>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-3">
              {/* Bonus counter (visual card) */}
              {currentUser.role === 'client' && (
                <div className="hidden sm:flex items-center gap-1.5 rounded-sm border border-[#DDD8E6] bg-[#F5F3F7] px-3 py-1.5 font-mono text-xs text-[#7C3AED] shadow-inner font-bold">
                  <Award className="h-3.5 w-3.5 text-[#7C3AED]" />
                  <span>{currentUser.bonusPoints} {language === 'en' ? 'pts' : 'Б'}</span>
                </div>
              )}

              {/* Developer / Role badge helper for simulation */}
              {(currentUser.role === 'barber' || currentUser.role === 'admin') && (
                <span className="hidden sm:inline-flex items-center gap-1 rounded-sm bg-[#7C3AED]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] border border-[#7C3AED]/20">
                  <ShieldAlert className="h-3 w-3" />
                  {currentUser.role === 'admin' ? (language === 'en' ? 'Admin' : 'Админ') : (language === 'en' ? 'Barber' : 'Барбер')}
                </span>
              )}

              {/* User Avatar & Name Button */}
              <button
                id="header-user-btn"
                onClick={handleCabinetClick}
                className={`flex items-center gap-2 rounded-full border border-[#DDD8E6] bg-white p-1 pr-3 text-left transition-all hover:bg-[#F5F3F7] ${
                  activeTab === 'cabinet' ? 'border-[#7C3AED] bg-[#7C3AED]/5' : ''
                }`}
              >
                <img
                  src={currentUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser.name)}&backgroundColor=7C3AED&textColor=ffffff`}
                  alt={currentUser.name}
                  className="h-8 w-8 rounded-full border border-[#DDD8E6] object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="hidden lg:block font-sans text-xs font-semibold text-[#181124] max-w-[100px] truncate">
                  {currentUser.name.split(' ')[0]}
                </span>
              </button>

              {/* Quick switch to Barber Admin view */}
              {currentUser.role !== 'client' ? (
                <button
                  id="nav-admin-btn"
                  onClick={() => setActiveTab('admin')}
                  className={`rounded-sm p-2 transition-colors hover:bg-[#F5F3F7] text-[#5A5266] hover:text-[#7C3AED] ${
                    activeTab === 'admin' ? 'bg-[#F5F3F7] text-[#7C3AED]' : ''
                  }`}
                  title={t.admin}
                >
                  <ShieldAlert className="h-5 w-5" />
                </button>
              ) : (
                // Small simulator hint button for testing other roles
                <button
                  onClick={() => {
                    // Quick login as barber to test barber dashboard
                    logout();
                    setTimeout(() => {
                      login('+7 (999) 777-77-77', 'barber');
                      setActiveTab('admin');
                    }, 50);
                  }}
                  className="hidden xl:block font-mono text-[10px] text-[#7A7185] hover:text-[#7C3AED] underline transition-colors"
                  title="Test Barber Dashboard"
                >
                  {t.fastBarberTest}
                </button>
              )}

              {/* Logout Button */}
              <button
                id="header-logout-btn"
                onClick={logout}
                className="rounded-sm p-2 text-[#7A7185] transition-colors hover:bg-[#F5F3F7] hover:text-red-500"
                title={t.logout}
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                id="header-login-btn"
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-1.5 rounded-none border border-[#DDD8E6] bg-transparent px-4 py-2 font-sans text-xs uppercase tracking-wider text-[#181124] transition-all hover:bg-[#F5F3F7] hover:border-[#7C3AED]"
              >
                <UserIcon className="h-3.5 w-3.5" />
                {t.login}
              </button>
              <button
                id="header-register-btn"
                onClick={() => {
                  setIsAuthOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-none bg-[#7C3AED] px-4 py-2 font-sans text-xs uppercase tracking-wider text-white font-bold transition-all hover:bg-[#6D28D9]"
              >
                {t.register}
              </button>
            </div>
          )}

          {/* Mobile Booking Trigger */}
          <button
            id="mobile-nav-booking-btn"
            onClick={() => setActiveTab('booking')}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-none border border-[#7C3AED] bg-transparent text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white transition-colors"
          >
            <Calendar className="h-5 w-5" />
          </button>
        </div>

      </div>

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </header>
  );
}
