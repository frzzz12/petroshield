import { siteConfig } from './siteConfig.js';

/**
 * Shared route SEO metadata manifest for the 4 core website pages:
 * Home (/), About Us (/about), Company Profile (/company-profile), Contact (/contact).
 */
export const seoRoutes = {
  '/': {
    title: {
      en: 'PT Petroshield Global Nusantara — Reliable Partner in the Coal Mining Industry',
      id: 'PT Petroshield Global Nusantara — Mitra Tepercaya Industri Pertambangan Batubara',
    },
    description: {
      en: 'PT Petroshield Global Nusantara is a coal mining company focused on producing and supplying quality-controlled multi-GAR coal for domestic and international export markets.',
      id: 'PT Petroshield Global Nusantara adalah perusahaan pertambangan batubara yang berfokus pada produksi dan pasokan batubara multi-GAR terkontrol untuk pasar domestik dan ekspor internasional.',
    },
    keywords: 'PT Petroshield Global Nusantara, Petroshield, multi-GAR coal, coal mining Indonesia, batubara Indonesia, coal supplier, export thermal coal',
    ogType: 'website',
  },
  '/about': {
    title: {
      en: 'About Us — Vision, Mission, History & Governance | PT Petroshield Global Nusantara',
      id: 'Tentang Kami — Visi, Misi, Sejarah & Tata Kelola | PT Petroshield Global Nusantara',
    },
    description: {
      en: 'Learn about PT Petroshield Global Nusantara: our vision, mission, corporate history, core commitments, business values, and Good Corporate Governance (GCG).',
      id: 'Pelajari PT Petroshield Global Nusantara: visi, misi, sejarah perusahaan, komitmen kerja, nilai bisnis, dan Tata Kelola Perusahaan yang Baik (GCG).',
    },
    keywords: 'about PT Petroshield Global Nusantara, coal mining vision mission, Good Corporate Governance Indonesia',
    ogType: 'article',
  },
  '/company-profile': {
    title: {
      en: 'Company Profile & Multi-GAR Coal Operations | PT Petroshield Global Nusantara',
      id: 'Profil Perusahaan & Operasional Batubara Multi-GAR | PT Petroshield Global Nusantara',
    },
    description: {
      en: 'Official Company Profile of PT Petroshield Global Nusantara: coal mining operations, quality-controlled multi-GAR coal specifications, domestic & export supply, and downloadable PDF profile.',
      id: 'Profil Perusahaan resmi PT Petroshield Global Nusantara: operasional tambang batubara, spesifikasi batubara multi-GAR, pasokan domestik & ekspor, serta dokumen PDF profil.',
    },
    keywords: 'PT Petroshield Global Nusantara company profile, multi-GAR coal specifications, Indonesian coal export, calorific value GAR',
    ogType: 'article',
  },
  '/contact': {
    title: {
      en: 'Contact Us — Commercial & Marketing Desk | PT Petroshield Global Nusantara',
      id: 'Kontak Kami — Pemasaran & Penawaran Komersial | PT Petroshield Global Nusantara',
    },
    description: {
      en: `Get in touch with PT Petroshield Global Nusantara for multi-GAR coal supply inquiries, partnerships, or feedback at ${siteConfig.primaryEmail}.`,
      id: `Hubungi PT Petroshield Global Nusantara untuk penawaran pasokan batubara multi-GAR, kemitraan bisnis, atau pertanyaan melalui ${siteConfig.primaryEmail}.`,
    },
    keywords: 'contact PT Petroshield Global Nusantara, marketing.prod@petroshield.id, coal inquiry Indonesia',
    ogType: 'website',
  },
};
