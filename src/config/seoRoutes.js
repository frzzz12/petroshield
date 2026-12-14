import { siteConfig } from './siteConfig.js';

/**
 * Shared route SEO metadata manifest for the 4 core website pages:
 * Home (/), About Us (/about), Company Profile (/company-profile), Contact (/contact).
 */
export const seoRoutes = {
  '/': {
    title: {
      en: 'PT Petroshield Global Nusantara — Energy Trading & Multi-Disciplinary Services',
      id: 'PT Petroshield Global Nusantara — Perdagangan Energi & Jasa Multidisiplin',
    },
    description: {
      en: 'PT Petroshield Global Nusantara delivers coal & energy commodity trading, PJK3 occupational safety services, pest control, security services, and corporate wellness programs.',
      id: 'PT Petroshield Global Nusantara menghadirkan perdagangan batubara & energi lainnya, layanan PJK3, pest control, jasa keamanan, dan wellness program multidisiplin.',
    },
    keywords: 'PT Petroshield Global Nusantara, perdagangan energi, batubara multi-GAR, PJK3, pest control, jasa keamanan, wellness program, Indonesia',
    ogType: 'website',
  },
  '/about': {
    title: {
      en: 'About Us — Vision, Mission, History & Governance | PT Petroshield Global Nusantara',
      id: 'Tentang Kami — Visi, Misi, Sejarah & Tata Kelola | PT Petroshield Global Nusantara',
    },
    description: {
      en: 'Learn about PT Petroshield Global Nusantara: our multi-disciplinary energy trading, PJK3, security, pest control, and wellness approach governed by Good Corporate Governance.',
      id: 'Pelajari PT Petroshield Global Nusantara: pendekatan multidisiplin perdagangan energi, PJK3, jasa keamanan, pest control, dan wellness program berlandaskan GCG.',
    },
    keywords: 'about PT Petroshield Global Nusantara, multi-disciplinary company Indonesia, PJK3 GCG, corporate vision mission',
    ogType: 'article',
  },
  '/company-profile': {
    title: {
      en: 'Company Profile — Energy, PJK3, Security, Pest Control & Wellness | PT Petroshield',
      id: 'Profil Perusahaan — Energi, PJK3, Keamanan, Pest Control & Wellness | PT Petroshield',
    },
    description: {
      en: 'Explore PT Petroshield Global Nusantara service portfolios: multi-GAR coal & energy trading, PJK3 OHS services, integrated pest control, security guarding, and wellness programs.',
      id: 'Jelajahi lini bisnis PT Petroshield Global Nusantara: perdagangan batubara & energi, PJK3, pest control, jasa keamanan, dan wellness program.',
    },
    keywords: 'PT Petroshield Global Nusantara company profile, multi-GAR coal, energy trading, PJK3 Indonesia, pest control, jasa keamanan, wellness program',
    ogType: 'article',
  },
  '/contact': {
    title: {
      en: 'Contact Us — Energy & Multi-Service Commercial Desk | PT Petroshield Global Nusantara',
      id: 'Kontak Kami — Pemasaran Energi & Jasa Terpadu | PT Petroshield Global Nusantara',
    },
    description: {
      en: `Get in touch with PT Petroshield Global Nusantara at ${siteConfig.primaryEmail} for coal & energy trading, PJK3, pest control, security services, or corporate wellness inquiries.`,
      id: `Hubungi PT Petroshield Global Nusantara di ${siteConfig.primaryEmail} untuk penawaran batubara & energi, layanan PJK3, pest control, jasa keamanan, maupun wellness program.`,
    },
    keywords: 'contact PT Petroshield Global Nusantara, marketing.prod@petroshield.id, PJK3 inquiry, energy trading Indonesia',
    ogType: 'website',
  },
};
