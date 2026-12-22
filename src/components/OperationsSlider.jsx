import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';

export default function OperationsSlider() {
  const sliderRef = useRef(null);
  const { lang, t, content } = useApp();
  const items = content.operationsShowcase || [];

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-white border-y border-brand-gray-100 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header with Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
              {lang === 'id' ? 'Bisnis Inti & Layanan Multidisiplin' : 'Core Business & Multi-Disciplinary Services'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-black mb-3">
              {lang === 'id'
                ? 'Perdagangan Energi & Jasa Korporasi Terpadu'
                : 'Energy Trading & Integrated Industrial Services'}
            </h2>
            <p className="text-brand-gray-600 text-sm sm:text-base max-w-2xl">
              {lang === 'id'
                ? 'Mencakup perdagangan batubara multi-GAR & energi lainnya, layanan PJK3, pest control, jasa keamanan, dan wellness program.'
                : 'Encompassing multi-GAR coal & energy trading alongside PJK3 safety services, pest control, security guarding, and wellness programs.'}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="group w-11 h-11 rounded-full border border-brand-gray-200 bg-white hover:bg-copper hover:border-copper hover:text-white flex items-center justify-center text-brand-black transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 focus:outline-none"
              aria-label={lang === 'id' ? 'Geser Kiri' : 'Scroll Left'}
            >
              <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="group w-11 h-11 rounded-full border border-brand-gray-200 bg-white hover:bg-copper hover:border-copper hover:text-white flex items-center justify-center text-brand-black transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 focus:outline-none"
              aria-label={lang === 'id' ? 'Geser Kanan' : 'Scroll Right'}
            >
              <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto overflow-y-hidden pb-6 pt-2 snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="relative flex-none w-[300px] sm:w-[360px] snap-start bg-white rounded-brand-lg border border-brand-gray-100 hover:border-copper/30 overflow-hidden shadow-subtle hover:shadow-card hover:-translate-y-1.5 transition-all duration-300 group flex flex-col"
            >
              {/* Crisp top copper drafting bar reveal on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-copper z-20 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" aria-hidden="true" />
              <div className="w-full h-56 overflow-hidden bg-brand-gray-100 relative">
                <img
                  src={asset(item.images?.[0]?.src)}
                  alt={item.images?.[0]?.alt || t(item.title)}
                  loading="lazy"
                  style={item.images?.[0]?.objectPosition ? { objectPosition: item.images[0].objectPosition } : undefined}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <span className="absolute top-3 left-3 bg-brand-black/85 group-hover:bg-copper backdrop-blur-sm text-copper-light group-hover:text-white text-[10px] font-bold uppercase tracking-[1.5px] px-2.5 py-1 rounded transition-colors duration-300">
                  {t(item.category)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-brand-black group-hover:text-copper transition-colors line-clamp-2 mb-2">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-brand-gray-600 line-clamp-3 leading-relaxed mb-4">
                    {t(item.desc)}
                  </p>
                </div>
                <Link
                  to="/company-profile"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-copper hover:text-copper-dark uppercase tracking-wider"
                >
                  <span className="group-hover:underline">{lang === 'id' ? 'Lihat Detail Layanan' : 'Explore Service Details'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10">
          <Link
            to="/company-profile"
            className="btn-copper-sheen group inline-flex items-center gap-2 px-8 py-3.5 rounded-brand font-semibold text-sm uppercase tracking-wider text-white bg-copper hover:bg-copper-hover shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            <span>
              {lang === 'id'
                ? 'Lihat Profil Perusahaan & Semua Layanan'
                : 'Explore Company Profile & All Services'}
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
