import React, { useState, useEffect, useMemo } from 'react';
import {
  Anchor,
  Compass,
  ShieldCheck,
  Ship,
  MapPin,
  Phone,
  Mail,
  Check,
  Copy,
  Search,
  Menu,
  X,
  ArrowRight,
  Users,
  Clock,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Gauge,
  Layers,
} from 'lucide-react';
import {
  TRANSLATIONS,
  CORPORATE_PROFILE_ROWS,
  ORG_DIRECTORATES,
  MILESTONES,
  BUSINESS_PILLARS,
  FLEET_VESSELS,
  SUSTAINABILITY_ITEMS,
} from './data/corporateData';

function VesselImage({ src, alt, className = '' }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-brand-navy border-b border-brand-border ${className}`}
      >
        <Ship className="w-10 h-10 text-brand-steel mb-2" strokeWidth={1.6} />
        <span className="text-xs font-medium text-brand-muted px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}

export default function App() {
  const [lang, setLang] = useState('id');
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [profileQuery, setProfileQuery] = useState('');
  const [copiedRow, setCopiedRow] = useState(null);

  const [selectedDirId, setSelectedDirId] = useState(ORG_DIRECTORATES[0].id);

  const [fleetFilter, setFleetFilter] = useState('all');
  const [selectedVessel, setSelectedVessel] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    topic: 'Kemitraan Logistik & Kargo Ro-Ro',
    message: '',
  });
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const sectionIds = ['about', 'business', 'fleet', 'sustainability', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProfileRows = useMemo(() => {
    const q = profileQuery.trim().toLowerCase();
    if (!q) return CORPORATE_PROFILE_ROWS;
    return CORPORATE_PROFILE_ROWS.filter((row) => {
      const k = (lang === 'id' ? row.keyId : row.keyEn).toLowerCase();
      const v = (lang === 'id' ? row.valId : row.valEn).toLowerCase();
      return k.includes(q) || v.includes(q);
    });
  }, [profileQuery, lang]);

  const selectedDirectorate = useMemo(
    () => ORG_DIRECTORATES.find((d) => d.id === selectedDirId) || ORG_DIRECTORATES[0],
    [selectedDirId]
  );

  const filteredVessels = useMemo(() => {
    if (fleetFilter === 'all') return FLEET_VESSELS;
    return FLEET_VESSELS.filter((v) => v.category === fleetFilter);
  }, [fleetFilter]);

  const handleCopyText = (text, idx) => {
    navigator.clipboard?.writeText(text);
    setCopiedRow(idx);
    setTimeout(() => setCopiedRow(null), 1800);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const randomRef = `SNF-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      ref: randomRef,
      name: formData.name,
      topic: formData.topic,
    });
  };

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'business', label: t.nav.business },
    { id: 'fleet', label: t.nav.fleet },
    { id: 'sustainability', label: t.nav.sustainability },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-brand-slate">
      {/* Top Utility Bar */}
      <div className="bg-brand-mist border-b border-brand-border text-xs text-brand-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-wider text-brand-navy">
              NUSANTARA MARITIME GROUP
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">{t.topTagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span>{t.topStatus}</span>
            </span>

            <div className="inline-flex rounded border border-brand-border bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2.5 py-0.5 text-[11px] font-semibold transition ${
                  lang === 'id'
                    ? 'bg-brand-navy text-white'
                    : 'text-brand-muted hover:text-brand-navy'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 text-[11px] font-semibold transition ${
                  lang === 'en'
                    ? 'bg-brand-navy text-white'
                    : 'text-brand-muted hover:text-brand-navy'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-brand-navy flex items-center justify-center text-white group-hover:bg-brand-steel transition">
                <Anchor className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <div className="font-display font-bold text-brand-navy text-base leading-tight tracking-tight">
                  PT Samudra Nusantara Ferry
                </div>
                <div className="text-[11px] text-brand-muted tracking-wide">
                  Inter-Island Ro-Ro &amp; Maritime Logistics
                </div>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-7 h-full">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    className={`relative h-full inline-flex items-center text-sm transition ${
                      isActive
                        ? 'text-brand-navy font-semibold'
                        : 'text-brand-muted hover:text-brand-navy font-medium'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-steel" />
                    )}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-brand-navy hover:bg-brand-mist border border-transparent hover:border-brand-border"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-brand-border bg-white px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-brand-mist text-brand-navy font-semibold'
                    : 'text-brand-muted hover:bg-brand-mist hover:text-brand-navy'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1800&q=80"
          alt="KMP Samudra Nusantara Ferry"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="hero-gradient relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-200 mb-6">
                <Compass className="w-3.5 h-3.5 text-sky-300" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#fleet"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-brand-navy font-semibold text-sm hover:bg-slate-100 transition shadow-sm"
                >
                  <span>{t.hero.ctaFleet}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 text-white border border-white/25 font-medium text-sm hover:bg-white/15 transition"
                >
                  <span>{t.hero.ctaAbout}</span>
                </a>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.hero.stats.map((stat, index) => (
                <div key={index}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1">
        {/* SECTION 1: ABOUT US & ORGANIZATIONAL STRUCTURE */}
        <section id="about" className="py-20 bg-white border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-brand-steel">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                {t.about.title}
              </h2>
              <p className="mt-3 text-brand-muted leading-relaxed">{t.about.desc}</p>
            </div>

            {/* Corporate Profile Table */}
            <div className="mt-12 bg-white border border-brand-border rounded-xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-brand-mist border-b border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-brand-steel" />
                  <h3 className="font-display font-semibold text-brand-navy text-base">
                    {t.about.tableTitle}
                  </h3>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileQuery}
                    onChange={(e) => setProfileQuery(e.target.value)}
                    placeholder={t.about.searchPlaceholder}
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                  />
                </div>
              </div>

              <div className="divide-y divide-brand-border">
                {filteredProfileRows.map((row, idx) => {
                  const label = lang === 'id' ? row.keyId : row.keyEn;
                  const value = lang === 'id' ? row.valId : row.valEn;
                  return (
                    <div
                      key={idx}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-brand-mist/60 transition"
                    >
                      <div className="sm:w-1/3 text-xs sm:text-sm font-medium text-brand-muted">
                        {label}
                      </div>
                      <div className="sm:w-2/3 flex items-center justify-between gap-4">
                        <span className="text-sm font-medium text-brand-slate">{value}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyText(`${label}: ${value}`, idx)}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs text-brand-muted hover:text-brand-navy hover:bg-slate-100 border border-transparent hover:border-brand-border transition"
                        >
                          {copiedRow === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-700 font-medium">
                                {t.about.copiedBtn}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{t.about.copyBtn}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Organizational Structure */}
            <div className="mt-16">
              <div className="mb-8">
                <h3 className="font-display text-xl font-bold text-brand-navy">
                  {t.about.orgTitle}
                </h3>
                <p className="mt-1 text-sm text-brand-muted">{t.about.orgSubtitle}</p>
              </div>

              <div className="bg-brand-mist border border-brand-border rounded-xl p-6 sm:p-8">
                <div className="flex flex-col items-center">
                  <div className="w-full max-w-md bg-white border border-brand-border rounded-lg px-5 py-3.5 text-center shadow-sm">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                      {lang === 'id'
                        ? 'Rapat Umum Pemegang Saham & Dewan Komisaris'
                        : 'General Meeting of Shareholders & Board of Commissioners'}
                    </div>
                    <div className="mt-0.5 font-display font-semibold text-brand-navy text-sm">
                      {lang === 'id'
                        ? 'Komisaris Utama: Drs. Ahmad Suryadi, M.M.'
                        : 'President Commissioner: Drs. Ahmad Suryadi, M.M.'}
                    </div>
                  </div>

                  <div className="w-px h-6 bg-slate-300" />

                  <div className="w-full max-w-md bg-brand-navy text-white rounded-lg px-5 py-4 text-center shadow-sm">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-sky-200">
                      {lang === 'id' ? 'Direktur Utama' : 'President Director & CEO'}
                    </div>
                    <div className="mt-0.5 font-display font-bold text-base">
                      Capt. Budi Santoso, M.Mar., M.B.A.
                    </div>
                  </div>

                  <div className="w-px h-6 bg-slate-300" />
                  <div className="hidden lg:block w-3/4 h-px bg-slate-300" />
                </div>

                <div className="mt-4 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {ORG_DIRECTORATES.map((dir) => {
                    const isSelected = dir.id === selectedDirId;
                    return (
                      <div key={dir.id} className="flex flex-col items-center">
                        <div className="hidden lg:block w-px h-4 bg-slate-300" />
                        <button
                          type="button"
                          onClick={() => setSelectedDirId(dir.id)}
                          className={`w-full text-left rounded-lg p-4 border transition ${
                            isSelected
                              ? 'bg-white border-brand-steel ring-2 ring-brand-steel/15 shadow-sm'
                              : 'bg-white/80 border-brand-border hover:bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-wider text-brand-steel">
                              {dir.code}
                            </span>
                            <ChevronRight
                              className={`w-4 h-4 transition ${
                                isSelected ? 'text-brand-steel translate-x-0.5' : 'text-slate-400'
                              }`}
                            />
                          </div>
                          <div className="mt-1.5 font-display font-semibold text-sm text-brand-navy leading-snug">
                            {lang === 'id' ? dir.titleId : dir.titleEn}
                          </div>
                          <div className="mt-2 text-xs text-brand-muted">{dir.head}</div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 bg-white border border-brand-border rounded-lg p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-brand-border">
                    <div>
                      <span className="text-xs font-semibold text-brand-steel">
                        {selectedDirectorate.code}
                      </span>
                      <h4 className="font-display font-bold text-brand-navy text-base sm:text-lg">
                        {lang === 'id' ? selectedDirectorate.titleId : selectedDirectorate.titleEn}
                      </h4>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-mist border border-brand-border text-xs font-medium text-brand-navy">
                      <Users className="w-3.5 h-3.5 text-brand-steel" />
                      <span>{selectedDirectorate.staff}</span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-brand-muted">
                        {lang === 'id' ? 'Kepala Direktorat' : 'Director in Charge'}
                      </div>
                      <div className="mt-0.5 font-semibold text-brand-slate">
                        {selectedDirectorate.head}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-brand-muted">
                        {lang === 'id' ? 'Wilayah Kerja / Pelabuhan' : 'Operational Coverage'}
                      </div>
                      <div className="mt-0.5 font-medium text-brand-slate">
                        {lang === 'id' ? selectedDirectorate.portsId : selectedDirectorate.portsEn}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-brand-muted">
                        {lang === 'id' ? 'Mandat Utama' : 'Primary Mandate'}
                      </div>
                      <p className="mt-0.5 text-brand-slate leading-relaxed">
                        {lang === 'id'
                          ? selectedDirectorate.mandateId
                          : selectedDirectorate.mandateEn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Milestones */}
            <div className="mt-16">
              <h3 className="font-display text-xl font-bold text-brand-navy mb-6">
                {t.about.milestoneTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {MILESTONES.map((item) => (
                  <div
                    key={item.year}
                    className="bg-white border border-brand-border rounded-xl p-5 hover:border-slate-300 transition"
                  >
                    <div className="inline-block px-2.5 py-0.5 rounded bg-brand-mist border border-brand-border font-display font-bold text-sm text-brand-steel">
                      {item.year}
                    </div>
                    <h4 className="mt-3 font-display font-semibold text-brand-navy text-base">
                      {lang === 'id' ? item.titleId : item.titleEn}
                    </h4>
                    <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                      {lang === 'id' ? item.descId : item.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FERRY & MARITIME BUSINESS */}
        <section id="business" className="py-20 bg-brand-mist border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-brand-steel">
                {t.business.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                {t.business.title}
              </h2>
              <p className="mt-3 text-brand-muted leading-relaxed">{t.business.desc}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BUSINESS_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="bg-white border border-brand-border rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-xs tracking-widest text-brand-steel bg-brand-mist border border-brand-border px-2.5 py-1 rounded">
                        UNIT {pillar.code}
                      </span>
                      <Ship className="w-5 h-5 text-slate-400" strokeWidth={1.7} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                      {lang === 'id' ? pillar.titleId : pillar.titleEn}
                    </h3>
                    <p className="mt-2.5 text-sm text-brand-muted leading-relaxed">
                      {lang === 'id' ? pillar.descId : pillar.descEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between text-xs">
                    <span className="text-brand-muted">
                      {lang === 'id' ? 'Kapasitas Layanan' : 'Service Volume'}
                    </span>
                    <span className="font-semibold text-brand-navy">
                      {lang === 'id' ? pillar.metricId : pillar.metricEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: FLEET & VESSELS GALLERY */}
        <section id="fleet" className="py-20 bg-white border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-brand-steel">
                  {t.fleet.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                  {t.fleet.title}
                </h2>
                <p className="mt-3 text-brand-muted leading-relaxed">{t.fleet.desc}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: t.fleet.filters.all },
                  { key: 'executive', label: t.fleet.filters.executive },
                  { key: 'cargo', label: t.fleet.filters.cargo },
                  { key: 'fast', label: t.fleet.filters.fast },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFleetFilter(tab.key)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition border ${
                      fleetFilter === tab.key
                        ? 'bg-brand-navy text-white border-brand-navy'
                        : 'bg-white text-brand-muted border-brand-border hover:text-brand-navy hover:border-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVessels.map((vessel) => (
                <article
                  key={vessel.id}
                  className="bg-white border border-brand-border rounded-xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-md transition"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <VesselImage
                      src={vessel.image}
                      alt={vessel.name}
                      className="w-full h-full hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-brand-navy border border-brand-border">
                      {lang === 'id' ? vessel.typeId : vessel.typeEn}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-lg text-brand-navy">
                          {vessel.name}
                        </h3>
                        <span className="text-xs font-medium text-brand-muted">
                          Built {vessel.year}
                        </span>
                      </div>

                      <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-steel">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{vessel.route}</span>
                      </div>

                      <div className="mt-4 pt-4 border-t border-brand-border grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-brand-muted block">Gross Tonnage</span>
                          <span className="font-semibold text-brand-slate">{vessel.gt}</span>
                        </div>
                        <div>
                          <span className="text-brand-muted block">
                            {lang === 'id' ? 'Kecepatan Dinas' : 'Service Speed'}
                          </span>
                          <span className="font-semibold text-brand-slate">{vessel.speed}</span>
                        </div>
                        <div>
                          <span className="text-brand-muted block">
                            {lang === 'id' ? 'Kapasitas Penumpang' : 'Passengers'}
                          </span>
                          <span className="font-semibold text-brand-slate">
                            {vessel.passengers}
                          </span>
                        </div>
                        <div>
                          <span className="text-brand-muted block">
                            {lang === 'id' ? 'Kapasitas Kendaraan' : 'Vehicles'}
                          </span>
                          <span className="font-semibold text-brand-slate">{vessel.vehicles}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedVessel(vessel)}
                      className="mt-5 w-full py-2.5 px-4 rounded-lg bg-brand-mist hover:bg-brand-navy text-brand-navy hover:text-white border border-brand-border hover:border-brand-navy text-xs font-semibold transition flex items-center justify-center gap-1.5"
                    >
                      <span>{t.fleet.specBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SUSTAINABILITY & SAFETY */}
        <section id="sustainability" className="py-20 bg-brand-mist border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-brand-steel">
                {t.sustainability.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                {t.sustainability.title}
              </h2>
              <p className="mt-3 text-brand-muted leading-relaxed">{t.sustainability.desc}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {SUSTAINABILITY_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-brand-border rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-brand-steel">
                        {item.tag}
                      </span>
                      <ShieldCheck className="w-5 h-5 text-brand-navy" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-3 font-display font-bold text-base text-brand-navy">
                      {lang === 'id' ? item.titleId : item.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                      {lang === 'id' ? item.descId : item.descEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-border flex items-center gap-2 text-xs font-semibold text-brand-navy">
                    <Award className="w-4 h-4 text-brand-steel" />
                    <span>{item.stat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: CONTACT US */}
        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-brand-steel">
                  {t.contact.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-sm text-brand-muted leading-relaxed">{t.contact.desc}</p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-brand-mist border border-brand-border text-brand-navy">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand-navy">
                        {lang === 'id' ? 'Kantor Pusat Jakarta' : 'Jakarta Head Office'}
                      </div>
                      <p className="mt-0.5 text-brand-muted">
                        Menara Maritim Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 45, Jakarta Selatan
                        12930
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-brand-mist border border-brand-border text-brand-navy">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand-navy">
                        {lang === 'id' ? 'Pusat Kendali Operasi (24 Jam)' : '24/7 Operations Desk'}
                      </div>
                      <p className="mt-0.5 text-brand-muted">+62 (21) 5088-9400</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-brand-mist border border-brand-border text-brand-navy">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand-navy">Email Korporat</div>
                      <p className="mt-0.5 text-brand-muted">corporate@samudranusantara.co.id</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-brand-mist border border-brand-border text-brand-navy">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand-navy">
                        {lang === 'id' ? 'Jam Operasional Kantor' : 'Office Hours'}
                      </div>
                      <p className="mt-0.5 text-brand-muted">
                        {lang === 'id'
                          ? 'Senin – Jumat, 08:00 – 17:00 WIB'
                          : 'Monday – Friday, 08:00 – 17:00 WIB'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-brand-mist border border-brand-border rounded-xl p-6 sm:p-8">
                  <h3 className="font-display font-bold text-lg text-brand-navy">
                    {t.contact.formTitle}
                  </h3>

                  {submittedTicket ? (
                    <div className="mt-6 bg-white border border-brand-border rounded-lg p-6">
                      <div className="flex items-center gap-2.5 text-emerald-700 font-semibold text-sm">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>
                          {lang === 'id'
                            ? 'Permintaan Korporat Berhasil Diterima'
                            : 'Corporate Inquiry Successfully Received'}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-brand-muted">
                        {lang === 'id'
                          ? `Terima kasih, ${submittedTicket.name}. Tim komersial kami akan meninjau topik "${submittedTicket.topic}" dan menghubungi Anda dalam 1 hari kerja.`
                          : `Thank you, ${submittedTicket.name}. Our commercial team will review "${submittedTicket.topic}" and respond within 1 business day.`}
                      </p>
                      <div className="mt-4 px-3.5 py-2 bg-brand-mist border border-brand-border rounded text-xs font-mono text-brand-navy inline-block">
                        Ref ID: {submittedTicket.ref}
                      </div>
                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedTicket(null);
                            setFormData({
                              name: '',
                              company: '',
                              email: '',
                              topic: 'Kemitraan Logistik & Kargo Ro-Ro',
                              message: '',
                            });
                          }}
                          className="text-xs font-semibold text-brand-steel hover:underline"
                        >
                          {lang === 'id' ? 'Kirim pesan lainnya' : 'Send another inquiry'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-brand-navy mb-1.5">
                            {t.contact.nameLabel} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-brand-navy mb-1.5">
                            {t.contact.companyLabel} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-brand-navy mb-1.5">
                            {t.contact.emailLabel} *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-brand-navy mb-1.5">
                            {t.contact.topicLabel}
                          </label>
                          <select
                            value={formData.topic}
                            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                          >
                            <option>Kemitraan Logistik &amp; Kargo Ro-Ro</option>
                            <option>Penyewaan Kapal (Vessel Charter)</option>
                            <option>Layanan Penumpang &amp; Agen Tiket</option>
                            <option>Informasi Korporat &amp; Media</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-brand-navy mb-1.5">
                          {t.contact.messageLabel} *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-brand-border rounded-lg focus:outline-none focus:border-brand-steel"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-navy hover:bg-brand-steel text-white font-semibold text-sm transition"
                      >
                        <span>{t.contact.submitBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <Anchor className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-base">
                  PT Samudra Nusantara Ferry
                </div>
                <div className="text-xs text-slate-400">Nusantara Maritime Group</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-medium">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="hover:text-white transition">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} PT Samudra Nusantara Ferry. All rights reserved.</p>
            <p>ISM Code Certified • BKI Class • ISO 9001:2015</p>
          </div>
        </div>
      </footer>

      {/* Vessel Specification Modal */}
      {selectedVessel && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedVessel(null)}
        >
          <div
            className="bg-white border border-brand-border rounded-xl max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-slate-100">
              <VesselImage
                src={selectedVessel.image}
                alt={selectedVessel.name}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setSelectedVessel(null)}
                className="absolute top-3 right-3 p-2 rounded-lg bg-white/95 text-brand-navy hover:bg-white border border-brand-border"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded bg-brand-navy text-white text-xs font-semibold">
                {lang === 'id' ? selectedVessel.typeId : selectedVessel.typeEn}
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-brand-navy">
                    {selectedVessel.name}
                  </h3>
                  <p className="text-xs text-brand-steel font-medium mt-0.5">
                    {lang === 'id' ? 'Lintasan Aktif:' : 'Active Corridor:'} {selectedVessel.route}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-brand-mist border border-brand-border text-brand-navy">
                  {lang === 'id' ? 'Tahun Pembuatan' : 'Year Built'}: {selectedVessel.year}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 bg-brand-mist border border-brand-border rounded-lg p-4 text-xs">
                <div>
                  <span className="text-brand-muted block">Gross Tonnage</span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.gt}</span>
                </div>
                <div>
                  <span className="text-brand-muted block">Length Overall (LOA)</span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.loa}</span>
                </div>
                <div>
                  <span className="text-brand-muted block">Breadth (Beam)</span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.beam}</span>
                </div>
                <div>
                  <span className="text-brand-muted block flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-brand-steel" />
                    {lang === 'id' ? 'Kecepatan' : 'Speed'}
                  </span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.speed}</span>
                </div>
                <div>
                  <span className="text-brand-muted block flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-brand-steel" />
                    {lang === 'id' ? 'Penumpang' : 'Passengers'}
                  </span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.passengers}</span>
                </div>
                <div>
                  <span className="text-brand-muted block flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-brand-steel" />
                    {lang === 'id' ? 'Kapasitas Dek' : 'Vehicle Deck'}
                  </span>
                  <span className="font-semibold text-brand-navy">{selectedVessel.vehicles}</span>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2.5">
                  {lang === 'id'
                    ? 'Fasilitas Utama & Sistem Keselamatan'
                    : 'Key Facilities & Safety Systems'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(lang === 'id' ? selectedVessel.featuresId : selectedVessel.featuresEn).map(
                    (feat, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-brand-slate bg-white border border-brand-border rounded-md px-3 py-2"
                      >
                        <Check className="w-3.5 h-3.5 text-brand-steel shrink-0" />
                        <span>{feat}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
