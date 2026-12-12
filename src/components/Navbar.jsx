import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';

function IndonesiaFlag() {
  return (
    <svg viewBox="0 0 24 16" className="w-6 h-4 block" aria-hidden="true">
      <rect width="24" height="8" y="0" fill="#DC2626" />
      <rect width="24" height="8" y="8" fill="#FFFFFF" />
      <rect width="24" height="16" fill="none" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
    </svg>
  );
}

function UKFlag() {
  return (
    <svg viewBox="0 0 24 16" className="w-6 h-4 block" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.8" />
      <rect width="24" height="16" fill="none" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
    </svg>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { lang, setLang, content } = useApp();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isTransparent = isHome && !isScrolled;

  const navBackground = isTransparent
    ? 'bg-transparent text-white'
    : 'bg-white/95 backdrop-blur-md shadow-md text-brand-gray-800 border-b border-brand-gray-100';

  const linkClass = (isActive) =>
    `group transition-colors duration-200 relative py-2 inline-block ${
      isActive
        ? isTransparent
          ? 'text-copper-light font-semibold'
          : 'text-copper font-semibold'
        : isTransparent
        ? 'text-white/90 hover:text-white'
        : 'text-brand-gray-800 hover:text-copper'
    }`;

  const navItems = [
    { to: '/', label: lang === 'id' ? 'Home' : 'Home', end: true },
    { to: '/about', label: lang === 'id' ? 'About Us' : 'About Us' },
    { to: '/company-profile', label: lang === 'id' ? 'Profil Perusahaan' : 'Company Profile' },
    { to: '/contact', label: lang === 'id' ? 'Contact' : 'Contact' },
  ];

  return (
    <>
      <nav
        aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBackground}`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo + Company Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
            aria-label={content.company.name}
          >
            <div
              className={`rounded-md transition-all duration-300 flex items-center justify-center ${
                isTransparent ? 'bg-white/95 p-1 shadow-sm' : 'p-0.5'
              }`}
            >
              <img
                src={asset('/assets/logo.png')}
                alt="PT Petroshield Global Nusantara Logo"
                className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span
                className={`font-hero font-bold text-xs lg:text-sm tracking-wide uppercase transition-colors ${
                  isTransparent ? 'text-white' : 'text-brand-black'
                }`}
              >
                PT Petroshield
              </span>
              <span
                className={`text-[10px] font-semibold tracking-[1.8px] uppercase ${
                  isTransparent ? 'text-copper-light' : 'text-copper'
                }`}
              >
                Global Nusantara
              </span>
            </div>
          </Link>

          {/* Desktop Menu — Strictly 4 Pages */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-9 font-medium text-[0.9375rem]">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={({ isActive }) => linkClass(isActive)}>
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-transform duration-300 ease-out origin-left ${
                          isTransparent ? 'bg-copper-light' : 'bg-copper'
                        } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Flag-Only Language Switcher + Mobile Hamburger (No Admin button) */}
          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Language Switcher'}
              className={`inline-flex items-center gap-1.5 rounded-brand px-1.5 py-1 border transition-colors ${
                isTransparent
                  ? 'border-white/25 bg-black/25 backdrop-blur-sm'
                  : 'border-brand-gray-200 bg-brand-off'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                title="Bahasa Indonesia"
                aria-label="Bahasa Indonesia"
                aria-pressed={lang === 'id'}
                className={`rounded-[3px] overflow-hidden transition-all duration-200 ${
                  lang === 'id'
                    ? 'ring-2 ring-copper scale-105 opacity-100 shadow-sm'
                    : 'opacity-55 hover:opacity-100'
                }`}
              >
                <IndonesiaFlag />
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                title="English"
                aria-label="English"
                aria-pressed={lang === 'en'}
                className={`rounded-[3px] overflow-hidden transition-all duration-200 ${
                  lang === 'en'
                    ? 'ring-2 ring-copper scale-105 opacity-100 shadow-sm'
                    : 'opacity-55 hover:opacity-100'
                }`}
              >
                <UKFlag />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-brand focus:outline-none transition-colors ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-brand-gray-800 hover:bg-brand-gray-100'
              }`}
              aria-label={lang === 'id' ? 'Buka Menu Navigasi' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[90] md:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'id' ? 'Menu Navigasi' : 'Navigation Menu'}
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-[320px] bg-white z-[100] shadow-xl flex flex-col overflow-y-auto transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-brand-gray-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <img src={asset('/assets/logo.png')} alt="PT Petroshield" className="h-8 w-auto" />
            <span className="font-hero font-bold text-xs text-brand-black uppercase">Petroshield</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={lang === 'id' ? 'Tutup Menu' : 'Close Menu'}
            className="p-2 rounded-brand hover:bg-brand-gray-100 text-brand-gray-600 focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="flex flex-col gap-1 px-4 py-4 text-base font-medium flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block py-3 px-3 rounded-brand transition-colors ${
                    isActive
                      ? 'bg-copper-subtle text-copper font-semibold'
                      : 'text-brand-gray-800 hover:bg-brand-gray-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="px-5 py-5 border-t border-brand-gray-100 shrink-0">
          <p className="text-xs font-semibold text-brand-gray-800 mb-0.5">{content.company.name}</p>
          <p className="text-xs text-brand-gray-400">
            {lang === 'id' ? content.company.tagline.id : content.company.tagline.en}
          </p>
        </div>
      </div>
    </>
  );
}
