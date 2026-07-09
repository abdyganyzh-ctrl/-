import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, User as UserIcon, Phone, Mail, Award, Clock, Star, Heart, Edit3, MessageSquarePlus, MessageSquare, Check, X } from 'lucide-react';
import { Appointment } from '../types';
import { TRANSLATIONS } from '../translations';

export default function ClientDashboard() {
  const { currentUser, appointments, cancelAppointment, submitReview, register, language } = useApp();
  const t = TRANSLATIONS[language];
  
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');
  
  // Reviewing states
  const [reviewingAppId, setReviewingAppId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>('');

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center bg-white/90 backdrop-blur-sm my-12 border border-[#DDD8E6]">
        <UserIcon className="h-12 w-12 text-[#7A7185] mx-auto mb-4" />
        <h3 className="font-serif italic text-xl font-bold text-[#181124]">{language === 'ky' ? 'Жеке кабинет жабык' : language === 'en' ? 'Personal profile hidden' : 'Личный кабинет скрыт'}</h3>
        <p className="font-sans text-sm text-[#7A7185] mt-2 mb-6">
          {language === 'ky' 
            ? 'Жазылуулардын тарыхын жана арзандатууларды көрүү үчүн профилиңизге кириңиз же катталыңыз.' 
            : language === 'en' 
              ? 'Please log into your profile or register to access booking history and bonus discounts.' 
              : 'Пожалуйста, войдите в свой профиль или зарегистрируйтесь, чтобы получить доступ к истории записей и скидкам.'}
        </p>
      </div>
    );
  }

  // Filter appointments for the current logged in user
  const myAppointments = appointments.filter(app => app.clientId === currentUser.id);
  const upcomingAppointments = myAppointments.filter(app => app.status === 'confirmed' || app.status === 'pending');
  const pastAppointments = myAppointments.filter(app => app.status === 'completed' || app.status === 'cancelled');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    
    currentUser.name = editName;
    currentUser.email = editEmail;
    
    // Save to trigger useEffect syncing in Context
    setIsEditingProfile(false);
  };

  const handleOpenReview = (appId: string) => {
    setReviewingAppId(appId);
    setReviewRating(5);
    setReviewText('');
  };

  const handleSendReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingAppId) return;
    submitReview(reviewingAppId, reviewRating, reviewText);
    setReviewingAppId(null);
  };

  // Determine loyalty level (Gradients are gorgeous purple & violet shades)
  const points = currentUser.bonusPoints;
  
  const getTierLabel = () => {
    if (points >= 1000) return t.platinumVIP;
    if (points >= 500) return t.goldVIP;
    if (points >= 200) return t.silverVIP;
    return t.bronzeVIP;
  };

  const tier = getTierLabel();
  const tierColor = points >= 1000 
    ? 'from-[#C084FC] via-[#A855F7] to-[#7E22CE] text-white' 
    : points >= 500 
      ? 'from-[#D8B4FE] via-[#A855F7] to-[#6B21A8] text-white' 
      : points >= 200 
        ? 'from-[#7C3AED] to-[#5B21B6] text-white' 
        : 'from-[#6D28D9] to-[#4C1D95] text-white';

  return (
    <section className="bg-transparent py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Loyalty Card and Profile Summary */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Interactive VIP Card */}
            <div className={`relative overflow-hidden rounded-none bg-gradient-to-br ${tierColor} p-6 shadow-2xl h-56 flex flex-col justify-between transition-transform duration-300 hover:scale-[1.02] hover:shadow-[#7C3AED]/5`}>
              
              {/* Background watermark pattern */}
              <div className="absolute inset-0 opacity-10 font-mono text-[100px] font-bold -right-10 -bottom-10 pointer-events-none select-none">
                VIP
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-widest font-extrabold opacity-75">
                    {t.loyaltyCard}
                  </h4>
                  <p className="font-serif italic text-lg font-black tracking-wider uppercase mt-1">
                    {tier}
                  </p>
                </div>
                {/* Microchip */}
                <div className="h-8 w-11 rounded-none bg-amber-400/80 border border-amber-300/40 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-1.5 border border-amber-500/50 opacity-40 rounded-none" />
                </div>
              </div>

              <div>
                <p className="font-mono text-xs opacity-60 tracking-widest uppercase">{t.loyaltyPoints}</p>
                <p className="font-mono text-3xl font-black mt-1">
                  {currentUser.bonusPoints} <span className="text-sm font-sans font-medium">{t.bonusPointsUnit}</span>
                </p>
              </div>

              <div className="flex justify-between items-end border-t border-white/10 pt-3">
                <div>
                  <span className="block text-[8px] uppercase opacity-50">{language === 'ky' ? 'Ээси' : language === 'en' ? 'Holder' : 'Держатель'}</span>
                  <span className="font-sans text-xs font-bold uppercase tracking-wider">{currentUser.name}</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase opacity-50 text-right">{language === 'ky' ? 'Кардардын коду' : language === 'en' ? 'Client ID' : 'Код клиента'}</span>
                  <span className="font-mono text-xs font-bold tracking-widest">{currentUser.id.slice(-6).toUpperCase()}</span>
                </div>
              </div>
            </div>

            {/* Profile Detail Block */}
            <div className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-sm font-bold text-[#181124] uppercase tracking-wider">{t.cabinet}</h3>
                <button
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="text-[#7A7185] hover:text-[#7C3AED]"
                  id="edit-profile-toggle"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-3">
                  <div>
                    <label className="block font-sans text-[10px] text-[#5A5266] uppercase mb-1">{t.fullName}</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full rounded-none border border-[#DDD8E6] bg-white py-1.5 px-3 font-sans text-xs text-[#181124] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] text-[#5A5266] uppercase mb-1">{t.emailAddress}</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full rounded-none border border-[#DDD8E6] bg-white py-1.5 px-3 font-sans text-xs text-[#181124] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 rounded-none bg-[#7C3AED] py-1.5 font-sans text-xs uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                    >
                      {t.saveChanges}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="rounded-none border border-[#DDD8E6] px-3 py-1.5 font-sans text-xs uppercase tracking-wider font-bold text-[#5A5266] hover:text-[#181124]"
                    >
                      {language === 'ky' ? 'Жокко чыгаруу' : language === 'en' ? 'Cancel' : 'Отмена'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3 font-sans text-xs text-[#5A5266]">
                  <div className="flex items-center gap-2.5">
                    <UserIcon className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <span className="text-[#181124] font-bold">{currentUser.name}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <span>{currentUser.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <span>{currentUser.email || (language === 'ky' ? 'Почта көрсөтүлгөн эмес' : language === 'en' ? 'No email specified' : 'Почта не указана')}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <span>{language === 'ky' ? 'Клубдун мүчөсү:' : language === 'en' ? 'Club member since:' : 'Участник клуба с'} {currentUser.createdAt}</span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Appointments Lists */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Upcoming Section */}
            <div className="space-y-4">
              <h3 className="font-serif italic text-base font-extrabold text-[#181124] uppercase tracking-wide flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-none bg-[#7C3AED]" />
                {t.upcomingVisits} ({upcomingAppointments.length})
              </h3>

              <div className="space-y-4">
                {upcomingAppointments.map((app) => (
                  <div 
                    key={app.id}
                    className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-none bg-[#7C3AED]/10 px-2 py-0.5 font-mono text-[9px] font-bold text-[#7C3AED] uppercase border border-[#7C3AED]/20">
                          {app.status === 'confirmed' ? t.statusConfirmed : (language === 'ky' ? 'Күтүүдө' : language === 'en' ? 'Pending' : 'Ожидает')}
                        </span>
                        <span className="font-mono text-xs text-[#7A7185]">{language === 'ky' ? 'Жазылуу №' : language === 'en' ? 'Booking #' : 'Запись #'}{app.id.split('_')[1] || app.id}</span>
                      </div>
                      
                      <h4 className="font-serif italic text-base font-bold text-[#181124]">{app.serviceName}</h4>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-xs text-[#5A5266]">
                        <span className="flex items-center gap-1 font-bold text-[#7C3AED]">
                          <Calendar className="h-3.5 w-3.5 text-[#7C3AED]" />
                          {app.date} {language === 'ky' ? 'күнү саат' : language === 'en' ? 'at' : 'в'} {app.timeSlot}
                        </span>
                        <span>•</span>
                        <span>{language === 'ky' ? 'Уста:' : language === 'en' ? 'Barber:' : 'Барбер:'} <strong className="text-[#181124]">{app.barberName}</strong></span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 border-t sm:border-t-0 border-[#DDD8E6] pt-3 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <span className="block font-sans text-[10px] text-[#7A7185] uppercase">{language === 'ky' ? 'Салондо төлөө' : language === 'en' ? 'Pay at shop' : 'Оплата на месте'}</span>
                        <span className="font-mono text-base font-bold text-[#7C3AED]">{app.price - (app.bonusUsed || 0)} {t.currency}</span>
                      </div>
                      <button
                        onClick={() => {
                          const confMsg = language === 'ky' 
                            ? 'Бул жазылууну жокко чыгарууну каалайсызбы?' 
                            : language === 'en' 
                              ? 'Are you sure you want to cancel this booking?' 
                              : 'Вы уверены, что хотите отменить эту запись?';
                          if (window.confirm(confMsg)) {
                            cancelAppointment(app.id);
                          }
                        }}
                        className="rounded-none border border-red-200 bg-red-50/50 hover:bg-red-600 px-3 py-1.5 font-sans text-xs font-bold text-red-600 hover:text-white transition-colors"
                      >
                        {t.cancelBookingBtn}
                      </button>
                    </div>
                  </div>
                ))}

                {upcomingAppointments.length === 0 && (
                  <div className="rounded-none border border-dashed border-[#DDD8E6] bg-white/50 backdrop-blur-sm p-8 text-center">
                    <p className="font-sans text-xs text-[#7A7185]">{t.noUpcomingVisits}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Past History Section */}
            <div className="space-y-4">
              <h3 className="font-serif italic text-base font-extrabold text-[#7A7185] uppercase tracking-wide">
                {t.pastVisits}
              </h3>

              <div className="space-y-4">
                {pastAppointments.map((app) => (
                  <div 
                    key={app.id}
                    className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-5 space-y-4 shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`rounded-none px-2 py-0.5 font-mono text-[9px] font-bold uppercase border ${
                            app.status === 'completed' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                              : 'bg-[#FAF9FC] text-[#7A7185] border-[#DDD8E6]'
                          }`}>
                            {app.status === 'completed' ? t.statusCompleted : t.statusCancelled}
                          </span>
                          <span className="font-mono text-xs text-[#7A7185]">{app.date}</span>
                        </div>
                        <h4 className="font-serif italic text-sm font-bold text-[#181124] mt-1">{app.serviceName}</h4>
                        <p className="font-sans text-xs text-[#7A7185] mt-0.5">{language === 'ky' ? 'Уста:' : language === 'en' ? 'Barber:' : 'Мастер:'} {app.barberName}</p>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <span className="font-mono text-sm font-bold text-[#181124]">{app.price - (app.bonusUsed || 0)} {t.currency}</span>
                        {app.status === 'completed' && app.bonusEarned && (
                          <span className="block font-mono text-[10px] text-emerald-600">+{app.bonusEarned} {t.bonusPointsUnit}</span>
                        )}
                      </div>
                    </div>

                    {/* Review rendering section */}
                    {app.status === 'completed' && (
                      <div className="border-t border-[#DDD8E6] pt-3">
                        {app.review ? (
                          <div className="bg-[#FAF9FC] rounded-none border border-[#DDD8E6] p-3 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-sans text-[10px] text-[#7A7185] uppercase">{language === 'ky' ? 'Сиздин бааңыз' : language === 'en' ? 'Your Rating' : 'Ваша оценка'}</span>
                              <div className="flex items-center gap-0.5 text-purple-600">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-3 w-3 ${i < app.review!.rating ? 'fill-purple-600 text-purple-600' : 'text-[#DDD8E6]'}`} 
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="font-sans text-xs text-[#5A5266] italic">«{app.review.text}»</p>
                          </div>
                        ) : (
                          reviewingAppId === app.id ? (
                             <form onSubmit={handleSendReview} className="bg-[#FAF9FC] rounded-none border border-[#DDD8E6] p-4 space-y-3">
                              <div className="flex items-center justify-between">
                                <label className="font-sans text-xs font-semibold text-[#5A5266] uppercase">{t.reviewRating}</label>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => setReviewRating(star)}
                                      className="text-[#7C3AED] hover:scale-110 transition-transform"
                                    >
                                      <Star className={`h-5 w-5 ${star <= reviewRating ? 'fill-[#7C3AED] text-[#7C3AED]' : 'text-[#DDD8E6]'}`} />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <textarea
                                required
                                rows={2}
                                placeholder={t.reviewPlaceholder}
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                                className="w-full rounded-none border border-[#DDD8E6] bg-white py-2 px-3 font-sans text-xs text-[#181124] placeholder-[#A8A2B2] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                              />

                              <div className="flex justify-end gap-2">
                                <button
                                  type="submit"
                                  className="rounded-none bg-[#7C3AED] px-3 py-1.5 font-sans text-[10px] uppercase tracking-wider font-extrabold text-white hover:bg-[#6D28D9]"
                                >
                                  {t.submitReviewBtn}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setReviewingAppId(null)}
                                  className="rounded-none border border-[#DDD8E6] px-3 py-1.5 font-sans text-[10px] uppercase tracking-wider font-bold text-[#5A5266] hover:text-[#181124]"
                                >
                                  {language === 'ky' ? 'Жокко чыгаруу' : language === 'en' ? 'Cancel' : 'Отмена'}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <button
                              onClick={() => handleOpenReview(app.id)}
                              className="inline-flex items-center gap-1.5 text-xs text-[#7C3AED] hover:text-[#6D28D9] font-bold transition-colors"
                            >
                              <MessageSquarePlus className="h-4 w-4" />
                              {t.writeReview}
                            </button>
                          )
                        )}
                      </div>
                    )}

                  </div>
                ))}

                {pastAppointments.length === 0 && (
                  <div className="rounded-none border border-[#DDD8E6] p-8 text-center text-[#7A7185] font-sans text-xs bg-white/95 backdrop-blur-sm">
                    {t.noPastVisits}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

