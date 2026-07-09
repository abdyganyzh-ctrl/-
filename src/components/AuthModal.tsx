import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Phone, User as UserIcon, Mail, Sparkles, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, register, language } = useApp();
  const t = TRANSLATIONS[language];
  const [activeSubTab, setActiveSubTab] = useState<'login' | 'register'>('login');
  
  // Form states
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  // Feedback
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const formatPhone = (value: string) => {
    const nums = value.replace(/\D/g, '');
    if (nums.length === 0) return '';
    const isKyrgyz = nums.startsWith('996') || (!nums.startsWith('7') && !nums.startsWith('8') && nums.length > 0);
    
    if (isKyrgyz) {
      let national = nums;
      if (nums.startsWith('996')) {
        national = nums.slice(3);
      }
      if (national.length === 0) return '+996 (';
      if (national.length <= 3) return `+996 (${national}`;
      if (national.length <= 6) return `+996 (${national.slice(0, 3)}) ${national.slice(3)}`;
      return `+996 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 9)}`;
    }
    
    if (nums.length <= 1) return `+7 (${nums}`;
    if (nums.length <= 4) return `+7 (${nums.slice(1)}`;
    if (nums.length <= 7) return `+7 (${nums.slice(1, 4)}) ${nums.slice(4)}`;
    if (nums.length <= 9) return `+7 (${nums.slice(1, 4)}) ${nums.slice(4, 7)}-${nums.slice(7)}`;
    return `+7 (${nums.slice(1, 4)}) ${nums.slice(4, 7)}-${nums.slice(7, 9)}-${nums.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 18) {
      setMessage({ 
        type: 'error', 
        text: language === 'ky' 
          ? 'Телефон номерин толук киргизиңиз: +996 (XXX) XXX-XXX' 
          : language === 'en' 
            ? 'Please enter complete phone number: +996 (XXX) XXX-XXX' 
            : 'Пожалуйста, введите полный номер телефона: +996 (XXX) XXX-XXX' 
      });
      return;
    }
    
    const res = login(phone);
    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      setTimeout(() => {
        onClose();
        setMessage(null);
        setPhone('');
      }, 1500);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setMessage({ 
        type: 'error', 
        text: language === 'ky' ? 'Атыңызды көрсөтүңүз.' : language === 'en' ? 'Please specify your name.' : 'Пожалуйста, укажите ваше имя.' 
      });
      return;
    }
    if (phone.length < 18) {
      setMessage({ 
        type: 'error', 
        text: language === 'ky' ? 'Телефон номерин толук көрсөтүңүз.' : language === 'en' ? 'Please enter complete phone number.' : 'Укажите полный номер телефона.' 
      });
      return;
    }
    
    const res = register(name, phone, email);
    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      setTimeout(() => {
        onClose();
        setMessage(null);
        setName('');
        setPhone('');
        setEmail('');
      }, 1800);
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  // Pre-load demo credentials click
  const handleQuickDemo = (demoPhone: string, role: 'client' | 'barber' | 'admin') => {
    setPhone(demoPhone);
    const res = login(demoPhone, role);
    if (res.success) {
      setMessage({ 
        type: 'success', 
        text: language === 'ky' 
          ? `${res.message} (Режим: ${role === 'admin' ? 'Админ' : role === 'barber' ? 'Барбер' : 'Кардар'})` 
          : language === 'en' 
            ? `${res.message} (Role: ${role === 'admin' ? 'Admin' : role === 'barber' ? 'Barber' : 'Client'})` 
            : `${res.message} (Режим: ${role === 'admin' ? 'Админ' : role === 'barber' ? 'Барбер' : 'Клиент'})` 
      });
      setTimeout(() => {
        onClose();
        setMessage(null);
        setPhone('');
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-[#181124]/45 backdrop-blur-sm"
      />

      {/* Modal box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-md overflow-hidden rounded-none border border-[#DDD8E6] bg-white p-6 shadow-2xl"
        id="auth-modal-container"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#7A7185] hover:text-[#181124]"
          id="auth-modal-close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header decoration */}
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-none bg-[#7C3AED]/10 text-[#7C3AED]">
            <LogIn className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-sans text-lg font-bold text-[#181124]">{t.cabinet}</h3>
            <p className="font-sans text-xs text-[#7A7185]">{activeSubTab === 'login' ? t.authDescLogin : t.authDescRegister}</p>
          </div>
        </div>

        {/* Tabs switcher */}
        <div className="mb-6 flex border-b border-[#DDD8E6]">
          <button
            onClick={() => { setActiveSubTab('login'); setMessage(null); }}
            className={`flex-1 pb-3 text-center font-sans text-sm font-semibold border-b-2 transition-colors ${
              activeSubTab === 'login'
                ? 'border-[#7C3AED] text-[#7C3AED]'
                : 'border-transparent text-[#7A7185] hover:text-[#181124]'
            }`}
          >
            {t.login}
          </button>
          <button
            onClick={() => { setActiveSubTab('register'); setMessage(null); }}
            className={`flex-1 pb-3 text-center font-sans text-sm font-semibold border-b-2 transition-colors ${
              activeSubTab === 'register'
                ? 'border-[#7C3AED] text-[#7C3AED]'
                : 'border-transparent text-[#7A7185] hover:text-[#181124]'
            }`}
          >
            {t.register}
          </button>
        </div>

        {/* Feedback message */}
        {message && (
          <div className={`mb-4 rounded-none p-3 text-sm font-medium ${
            message.type === 'success' 
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* SubTab forms */}
        {activeSubTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-1.5">
                {t.clientPhoneLabel}
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7185]" />
                <input
                  type="text"
                  required
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={handlePhoneChange}
                  className="w-full rounded-none border border-[#DDD8E6] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-none bg-[#7C3AED] py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-[#6D28D9]"
            >
              {t.authLoginBtn}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-1.5">
                {t.fullName}
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7185]" />
                <input
                  type="text"
                  required
                  placeholder={t.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-none border border-[#DDD8E6] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-1.5">
                {t.clientPhoneLabel}
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7185]" />
                <input
                  type="text"
                  required
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={handlePhoneChange}
                  className="w-full rounded-none border border-[#DDD8E6] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-1.5">
                {t.clientEmailLabel}
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7185]" />
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-none border border-[#DDD8E6] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-none bg-[#7C3AED] py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-[#6D28D9]"
            >
              {t.authRegisterBtn}
            </button>
          </form>
        )}

        {/* Sandbox Demonstration Shortcuts */}
        <div className="mt-8 border-t border-[#DDD8E6] pt-5">
          <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            {language === 'ky' ? 'Песочница • Тез кирүү ачкычтары' : language === 'en' ? 'Sandbox • Fast Login Shortcuts' : 'Песочница • Быстрый вход для тестирования'}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickDemo('+7 (999) 123-45-67', 'client')}
              className="rounded-none bg-[#FAF9FC] px-2 py-1.5 font-sans text-[10px] font-semibold text-[#5A5266] border border-[#DDD8E6] hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-[#7C3AED]/5 transition-all text-center"
            >
              👤 {language === 'ky' ? 'Кардар' : language === 'en' ? 'Client' : 'Клиент'} <br />
              {language === 'ky' ? '(350 бонус)' : language === 'en' ? '(350 pts)' : '(350 бонусов)'}
            </button>
            <button
              onClick={() => handleQuickDemo('+7 (999) 777-77-77', 'barber')}
              className="rounded-none bg-[#FAF9FC] px-2 py-1.5 font-sans text-[10px] font-semibold text-[#5A5266] border border-[#DDD8E6] hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-[#7C3AED]/5 transition-all text-center"
            >
              💈 {language === 'ky' ? 'Топ-Барбер' : language === 'en' ? 'Top-Barber' : 'Топ-Барбер'} <br />
              {language === 'ky' ? 'Александр' : language === 'en' ? 'Alexander' : 'Александр'}
            </button>
            <button
              onClick={() => handleQuickDemo('+7 (999) 000-00-00', 'admin')}
              className="rounded-none bg-[#FAF9FC] px-2 py-1.5 font-sans text-[10px] font-semibold text-[#5A5266] border border-[#DDD8E6] hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-[#7C3AED]/5 transition-all text-center"
            >
              ⚙️ {language === 'ky' ? 'Админ' : language === 'en' ? 'Admin' : 'Админ'} <br />
              {language === 'ky' ? 'Дмитрий' : language === 'en' ? 'Dmitry' : 'Дмитрий'}
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
