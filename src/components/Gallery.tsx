import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Search, Eye, Scissors, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PortfolioItem } from '../types';
import AuthModal from './AuthModal';
import { TRANSLATIONS, getLocalizedPortfolio } from '../translations';

export default function Gallery() {
  const { portfolio, barbers, toggleLikePortfolio, currentUser, setActiveTab, setBookingPrefill, language } = useApp();
  const t = TRANSLATIONS[language];
  const localizedPortfolio = getLocalizedPortfolio(portfolio, language);
  
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedBarberId, setSelectedBarberId] = useState<string>('all');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: language === 'ky' ? 'Бардык стильдер' : language === 'en' ? 'All Styles' : 'Все стили' },
    { id: 'haircut', name: language === 'ky' ? 'Чач кыркуу' : language === 'en' ? 'Haircuts' : 'Стрижки' },
    { id: 'beard', name: language === 'ky' ? 'Сакал-мурут' : language === 'en' ? 'Beards' : 'Борода' },
    { id: 'combo', name: language === 'ky' ? 'Комплекстер' : language === 'en' ? 'Combos' : 'Комплексы' }
  ];

  // Filtering portfolio
  const filteredPortfolio = localizedPortfolio.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesBarber = selectedBarberId === 'all' || item.barberId === selectedBarberId;
    return matchesCategory && matchesBarber;
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent opening lightbox on clicking like
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    toggleLikePortfolio(id);
  };

  const handleBookStyle = (item: PortfolioItem) => {
    // Find service ID related to this category if possible, or just pre-fill barber
    let serviceId = '';
    if (item.category === 'haircut' || item.category === 'стрижка') serviceId = 's1'; // Мужская стрижка
    if (item.category === 'beard' || item.category === 'борода') serviceId = 's2'; // Стрижка бороды
    if (item.category === 'combo' || item.category === 'комбо') serviceId = 's3'; // Комбо
    
    setBookingPrefill({
      serviceId: serviceId || undefined,
      barberId: item.barberId
    });
    setLightboxIndex(null); // close lightbox
    setActiveTab('booking');
  };

  const nextSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIdx = (lightboxIndex + 1) % filteredPortfolio.length;
    setLightboxIndex(nextIdx);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIdx = (lightboxIndex - 1 + filteredPortfolio.length) % filteredPortfolio.length;
    setLightboxIndex(prevIdx);
  };

  const activeLightboxItem = lightboxIndex !== null ? filteredPortfolio[lightboxIndex] : null;

  return (
    <section className="bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-serif italic text-xs tracking-widest text-[#7C3AED] uppercase">{t.styleGallery}</h2>
          <h3 className="font-serif text-3xl tracking-tight text-[#181124] sm:text-4xl uppercase">
            {t.styleGallery.split(' ')[0]} <span className="text-[#7C3AED]">{t.styleGallery.split(' ').slice(1).join(' ')}</span>
          </h3>
          <p className="mx-auto max-w-xl font-sans text-sm text-[#5A5266]">
            {t.styleGallerySub}
          </p>
        </div>

        {/* Dual Filters Toolbar */}
        <div className="mb-10 space-y-4 border-b border-[#DDD8E6] pb-8">
          
          {/* Category Filtering */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-none px-4 py-1.5 font-sans text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#7C3AED] text-white shadow'
                      : 'bg-white/95 backdrop-blur-sm text-[#5A5266] border border-[#DDD8E6] hover:text-[#181124]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Barber filter selector */}
            <div className="flex items-center gap-2">
              <label className="font-sans text-xs text-[#7A7185]">
                {language === 'ky' ? 'Мастердин жумуштарын көрсөтүү:' : language === 'en' ? 'Show works of barber:' : 'Показать работы мастера:'}
              </label>
              <select
                value={selectedBarberId}
                onChange={(e) => setSelectedBarberId(e.target.value)}
                className="rounded-none border border-[#DDD8E6] bg-white px-3 py-1.5 font-sans text-xs text-[#181124] focus:border-[#7C3AED] focus:outline-none"
              >
                <option value="all">{language === 'ky' ? 'Бардык мастерлер' : language === 'en' ? 'All barbers' : 'Все мастера'}</option>
                {barbers.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

        </div>

        {/* Grid portfolio container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="portfolio-grid">
          {filteredPortfolio.map((item, index) => {
            const hasLiked = currentUser ? item.likedByUserIds.includes(currentUser.id) : false;
            return (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative overflow-hidden rounded-none border border-[#DDD8E6] bg-white cursor-pointer shadow-md transition-transform hover:-translate-y-1"
              >
                {/* Image */}
                <div className="aspect-square w-full overflow-hidden bg-[#FAF9FC]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Cover Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181124] via-[#181124]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#A78BFA]">
                    {t.master} {item.barberName}
                  </span>
                  <h4 className="font-serif italic text-sm font-bold text-white mt-1">{item.title}</h4>
                  <p className="font-sans text-xs text-[#DDD8E6] mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                  
                  {/* Action buttons on image */}
                  <div className="mt-4 flex items-center justify-between border-t border-[#3B304D] pt-3">
                    <button
                      onClick={(e) => handleLike(item.id, e)}
                      className={`flex items-center gap-1.5 rounded-none px-3 py-1 font-mono text-xs font-semibold transition-all ${
                        hasLiked 
                          ? 'bg-rose-500/10 text-rose-500' 
                          : 'bg-[#181124]/80 text-[#DDD8E6] hover:text-white'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${hasLiked ? 'fill-rose-500' : ''}`} />
                      {item.likes}
                    </button>

                    <span className="rounded-none bg-[#7C3AED] p-1.5 text-white hover:bg-[#6D28D9]">
                      <Eye className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Default Static Mini bar (visible when not hovered, specifically on touch screens) */}
                <div className="p-4 border-t border-[#DDD8E6] bg-white flex items-center justify-between md:group-hover:hidden">
                  <div>
                    <h4 className="font-serif italic text-xs font-bold text-[#181124] truncate max-w-[150px]">{item.title}</h4>
                    <p className="font-sans text-[10px] text-[#7A7185] truncate mt-0.5">{item.barberName}</p>
                  </div>
                  <button
                    onClick={(e) => handleLike(item.id, e)}
                    className={`flex items-center gap-1 font-mono text-xs ${
                      hasLiked ? 'text-rose-500' : 'text-[#7A7185] hover:text-[#181124]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${hasLiked ? 'fill-rose-500' : ''}`} />
                    {item.likes}
                  </button>
                </div>
              </div>
            );
          })}

          {filteredPortfolio.length === 0 && (
            <div className="col-span-full rounded-none border border-dashed border-[#DDD8E6] p-12 text-center bg-white/95 backdrop-blur-sm">
              <Scissors className="h-10 w-10 text-[#7A7185] mx-auto mb-3" />
              <p className="font-sans text-sm text-[#5A5266]">
                {language === 'ky' ? 'Бул категорияда тандалган мастердин эмгектери азырынча жок.' : language === 'en' ? 'No works of this barber in this category yet.' : 'В этой категории пока нет работ выбранного мастера.'}
              </p>
              <button 
                onClick={() => { setActiveCategory('all'); setSelectedBarberId('all'); }}
                className="mt-3 font-sans text-xs font-bold text-[#7C3AED] hover:underline"
              >
                {t.resetFilters}
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Lightbox Overlay Modal */}
      {activeLightboxItem && (
        <div 
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Lightbox */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 z-[120] rounded-none bg-[#181124] border border-[#3B304D] p-2.5 text-[#DDD8E6] hover:text-white hover:bg-[#251A35]"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-[120] rounded-none bg-[#181124] border border-[#3B304D] p-2.5 text-[#DDD8E6] hover:text-white hover:bg-[#251A35] hidden sm:block"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-[120] rounded-none bg-[#181124] border border-[#3B304D] p-2.5 text-[#DDD8E6] hover:text-white hover:bg-[#251A35] hidden sm:block"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Image & Detail Panel Container */}
          <div 
            onClick={(e) => e.stopPropagation()} // keep click inside
            className="relative w-full max-w-4xl rounded-none border border-[#3B304D] bg-[#181124] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl"
          >
            {/* Image viewport */}
            <div className="md:col-span-7 bg-black flex items-center justify-center aspect-square md:aspect-auto md:h-[500px]">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info panel */}
            <div className="md:col-span-5 p-6 flex flex-col justify-between bg-[#181124]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-none bg-[#7C3AED]/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA] border border-[#7C3AED]/30">
                    {activeLightboxItem.category === 'haircut' || activeLightboxItem.category === 'стрижка' ? t.categoryHaircut : activeLightboxItem.category === 'beard' || activeLightboxItem.category === 'борода' ? t.categoryBeard : t.categoryCombo}
                  </span>
                  
                  {/* Likes inside Lightbox */}
                  <button
                    onClick={(e) => handleLike(activeLightboxItem.id, e)}
                    className="flex items-center gap-1.5 font-mono text-sm text-rose-500 hover:scale-105 transition-transform"
                  >
                    <Heart className={`h-4 w-4 ${currentUser && activeLightboxItem.likedByUserIds.includes(currentUser.id) ? 'fill-rose-500' : ''}`} />
                    <span>{activeLightboxItem.likes}</span>
                  </button>
                </div>

                <h3 className="font-serif text-xl font-extrabold text-white uppercase tracking-tight">
                  {activeLightboxItem.title}
                </h3>

                <p className="font-sans text-sm text-[#DDD8E6] leading-relaxed">
                  {activeLightboxItem.description}
                </p>

                {/* Master profile citation */}
                <div className="rounded-none border border-[#3B304D] bg-[#110A1C] p-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-none bg-[#7C3AED] text-white font-bold font-mono">
                    {activeLightboxItem.barberName[0]}
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] text-[#9E95AD] uppercase">{language === 'ky' ? 'Эмгектин автору' : language === 'en' ? 'Created by' : 'Автор работы'}</span>
                    <strong className="font-sans text-sm text-white">{activeLightboxItem.barberName}</strong>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-8 pt-4 border-t border-[#3B304D]">
                <button
                  onClick={() => handleBookStyle(activeLightboxItem)}
                  className="w-full flex items-center justify-center gap-2 rounded-none bg-[#7C3AED] py-3.5 font-sans text-xs uppercase tracking-widest font-extrabold text-white hover:bg-[#6D28D9] transition-all"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  {language === 'ky' ? 'Ушундай каалайм • Жазылуу' : language === 'en' ? 'I want this style • Book' : 'Хочу так же • Записаться'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal helper */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </section>
  );
}
