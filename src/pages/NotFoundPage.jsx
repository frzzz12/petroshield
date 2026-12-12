import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { useApp } from '../context/AppContext';

export default function NotFoundPage() {
  const { lang } = useApp();

  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-brand-warm pt-28 pb-20 px-5">
      <SEO noindex title="404 — Page Not Found | PT Petroshield Global Nusantara" />
      <div className="max-w-lg text-center space-y-6 bg-white border border-brand-gray-200 rounded-brand-lg p-10 shadow-card">
        <span className="font-heading font-extrabold text-6xl text-copper block">404</span>
        <h1 className="font-heading font-bold text-2xl text-brand-black">
          {lang === 'id' ? 'Halaman Tidak Ditemukan' : 'Page Not Found'}
        </h1>
        <p className="text-sm text-brand-gray-600 leading-relaxed">
          {lang === 'id'
            ? 'Halaman yang Anda cari mungkin telah dipindahkan atau alamat URL tidak sesuai.'
            : 'The page you are looking for could not be found or may have moved.'}
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-brand bg-copper hover:bg-copper-hover text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
