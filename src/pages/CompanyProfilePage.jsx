import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDown, Mail, CheckCircle2, Building2 } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../config/siteConfig';

export default function CompanyProfilePage() {
  const { lang, t, content } = useApp();
  const { operationsShowcase, servicePortfolio, company } = content;
  const [activeService, setActiveService] = useState(servicePortfolio[0]);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState({});

  const breadcrumbs = [
    { label: lang === 'id' ? 'Profil Perusahaan' : 'Company Profile' },
  ];

  return (
    <div>
      <SEO breadcrumbs={breadcrumbs} />

      <PageHeader
        label={lang === 'id' ? 'Profil Perusahaan Resmi' : 'Corporate Profile'}
        title={
          lang === 'id'
            ? 'Profil Perusahaan & Layanan Multidisiplin'
            : 'Company Profile & Multi-Disciplinary Services'
        }
        desc={
          lang === 'id'
            ? 'Ikhtisar korporasi serta lima pilar layanan terpadu: Perdagangan Batubara & Energi Lainnya, PJK3, Pest Control, Jasa Keamanan, dan Wellness Program.'
            : 'Corporate overview and five integrated business pillars: Coal & Energy Trading, PJK3 Safety Services, Pest Control, Security Services, and Corporate Wellness Programs.'
        }
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 sm:py-24 bg-brand-warm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-24">
          {/* 1. CORPORATE IDENTITY SUMMARY & OFFICIAL PDF */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-brand-gray-200 rounded-brand-lg p-7 sm:p-10 shadow-subtle">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-brand bg-copper-subtle flex items-center justify-center text-copper">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-copper block">
                    {lang === 'id' ? 'Identitas Perusahaan' : 'Corporate Fact Sheet'}
                  </span>
                  <h2 className="font-heading font-bold text-2xl text-brand-black">
                    {company.name}
                  </h2>
                </div>
              </div>

              <div className="border-t border-brand-gray-200 divide-y divide-brand-gray-200 text-sm">
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Bidang Usaha' : 'Industry'}</span>
                  <span className="sm:col-span-2 font-semibold text-brand-black">{t(company.industry)}</span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Lini Layanan' : 'Business Lines'}</span>
                  <span className="sm:col-span-2 font-semibold text-copper">{t(company.businessScope)}</span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Jangkauan Pasar' : 'Markets'}</span>
                  <span className="sm:col-span-2 text-brand-black">
                    {lang === 'id' ? 'Domestik & Internasional' : 'Domestic & International'}
                  </span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Tahun Berdiri' : 'Established'}</span>
                  <span className="sm:col-span-2 text-brand-gray-800">{t(company.established)}</span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Wilayah Operasi' : 'Operational Footprint'}</span>
                  <span className="sm:col-span-2 text-brand-gray-800">{t(company.miningSite)}</span>
                </div>
                <div className="py-3 px-2 -mx-2 rounded hover:bg-brand-warm/80 transition-colors grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <span className="text-brand-gray-600 font-medium">{lang === 'id' ? 'Email Resmi' : 'Official Email'}</span>
                  <a href={`mailto:${company.email}`} className="sm:col-span-2 text-copper font-semibold hover:underline">
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={asset(siteConfig.pdfProfilePath)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-sheen group inline-flex items-center gap-2 px-6 py-3 rounded-brand bg-copper hover:bg-copper-hover text-white text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <FileDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Unduh Profil PDF' : 'Download Profile PDF'}</span>
                </a>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm hover:border-copper hover:text-copper text-brand-black text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4 text-copper transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Ajukan Penawaran' : 'Commercial Inquiry'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group rounded-brand-lg overflow-hidden border border-brand-gray-200 shadow-card hover:shadow-lifted bg-brand-black h-[320px] sm:h-[380px] transition-shadow duration-300">
                <img
                  src={asset('/assets/img/dump-truck-pit-mine.jpg')}
                  alt="PT Petroshield Global Nusantara energy and industrial operations"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* 2. CORE OPERATIONS SHOWCASE CARDS WITH INTERACTIVE IMAGE SWITCHER */}
          <div>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                {lang === 'id' ? 'Lini Bisnis & Aktivitas' : 'Business Lines & Operations'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black mb-3">
                {lang === 'id' ? 'Perdagangan Energi & Jasa Terpadu' : 'Energy Trading & Multi-Disciplinary Services'}
              </h2>
              <p className="text-brand-gray-600 text-base">
                {lang === 'id'
                  ? 'Sinergi pasokan energi batubara & komoditas energi lainnya bersama layanan PJK3, jasa keamanan, pest control, dan wellness program.'
                  : 'Integrating coal & broader energy trading with PJK3 safety engineering, security services, pest control, and employee wellness.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              {operationsShowcase.map((op, cardIdx) => {
                const currentIdx = activeGalleryIdx[op.id] || 0;
                const currentImg = op.images?.[currentIdx] || op.images?.[0];
                const highlights = t(op.highlights) || [];

                return (
                  <Reveal key={op.id} delay={cardIdx * 90}>
                    <article className="group relative h-full bg-white border border-brand-gray-200 hover:border-copper/40 rounded-brand-lg overflow-hidden shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col">
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-copper z-20 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" aria-hidden="true" />
                      <div className="relative w-full h-72 bg-brand-black overflow-hidden">
                        <img
                          key={currentImg?.src}
                          src={asset(currentImg?.src)}
                          alt={currentImg?.alt || t(op.title)}
                          loading="lazy"
                          style={currentImg?.objectPosition ? { objectPosition: currentImg.objectPosition } : undefined}
                          className="w-full h-full object-cover animate-panel-in transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-4 left-4 bg-brand-black/85 group-hover:bg-copper text-copper-light group-hover:text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded transition-colors duration-300">
                          {t(op.category)}
                        </span>
                      </div>

                      {op.images && op.images.length > 1 && (
                        <div className="flex gap-2.5 px-5 py-3 bg-brand-off border-b border-brand-gray-200 overflow-x-auto no-scrollbar">
                          {op.images.map((img, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveGalleryIdx((prev) => ({ ...prev, [op.id]: idx }))}
                              aria-label={`${t(op.title)} view ${idx + 1}`}
                              className={`relative flex-none w-20 h-14 rounded-md overflow-hidden border-2 transition-all duration-200 focus:outline-none ${
                                currentIdx === idx
                                  ? 'border-copper opacity-100 scale-105 shadow-sm'
                                  : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                              }`}
                            >
                              <img
                                src={asset(img.src)}
                                alt={img.alt}
                                style={img.objectPosition ? { objectPosition: img.objectPosition } : undefined}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <h3 className="font-heading font-bold text-xl text-brand-black group-hover:text-copper transition-colors mb-2">
                            {t(op.title)}
                          </h3>
                          <p className="text-brand-gray-600 text-sm sm:text-base leading-relaxed">
                            {t(op.desc)}
                          </p>
                        </div>
                        <ul
                          className={
                            highlights.length > 4
                              ? 'pt-3 border-t border-brand-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5'
                              : 'pt-3 border-t border-brand-gray-100 flex flex-wrap gap-3'
                          }
                        >
                          {highlights.map((hl, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-xs font-medium text-brand-gray-800 leading-snug">
                              <CheckCircle2 className="w-3.5 h-3.5 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* 3. MULTI-DISCIPLINARY SERVICE PORTFOLIO EXPLORER */}
          <div id="services" className="pt-8 border-t border-brand-gray-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-3">
                  {lang === 'id' ? 'Portofolio Lintas Disiplin' : 'Service Portfolio'}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-black tracking-tight leading-tight">
                  {lang === 'id' ? '5 Pilar Layanan Petroshield.' : '5 Integrated Business Pillars.'}
                </h2>
              </div>
              <p className="text-brand-gray-600 font-medium max-w-sm md:text-right text-sm sm:text-base">
                {lang === 'id'
                  ? 'Pilih setiap pilar layanan untuk meninjau cakupan teknis dan standar kerja kami.'
                  : 'Select any discipline below to review operational scope and service standards.'}
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
              <div className="w-full lg:w-1/3 flex flex-col gap-1 border-l border-brand-gray-200">
                {servicePortfolio.map((item) => {
                  const isActive = activeService.id === item.id;
                  return (
                    <React.Fragment key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveService(item)}
                        className={`text-left pl-6 py-4 transition-all duration-300 border-l-2 -ml-[1px] w-full ${
                          isActive
                            ? 'border-copper bg-copper-subtle'
                            : 'border-transparent hover:border-brand-gray-300 hover:bg-brand-gray-100/50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`font-heading text-xs font-bold pt-1 shrink-0 ${
                              isActive ? 'text-copper' : 'text-brand-gray-400'
                            }`}
                          >
                            {item.code}
                          </span>
                          <h3
                            className={`font-heading font-bold text-sm sm:text-base leading-snug ${
                              isActive ? 'text-brand-black' : 'text-brand-gray-600'
                            }`}
                          >
                            {t(item.title)}
                          </h3>
                        </div>
                      </button>

                      {isActive && (
                        <div className="lg:hidden pl-6 pr-3 py-3 border-l-2 border-copper -ml-[1px] bg-white rounded-r-brand">
                          <p className="text-sm text-brand-gray-600 leading-relaxed mb-4">
                            {t(item.summary)}
                          </p>
                          <div className="divide-y divide-brand-gray-100 text-xs">
                            {item.specs.map((row, idx) => (
                              <div key={idx} className="py-2 flex flex-col gap-0.5">
                                <span className="font-semibold text-brand-gray-600">{t(row.label)}</span>
                                <span className="text-brand-black font-medium">{t(row.value)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div
                key={activeService.id}
                className="hidden lg:block w-full lg:w-2/3 bg-white border border-brand-gray-200 rounded-brand-lg p-8 sm:p-10 shadow-subtle animate-panel-in"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-heading text-2xl text-copper font-bold">{activeService.code}</span>
                  <div className="h-px bg-brand-gray-200 flex-1" />
                </div>

                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-black mb-4 leading-tight">
                  {t(activeService.title)}
                </h3>

                <p className="text-brand-gray-600 text-base sm:text-lg leading-relaxed mb-8">
                  {t(activeService.summary)}
                </p>

                <div className="border-t border-brand-gray-200 divide-y divide-brand-gray-200">
                  {activeService.specs.map((row, i) => (
                    <div key={i} className="py-3.5 px-2 -mx-2 rounded hover:bg-brand-warm/70 transition-colors grid grid-cols-3 gap-4 text-sm">
                      <span className="text-brand-gray-600 font-medium">{t(row.label)}</span>
                      <span className="col-span-2 text-brand-black font-semibold">{t(row.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
