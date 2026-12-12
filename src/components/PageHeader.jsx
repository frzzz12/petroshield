import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PageHeader({ label, title, desc, breadcrumbs = [] }) {
  const { lang } = useApp();

  return (
    <header className="bg-brand-black text-white pt-32 pb-16 relative overflow-hidden border-b border-white/10">
      {/* Subtle Copper & Charcoal Directional Glow matching reference PageHeader */}
      <div className="absolute inset-0 bg-gradient-to-r from-copper-dark/30 via-transparent to-black pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-copper-light/30 to-transparent pointer-events-none hidden lg:block mr-16" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {label && (
            <p className="text-xs sm:text-sm font-semibold tracking-[3px] uppercase text-copper-light mb-3">
              {label}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 leading-tight">
            {title}
          </h1>
          {desc && (
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mb-6">
              {desc}
            </p>
          )}

          {/* Accessible Breadcrumb */}
          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/60 font-medium pt-2"
            >
              <Link to="/" className="hover:text-white transition-colors">
                {lang === 'id' ? 'Beranda' : 'Home'}
              </Link>
              {breadcrumbs.map((item, index) => (
                <React.Fragment key={index}>
                  <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" aria-hidden="true" />
                  {item.to ? (
                    <Link to={item.to} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white/95 font-semibold">{item.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
