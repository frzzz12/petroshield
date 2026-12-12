import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const { lang, t, content } = useApp();
  const slides = content.hero?.slides || [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Keep hero copy fixed across carousel transitions so typography & layout height never shift
  const heroCopy = slides[0];
  if (!heroCopy) return null;

  return (
    <section
      aria-label={lang === 'id' ? 'Sorotan Utama Perusahaan' : 'Company Hero Showcase'}
      className="relative min-h-[92vh] sm:min-h-screen flex items-center bg-brand-black overflow-hidden pt-20"
    >
      {/* Background Slides with Ken Burns zoom */}
      {slides.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={index}
            role="img"
            aria-label={slide.alt}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[2500ms] ease-in-out ${
              isActive ? 'opacity-100 scale-110 duration-[10000ms]' : 'opacity-0 scale-100'
            }`}
            style={{ backgroundImage: `url(${asset(slide.image)})` }}
          />
        );
      })}

      {/* Directional Dark Overlay matching PDF Cover & Reference Hero */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/35 z-10 pointer-events-none" />

      {/* Subtle Diagonal Copper Hairline from PDF Cover Page 1 */}
      <div
        className="hidden lg:block absolute top-0 bottom-0 right-[22%] w-px bg-copper-light/60 z-10 pointer-events-none"
        style={{ transform: 'skewX(-14deg)' }}
        aria-hidden="true"
      />

      {/* Content — fixed across background slide transitions */}
      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-8 relative z-20 py-16 sm:py-24">
        <div className="max-w-3xl text-left animate-hero-fade">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[3px] text-copper-light mb-4">
            {t(heroCopy.eyebrow)}
          </p>

          <h1 className="font-hero text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.06] mb-3 drop-shadow-md">
            {heroCopy.title}
          </h1>

          <p className="font-hero text-xl sm:text-3xl text-white/80 italic font-normal mb-6">
            {t(heroCopy.subtitle)}
          </p>

          <p className="text-base sm:text-lg lg:text-xl text-white/80 leading-relaxed max-w-2xl mb-10">
            {t(heroCopy.lead)}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/company-profile"
              className="btn-copper-sheen inline-flex items-center gap-3 px-8 py-4 rounded-brand font-semibold text-sm sm:text-base uppercase tracking-wider text-white bg-copper hover:bg-copper-hover border border-copper-light/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
            >
              <span>{lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-brand font-semibold text-sm sm:text-base uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-white/50 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              {lang === 'id' ? 'Tentang Kami' : 'About Us'}
            </Link>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2.5 mt-12">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === idx ? 'w-8 bg-copper-light' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative vertical hairline matching reference */}
      <div
        className="hidden lg:block absolute right-14 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-white/25 to-transparent z-20"
        aria-hidden="true"
      />
    </section>
  );
}
