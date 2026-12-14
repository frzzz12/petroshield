import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, FileDown } from 'lucide-react';
import { asset } from '../utils/asset';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../config/siteConfig';

export default function Footer() {
  const { lang, t, content } = useApp();
  const { company } = content;

  return (
    <footer className="bg-brand-black text-brand-gray-400 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid matching reference Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white rounded-brand p-1.5 shadow-sm">
                <img
                  src={asset('/assets/logo.png')}
                  alt={company.name}
                  className="h-11 w-auto"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-hero font-bold text-sm text-white uppercase tracking-wide">
                  PT Petroshield
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[1.6px] text-copper-light">
                  Global Nusantara
                </span>
              </div>
            </Link>
            <div className="text-white/90 text-sm leading-relaxed">
              <p className="font-semibold text-white">{t(company.tagline)}</p>
              <p className="text-brand-gray-400 text-xs">{t(company.subHeader)}</p>
            </div>
            <p className="text-sm text-brand-gray-400 leading-relaxed">
              {lang === 'id'
                ? 'Perusahaan multidisiplin di bidang perdagangan batubara & energi lainnya, PJK3, pest control, jasa keamanan, dan wellness program.'
                : 'A multi-disciplinary company operating across coal & energy trading, PJK3 safety services, pest control, security guarding, and wellness programs.'}
            </p>
          </div>

          {/* Col 2: Navigation (Strictly 4 Pages) */}
          <div>
            <h4 className="text-white font-semibold text-base font-body mb-5 relative after:content-[''] after:block after:w-6 after:h-[2px] after:bg-copper-light after:mt-2">
              {lang === 'id' ? 'Navigasi' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/company-profile" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  {lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Profile & Resources */}
          <div>
            <h4 className="text-white font-semibold text-base font-body mb-5 relative after:content-[''] after:block after:w-6 after:h-[2px] after:bg-copper-light after:mt-2">
              {lang === 'id' ? 'Profil & Operasi' : 'Profile & Operations'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about#vision-mission" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  {lang === 'id' ? 'Visi & Misi' : 'Vision & Mission'}
                </Link>
              </li>
              <li>
                <Link to="/about#governance" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  {lang === 'id' ? 'Tata Kelola (GCG)' : 'Leadership & GCG'}
                </Link>
              </li>
              <li>
                <Link to="/company-profile#services" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  {lang === 'id' ? 'Portofolio Layanan Multidisiplin' : 'Multi-Disciplinary Services'}
                </Link>
              </li>
              <li>
                <a
                  href={asset(siteConfig.pdfProfilePath)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1.5"
                >
                  <FileDown className="w-3.5 h-3.5 text-copper-light" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Unduh Profil Perusahaan (PDF)' : 'Company Profile (PDF)'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-white font-semibold text-base font-body mb-5 relative after:content-[''] after:block after:w-6 after:h-[2px] after:bg-copper-light after:mt-2">
              {lang === 'id' ? 'Kontak Resmi' : 'Corporate Contact'}
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-copper-light shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{t(company.officeAddress)}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-copper-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-copper-light shrink-0" aria-hidden="true" />
                <span>{company.telephone}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-gray-400">
          <p>
            © {new Date().getFullYear()} {company.name}.{' '}
            {lang === 'id' ? 'Seluruh Hak Cipta Dilindungi.' : 'All Rights Reserved.'}
          </p>
          <p className="text-brand-gray-400/80">{t(company.tagline)}</p>
        </div>
      </div>
    </footer>
  );
}
