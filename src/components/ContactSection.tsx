import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Copy, Check, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  currentLang: 'tr' | 'en';
}

export default function ContactSection({ currentLang }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('CGI & 3D Animasyon');
  const [timeline, setTimeline] = useState('1-2 Hafta');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Create mailto link with details
    const subject = encodeURIComponent(`[Proje Talebi] ${projectType} - ${name}`);
    const body = encodeURIComponent(
      `İsim / Firma: ${name}\nE-posta / Telefon: ${email}\nProje Türü: ${projectType}\nTermin / Süre: ${timeline}\n\nDetaylar:\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Merhaba Yunus Bey, portfolyonuzu inceledim. ${name ? `${name} olarak ` : ''}${projectType} konusunda bir proje için görüşmek istiyorum.`
    );
    window.open(`https://wa.me/905396551579?text=${text}`, '_blank');
  };

  const projectTypes = currentLang === 'tr' ? [
    'CGI & 3D Animasyon',
    'Post Prodüksiyon & Kurgu',
    'Sosyal Medya & UGC Reels Paketi',
    '3D Modelleme & Ürün Render',
    'Ambalaj & Grafik Tasarımı',
    'Diğer / Özel İş Birliği',
  ] : [
    'CGI & 3D Animation',
    'Post-Production & Editing',
    'Social & UGC Reels Package',
    '3D Modeling & Product Render',
    'Packaging & Brand Design',
    'Other / Custom Collaboration',
  ];

  return (
    <section id="iletisim" className="py-24 bg-[#0c0d10] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>05. {currentLang === 'tr' ? 'Birlikte Çalışalım' : 'Let\'s Collaborate'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display text-balance">
            {currentLang === 'tr' ? 'Bir Sonraki Projenizi Hayata Geçirelim' : 'Bring Your Next Project to Reality'}
          </h2>
          <p className="text-base text-zinc-300">
            {currentLang === 'tr'
              ? 'Markanız için viral bir CGI reklamı, yüksek tempolu video kurgusu, 3D ürün görselleştirmesi veya uzun soluklu bir prodüksiyon ortaklığı için hemen iletişime geçin.'
              : 'Whether you require a viral 3D commercial, high-retention video post-production, or a complete packaging design pipeline, let’s discuss your vision.'
            }
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-zinc-400 font-medium">
                    {currentLang === 'tr' ? 'E-Posta Adresi' : 'Primary Email'}
                  </span>
                  <p className="text-sm font-bold text-white font-mono break-all">
                    {PERSONAL_INFO.email}
                  </p>
                  <p className="text-[11px] text-zinc-500 font-mono">
                    {PERSONAL_INFO.altEmail}
                  </p>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer shrink-0 ml-2"
                title={currentLang === 'tr' ? 'E-postayı Kopyala' : 'Copy Email'}
                aria-label="Copy email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-zinc-400 font-medium">
                    {currentLang === 'tr' ? 'Telefon & WhatsApp' : 'Phone & WhatsApp'}
                  </span>
                  <p className="text-sm font-bold text-white font-mono">
                    {PERSONAL_INFO.phone}
                  </p>
                  <span className="inline-block text-[11px] text-emerald-400 font-medium">
                    {currentLang === 'tr' ? 'WhatsApp Üzerinden Hızlı Yanıt' : 'Fast Response via WhatsApp'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0 ml-2">
                <button
                  onClick={handleCopyPhone}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                  title={currentLang === 'tr' ? 'Numarayı Kopyala' : 'Copy Phone Number'}
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <a
                  href="https://wa.me/905396551579"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40 rounded-lg transition-colors"
                  title="WhatsApp Sohbeti Başlat"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs text-zinc-400 font-medium">
                  {currentLang === 'tr' ? 'Konum & Çalışma Modeli' : 'Location & Availability'}
                </span>
                <p className="text-sm font-bold text-white">
                  {PERSONAL_INFO.location}
                </p>
                <p className="text-[11px] text-zinc-400">
                  {currentLang === 'tr' ? 'Uzaktan (Remote) & İstanbul İçi Hibrit Projeler' : 'Remote Global & Istanbul Hybrid'}
                </p>
              </div>
            </div>

            {/* Verified Platforms Grid */}
            <div className="p-6 bg-[#121316] border border-zinc-800 rounded-2xl space-y-3">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                {currentLang === 'tr' ? 'Doğrulanmış Profil Bağlantıları' : 'Verified Profile Links'}
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={PERSONAL_INFO.vimeo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-400/50 hover:text-white text-zinc-300 transition-colors flex items-center justify-between"
                >
                  <span>Vimeo Kanalı</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.artstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-400/50 hover:text-white text-zinc-300 transition-colors flex items-center justify-between"
                >
                  <span>ArtStation 3D</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.bionluk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-400/50 hover:text-white text-zinc-300 transition-colors flex items-center justify-between"
                >
                  <span>Bionluk Pro</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-400/50 hover:text-white text-zinc-300 transition-colors flex items-center justify-between"
                >
                  <span>LinkedIn Profil</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white font-display">
                  {currentLang === 'tr' ? 'Hızlı Proje Talebi & Teklif Formu' : 'Fast Project Brief & Quotation'}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {currentLang === 'tr'
                    ? 'Projenizin türünü seçin ve detayları girin; en geç 24 saat içinde dönüş yapayım.'
                    : 'Select your project scope and submit details; I will review and reply within 24 hours.'
                  }
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4 bg-zinc-900/60 rounded-xl border border-emerald-500/30 p-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    {currentLang === 'tr' ? 'Talebiniz Hazırlandı!' : 'Inquiry Ready!'}
                  </h4>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto">
                    {currentLang === 'tr'
                      ? 'E-posta istemciniz açıldı. Alternatif olarak WhatsApp üzerinden de anında yazabilirsiniz.'
                      : 'Your email client has been prepared. You may also contact me directly via WhatsApp.'
                    }
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-semibold text-amber-400 hover:underline cursor-pointer"
                  >
                    {currentLang === 'tr' ? 'Yeni Talep Oluştur' : 'Submit Another Inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">
                        {currentLang === 'tr' ? 'Adınız / Firma Adı *' : 'Your Name / Company *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={currentLang === 'tr' ? 'Örn: Ahmet Yılmaz' : 'e.g. John Doe'}
                        className="w-full px-4 py-2.5 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">
                        {currentLang === 'tr' ? 'E-Posta veya Telefon *' : 'Email or Phone *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={currentLang === 'tr' ? 'Örn: ornek@firma.com' : 'e.g. name@company.com'}
                        className="w-full px-4 py-2.5 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      {currentLang === 'tr' ? 'Proje Kategorisi' : 'Project Category'}
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                    >
                      {projectTypes.map((pt, pIdx) => (
                        <option key={pIdx} value={pt} className="bg-zinc-900 text-white">
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Desired Deadline */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      {currentLang === 'tr' ? 'Hedef Teslimat Süresi' : 'Estimated Delivery Timeline'}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['1 Hafta İçi', '1-2 Hafta', 'Esnek / Proje Bazlı'].map((time) => (
                        <button
                          type="button"
                          key={time}
                          onClick={() => setTimeline(time)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg transition-colors border cursor-pointer ${
                            timeline === time
                              ? 'bg-amber-400 text-black border-amber-400 font-bold'
                              : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message / Brief */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      {currentLang === 'tr' ? 'Proje Özeti & Beklentileriniz *' : 'Project Brief & Scope *'}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={currentLang === 'tr' ? 'Projeniz hakkında kısaca bilgi verin (video süresi, referans linki veya 3D model istekleri)...' : 'Briefly describe your requirements, reference links, or target goals...'}
                      className="w-full px-4 py-2.5 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto flex-1 px-6 py-3 text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{currentLang === 'tr' ? 'Teklif Talebini Gönder' : 'Send Project Inquiry'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto px-5 py-3 text-xs font-semibold text-emerald-400 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
