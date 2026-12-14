import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  UserCheck,
  Send,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { lang, t, content, submitContactMessage } = useApp();
  const { company } = content;

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subject: lang === 'id' ? 'Perdagangan Batubara & Energi Lainnya' : 'Coal & Energy Trading Inquiry',
    message: '',
    gdprConsent: false,
  });
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(company.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard access failure
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = submitContactMessage({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      organization: formData.organization.trim(),
      subject: formData.subject,
      message: formData.message.trim(),
      gdprConsent: formData.gdprConsent,
    });
    setSubmittedRecord(record);
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      subject: lang === 'id' ? 'Perdagangan Batubara & Energi Lainnya' : 'Coal & Energy Trading Inquiry',
      message: '',
      gdprConsent: false,
    });
  };

  const breadcrumbs = [{ label: 'Contact' }];
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=106.75%2C-6.30%2C106.95%2C-6.12&layer=mapnik`;

  return (
    <div>
      <SEO
        breadcrumbs={breadcrumbs}
        schemaData={{
          '@type': 'ContactPage',
          name: lang === 'id' ? 'Hubungi PT Petroshield Global Nusantara' : 'Contact PT Petroshield Global Nusantara',
          mainEntity: {
            '@type': 'Organization',
            name: company.name,
            email: company.email,
          },
        }}
      />

      <PageHeader
        label={lang === 'id' ? 'Layanan & Penawaran' : 'Get In Touch'}
        title={lang === 'id' ? 'Kontak & Informasi Perusahaan' : 'Contact & Commercial Desk'}
        desc={
          lang === 'id'
            ? `Hubungi tim kami di ${company.email} untuk kebutuhan perdagangan batubara & energi lainnya, layanan PJK3, pest control, jasa keamanan, maupun wellness program.`
            : `Reach our commercial & multi-service team at ${company.email} for coal & energy trading, PJK3 safety, pest control, security services, or wellness program inquiries.`
        }
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 sm:py-28 bg-brand-warm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Col: Contact Details & Map */}
            <Reveal className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                  {lang === 'id' ? 'Kontak Resmi' : 'Official Channels'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-black mb-4">
                  {company.name}
                </h2>
                <p className="text-brand-gray-600 text-base leading-relaxed">
                  {lang === 'id'
                    ? 'Kami siap melayani penawaran perdagangan batubara & energi lainnya, jasa PJK3, pest control, jasa keamanan, hingga wellness program perusahaan.'
                    : 'We welcome commercial inquiries across coal & energy trading, PJK3 occupational safety, integrated pest control, security services, and corporate wellness.'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="group flex items-start justify-between gap-4 p-5 bg-white rounded-brand-lg border border-brand-gray-200 hover:border-copper/40 shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center text-copper group-hover:text-white shrink-0 transition-colors duration-300">
                      <Mail className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-base text-brand-black mb-1">
                        {lang === 'id' ? 'Email Resmi Pemasaran & Kontak' : 'Official Marketing & Contact Email'}
                      </h3>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-sm font-semibold text-copper hover:underline break-all"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={lang === 'id' ? 'Salin email' : 'Copy email'}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-brand border border-brand-gray-200 text-xs font-semibold text-brand-gray-600 hover:border-copper hover:text-copper hover:bg-copper-subtle/50 active:scale-95 transition-all duration-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                  </button>
                </div>

                <div className="group flex items-start gap-4 p-5 bg-white rounded-brand-lg border border-brand-gray-200 hover:border-copper/40 shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center text-copper group-hover:text-white shrink-0 transition-colors duration-300">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-brand-black mb-1">
                      {lang === 'id' ? 'Alamat Kantor & Lokasi Tambang' : 'Office Address & Mining Site'}
                    </h3>
                    <p className="text-sm text-brand-gray-600 leading-relaxed mb-1">
                      <strong className="text-brand-black">{lang === 'id' ? 'Kantor:' : 'Office:'}</strong>{' '}
                      {t(company.officeAddress)}
                    </p>
                    <p className="text-sm text-brand-gray-600 leading-relaxed mb-0">
                      <strong className="text-brand-black">{lang === 'id' ? 'Tambang:' : 'Site:'}</strong>{' '}
                      {t(company.miningSite)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="group flex items-start gap-3.5 p-5 bg-white rounded-brand-lg border border-brand-gray-200 hover:border-copper/40 shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
                    <div className="w-10 h-10 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center text-copper group-hover:text-white shrink-0 transition-colors duration-300">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-brand-black mb-0.5">
                        {lang === 'id' ? 'Telepon' : 'Telephone'}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-gray-600 mb-0">{company.telephone}</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3.5 p-5 bg-white rounded-brand-lg border border-brand-gray-200 hover:border-copper/40 shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
                    <div className="w-10 h-10 rounded-brand bg-copper-subtle group-hover:bg-copper flex items-center justify-center text-copper group-hover:text-white shrink-0 transition-colors duration-300">
                      <UserCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-brand-black mb-0.5">
                        {lang === 'id' ? 'Kontak Person' : 'Contact Person'}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-gray-600 mb-0">{t(company.contactPerson)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-brand-lg overflow-hidden border border-brand-gray-200 shadow-subtle hover:shadow-card transition-shadow duration-300 h-72 sm:h-80 bg-brand-gray-100">
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title={
                    lang === 'id'
                      ? 'Peta Lokasi Perwakilan PT Petroshield Global Nusantara'
                      : 'PT Petroshield Global Nusantara Representative Map'
                  }
                />
              </div>
            </Reveal>

            {/* Right Col: Contact & Feedback Form */}
            <Reveal delay={120} className="lg:col-span-6 bg-white border border-brand-gray-200 rounded-brand-lg p-8 sm:p-10 shadow-card">
              <span className="text-xs font-semibold uppercase tracking-[2.5px] text-copper block mb-2">
                {lang === 'id' ? 'Formulir Pesan & Penawaran' : 'Send Inquiry or Feedback'}
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-black mb-6">
                {lang === 'id' ? 'Kirim Pesan kepada Tim Kami' : 'Write to Our Team'}
              </h2>

              {submittedRecord ? (
                <div className="p-8 bg-green-50 border border-green-200 rounded-brand text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                  <h3 className="font-heading font-bold text-xl text-green-900">
                    {lang === 'id' ? 'Pesan Siap Dikirim!' : 'Thank You — Message Prepared!'}
                  </h3>
                  <p className="text-sm text-green-800 leading-relaxed">
                    {lang === 'id'
                      ? `Terima kasih, ${submittedRecord.name}. Klik tombol di bawah untuk mengirim langsung pesan Anda ke ${company.email} melalui aplikasi email Anda.`
                      : `Thank you, ${submittedRecord.name}. Click below to dispatch your inquiry directly to ${company.email} via your email client.`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${company.email}?subject=${encodeURIComponent(submittedRecord.subject)}&body=${encodeURIComponent(
                        `Name: ${submittedRecord.name}\nOrganization: ${submittedRecord.organization || '-'}\nPhone: ${submittedRecord.phone || '-'}\n\n${submittedRecord.message}`
                      )}`}
                      className="px-5 py-2.5 bg-copper text-white rounded-brand text-xs font-semibold uppercase tracking-wider hover:bg-copper-hover transition-colors"
                    >
                      {lang === 'id' ? 'Kirim via Email' : 'Send via Email Client'}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-5 py-2.5 bg-white border border-green-300 text-green-900 rounded-brand text-xs font-semibold uppercase tracking-wider hover:bg-green-100 transition-colors"
                    >
                      {lang === 'id' ? 'Tulis Pesan Baru' : 'Send Another Message'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                        {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === 'id' ? 'Masukkan nama Anda' : 'Enter your full name'}
                        className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                        {lang === 'id' ? 'Alamat Email *' : 'Email Address *'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                        {lang === 'id' ? 'Nomor Telepon / WhatsApp' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+62 ..."
                        className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                        {lang === 'id' ? 'Perusahaan / Organisasi' : 'Company / Organization'}
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder={lang === 'id' ? 'Nama perusahaan' : 'Company name'}
                        className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                      {lang === 'id' ? 'Subjek / Topik *' : 'Subject *'}
                    </label>
                    <select
                      id="contact-subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                    >
                      <option value={lang === 'id' ? 'Perdagangan Batubara & Energi Lainnya' : 'Coal & Energy Trading Inquiry'}>
                        {lang === 'id' ? 'Perdagangan Batubara & Energi Lainnya' : 'Coal & Energy Trading Inquiry'}
                      </option>
                      <option value={lang === 'id' ? 'Layanan PJK3 (Keselamatan & Kesehatan Kerja)' : 'PJK3 Occupational Safety Services'}>
                        {lang === 'id' ? 'Layanan PJK3 (Keselamatan & Kesehatan Kerja)' : 'PJK3 Occupational Safety Services'}
                      </option>
                      <option value={lang === 'id' ? 'Layanan Pest Control Terpadu' : 'Integrated Pest Control Services'}>
                        {lang === 'id' ? 'Layanan Pest Control Terpadu' : 'Integrated Pest Control Services'}
                      </option>
                      <option value={lang === 'id' ? 'Jasa Keamanan (Security Services)' : 'Corporate & Site Security Services'}>
                        {lang === 'id' ? 'Jasa Keamanan (Security Services)' : 'Corporate & Site Security Services'}
                      </option>
                      <option value={lang === 'id' ? 'Corporate Wellness Program' : 'Corporate Wellness Program'}>
                        {lang === 'id' ? 'Corporate Wellness Program' : 'Corporate Wellness Program'}
                      </option>
                      <option value={lang === 'id' ? 'Kemitraan & Pertanyaan Umum' : 'Partnership & General Inquiry'}>
                        {lang === 'id' ? 'Kemitraan & Pertanyaan Umum' : 'Partnership & General Inquiry'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-brand-gray-600 mb-2">
                      {lang === 'id' ? 'Isi Pesan *' : 'Message *'}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        lang === 'id'
                          ? 'Tuliskan kebutuhan kalori GAR, kuantitas, pertanyaan, atau masukan Anda...'
                          : 'Share your required GAR calorific specs, volume inquiry, question, or feedback...'
                      }
                      className="w-full px-4 py-3 rounded-brand border border-brand-gray-200 bg-brand-warm text-brand-gray-800 text-sm focus:outline-none focus:border-copper"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-brand-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.gdprConsent}
                      onChange={(e) => setFormData({ ...formData, gdprConsent: e.target.checked })}
                      className="mt-0.5 rounded border-brand-gray-300 text-copper focus:ring-copper"
                    />
                    <span>
                      {lang === 'id'
                        ? `Saya menyetujui pemrosesan data pertanyaan ini oleh ${company.name} untuk keperluan tindak lanjut komunikasi (selaras standar privasi data GDPR). *`
                        : `I consent to ${company.name} processing this inquiry strictly to respond to my request in accordance with GDPR data protection principles. *`}
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-copper-sheen group w-full py-4 px-6 rounded-brand font-semibold text-sm uppercase tracking-wider text-white bg-copper hover:bg-copper-hover shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Kirim Pesan Sekarang' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
