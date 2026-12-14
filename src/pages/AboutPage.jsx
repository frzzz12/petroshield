import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Layers,
  Globe2,
  Compass,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';

function MissionAccordionItem({ item, isOpen, onToggle, t }) {
  const details = t(item.details) || [];
  return (
    <div
      className={`border rounded-brand-lg overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-copper/40 shadow-card' : 'border-brand-gray-200 shadow-subtle'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full flex items-center gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left transition-colors duration-200 ${
          isOpen ? 'bg-copper-subtle/60' : 'bg-white hover:bg-brand-off'
        }`}
      >
        <span
          className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-200 ${
            isOpen
              ? 'bg-copper text-white'
              : 'bg-brand-off text-brand-gray-600 border border-brand-gray-200'
          }`}
        >
          {item.no}
        </span>
        <div className="flex-1">
          <span
            className={`font-heading font-semibold text-sm sm:text-base leading-snug block ${
              isOpen ? 'text-copper-dark' : 'text-brand-black'
            }`}
          >
            {t(item.title)}
          </span>
          <span className="text-xs sm:text-sm text-brand-gray-600 block mt-0.5">
            {t(item.summary)}
          </span>
        </div>
        <ChevronDown
          className={`shrink-0 w-4 h-4 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-copper' : 'text-brand-gray-600'
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[600px]' : 'max-h-0'
        }`}
      >
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 bg-white space-y-3 border-t border-brand-gray-100">
          {details.map((para, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-1" aria-hidden="true" />
              <p className="text-sm sm:text-base text-brand-gray-600 leading-relaxed">{para}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const { lang, t, content } = useApp();
  const [openMission, setOpenMission] = useState(0);
  const { company, overview, visionMission, history, commitments, businessValues, governance } =
    content;

  const highlights = [
    {
      icon: Layers,
      label: lang === 'id' ? 'Batubara & Energi Lainnya' : 'Coal & Energy Trading',
      desc:
        lang === 'id'
          ? 'Perdagangan batubara multi-GAR serta komoditas energi terukur mutunya'
          : 'Quality-controlled multi-GAR coal and broader energy supply',
    },
    {
      icon: ShieldCheck,
      label: lang === 'id' ? 'PJK3 & Jasa Keamanan' : 'PJK3 & Security Services',
      desc:
        lang === 'id'
          ? 'Solusi keselamatan kerja (K3), inspeksi kepatuhan, dan pengamanan aset'
          : 'Occupational safety compliance (PJK3) and disciplined site security',
    },
    {
      icon: Globe2,
      label: lang === 'id' ? 'Pest Control & Wellness' : 'Pest Control & Wellness',
      desc:
        lang === 'id'
          ? 'Pengendalian hama fasilitas dan program kesehatan kerja karyawan terpadu'
          : 'Integrated facility pest management and corporate workforce wellness',
    },
  ];

  const breadcrumbs = [{ label: 'About Us' }];

  return (
    <div>
      <SEO breadcrumbs={breadcrumbs} />

      <PageHeader
        label={lang === 'id' ? 'Tentang Perusahaan' : 'About Us'}
        title={lang === 'id' ? `Tentang ${company.name}` : `About ${company.name}`}
        desc={t(company.tagline)}
        breadcrumbs={breadcrumbs}
      />

      {/* 1. OVERVIEW & COMPANY STORY */}
      <section className="py-20 sm:py-24 bg-brand-warm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4 flex flex-col gap-6">
              <div className="group rounded-brand-lg overflow-hidden shadow-card hover:shadow-lifted border border-brand-gray-200 h-[360px] bg-brand-black transition-shadow duration-300">
                <img
                  src={asset('/assets/img/portrait-engineers-work-hours-job-site.jpg')}
                  alt="Engineering and safety supervision at coal mining site"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="bg-white border border-brand-gray-200 rounded-brand-lg p-6 shadow-subtle space-y-4">
                {highlights.map(({ icon: Icon, label, desc }, idx) => (
                  <div
                    key={idx}
                    className="group flex items-start gap-3 p-2 -m-2 rounded-brand hover:bg-brand-warm/80 transition-colors duration-200"
                  >
                    <div className="shrink-0 w-9 h-9 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center mt-0.5 transition-colors duration-300">
                      <Icon className="w-4 h-4 text-copper group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-black group-hover:text-copper transition-colors">{label}</p>
                      <p className="text-xs text-brand-gray-600 leading-snug">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-8 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-3">
                  {t(overview.eyebrow)}
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black leading-tight">
                  {t(overview.headline)}
                </h2>
              </div>

              <div className="space-y-5 text-base text-brand-gray-600 leading-[1.85]">
                {(t(overview.paragraphs) || []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p>
                  {lang === 'id'
                    ? 'Sebagai perusahaan multidisiplin berlandaskan Good Corporate Governance (GCG), PT Petroshield Global Nusantara mengintegrasikan keandalan perdagangan energi dengan layanan PJK3, pest control, jasa keamanan, dan wellness program untuk mendukung kelangsungan usaha mitra secara aman dan berkelanjutan.'
                    : 'As a multi-disciplinary enterprise grounded in Good Corporate Governance (GCG), PT Petroshield Global Nusantara integrates dependable energy trading with PJK3 safety services, pest control, security guarding, and corporate wellness programs to keep client operations safe, compliant, and resilient.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/company-profile"
                  className="btn-copper-sheen group inline-flex items-center gap-2 px-6 py-3 rounded-brand bg-copper text-white text-sm font-semibold hover:bg-copper-hover shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>{lang === 'id' ? 'Lihat Profil Perusahaan' : 'View Company Profile'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-brand bg-white border border-brand-gray-200 text-brand-black text-sm font-semibold hover:border-copper hover:text-copper transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>{lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION */}
      <section id="vision-mission" className="py-20 sm:py-24 bg-white border-t border-brand-gray-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
              {t(visionMission.eyebrow)}
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black mb-6">
              {t(visionMission.title)}
            </h2>

            <div className="bg-gradient-to-br from-brand-black via-[#4D140E] to-copper-dark rounded-brand-lg p-8 sm:p-10 lg:p-12 relative overflow-hidden shadow-card">
              <div className="relative z-10 flex items-start gap-4 sm:gap-5">
                <div className="shrink-0 w-11 h-11 bg-white/15 rounded-brand-lg flex items-center justify-center mt-0.5">
                  <Compass className="w-5 h-5 text-copper-light" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper-light block mb-2">
                    {lang === 'id' ? 'Visi Korporasi' : 'Our Vision'}
                  </span>
                  <p className="text-white text-lg sm:text-xl lg:text-2xl leading-relaxed font-medium">
                    {t(visionMission.vision)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-heading font-bold text-brand-black mb-5">
              {lang === 'id' ? '4 Pilar Misi Perusahaan' : '4 Strategic Mission Pillars'}
            </h3>
            <div className="space-y-3">
              {visionMission.missions.map((item, i) => (
                <MissionAccordionItem
                  key={item.no}
                  item={item}
                  isOpen={openMission === i}
                  onToggle={() => setOpenMission(openMission === i ? null : i)}
                  t={t}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY HISTORY & MILESTONES */}
      <section id="history" className="py-20 sm:py-24 bg-brand-warm border-t border-brand-gray-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
              {lang === 'id' ? 'Perjalanan Perusahaan' : 'Corporate Journey'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black mb-3">
              {lang === 'id' ? 'Sejarah & Tonggak Perkembangan' : 'History & Key Milestones'}
            </h2>
            <p className="text-brand-gray-600 text-base leading-relaxed">{t(history.intro)}</p>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-brand-gray-200 space-y-6 max-w-4xl">
            {history.milestones.map((item, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div className="relative group py-3 px-4 -mx-4 rounded-brand-lg hover:bg-white hover:shadow-subtle transition-all duration-300">
                  <span className="absolute -left-[15px] sm:-left-[31px] top-4.5 w-3.5 h-3.5 rounded-full bg-white border-4 border-copper group-hover:scale-125 group-hover:ring-4 group-hover:ring-copper/20 transition-all duration-300" />
                  <span className="font-heading font-bold text-copper text-base block mb-1">
                    {t(item.period)}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-brand-black group-hover:text-copper-dark mb-2 transition-colors">
                    {t(item.title)}
                  </h3>
                  <p className="text-brand-gray-600 text-base leading-relaxed mb-0">
                    {t(item.desc)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {history.achievements.map((ach, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="group h-full bg-white border border-brand-gray-200 hover:border-copper/40 rounded-brand-lg p-7 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <span className="text-xs font-bold uppercase tracking-wider text-copper bg-copper-subtle group-hover:bg-copper group-hover:text-white px-3 py-1 rounded-md inline-block mb-3 transition-colors duration-300">
                    {ach.metric}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-brand-black mb-2">
                    {t(ach.label)}
                  </h3>
                  <p className="text-brand-gray-600 text-sm leading-relaxed mb-0">{t(ach.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE PRINCIPLES & BUSINESS VALUES */}
      <section className="py-20 sm:py-24 bg-brand-off border-t border-brand-gray-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                {lang === 'id' ? 'Prinsip Kerja' : 'Core Principles'}
              </span>
              <h2 className="text-3xl font-heading font-bold text-brand-black mb-8">
                {lang === 'id' ? '4 Komitmen Perusahaan' : '4 Corporate Commitments'}
              </h2>
              <div className="border-t border-brand-gray-200 divide-y divide-brand-gray-200">
                {commitments.map((item) => (
                  <div key={item.no} className="py-6 grid grid-cols-[44px_1fr] gap-4 items-start">
                    <span className="font-heading font-bold text-xl text-copper leading-snug">{item.no}</span>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-brand-black mb-1">{t(item.title)}</h3>
                      <p className="text-sm text-brand-gray-600 leading-relaxed">{t(item.desc)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                {lang === 'id' ? 'Keunggulan Kemitraan' : 'Value Proposition'}
              </span>
              <h2 className="text-3xl font-heading font-bold text-brand-black mb-8">
                {lang === 'id' ? 'Nilai Bisnis Petroshield' : 'Petroshield Business Values'}
              </h2>
              <div className="border-t border-brand-gray-200 divide-y divide-brand-gray-200">
                {businessValues.map((val) => (
                  <div key={val.no} className="py-6 grid grid-cols-[44px_1fr] gap-4 items-start">
                    <span className="font-heading font-bold text-xl text-crimson leading-snug">{val.no}</span>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-brand-black mb-1">{t(val.title)}</h3>
                      <p className="text-sm text-brand-gray-600 leading-relaxed">{t(val.desc)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP & GOOD CORPORATE GOVERNANCE (GCG) */}
      <section id="governance" className="py-20 sm:py-24 bg-white border-t border-brand-gray-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-brand-black text-white rounded-brand-lg p-8 sm:p-12 relative overflow-hidden">
            <div className="max-w-3xl relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[2.5px] text-copper-light">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Good Corporate Governance (GCG)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white leading-tight">
                {lang === 'id'
                  ? 'Komitmen Kepatuhan Hukum & Tata Kelola Beretika'
                  : 'Commitment to Regulatory Compliance & Ethical Governance'}
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                {t(governance.gcgText)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {governance.gcgPillars.map((pillar, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div className="group relative h-full bg-brand-warm border border-brand-gray-200 hover:border-copper/40 hover:bg-white rounded-brand-lg p-7 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-copper origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-copper bg-copper-subtle group-hover:bg-copper group-hover:text-white px-2.5 py-1 rounded inline-block mb-3 transition-colors duration-300">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-black mb-2">
                    {t(pillar.title)}
                  </h3>
                  <p className="text-sm text-brand-gray-600 leading-relaxed mb-0">{t(pillar.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
