import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Calendar as CalIcon, User as UserIcon, CheckCircle2, Award, ArrowLeft, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TIME_SLOTS } from '../data';
import { Appointment } from '../types';
import { TRANSLATIONS } from '../translations';

export default function BookingForm() {
  const { 
    services, 
    barbers, 
    appointments, 
    currentUser, 
    createAppointment, 
    bookingPrefill, 
    setBookingPrefill,
    setActiveTab,
    login,
    language
  } = useApp();

  const t = TRANSLATIONS[language];

  const [step, setStep] = useState(1);
  
  // Selection states
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedBarberId, setSelectedBarberId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // User Auth fallback states (if guest)
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  
  // Loyalty points discount state
  const [useBonuses, setUseBonuses] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);

  // Generate rolling 7 days for the date selector
  const [dateOptions, setDateOptions] = useState<{ label: string; value: string; dayName: string }[]>([]);

  useEffect(() => {
    const dates = [];
    
    const daysOfWeekMap: Record<string, string[]> = {
      ky: ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'],
      ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    };

    const monthsMap: Record<string, string[]> = {
      ky: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
      ru: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    };

    const todayMap: Record<string, string> = { ky: 'Бүгүн', ru: 'Сегодня', en: 'Today' };
    const tomorrowMap: Record<string, string> = { ky: 'Эртең', ru: 'Завтра', en: 'Tomorrow' };

    const daysOfWeek = daysOfWeekMap[language] || daysOfWeekMap['ru'];
    const months = monthsMap[language] || monthsMap['ru'];
    const todayStr = todayMap[language] || todayMap['ru'];
    const tomorrowStr = tomorrowMap[language] || tomorrowMap['ru'];
    
    // Start from today
    const baseDate = new Date('2026-07-06T10:00:00');

    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const value = `${year}-${month}-${day}`;
      
      const dayName = i === 0 ? todayStr : i === 1 ? tomorrowStr : daysOfWeek[d.getDay()];
      const label = `${d.getDate()} ${months[d.getMonth()]}`;
      
      dates.push({ label, value, dayName });
    }
    setDateOptions(dates);
    
    // Set default date to today
    if (dates.length > 0) {
      setSelectedDate(dates[0].value);
    }
  }, [language]);

  // Handle pre-fills from portfolio / services click
  useEffect(() => {
    if (bookingPrefill) {
      if (bookingPrefill.serviceId) {
        setSelectedServiceId(bookingPrefill.serviceId);
      }
      if (bookingPrefill.barberId) {
        setSelectedBarberId(bookingPrefill.barberId);
      }
      // Clean up pre-fill once consumed
      setBookingPrefill(null);
      
      // If we pre-filled both, jump straight to step 3 (date selection)
      if (bookingPrefill.serviceId && bookingPrefill.barberId) {
        setStep(3);
      } else if (bookingPrefill.serviceId) {
        setStep(2);
      }
    }
  }, [bookingPrefill, setBookingPrefill]);

  // Derived Values
  const selectedService = services.find(s => s.id === selectedServiceId);
  const selectedBarber = barbers.find(b => b.id === selectedBarberId);

  // Check which timeslots are already booked for the selected barber on the selected date
  const isTimeSlotBooked = (slot: string) => {
    if (!selectedBarberId || !selectedDate) return false;
    return appointments.some(app => 
      app.barberId === selectedBarberId && 
      app.date === selectedDate && 
      app.timeSlot === slot && 
      app.status !== 'cancelled'
    );
  };

  // Bonus Calculations
  const maxBonusAllowed = selectedService ? Math.floor(selectedService.price * 0.5) : 0; // limit discount to 50% max
  const userBonusPoints = currentUser ? currentUser.bonusPoints : 0;
  const appliedBonus = useBonuses ? Math.min(userBonusPoints, maxBonusAllowed) : 0;
  const finalPrice = selectedService ? selectedService.price - appliedBonus : 0;
  const pointsToEarn = Math.round(finalPrice * 0.1);

  // Phone input formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nums = e.target.value.replace(/\D/g, '');
    if (nums.length === 0) {
      setGuestPhone('');
      return;
    }
    
    const isKyrgyz = nums.startsWith('996') || (!nums.startsWith('7') && !nums.startsWith('8') && nums.length > 0);
    
    let formatted = '';
    if (isKyrgyz) {
      let national = nums;
      if (nums.startsWith('996')) {
        national = nums.slice(3);
      }
      if (national.length === 0) formatted = '+996 (';
      else if (national.length <= 3) formatted = `+996 (${national}`;
      else if (national.length <= 6) formatted = `+996 (${national.slice(0, 3)}) ${national.slice(3)}`;
      else formatted = `+996 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 9)}`;
    } else {
      formatted = '+7 (';
      if (nums.length <= 1) formatted += nums;
      else if (nums.length <= 4) formatted += nums.slice(1);
      else if (nums.length <= 7) formatted += `${nums.slice(1, 4)}) ${nums.slice(4)}`;
      else if (nums.length <= 9) formatted += `${nums.slice(1, 4)}) ${nums.slice(4, 7)}-${nums.slice(7)}`;
      else formatted += `${nums.slice(1, 4)}) ${nums.slice(4, 7)}-${nums.slice(7, 9)}-${nums.slice(9, 11)}`;
    }
    setGuestPhone(formatted);
  };

  const handleNextStep = () => {
    setErrorMsg('');
    if (step === 1 && !selectedServiceId) {
      setErrorMsg(language === 'ky' ? 'Сураныч, кызматты тандаңыз.' : language === 'en' ? 'Please select a service.' : 'Пожалуйста, выберите услугу.');
      return;
    }
    if (step === 2 && !selectedBarberId) {
      setErrorMsg(language === 'ky' ? 'Сураныч, мастерди тандаңыз.' : language === 'en' ? 'Please select a barber.' : 'Пожалуйста, выберите мастера.');
      return;
    }
    if (step === 3) {
      if (!selectedDate || !selectedTime) {
        setErrorMsg(language === 'ky' ? 'Сураныч, датаны жана ыңгайлуу убакытты көрсөтүңүз.' : language === 'en' ? 'Please specify date and convenient slot.' : 'Пожалуйста, укажите дату и удобное время.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setErrorMsg('');
    setStep(prev => prev - 1);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    let clientUser = currentUser;

    // Guest Auth Fallback: Auto register or log in behind the scenes
    if (!currentUser) {
      if (!guestName.trim() || guestPhone.length < 18) {
        setErrorMsg(language === 'ky' ? 'Сураныч, байланыш маалыматтарын толтуруңуз: Аты-жөнү жана телефон номери.' : language === 'en' ? 'Please complete your contact info: Name and full phone number.' : 'Пожалуйста, заполните контактные данные: Имя и полный номер телефона.');
        return;
      }
      
      const loginRes = login(guestPhone);
      if (loginRes.success) {
        // Logged in as existing or newly registered guest
        clientUser = useApp().currentUser; // fetch newly updated user reference
      }
    }

    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime) {
      setErrorMsg(language === 'ky' ? 'Ээлөө үчүн маалыматтар жетишсиз.' : language === 'en' ? 'Insufficient booking data.' : 'Недостаточно данных для бронирования.');
      return;
    }

    // Attempt create booking
    const res = createAppointment({
      barberId: selectedBarber.id,
      barberName: selectedBarber.name,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      date: selectedDate,
      timeSlot: selectedTime,
      price: selectedService.price,
      bonusUsed: appliedBonus
    });

    if (res.success) {
      setSuccessBooking(res.appointment);
      setStep(5);
    } else {
      setErrorMsg(language === 'ky' ? 'Жазууну түзүү мүмкүн болгон жок. Кайра аракет кылыңыз.' : language === 'en' ? 'Failed to create booking. Please try again.' : 'Не удалось создать запись. Пожалуйста, попробуйте еще раз.');
    }
  };

  const resetForm = () => {
    setStep(1);
    setSelectedServiceId('');
    setSelectedBarberId('');
    setSelectedTime('');
    setUseBonuses(false);
    setSuccessBooking(null);
  };

  const getStepTitle = () => {
    if (step === 1) return t.stepService;
    if (step === 2) return t.stepBarber;
    if (step === 3) return t.stepDateTime;
    return t.stepConfirm;
  };

  return (
    <section className="bg-transparent py-12 sm:py-20 min-h-[600px]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        
        {/* Step progress bar (steps 1 to 4) */}
        {step < 5 && (
          <div className="mb-10">
            <div className="flex items-center justify-between font-sans text-xs font-semibold text-[#7A7185] uppercase tracking-widest mb-3">
              <span>{language === 'ky' ? 'Кадам' : language === 'en' ? 'Step' : 'Шаг'} {step} {language === 'ky' ? '/ 4' : language === 'en' ? 'of 4' : 'из 4'}</span>
              <span>{getStepTitle()}</span>
            </div>
            <div className="h-1.5 w-full rounded-none bg-[#DDD8E6] overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] transition-all duration-300 ease-out"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}
 
        {/* Global form error */}
        {errorMsg && (
          <div className="mb-6 rounded-none bg-red-500/10 border border-red-500/20 p-3.5 text-sm font-semibold text-red-500">
            {errorMsg}
          </div>
        )}
 
        <div className="rounded-none border border-[#DDD8E6] bg-white/90 backdrop-blur-sm p-6 sm:p-8 shadow-md">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SELECT SERVICE */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="font-serif italic text-lg font-bold text-[#181124] uppercase">{language === 'ky' ? 'Кызматты тандаңыз' : language === 'en' ? 'Select Preferred Service' : 'Выберите желаемую услугу'}</h3>
                  <p className="font-sans text-xs text-[#7A7185]">{language === 'ky' ? 'Каалаган кызматты менюдан тандай аласыз' : language === 'en' ? 'You can choose any item from our services menu' : 'Вы можете выбрать любой пункт из меню нашего барбершопа'}</p>
                </div>
 
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                  {services.map((service) => (
                    <label
                      key={service.id}
                      className={`relative flex items-center justify-between p-4 rounded-none border cursor-pointer transition-all ${
                        selectedServiceId === service.id
                          ? 'border-[#7C3AED] bg-[#7C3AED]/5 shadow-md shadow-[#7C3AED]/5'
                          : 'border-[#DDD8E6] bg-white hover:border-[#7C3AED]/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="booking-service"
                        checked={selectedServiceId === service.id}
                        onChange={() => setSelectedServiceId(service.id)}
                        className="sr-only"
                      />
                      <div className="flex-1 pr-4">
                        <span className="block font-serif italic text-sm font-bold text-[#181124]">{service.name}</span>
                        <span className="block font-sans text-xs text-[#5A5266] mt-1 line-clamp-1">{service.description}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#7A7185] mt-1.5 font-bold">
                          <Clock className="h-3 w-3 text-[#7C3AED]" />
                          {service.duration} {t.durationMin}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-base font-bold text-[#7C3AED]">{service.price} {t.currency}</span>
                      </div>
                    </label>
                  ))}
                </div>
 
                <div className="pt-4 flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 rounded-none bg-[#7C3AED] px-6 py-2.5 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                  >
                    {language === 'ky' ? 'Андан ары' : language === 'en' ? 'Next' : 'Далее'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
 
            {/* STEP 2: SELECT BARBER */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="font-serif italic text-lg font-bold text-[#181124] uppercase">{language === 'ky' ? 'Мастерди тандаңыз' : language === 'en' ? 'Select Barber' : 'Выберите мастера'}</h3>
                  <p className="font-sans text-xs text-[#7A7185]">{language === 'ky' ? 'Бүгүнкү кызматты ким менен өткөрүүнү каалайсыз?' : language === 'en' ? 'With whom would you like to have your style appointment?' : 'С кем вы хотите провести сегодняшнюю стрижку?'}</p>
                </div>
 
                <div className="space-y-4">
                  {barbers.map((barber) => (
                    <label
                      key={barber.id}
                      className={`flex items-start gap-4 p-4 rounded-none border cursor-pointer transition-all ${
                        selectedBarberId === barber.id
                          ? 'border-[#7C3AED] bg-[#7C3AED]/5 shadow-md shadow-[#7C3AED]/5'
                          : 'border-[#DDD8E6] bg-white hover:border-[#7C3AED]/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="booking-barber"
                        checked={selectedBarberId === barber.id}
                        onChange={() => setSelectedBarberId(barber.id)}
                        className="sr-only"
                      />
                      <img
                        src={barber.avatar}
                        alt={barber.name}
                        className="h-16 w-16 rounded-none object-cover border border-[#DDD8E6]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <strong className="font-serif italic text-sm font-bold text-[#181124]">{barber.name}</strong>
                          <span className="font-mono text-xs text-[#7C3AED] font-semibold">★ {barber.rating}</span>
                        </div>
                        <p className="font-mono text-[10px] text-[#7A7185] font-bold uppercase mt-0.5">{barber.specialty}</p>
                        <p className="font-sans text-xs text-[#5A5266] mt-1 line-clamp-2 leading-relaxed">{barber.bio}</p>
                      </div>
                    </label>
                  ))}
                </div>
 
                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 rounded-none border border-[#DDD8E6] px-5 py-2.5 font-sans text-xs uppercase tracking-wider font-bold text-[#5A5266] hover:text-[#181124] hover:border-[#7C3AED]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {language === 'ky' ? 'Артка' : language === 'en' ? 'Back' : 'Назад'}
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 rounded-none bg-[#7C3AED] px-6 py-2.5 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                  >
                    {language === 'ky' ? 'Андан ары' : language === 'en' ? 'Next' : 'Далее'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
 
            {/* STEP 3: DATE & TIME */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="font-serif italic text-lg font-bold text-[#181124] uppercase">{t.selectDate} & {t.selectTime}</h3>
                  <p className="font-sans text-xs text-[#7A7185]">{t.bookingBarber} <strong className="text-[#7C3AED]">{selectedBarber?.name}</strong></p>
                </div>
 
                {/* 7-day rolling calendar horizontal strip */}
                <div className="space-y-2">
                  <span className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-2">{t.selectDate}</span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {dateOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => { setSelectedDate(opt.value); setSelectedTime(''); }}
                        className={`rounded-none p-2.5 flex flex-col items-center justify-center border transition-all ${
                          selectedDate === opt.value
                            ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-[#7C3AED] font-bold'
                            : 'border-[#DDD8E6] bg-white text-[#5A5266] hover:border-[#7C3AED]/30 hover:text-[#181124]'
                        }`}
                      >
                        <span className="font-sans text-[10px] font-bold uppercase block mb-1">{opt.dayName}</span>
                        <span className="font-mono text-sm font-extrabold block">{opt.label.split(' ')[0]}</span>
                        <span className="font-sans text-[9px] text-[#7A7185] block uppercase">{opt.label.split(' ')[1]}</span>
                      </button>
                    ))}
                  </div>
                </div>
 
                {/* Timeslots selection */}
                <div className="space-y-2">
                  <span className="block font-sans text-xs font-semibold text-[#5A5266] uppercase tracking-wider mb-2">{t.selectTime}</span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const booked = isTimeSlotBooked(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={booked}
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-none py-2 font-mono text-xs font-bold border transition-all ${
                            booked
                              ? 'bg-[#F5F3F7] border-[#DDD8E6] text-[#A8A2B2] cursor-not-allowed line-through'
                              : selectedTime === slot
                                ? 'bg-[#7C3AED] border-[#7C3AED] text-white font-bold'
                                : 'bg-white border-[#DDD8E6] text-[#181124] hover:border-[#7C3AED] hover:text-[#7C3AED]'
                          }`}
                        >
                          {slot}
                          {booked && <span className="block text-[8px] font-sans text-[#7A7185] font-bold uppercase tracking-widest mt-0.5">{language === 'ky' ? 'бош эмес' : language === 'en' ? 'busy' : 'занят'}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
 
                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 rounded-none border border-[#DDD8E6] px-5 py-2.5 font-sans text-xs uppercase tracking-wider font-bold text-[#5A5266] hover:text-[#181124]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {language === 'ky' ? 'Артка' : language === 'en' ? 'Back' : 'Назад'}
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 rounded-none bg-[#7C3AED] px-6 py-2.5 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                  >
                    {language === 'ky' ? 'Андан ары' : language === 'en' ? 'Next' : 'Далее'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
 
            {/* STEP 4: AUTHENTICATION AND CONFIRMATION */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="font-serif italic text-lg font-bold text-[#181124] uppercase">{t.stepConfirm}</h3>
                  <p className="font-sans text-xs text-[#7A7185]">{language === 'ky' ? 'Маалыматты текшерип, жазылууну бүтүрүңүз' : language === 'en' ? 'Verify your info and finish booking' : 'Проверьте данные и завершите бронирование'}</p>
                </div>
 
                {/* Brief Summary Receipt */}
                <div className="rounded-none border border-[#DDD8E6] bg-[#FAF9FC] p-4 space-y-3 font-sans text-sm">
                  <div className="flex justify-between pb-2 border-b border-[#DDD8E6]">
                    <span className="text-[#7A7185]">{t.selectedService}</span>
                    <strong className="text-[#181124]">{selectedService?.name}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#DDD8E6]">
                    <span className="text-[#7A7185]">{t.selectedBarber}</span>
                    <strong className="text-[#181124]">{selectedBarber?.name}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#DDD8E6]">
                    <span className="text-[#7A7185]">{language === 'ky' ? 'Дата жана убактысы:' : language === 'en' ? 'Date & Time:' : 'Дата и время:'}</span>
                    <strong className="text-[#7C3AED]">
                      {selectedDate} {language === 'ky' ? 'күнү саат' : language === 'en' ? 'at' : 'в'} {selectedTime}
                    </strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#DDD8E6]">
                    <span className="text-[#7A7185]">{language === 'ky' ? 'Узактыгы:' : language === 'en' ? 'Duration:' : 'Продолжительность:'}</span>
                    <strong className="text-[#5A5266]">{selectedService?.duration} {t.durationMin}</strong>
                  </div>
                </div>
 
                {/* Auth Check and inputs if user is not logged in */}
                {!currentUser ? (
                  <div className="rounded-none border border-[#DDD8E6] bg-white p-4 space-y-4 shadow-sm">
                    <h4 className="font-serif italic text-xs font-bold uppercase tracking-wider text-[#7C3AED] flex items-center gap-1">
                      <UserIcon className="h-3.5 w-3.5" />
                      {language === 'ky' ? 'Кардардын байланыш маалыматтары' : language === 'en' ? 'Client Contact Details' : 'Контактные данные клиента'}
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-sans text-[10px] font-semibold text-[#5A5266] uppercase mb-1">{t.clientNameLabel}</label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'ky' ? 'Асан' : language === 'en' ? 'John' : 'Иван'}
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full rounded-none border border-[#DDD8E6] bg-white py-2 px-3 font-sans text-xs text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-semibold text-[#5A5266] uppercase mb-1">{t.clientPhoneLabel}</label>
                        <input
                          type="text"
                          required
                          placeholder="+996 (___) ___-___"
                          value={guestPhone}
                          onChange={handlePhoneChange}
                          className="w-full rounded-none border border-[#DDD8E6] bg-white py-2 px-3 font-sans text-xs text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                        />
                      </div>
                    </div>
                    <p className="font-sans text-[10px] text-[#7A7185] leading-normal">
                      {t.prefillHint}
                    </p>
                  </div>
                ) : (
                  /* Bonus utilization engine */
                  <div className="rounded-none border border-[#DDD8E6] bg-white p-4 space-y-3 shadow-sm">
                    <h4 className="font-serif italic text-xs font-bold uppercase tracking-wider text-[#7C3AED] flex items-center gap-1">
                      <Award className="h-3.5 w-3.5" />
                      {t.bonusDeduction}
                    </h4>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5A5266]">{t.bonusAvailable}</span>
                      <strong className="font-mono text-[#7C3AED]">{userBonusPoints} {t.bonusPointsUnit.toUpperCase()[0]}</strong>
                    </div>
 
                    {userBonusPoints > 0 ? (
                      <div className="space-y-2">
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={useBonuses}
                            onChange={(e) => setUseBonuses(e.target.checked)}
                            className="rounded-none border-[#DDD8E6] bg-white text-[#7C3AED] focus:ring-[#7C3AED] h-4 w-4"
                          />
                          <span className="font-sans text-xs font-semibold text-[#181124]">
                            {t.bonusCheckboxText} (max. {maxBonusAllowed} {t.bonusPointsUnit.toUpperCase()[0]})
                          </span>
                        </label>
                        {useBonuses && (
                          <div className="rounded-none bg-[#FAF9FC] p-2 border border-[#DDD8E6] flex items-center justify-between font-mono text-xs text-[#7C3AED] font-bold">
                            <span>{t.bonusDeducted}</span>
                            <span>-{appliedBonus} Б ({language === 'ky' ? 'Арзандатуу' : language === 'en' ? 'Discount' : 'Скидка'} {appliedBonus} {t.currency})</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="font-sans text-[11px] text-[#7A7185] leading-normal">
                        {t.clubDesc}
                      </p>
                    )}
                  </div>
                )}
 
                {/* Final Checkout Totals */}
                <div className="rounded-none border border-[#DDD8E6] bg-[#FAF9FC] p-4 space-y-2.5">
                  {appliedBonus > 0 && (
                    <div className="flex justify-between font-sans text-xs text-[#5A5266]">
                      <span>{t.bonusDeducted}</span>
                      <span className="font-mono text-red-500">-{appliedBonus} {t.currency}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-sans text-sm font-bold border-b border-[#DDD8E6] pb-2">
                    <span className="text-[#5A5266]">{t.totalToPay}</span>
                    <span className="font-mono text-lg text-[#7C3AED]">{finalPrice} {t.currency}</span>
                  </div>
                  <div className="flex justify-between font-sans text-[11px] text-[#7A7185]">
                    <span className="flex items-center gap-1">
                      {t.welcomeBonusEarned}
                      <HelpCircle className="h-3 w-3" title="10% cashback" />
                    </span>
                    <strong className="font-mono text-emerald-600">+{pointsToEarn} Б</strong>
                  </div>
                </div>
 
                {/* Navigation and Book action */}
                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 rounded-none border border-[#DDD8E6] px-5 py-2.5 font-sans text-xs uppercase tracking-wider font-bold text-[#5A5266] hover:text-[#181124]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {language === 'ky' ? 'Артка' : language === 'en' ? 'Back' : 'Назад'}
                  </button>
                  <button
                    onClick={handleSubmitBooking}
                    className="flex items-center gap-1.5 rounded-none bg-[#7C3AED] px-8 py-3 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                  >
                    {t.finalBookBtn} • {finalPrice} {t.currency}
                  </button>
                </div>
              </motion.div>
            )}
 
            {/* STEP 5: SUCCESS CONFIRMATION SCREEN */}
            {step === 5 && successBooking && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-none bg-emerald-50 text-emerald-600 mx-auto border border-emerald-200">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
 
                <div className="space-y-2">
                  <h3 className="font-serif italic text-2xl font-extrabold text-[#181124] uppercase tracking-tight">{t.successBooking}</h3>
                  <p className="font-sans text-sm text-[#5A5266] max-w-md mx-auto">
                    {t.successBookingDesc}
                  </p>
                </div>
 
                {/* Complete Ticket receipt */}
                <div className="max-w-md mx-auto rounded-none border border-[#DDD8E6] bg-[#FAF9FC] p-5 space-y-3.5 text-left font-sans text-sm shadow-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-[#DDD8E6] text-xs font-mono text-[#7A7185] uppercase">
                    <span>{t.bookingId} {successBooking.id.split('_')[1] || successBooking.id}</span>
                    <span className="text-emerald-600 font-bold">{language === 'ky' ? 'ырасталды' : language === 'en' ? 'confirmed' : 'подтверждена'}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[10px] text-[#7A7185] uppercase">{language === 'ky' ? 'Кызмат' : language === 'en' ? 'Service' : 'Услуга'}</span>
                      <strong className="text-[#181124] block truncate">{successBooking.serviceName}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#7A7185] uppercase">{language === 'ky' ? 'Мастер' : language === 'en' ? 'Barber' : 'Мастер'}</span>
                      <strong className="text-[#181124] block truncate">{successBooking.barberName}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#7A7185] uppercase">{t.bookingDate} & {t.bookingTime}</span>
                      <strong className="text-[#7C3AED] block">{successBooking.date} {language === 'ky' ? 'күнү саат' : language === 'en' ? 'at' : 'в'} {successBooking.timeSlot}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#7A7185] uppercase">{t.totalToPay}</span>
                      <strong className="text-[#181124] block font-mono">{successBooking.price - (successBooking.bonusUsed || 0)} {t.currency}</strong>
                    </div>
                  </div>
                  {successBooking.bonusUsed ? (
                    <p className="font-sans text-[11px] text-[#5A5266]">
                      {t.bonusDeducted} <strong className="text-red-500">{successBooking.bonusUsed} Б</strong>
                    </p>
                  ) : null}
                  <div className="pt-2 border-t border-[#DDD8E6] flex items-center gap-1.5 text-[10px] text-[#7A7185] leading-normal">
                    <ShieldCheck className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <span>{language === 'ky' ? 'Текшерүү маалыматы көрсөтүлгөн уюлдук номерге жөнөтүлдү:' : language === 'en' ? 'Notification with booking info was sent to:' : 'СМС-уведомление отправлено на номер'} {successBooking.clientPhone}</span>
                  </div>
                </div>
 
                <div className="flex justify-center gap-3 pt-4">
                  <button
                    onClick={() => setActiveTab('cabinet')}
                    className="rounded-none bg-white border border-[#DDD8E6] text-[#5A5266] hover:border-[#7C3AED] hover:text-[#181124] px-6 py-2.5 font-sans text-xs uppercase tracking-wider font-bold transition-all shadow-sm"
                  >
                    {t.cabinetLink}
                  </button>
                  <button
                    onClick={resetForm}
                    className="rounded-none bg-[#7C3AED] px-6 py-2.5 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9] transition-all shadow"
                  >
                    {t.backToHome}
                  </button>
                </div>
              </motion.div>
            )}
 
          </AnimatePresence>
 
        </div>
      </div>
    </section>
  );
}
