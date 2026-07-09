import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, User as UserIcon, Phone, Clock, DollarSign, CheckCircle2, XCircle, Users, Award, ShieldAlert } from 'lucide-react';
import { Appointment } from '../types';
import { TRANSLATIONS } from '../translations';

export default function BarberDashboard() {
  const { appointments, updateAppointmentStatus, barbers, currentUser, language } = useApp();
  const t = TRANSLATIONS[language];
  
  // By default, if currentUser is a Barber, focus on their ID, otherwise select "all" or Alexander (b1)
  const defaultBarberSelect = currentUser?.role === 'barber' ? currentUser.id : 'all';
  const [selectedBarberId, setSelectedBarberId] = useState<string>(defaultBarberSelect);
  const [selectedDate, setSelectedDate] = useState<string>('2026-07-06'); // Match our mock today's date

  // Filter appointments
  const filteredAppointments = appointments.filter(app => {
    const matchesBarber = selectedBarberId === 'all' || app.barberId === selectedBarberId;
    const matchesDate = !selectedDate || app.date === selectedDate;
    return matchesBarber && matchesDate;
  });

  // Calculate statistics for the selected Barber across ALL dates
  const statsAppointments = appointments.filter(app => selectedBarberId === 'all' || app.barberId === selectedBarberId);
  
  const totalBookings = statsAppointments.length;
  const completedBookings = statsAppointments.filter(app => app.status === 'completed').length;
  const activeBookings = statsAppointments.filter(app => app.status === 'confirmed').length;
  
  const totalRevenue = statsAppointments
    .filter(app => app.status === 'completed')
    .reduce((sum, app) => sum + (app.price - (app.bonusUsed || 0)), 0);

  return (
    <section className="bg-transparent py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DDD8E6] pb-6 bg-white/90 backdrop-blur-sm p-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-none bg-[#7C3AED]/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] border border-[#7C3AED]/20">
              <ShieldAlert className="h-3.5 w-3.5" />
              {language === 'ky' ? 'Иштөө расписаниеси' : language === 'en' ? 'Schedule Control Panel' : 'Панель управления расписанием'}
            </div>
            <h2 className="font-serif italic text-2xl font-extrabold tracking-tight text-[#181124] uppercase mt-2">
              {t.dashboardTitle}
            </h2>
            <p className="font-sans text-xs text-[#7A7185]">{t.dashboardSub}</p>
          </div>

          {/* Barber Selection & Date Filter toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="block font-sans text-[10px] text-[#7A7185] uppercase mb-1">{t.filterByBarber}</label>
              <select
                value={selectedBarberId}
                onChange={(e) => setSelectedBarberId(e.target.value)}
                className="rounded-none border border-[#DDD8E6] bg-white px-3 py-1.5 font-sans text-xs text-[#181124] focus:border-[#7C3AED] focus:outline-none"
              >
                <option value="all">{t.allBarbers}</option>
                {barbers.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-sans text-[10px] text-[#7A7185] uppercase mb-1">{language === 'ky' ? 'Күнү' : language === 'en' ? 'Schedule Date' : 'Дата расписания'}</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-none border border-[#DDD8E6] bg-white px-3 py-1 font-sans text-xs text-[#181124] focus:border-[#7C3AED] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* STATS BENTO GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-4 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#7A7185]">
              <span className="font-sans text-xs">{t.statRevenue}</span>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-mono text-2xl font-extrabold text-[#181124]">
              {totalRevenue} {t.currency}
            </p>
            <span className="block font-sans text-[8px] text-[#7A7185] uppercase tracking-wider">{language === 'ky' ? 'Аяктаган кызматтар үчүн' : language === 'en' ? 'Revenue from completed appointments' : 'Фактически оплачено клиентами'}</span>
          </div>

          <div className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-4 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#7A7185]">
              <span className="font-sans text-xs">{t.statBookings}</span>
              <Users className="h-4 w-4 text-[#7C3AED]" />
            </div>
            <p className="font-mono text-2xl font-extrabold text-[#181124]">{totalBookings}</p>
            <span className="block font-sans text-[8px] text-[#7A7185] uppercase tracking-wider">{language === 'ky' ? 'Системадагы бардык жазылуулар' : language === 'en' ? 'All-time system bookings' : 'За всю историю системы'}</span>
          </div>

          <div className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-4 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#7A7185]">
              <span className="font-sans text-xs">{t.statActive}</span>
              <Clock className="h-4 w-4 text-[#7C3AED]" />
            </div>
            <p className="font-mono text-2xl font-extrabold text-[#7C3AED]">{activeBookings}</p>
            <span className="block font-sans text-[8px] text-[#7A7185] uppercase tracking-wider">{language === 'ky' ? 'Тейлөөнү күтүп жаткандар' : language === 'en' ? 'Pending service' : 'Ожидают обслуживания'}</span>
          </div>

          <div className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-4 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#7A7185]">
              <span className="font-sans text-xs">{t.statCompleted}</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-mono text-2xl font-extrabold text-emerald-600">{completedBookings}</p>
            <span className="block font-sans text-[8px] text-[#7A7185] uppercase tracking-wider">{language === 'ky' ? 'Ийгиликтүү тейленди' : language === 'en' ? 'Successfully served guests' : 'Успешно обслужено гостей'}</span>
          </div>
        </div>

        {/* APPOINTMENTS CALENDAR LIST */}
        <div className="space-y-4">
          <h3 className="font-serif italic text-sm font-bold uppercase tracking-wider text-[#5A5266] bg-white/50 backdrop-blur-sm py-1.5 px-3 inline-block">
            {language === 'ky' ? 'Жазылуулар:' : language === 'en' ? 'Appointments for:' : 'Записи на'} {selectedDate || (language === 'ky' ? 'Бардык күндөр' : language === 'en' ? 'All dates' : 'Все даты')} ({filteredAppointments.length})
          </h3>

          <div className="space-y-3">
            {filteredAppointments.map((app) => (
              <div 
                key={app.id}
                className="rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-[#7C3AED]/40 shadow-sm"
              >
                {/* Time & Client details */}
                <div className="flex items-start gap-4">
                  {/* Time slot square badge */}
                  <div className="rounded-none bg-[#7C3AED] text-white px-3 py-2.5 font-mono text-sm font-extrabold text-center min-w-[70px] shadow-md shadow-[#7C3AED]/10">
                    {app.timeSlot}
                    <span className="block text-[8px] font-sans font-bold uppercase mt-0.5">{app.date.split('-').slice(1).reverse().join('/')}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <strong className="font-sans text-base text-[#181124]">{app.clientName}</strong>
                      <span className={`rounded-none px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider border ${
                        app.status === 'completed' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : app.status === 'cancelled'
                            ? 'bg-[#FAF9FC] text-[#7A7185] border-[#DDD8E6]'
                            : 'bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20'
                      }`}>
                        {app.status === 'completed' ? (language === 'ky' ? 'Аяктады' : language === 'en' ? 'Completed' : 'Выполнен') : app.status === 'cancelled' ? t.statusCancelled : (language === 'ky' ? 'Активдүү' : language === 'en' ? 'Active' : 'Активен')}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-[#5A5266]">
                      {language === 'ky' ? 'Кызмат:' : language === 'en' ? 'Service:' : 'Услуга:'} <strong className="text-[#181124]">{app.serviceName}</strong>
                    </p>
                    <p className="font-sans text-[11px] text-[#7A7185]">
                      {language === 'ky' ? 'Барбер:' : language === 'en' ? 'Barber:' : 'Барбер:'} <span className="text-[#181124] font-semibold">{app.barberName}</span>
                    </p>
                    
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#7A7185] pt-1">
                      <Phone className="h-3.5 w-3.5 text-[#7C3AED]" />
                      <span>{app.clientPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Right hand financials & core status updates */}
                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-[#DDD8E6] shrink-0">
                  <div className="text-left md:text-right">
                    <span className="block font-sans text-[10px] text-[#7A7185] uppercase">{language === 'ky' ? 'Төлөм' : language === 'en' ? 'Payment' : 'Оплата'}</span>
                    <strong className="font-mono text-base text-[#181124]">{app.price - (app.bonusUsed || 0)} {t.currency}</strong>
                    {app.bonusUsed ? (
                      <span className="block font-sans text-[9px] text-[#7A7185]">{language === 'ky' ? 'Бонустук арзандатуу:' : language === 'en' ? 'Bonus discount:' : 'Скидка бонусами:'} -{app.bonusUsed} {t.currency}</span>
                    ) : null}
                  </div>

                  {app.status === 'confirmed' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateAppointmentStatus(app.id, 'completed')}
                        className="flex items-center gap-1 rounded-none bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 font-sans text-[10px] uppercase tracking-wider font-extrabold transition-all shadow-md active:scale-95"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {language === 'ky' ? 'Аяктоо' : language === 'en' ? 'Done' : 'Выполнен'}
                      </button>
                      <button
                        onClick={() => {
                          const confMsg = language === 'ky' ? 'Жазылууну жокко чыгарасызбы?' : language === 'en' ? 'Cancel this booking?' : 'Отменить запись этого клиента?';
                          if (window.confirm(confMsg)) {
                            updateAppointmentStatus(app.id, 'cancelled');
                          }
                        }}
                        className="flex items-center gap-1 rounded-none border border-[#DDD8E6] hover:bg-red-50 hover:text-red-600 hover:border-red-200 px-3 py-1.5 font-sans text-[10px] uppercase tracking-wider font-bold text-[#5A5266] transition-colors"
                      >
                        <XCircle className="h-3.5 w-3.5 text-[#7A7185]" />
                        {language === 'ky' ? 'Жокко чыгаруу' : language === 'en' ? 'Cancel' : 'Отменить'}
                      </button>
                    </div>
                  )}
                </div>

              </div>
            ))}

            {filteredAppointments.length === 0 && (
              <div className="rounded-none border border-dashed border-[#DDD8E6] p-12 text-center text-[#7A7185] font-sans text-xs bg-white/95 backdrop-blur-sm">
                {language === 'ky' ? 'Бул мастерге тандалган күнү жазылуулар пландаштырылган эмес.' : language === 'en' ? 'No appointments scheduled for this day.' : 'Записей на выбранный день к этому мастеру не запланировано.'}
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

