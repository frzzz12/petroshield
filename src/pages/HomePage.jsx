import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  Target,
  ShieldCheck,
  Shield,
  Flame,
  Ship,
  Zap,
  Bug,
  HeartPulse,
  FileText,
  Mail,
  FileDown,
} from 'lucide-react';
import SEO from '../components/SEO';
import HeroSlider from '../components/HeroSlider';
import OperationsSlider from '../components/OperationsSlider';
import Reveal from '../components/Reveal';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  const { lang, t, content } = useApp();
  const { company, overview, visionMission, commitments, businessValues } = content;

  const marketCapabilities = [
    {
      icon: Zap,
      label: lang === 'id' ? 'Batubara & Energi Lainnya' : 'Coal & Energy Trading',
      sub: lang === 'id' ? 'Pasokan Multi-GAR & Komoditas Energi' : 'Multi-GAR Coal & Energy Supply',
    },
    {
      icon: ShieldCheck,
      label: lang === 'id' ? 'Layanan PJK3' : 'PJK3 OHS Services',
      sub: lang === 'id' ? 'Keselamatan & Kesehatan Kerja' : 'Occupational Safety & Compliance',
    },
    {
      icon: Bug,
      label: lang === 'id' ? 'Pest Control Terpadu' : 'Integrated Pest Control',
      sub: lang === 'id' ? 'Proteksi Hama & Higienitas Fasilitas' : 'Industrial & Facility Hygiene',
    },
    {
      icon: Shield,
      label: lang === 'id' ? 'Jasa Keamanan' : 'Security Services',
      sub: lang === 'id' ? 'Pengamanan Aset & Area Proyek' : 'Site & Corporate Guarding',
    },
    {
      icon: HeartPulse,
      label: lang === 'id' ? 'Wellness Program' : 'Corporate Wellness Program',
      sub: lang === 'id' ? 'Kesehatan & Kebugaran Karyawan' : 'Workforce Health & Vitality',
    },
    {
      icon: Ship,
      label: lang === 'id' ? 'Pasar Domestik & Ekspor' : 'Domestic & International Reach',
      sub: lang === 'id' ? 'Pengiriman & Layanan Terjadwal' : 'Dependable Commercial Delivery',
    },
  ];

  const marqueeItems = [...marketCapabilities, ...marketCapabilities, ...marketCapabilities];

  return (
    <div className="space-y-0">
      <SEO />

      {/* 1. HERO SLIDER */}
      <HeroSlider />

      {/* 2. COMPANY OVERVIEW SPLIT */}
      <section className="py-20 sm:py-28 bg-brand-warm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                  {t(overview.eyebrow)}
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black leading-tight">
                  {company.name} <br />
                  <span className="text-copper">{t(company.industry)}</span>
                </h2>
              </div>

              <p className="text-base sm:text-lg font-medium text-brand-black leading-relaxed">
                {t(overview.headline)}
              </p>

              {(t(overview.paragraphs) || []).map((para, idx) => (
                <p key={idx} className="text-base text-brand-gray-600 leading-relaxed">
                  {para}
                </p>
              ))}

              {/* Key Facts Specification Table */}
              <div className="border-t border-brand-gray-200 divide-y divide-brand-gray-200 pt-1">
                <div className="py-3 px-2 -mx-2 rounded hover:bg-white/90 hover:pl-3.5 transition-all duration-200 grid grid-cols-3 gap-4 text-sm">
                  <span className="text-brand-gray-600 font-medium">
                    {lang === 'id' ? 'Fokus Usaha' : 'Core Focus'}
                  </span>
                  <span className="col-span-2 font-semibold text-brand-black">
                    {t(company.industry)}
                  </span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-white/90 hover:pl-3.5 transition-all duration-200 grid grid-cols-3 gap-4 text-sm">
                  <span className="text-brand-gray-600 font-medium">
                    {lang === 'id' ? 'Lini Layanan' : 'Business Lines'}
                  </span>
                  <span className="col-span-2 font-semibold text-copper">
                    {t(company.businessScope)}
                  </span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-white/90 hover:pl-3.5 transition-all duration-200 grid grid-cols-3 gap-4 text-sm">
                  <span className="text-brand-gray-600 font-medium">
                    {lang === 'id' ? 'Pasar' : 'Markets'}
                  </span>
                  <span className="col-span-2 font-semibold text-brand-black">
                    {lang === 'id' ? 'Domestik dan Internasional' : 'Domestic and international'}
                  </span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-white/90 hover:pl-3.5 transition-all duration-200 grid grid-cols-3 gap-4 text-sm">
                  <span className="text-brand-gray-600 font-medium">
                    {lang === 'id' ? 'Wilayah Operasi' : 'Operational Footprint'}
                  </span>
                  <span className="col-span-2 text-brand-gray-800">{t(company.miningSite)}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/company-profile"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-copper hover:text-copper-dark group"
                >
                  <span className="group-hover:underline">{lang === 'id' ? 'Lihat Profil Perusahaan' : 'Explore Company Profile'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                </Link>

                <a
                  href={asset(siteConfig.pdfProfilePath)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-gray-600 hover:text-brand-black transition-colors"
                >
                  <FileDown className="w-4 h-4 text-copper transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Unduh PDF Profil' : 'Download Profile PDF'}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="relative rounded-brand-lg overflow-hidden shadow-card hover:shadow-lifted border border-brand-gray-200 group bg-brand-black transition-shadow duration-500">
                <img
                  src={asset(overview.image)}
                  alt={t(overview.imageAlt)}
                  className="w-full h-[380px] sm:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION BAND WITH ANIMATED WAVES */}
      <section className="bg-gradient-to-br from-[#5E110E] via-[#8F3B0B] to-[#1E1F22] text-white relative overflow-hidden">
        <div className="w-full overflow-hidden leading-none -mt-px pointer-events-none h-16 sm:h-24 lg:h-28" aria-hidden="true">
          <div className="flex h-full" style={{ width: '200%', animation: 'waveScroll 10s linear infinite', willChange: 'transform' }}>
            <svg className="block shrink-0 text-brand-warm" style={{ width: '50%', height: '100%' }} viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none">
              <path d="M0,0 L1440,0 L1440,80 C1200,150 960,10 720,80 C480,150 240,10 0,80 Z" fill="currentColor" />
            </svg>
            <svg className="block shrink-0 text-brand-warm" style={{ width: '50%', height: '100%' }} viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none">
              <path d="M0,0 L1440,0 L1440,80 C1200,150 960,10 720,80 C480,150 240,10 0,80 Z" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-16 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[3px] text-copper-light block mb-2">
              {t(visionMission.eyebrow)}
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              {t(visionMission.title)}
            </h2>
            <p className="text-white/80 text-sm sm:text-base">{t(visionMission.subtitle)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="group h-full bg-white text-brand-gray-800 rounded-brand-lg p-8 sm:p-10 shadow-card hover:shadow-lifted border-l-4 border-copper hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-brand-black mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center transition-colors duration-300">
                      <Eye className="w-5 h-5 text-copper group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                    </span>
                    <span>{lang === 'id' ? 'Visi Kami' : 'Our Vision'}</span>
                  </h3>
                  <p className="text-brand-gray-600 text-base sm:text-lg leading-relaxed">
                    {t(visionMission.vision)}
                  </p>
                </div>
                <Link
                  to="/about#vision-mission"
                  className="text-xs font-semibold uppercase tracking-wider text-copper hover:underline mt-6 inline-flex items-center gap-1"
                >
                  <span>{lang === 'id' ? 'Lihat Visi & Misi Lengkap' : 'Explore Full Vision & Mission'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="group h-full bg-white text-brand-gray-800 rounded-brand-lg p-8 sm:p-10 shadow-card hover:shadow-lifted border-l-4 border-crimson hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-brand-black mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-brand bg-crimson/10 group-hover:bg-crimson flex items-center justify-center transition-colors duration-300">
                      <Target className="w-5 h-5 text-crimson group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                    </span>
                    <span>{lang === 'id' ? 'Misi Kami' : 'Our Mission'}</span>
                  </h3>
                  <ul className="space-y-2.5 text-brand-gray-600 text-sm sm:text-base mb-0">
                    {visionMission.missions.map((m) => (
                      <li key={m.no} className="flex items-start gap-2.5">
                        <span className="text-copper font-bold shrink-0 mt-0.5">{m.no}</span>
                        <span>{t(m.summary)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/about#vision-mission"
                  className="text-xs font-semibold uppercase tracking-wider text-copper hover:underline mt-6 inline-flex items-center gap-1"
                >
                  <span>{lang === 'id' ? 'Pelajari 4 Pilar Misi' : 'Read All 4 Mission Pillars'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="w-full overflow-hidden leading-none -mb-px pointer-events-none h-16 sm:h-24 lg:h-28" aria-hidden="true">
          <div className="flex h-full" style={{ width: '200%', animation: 'waveScrollReverse 14s linear infinite', willChange: 'transform' }}>
            <svg className="block shrink-0 text-white" style={{ width: '50%', height: '100%' }} viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none">
              <path d="M0,100 C240,30 480,170 720,100 C960,30 1200,170 1440,100 L1440,180 L0,180 Z" fill="currentColor" />
            </svg>
            <svg className="block shrink-0 text-white" style={{ width: '50%', height: '100%' }} viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none">
              <path d="M0,100 C240,30 480,170 720,100 C960,30 1200,170 1440,100 L1440,180 L0,180 Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </section>

      {/* 4. CORE BUSINESS & OPERATIONS CAROUSEL */}
      <OperationsSlider />

      {/* 5. CORPORATE COMMITMENT & BUSINESS VALUE */}
      <section className="relative py-20 sm:py-28 bg-white overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.055 }}
          aria-hidden="true"
        >
          <defs>
            <pattern id="petroshield-strata" x="0" y="0" width="96" height="84" patternUnits="userSpaceOnUse">
              <path d="M0,21 L24,7 L48,21 L72,7 L96,21" stroke="#B85014" strokeWidth="1.5" fill="none" />
              <path d="M0,63 L24,49 L48,63 L72,49 L96,63" stroke="#8C1D18" strokeWidth="1.5" fill="none" />
              <polygon points="48,26 60,42 48,58 36,42" stroke="#B85014" strokeWidth="1.2" fill="none" />
              <line x1="0" y1="42" x2="24" y2="42" stroke="#161618" strokeWidth="0.75" />
              <line x1="72" y1="42" x2="96" y2="42" stroke="#161618" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#petroshield-strata)" />
        </svg>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[2.5px] text-copper mb-2">
                  {lang === 'id' ? 'Komitmen Perusahaan' : 'Corporate Commitment'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black leading-tight">
                  {lang === 'id' ? 'Kami Berkomitmen Pada' : 'We Are Committed To'}
                </h2>
                <p className="text-brand-gray-600 text-sm sm:text-base mt-2 max-w-2xl">
                  {lang === 'id'
                    ? 'Standar operasional multidisiplin yang menjaga keselamatan tenaga kerja, higienitas fasilitas, keamanan aset, serta pasokan energi andal.'
                    : 'Multi-disciplinary operational standards protecting worker safety, facility hygiene, asset security, and dependable energy supply.'}
                </p>
              </div>
              <Link
                to="/about#governance"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-copper hover:text-copper-dark self-start sm:self-auto shrink-0"
              >
                <span>{lang === 'id' ? 'Tata Kelola (GCG)' : 'Leadership & GCG'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {commitments.map((item, idx) => (
                <Reveal key={item.no} delay={idx * 80}>
                  <div
                    className="group relative h-full bg-white border border-brand-gray-200 p-6 hover:border-copper/40 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    style={{ borderRadius: '4px' }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-copper origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" aria-hidden="true" />
                    <div>
                      <span className="inline-block font-heading font-bold text-2xl text-copper mb-3 transition-transform duration-300 group-hover:translate-x-1">
                        {item.no}
                      </span>
                      <h3 className="font-heading font-bold text-base text-brand-black group-hover:text-copper-dark leading-snug mb-2 transition-colors">
                        {t(item.title)}
                      </h3>
                      <p className="text-brand-gray-600 text-sm leading-relaxed">
                        {t(item.desc)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="bg-brand-warm border border-brand-gray-200 rounded-brand-lg p-8 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block">
                    {lang === 'id' ? 'Nilai Bisnis' : 'Business Value'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-black leading-snug">
                    {lang === 'id'
                      ? 'Mitra multidisiplin yang andal, kompetitif, dan berkelanjutan di sektor energi & jasa industri.'
                      : 'A reliable, competitive, and sustainable partner across energy trading and industrial services.'}
                  </h3>
                </div>

                <div className="lg:col-span-8 divide-y divide-brand-gray-200">
                  {businessValues.map((val) => (
                    <div
                      key={val.no}
                      className="group py-4 px-3 -mx-3 rounded-brand hover:bg-white/90 first:pt-2 last:pb-2 flex items-start gap-4 transition-colors duration-200"
                    >
                      <span className="font-heading font-bold text-sm text-copper bg-copper-subtle group-hover:bg-copper group-hover:text-white px-2.5 py-1 rounded shrink-0 mt-0.5 transition-colors duration-200">
                        {val.no}
                      </span>
                      <div>
                        <h4 className="font-heading font-bold text-base text-brand-black mb-1 group-hover:text-copper-dark transition-colors">
                          {t(val.title)}
                        </h4>
                        <p className="text-sm text-brand-gray-600 leading-relaxed">{t(val.desc)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5.5 MULTI-DISCIPLINARY CAPABILITIES MARQUEE */}
      <section className="py-14 sm:py-16 bg-white border-t border-b border-brand-gray-200 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
            {lang === 'id' ? 'Layanan & Kapabilitas Multidisiplin' : 'Multi-Disciplinary Capabilities'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-brand-black">
            {lang === 'id'
              ? 'Solusi Energi, Keselamatan, Keamanan, Sanitasi & Wellness'
              : 'Integrated Energy, Safety, Security, Hygiene & Wellness'}
          </h2>
        </div>

        <div className="relative marquee-pause-on-hover">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div
            className="flex marquee-track py-2"
            style={{
              animation: 'marqueeScroll 26s linear infinite',
              width: 'max-content',
            }}
          >
            {marqueeItems.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="shrink-0 px-3 sm:px-4">
                  <div className="group w-64 sm:w-72 rounded-brand-lg border border-brand-gray-200 bg-brand-warm/60 hover:bg-white hover:border-copper/50 px-6 py-5 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-copper group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-sm text-brand-black group-hover:text-copper transition-colors truncate">
                        {cap.label}
                      </p>
                      <p className="text-xs text-brand-gray-600 truncate">{cap.sub}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-brand-black via-crimson-dark to-copper-dark text-white relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-widest text-copper-light mb-4">
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t(company.tagline)}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
            {lang === 'id'
              ? 'Butuh Pasokan Energi atau Layanan PJK3, Keamanan, Pest Control & Wellness?'
              : 'Looking for Energy Supply or PJK3, Security, Pest Control & Wellness Partners?'}
          </h2>
          <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            {lang === 'id'
              ? `Hubungi tim kami melalui ${company.email} untuk kebutuhan perdagangan batubara & energi lainnya, jasa PJK3, pest control, keamanan, maupun wellness program.`
              : `Connect with our team at ${company.email} for coal & energy trading inquiries or integrated PJK3, pest control, security, and corporate wellness services.`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-brand font-semibold text-sm uppercase tracking-wider text-brand-black bg-white hover:bg-brand-warm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              <Mail className="w-4 h-4 text-copper transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>{lang === 'id' ? 'Hubungi Pemasaran' : 'Contact Us'}</span>
            </Link>
            <Link
              to="/company-profile"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-brand font-semibold text-sm uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              <FileText className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>{lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
