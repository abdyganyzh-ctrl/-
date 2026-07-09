import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Tag, Search, ArrowRight, Sparkles } from 'lucide-react';
import { Service } from '../types';
import { TRANSLATIONS, getLocalizedServices } from '../translations';

export default function ServicesList() {
  const { services, setActiveTab, setBookingPrefill, language } = useApp();
  const t = TRANSLATIONS[language];
  const localizedServices = getLocalizedServices(services, language);

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'haircut' | 'beard' | 'combo' | 'spa'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: t.allCategories },
    { id: 'haircut', name: t.categoryHaircut },
    { id: 'beard', name: t.categoryBeard },
    { id: 'combo', name: t.categoryCombo },
    { id: 'spa', name: t.categorySpa }
  ];

  const handleBookService = (service: Service) => {
    setBookingPrefill({ serviceId: service.id });
    setActiveTab('booking');
  };

  const filteredServices = localizedServices.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-serif italic text-xs tracking-widest text-[#7C3AED] uppercase">{t.servicesTitle}</h2>
          <h3 className="font-serif text-3xl tracking-tight text-[#181124] sm:text-4xl uppercase">
            {t.servicesSub.split(' ')[0]} <span className="text-[#7C3AED]">{t.servicesSub.split(' ').slice(1).join(' ')}</span>
          </h3>
          <p className="mx-auto max-w-xl font-sans text-sm text-[#5A5266]">
            {t.servicesDesc}
          </p>
        </div>

        {/* Filters and Search toolbar */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between border-b border-[#DDD8E6] pb-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`rounded-none px-4 py-2 font-sans text-xs uppercase tracking-wider font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#7C3AED] text-white shadow'
                    : 'bg-white/95 backdrop-blur-sm text-[#5A5266] border border-[#DDD8E6] hover:text-[#181124]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7185]" />
            <input
              type="text"
              placeholder={t.searchServices}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-none border border-[#DDD8E6] bg-white/95 backdrop-blur-sm py-2 pl-9 pr-4 font-sans text-xs text-[#181124] placeholder-[#7A7185] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            />
          </div>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="group relative flex flex-col justify-between rounded-sm border border-[#DDD8E6] bg-white/90 backdrop-blur-sm p-6 transition-all hover:border-[#7C3AED]/30 hover:bg-[#F5F3F7]/80 hover:-translate-y-1 shadow-sm"
            >
              <div>
                {/* Category Badge & Duration */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#7C3AED] font-bold">
                    <Tag className="h-3 w-3" />
                    {service.category === 'haircut' ? t.categoryHaircut : service.category === 'beard' ? t.categoryBeard : service.category === 'combo' ? t.categoryCombo : t.categorySpa}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-xs text-[#7A7185]">
                    <Clock className="h-3.5 w-3.5" />
                    {service.duration} {t.durationMin}
                  </span>
                </div>

                {/* Service Name & Description */}
                <h4 className="font-serif italic text-lg font-bold text-[#181124] group-hover:text-[#7C3AED] transition-colors">
                  {service.name}
                </h4>
                <p className="mt-2 font-sans text-xs text-[#5A5266] leading-relaxed min-h-[50px]">
                  {service.description}
                </p>
              </div>

              {/* Service Price & CTA button */}
              <div className="mt-6 pt-4 border-t border-[#DDD8E6] flex items-center justify-between">
                <div>
                  <span className="block font-sans text-[10px] uppercase text-[#7A7185]">{t.costLabel}</span>
                  <span className="font-mono text-xl font-bold text-[#181124]">
                    {service.price} {t.currency}
                  </span>
                </div>
                <button
                  onClick={() => handleBookService(service)}
                  className="inline-flex items-center gap-1.5 rounded-none bg-white border border-[#DDD8E6] hover:border-[#7C3AED] px-4 py-2 font-sans text-[10px] uppercase tracking-widest font-bold text-[#7C3AED] transition-all hover:bg-[#7C3AED] hover:text-white"
                >
                  {t.bookService}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Decorative side line */}
              <div className="absolute left-0 top-6 bottom-6 w-0.5 bg-[#7C3AED] scale-y-0 group-hover:scale-y-100 transition-transform origin-center" />
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="col-span-full rounded-none border border-dashed border-[#DDD8E6] p-12 text-center bg-white/95 backdrop-blur-sm">
              <p className="font-sans text-sm text-[#7A7185]">{t.noServicesFoundText}</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-3 font-sans text-xs font-bold text-[#7C3AED] hover:underline"
              >
                {t.resetFilters}
              </button>
            </div>
          )}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-16 rounded-none border border-[#DDD8E6] bg-gradient-to-r from-white/95 via-[#F5F3F7]/95 to-white/95 p-8 sm:p-12 relative overflow-hidden shadow-md backdrop-blur-sm">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Sparkles className="h-32 w-32 text-[#7C3AED]" />
          </div>
          <div className="relative z-10 max-w-2xl text-center sm:text-left space-y-4">
            <h4 className="font-serif italic text-xl font-bold text-[#181124]">{t.comboBannerTitle}</h4>
            <p className="font-sans text-sm text-[#5A5266]">
              {t.comboBannerDesc}
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  const comboService = services.find(s => s.id === 's3');
                  if (comboService) handleBookService(comboService);
                }}
                className="rounded-none bg-[#7C3AED] px-6 py-3 font-sans text-xs uppercase tracking-wider font-extrabold text-white transition-all hover:bg-[#6D28D9] shadow"
              >
                {t.comboBannerBtn}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
