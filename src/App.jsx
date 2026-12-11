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

const TRANSLATIONS = {
  id: {
    topTagline: 'Operator Penyeberangan Ro-Ro & Logistik Maritim Nasional',
    topStatus: 'Operasional 6 Lintasan Utama Normal',
    nav: {
      about: 'Tentang Kami',
      business: 'Layanan & Bisnis',
      fleet: 'Armada Kapal',
      sustainability: 'Keberlanjutan',
      contact: 'Hubungi Kami',
    },
    hero: {
      badge: 'Profil Perusahaan • NUSANTARA MARITIME GROUP',
      title: 'Menghubungkan Kepulauan Nusantara dengan Pelayaran yang Aman dan Terukur.',
      subtitle:
        'PT Samudra Nusantara Ferry mengoperasikan armada Ro-Ro penumpang dan logistik berstandar internasional yang menopang konektivitas pelabuhan utama di Indonesia.',
      ctaFleet: 'Lihat Armada Kapal',
      ctaAbout: 'Profil Korporat',
      stats: [
        { value: '18 Unit', label: 'Armada Ro-Ro Aktif' },
        { value: '6 Lintasan', label: 'Koridor Penyeberangan Utama' },
        { value: '99,4%', label: 'Ketepatan Jadwal Keberangkatan' },
        { value: 'ISO 9001 & ISM', label: 'Sertifikasi Keselamatan Maritim' },
      ],
    },
    about: {
      eyebrow: 'TENTANG PERUSAHAAN',
      title: 'Profil Korporat & Struktur Organisasi',
      desc: 'Didirikan untuk memperkuat rantai pasok antarpulau, PT Samudra Nusantara Ferry memadukan manajemen keselamatan pelayaran, pemeliharaan armada terpadu, serta layanan pelabuhan terdigitalisasi.',
      tableTitle: 'Data Identitas Perusahaan',
      searchPlaceholder: 'Cari data profil (mis. Kantor, Modal, Sertifikasi)...',
      copyBtn: 'Salin',
      copiedBtn: 'Tersalin',
      orgTitle: 'Struktur Organisasi Perusahaan',
      orgSubtitle: 'Klik pada masing-masing direktorat untuk melihat mandat kerja dan cakupan operasional.',
      milestoneTitle: 'Tonggak Sejarah Perusahaan',
    },
    business: {
      eyebrow: 'FERRY & MARITIME BUSINESS',
      title: 'Pilar Layanan Pelayaran & Logistik',
      desc: 'Layanan terintegrasi untuk mobilitas penumpang antarpulau maupun distribusi kargo kendaraan berat lintas selat.',
    },
    fleet: {
      eyebrow: 'ARMADA KAPAL',
      title: 'Armada Ro-Ro & Kapal Penyeberangan',
      desc: 'Seluruh unit kapal menjalani pemeliharaan berkala (docking) dan diawasi langsung oleh Pusat Kendali Operasi Maritim 24/7.',
      filters: {
        all: 'Semua Armada',
        executive: 'Feri Eksekutif',
        cargo: 'Ro-Ro Kargo & Logistik',
        fast: 'Kapal Cepat Penumpang',
      },
      specBtn: 'Spesifikasi & Dek',
    },
    sustainability: {
      eyebrow: 'KEBERLANJUTAN & KESELAMATAN',
      title: 'Standar Keselamatan Zero-Incident & Efisiensi Emisi',
      desc: 'Komitmen operasional kami bertumpu pada kepatuhan kode keselamatan maritim internasional serta modernisasi mesin hemat bahan bakar.',
    },
    contact: {
      eyebrow: 'HUBUNGI KAMI',
      title: 'Kantor Pusat & Kerja Sama Logistik',
      desc: 'Hubungi tim korporat kami untuk kemitraan logistik kargo, penyewaan kapal (charter), maupun informasi layanan penyeberangan.',
      formTitle: 'Kirim Pesan Korporat',
      nameLabel: 'Nama Lengkap',
      companyLabel: 'Perusahaan / Instansi',
      emailLabel: 'Email Kerja',
      topicLabel: 'Topik Kebutuhan',
      messageLabel: 'Pesan / Rincian Kebutuhan',
      submitBtn: 'Kirim Permintaan',
    },
  },
  en: {
    topTagline: 'National Ro-Ro Ferry Operator & Maritime Logistics',
    topStatus: 'All 6 Primary Corridors Operating Normally',
    nav: {
      about: 'About Us',
      business: 'Ferry & Business',
      fleet: 'Fleet & Vessels',
      sustainability: 'Sustainability',
      contact: 'Contact Us',
    },
    hero: {
      badge: 'Corporate Profile • NUSANTARA MARITIME GROUP',
      title: 'Connecting the Archipelago Through Safe and Reliable Maritime Transit.',
      subtitle:
        'PT Samudra Nusantara Ferry operates an international-standard passenger and logistics Ro-Ro fleet supporting vital inter-island port corridors across Indonesia.',
      ctaFleet: 'Explore Our Fleet',
      ctaAbout: 'Corporate Profile',
      stats: [
        { value: '18 Vessels', label: 'Active Ro-Ro Fleet' },
        { value: '6 Corridors', label: 'Primary Ferry Routes' },
        { value: '99.4%', label: 'Schedule Punctuality' },
        { value: 'ISO 9001 & ISM', label: 'Maritime Safety Certified' },
      ],
    },
    about: {
      eyebrow: 'ABOUT US',
      title: 'Corporate Profile & Organizational Structure',
      desc: 'Established to strengthen inter-island supply chains, PT Samudra Nusantara Ferry integrates maritime safety management, scheduled fleet maintenance, and digital port operations.',
      tableTitle: 'Corporate Information',
      searchPlaceholder: 'Filter corporate data (e.g. Headquarters, Capital)...',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      orgTitle: 'Organizational Structure',
      orgSubtitle: 'Select any directorate below to inspect its operational mandate and reporting scope.',
      milestoneTitle: 'Corporate Milestones',
    },
    business: {
      eyebrow: 'FERRY & MARITIME BUSINESS',
      title: 'Core Ferry & Logistics Pillars',
      desc: 'Integrated maritime solutions covering inter-island passenger mobility and heavy commercial freight transport.',
    },
    fleet: {
      eyebrow: 'FLEET & VESSELS',
      title: 'Ro-Ro & Ferry Vessel Fleet',
      desc: 'Every vessel undergoes scheduled dry-docking inspections and 24/7 monitoring by our Maritime Operations Control Center.',
      filters: {
        all: 'All Vessels',
        executive: 'Executive Ferry',
        cargo: 'Cargo & Logistics Ro-Ro',
        fast: 'High-Speed Passenger',
      },
      specBtn: 'Specs & Deck Plan',
    },
    sustainability: {
      eyebrow: 'SUSTAINABILITY & SAFETY',
      title: 'Zero-Incident Safety Culture & Emission Efficiency',
      desc: 'Our operations adhere strictly to international maritime safety codes alongside continuous propulsion efficiency upgrades.',
    },
    contact: {
      eyebrow: 'CONTACT US',
      title: 'Headquarters & Logistics Partnership',
      desc: 'Reach out to our corporate team for freight contracts, vessel charter inquiries, or terminal operations support.',
      formTitle: 'Send Corporate Inquiry',
      nameLabel: 'Full Name',
      companyLabel: 'Company / Organization',
      emailLabel: 'Work Email',
      topicLabel: 'Inquiry Subject',
      messageLabel: 'Message / Details',
      submitBtn: 'Submit Inquiry',
    },
  },
};

const CORPORATE_PROFILE_ROWS = [
  {
    keyId: 'Nama Perusahaan',
    keyEn: 'Company Name',
    valId: 'PT Samudra Nusantara Ferry',
    valEn: 'PT Samudra Nusantara Ferry',
  },
  {
    keyId: 'Grup Usaha',
    keyEn: 'Parent Group',
    valId: 'Nusantara Maritime Group',
    valEn: 'Nusantara Maritime Group',
  },
  {
    keyId: 'Tahun Berdiri',
    keyEn: 'Established',
    valId: '14 Maret 2008',
    valEn: 'March 14, 2008',
  },
  {
    keyId: 'Kantor Pusat',
    keyEn: 'Headquarters',
    valId: 'Menara Maritim Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 45, Jakarta Selatan 12930',
    valEn: 'Sudirman Maritime Tower 18th Fl., Jl. Jend. Sudirman Kav. 45, South Jakarta 12930',
  },
  {
    keyId: 'Bidang Usaha Utama',
    keyEn: 'Core Business',
    valId: 'Angkutan Penyeberangan Penumpang, Kendaraan (Ro-Ro), dan Logistik Maritim Antarpulau',
    valEn: 'Inter-island Passenger Ferry, Roll-on/Roll-off (Ro-Ro) Vehicle & Maritime Logistics',
  },
  {
    keyId: 'Modal Disetor',
    keyEn: 'Paid-in Capital',
    valId: 'Rp 480.000.000.000,-',
    valEn: 'IDR 480,000,000,000',
  },
  {
    keyId: 'Jumlah Karyawan & Awak Kapal',
    keyEn: 'Employees & Seafarers',
    valId: '1.240 Personel (890 Awak Kapal Bersertifikat STCW & 350 Staf Darat)',
    valEn: '1,240 Personnel (890 STCW-Certified Seafarers & 350 Onshore Staff)',
  },
  {
    keyId: 'Sertifikasi & Kepatuhan',
    keyEn: 'Certifications',
    valId: 'ISM Code (DOC & SMC), ISO 9001:2015, ISO 14001:2015, Klasifikasi BKI',
    valEn: 'ISM Code (DOC & SMC), ISO 9001:2015, ISO 14001:2015, BKI Classification',
  },
];

const ORG_DIRECTORATES = [
  {
    id: 'ops',
    code: 'DIR-OPS',
    titleId: 'Direktorat Operasi & Armada',
    titleEn: 'Fleet & Operations Directorate',
    head: 'Capt. Hendra Wijaya, M.Mar.',
    staff: '610 Personel',
    portsId: 'Merak, Bakauheni, Ketapang, Gilimanuk, Bajoe, Kolaka',
    portsEn: 'Merak, Bakauheni, Ketapang, Gilimanuk, Bajoe, Kolaka',
    mandateId:
      'Mengelola penjadwalan lintas selat, kesiapan navigasi kapal, pengendalian bahan bakar, serta koordinasi sandar dermaga di 6 pelabuhan utama.',
    mandateEn:
      'Oversees cross-strait scheduling, vessel navigation readiness, bunker optimization, and berth coordination across 6 primary ports.',
  },
  {
    id: 'tech',
    code: 'DIR-TECH',
    titleId: 'Direktorat Teknik & Pemeliharaan',
    titleEn: 'Technical & Maintenance Directorate',
    head: 'Ir. Bagus Pratama, M.T.',
    staff: '295 Personel',
    portsId: 'Galangan & Bengkel Utama Cilegon & Banyuwangi',
    portsEn: 'Cilegon & Banyuwangi Dry-Dock & Maintenance Hubs',
    mandateId:
      'Bertanggung jawab atas perawatan mesin induk, audit kelaiklautan BKI, pengawasan annual docking, dan modernisasi sistem propulsi hemat energi.',
    mandateEn:
      'Manages main engine overhauls, BKI seaworthiness audits, annual dry-docking programs, and fuel-efficient propulsion retrofits.',
  },
  {
    id: 'comm',
    code: 'DIR-COMM',
    titleId: 'Direktorat Komersial & Logistik',
    titleEn: 'Commercial & Logistics Directorate',
    head: 'Rina Kusumawardani, M.B.A.',
    staff: '185 Personel',
    portsId: 'Kantor Pusat Jakarta & Cabang Regional',
    portsEn: 'Jakarta Headquarters & Regional Commercial Offices',
    mandateId:
      'Mengembangkan kontrak angkutan logistik B2B, sistem tiket digital terintegrasi, layanan kelas eksekutif, serta kerja sama rantai pasok nasional.',
    mandateEn:
      'Develops B2B freight contracts, integrated e-ticketing platforms, executive lounge services, and national supply-chain partnerships.',
  },
  {
    id: 'hse',
    code: 'DIR-HSE',
    titleId: 'Direktorat Keselamatan & SDM Maritim',
    titleEn: 'Safety, Quality & Maritime HR Directorate',
    head: 'Capt. Darmawan Santoso',
    staff: '150 Personel',
    portsId: 'Pusat Pelatihan Maritim & Seluruh Armada',
    portsEn: 'Maritime Training Center & Fleet-Wide Operations',
    mandateId:
      'Menegakkan kepatuhan ISM Code, simulasi tanggap darurat berkala, sertifikasi STCW perwira kapal, dan tata kelola lingkungan laut.',
    mandateEn:
      'Enforces ISM Code compliance, periodic emergency drills, STCW officer certification, and marine environmental stewardship.',
  },
];

const MILESTONES = [
  {
    year: '2008',
    titleId: 'Pendirian & Operasi Lintasan Perdana',
    titleEn: 'Incorporation & Maiden Corridor',
    descId: 'Memulai operasional penyeberangan pertama di koridor Merak–Bakauheni dengan 2 unit kapal Ro-Ro.',
    descEn: 'Commenced maiden Ro-Ro ferry operations on the Merak–Bakauheni strait with 2 vessels.',
  },
  {
    year: '2014',
    titleId: 'Ekspansi Koridor Timur Indonesia',
    titleEn: 'Eastern Indonesia Corridor Expansion',
    descId: 'Membuka layanan lintasan Ketapang–Gilimanuk serta Bajoe–Kolaka untuk mendukung distribusi logistik Sulawesi.',
    descEn: 'Launched Ketapang–Gilimanuk and Bajoe–Kolaka routes to bolster Sulawesi logistics connectivity.',
  },
  {
    year: '2019',
    titleId: 'Modernisasi Armada Ro-Ro Kapasitas Besar',
    titleEn: 'High-Capacity Ro-Ro Fleet Modernization',
    descId: 'Menambah 6 unit kapal generasi baru berkapasitas di atas 5.000 GT dengan dek kendaraan ganda.',
    descEn: 'Commissioned 6 new-generation vessels exceeding 5,000 GT featuring dual vehicle decks.',
  },
  {
    year: '2024',
    titleId: 'Digitalisasi Manifest & Command Center 24/7',
    titleEn: 'Digital Manifest & 24/7 Command Center',
    descId: 'Integrasi penuh sistem manifest elektronik pelabuhan dan pemantauan telemetri bahan bakar secara real-time.',
    descEn: 'Full integration of electronic port manifests and real-time fleet fuel telemetry monitoring.',
  },
];

const BUSINESS_PILLARS = [
  {
    code: '01',
    titleId: 'Penyeberangan Penumpang Eksekutif & Reguler',
    titleEn: 'Executive & Regular Passenger Ferry',
    descId:
      'Layanan angkutan penumpang antarpulau dengan kabin berpendingin udara, ruang tunggu eksekutif, fasilitas ramah keluarga, serta jadwal keberangkatan terukur.',
    descEn:
      'Inter-island passenger transit featuring climate-controlled lounges, executive cabins, family facilities, and punctual sailing schedules.',
    metricId: '4,2 Juta Penumpang / Tahun',
    metricEn: '4.2 Million Passengers / Year',
  },
  {
    code: '02',
    titleId: 'Angkutan Kendaraan & Kargo Ro-Ro',
    titleEn: 'Ro-Ro Vehicle & Commercial Freight',
    descId:
      'Dek kargo bertingkat yang dirancang untuk truk logistik, kontainer, alat berat, dan kendaraan pribadi dengan sistem bongkar muat rampa hidrolik cepat.',
    descEn:
      'Multi-tier vehicle decks engineered for logistics trucks, containers, heavy equipment, and private vehicles with rapid hydraulic ramps.',
    metricId: '1,1 Juta Unit Kendaraan / Tahun',
    metricEn: '1.1 Million Vehicles / Year',
  },
  {
    code: '03',
    titleId: 'Logistik Kontrak & Charter Korporat',
    titleEn: 'Dedicated Contract Logistics & Charter',
    descId:
      'Skema alokasi ruang dek prioritas dan penyewaan kapal khusus bagi perusahaan distribusi ritel, energi, manufaktur, dan proyek infrastruktur nasional.',
    descEn:
      'Priority deck space allocation and dedicated vessel charter programs for retail, energy, manufacturing, and infrastructure enterprises.',
    metricId: '120+ Mitra Korporat Aktif',
    metricEn: '120+ Active Corporate Partners',
  },
  {
    code: '04',
    titleId: 'Manajemen Terminal & Layanan Pelabuhan',
    titleEn: 'Terminal Operations & Port Services',
    descId:
      'Pengelolaan alur masuk pelabuhan berbasis tiket digital, penimbangan muatan otomatis, dan sistem pemanduan sandar dermaga.',
    descEn:
      'Digital gate check-in management, automated axle-load weighing, and precision berth mooring coordination.',
    metricId: '6 Pelabuhan Utama Terintegrasi',
    metricEn: '6 Integrated Primary Ports',
  },
];

const FLEET_VESSELS = [
  {
    id: 'sn-1',
    name: 'KMP Samudra Nusantara I',
    category: 'executive',
    typeId: 'Feri Ro-Ro Eksekutif',
    typeEn: 'Executive Ro-Ro Ferry',
    route: 'Merak – Bakauheni',
    year: 2021,
    gt: '6.450 GT',
    loa: '118,5 m',
    beam: '20,4 m',
    speed: '16,5 Knot',
    passengers: '950 Penumpang',
    vehicles: '165 Unit Kendaraan Campuran',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Dek Eksekutif & VIP Lounge',
      'Sistem Stabilizer Gelombang Aktif',
      'Rampa Hidrolik Haluan & Buritan',
      'Kafetaria & Ruang Medis 24 Jam',
    ],
    featuresEn: [
      'Executive Deck & VIP Lounge',
      'Active Fin Wave Stabilizers',
      'Bow & Stern Hydraulic Ramps',
      '24-Hour Cafeteria & Medical Bay',
    ],
  },
  {
    id: 'sn-2',
    name: 'KMP Samudra Nusantara II',
    category: 'executive',
    typeId: 'Feri Ro-Ro Eksekutif',
    typeEn: 'Executive Ro-Ro Ferry',
    route: 'Merak – Bakauheni',
    year: 2022,
    gt: '6.800 GT',
    loa: '122,0 m',
    beam: '21,0 m',
    speed: '17,0 Knot',
    passengers: '1.050 Penumpang',
    vehicles: '180 Unit Kendaraan Campuran',
    image:
      'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Kabin Keluarga & Ruang Laktasi',
      'Propulsi Ganda Efisiensi Tinggi',
      'Radar Navigasi X-Band & ECDIS',
      'Akses Lift Penumpang Antar-Dek',
    ],
    featuresEn: [
      'Family Cabins & Nursery Room',
      'High-Efficiency Twin Propulsion',
      'X-Band Navigation Radar & ECDIS',
      'Inter-Deck Passenger Elevator',
    ],
  },
  {
    id: 'sn-cargo-1',
    name: 'KMP Nusantara Cargo Ro-Ro',
    category: 'cargo',
    typeId: 'Ro-Ro Kargo & Truk Berat',
    typeEn: 'Heavy Freight & Truck Ro-Ro',
    route: 'Ketapang – Gilimanuk',
    year: 2020,
    gt: '5.200 GT',
    loa: '108,0 m',
    beam: '19,2 m',
    speed: '14,5 Knot',
    passengers: '420 Penumpang / Pengemudi',
    vehicles: '85 Truk Tronton / 140 Mobil',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Dek Kargo Utama Beban Gandar Tinggi',
      'Titik Listrik Kontainer Berpendingin (Reefer)',
      'Kabin Istirahat Khusus Pengemudi Logistik',
      'Sistem Pemadam Kebakaran Drencher Dek',
    ],
    featuresEn: [
      'High Axle-Load Main Cargo Deck',
      'Refrigerated Container (Reefer) Plugs',
      'Dedicated Logistics Driver Rest Lounge',
      'Deck Water-Drencher Fire Suppression',
    ],
  },
  {
    id: 'sn-bahari',
    name: 'KMP Bahari Express',
    category: 'fast',
    typeId: 'Kapal Cepat Penumpang',
    typeEn: 'High-Speed Passenger Ferry',
    route: 'Padangbai – Lembar',
    year: 2023,
    gt: '3.150 GT',
    loa: '86,4 m',
    beam: '15,8 m',
    speed: '22,0 Knot',
    passengers: '650 Penumpang',
    vehicles: '75 Kendaraan Ringan',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Lambung Aluminium Ringan Rendah Hambatan',
      'Waktu Tempuh Selat 35% Lebih Singkat',
      'Kursi Ergonomis Kelas Bisnis & Ekonomi',
      'Sistem Pemantauan Cuaca Satelit',
    ],
    featuresEn: [
      'Low-Drag Lightweight Hull Design',
      '35% Faster Strait Crossing Time',
      'Ergonomic Business & Economy Seating',
      'Satellite Marine Weather Monitoring',
    ],
  },
  {
    id: 'sn-timur',
    name: 'KMP Lintas Timur',
    category: 'cargo',
    typeId: 'Ro-Ro Penumpang & Logistik',
    typeEn: 'Passenger & Logistics Ro-Ro',
    route: 'Bajoe – Kolaka',
    year: 2019,
    gt: '4.850 GT',
    loa: '104,5 m',
    beam: '18,6 m',
    speed: '15,0 Knot',
    passengers: '600 Penumpang',
    vehicles: '125 Unit Kendaraan Campuran',
    image:
      'https://images.unsplash.com/photo-1518527989017-5baca7a58d3c?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Dirancang untuk Pelayaran Jarak Menengah',
      'Kabin Tidur Penumpang Kelas I & II',
      'Sistem Desalinasi Air Tawar Mandiri',
      'Tangki Bahan Bakar Jarak Jauh',
    ],
    featuresEn: [
      'Engineered for Medium-Range Crossings',
      'Class I & II Overnight Passenger Cabins',
      'Onboard Fresh Water Desalination Plant',
      'Extended-Range Bunker Capacity',
    ],
  },
  {
    id: 'sn-putri',
    name: 'KMP Samudra Putri',
    category: 'fast',
    typeId: 'Feri Penumpang & Wisata Bahari',
    typeEn: 'Passenger & Coastal Ferry',
    route: 'Tanjung Perak – Lembar',
    year: 2021,
    gt: '4.100 GT',
    loa: '96,0 m',
    beam: '17,4 m',
    speed: '18,5 Knot',
    passengers: '780 Penumpang',
    vehicles: '110 Unit Kendaraan Campuran',
    image:
      'https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&w=1200&q=80',
    featuresId: [
      'Dek Observasi Panorama Terbuka',
      'Ruang Rapat Kecil & Konektivitas Satelit',
      'Sistem Manajemen Limbah Nol Tumpahan',
      'Sertifikasi Keselamatan SOLAS Penuh',
    ],
    featuresEn: [
      'Open Panoramic Observation Deck',
      'Mini Meeting Room & Satellite Wi-Fi',
      'Zero-Discharge Waste Management System',
      'Full SOLAS Safety Compliance',
    ],
  },
];

const SUSTAINABILITY_ITEMS = [
  {
    tag: 'SAFETY',
    titleId: 'Kepatuhan ISM Code & Latihan Darurat Rutin',
    titleEn: 'ISM Code Compliance & Regular Safety Drills',
    descId:
      'Setiap kapal melaksanakan simulasi evakuasi, pemadaman kebakaran, dan penyelamatan di laut setiap minggu sesuai standar SOLAS.',
    descEn:
      'Every vessel conducts weekly abandon-ship, firefighting, and sea-rescue drills in strict accordance with SOLAS standards.',
    stat: '100% Audit BKI Lulus',
  },
  {
    tag: 'ENVIRONMENT',
    titleId: 'Efisiensi Bahan Bakar & Pengurangan Emisi SOx',
    titleEn: 'Fuel Optimization & SOx Emission Reduction',
    descId:
      'Penggunaan bahan bakar rendah sulfur (Low-Sulfur Fuel Oil) serta optimasi rute berbasis arus laut menekan konsumsi bahan bakar hingga 11%.',
    descEn:
      'Adoption of Low-Sulfur Fuel Oil and current-assisted route optimization reduces fuel consumption by up to 11%.',
    stat: '-11% Intensitas Karbon',
  },
  {
    tag: 'GOVERNANCE',
    titleId: 'Transparansi Tata Kelola & Keselamatan Awak',
    titleEn: 'Transparent Governance & Seafarer Welfare',
    descId:
      'Sistem pelaporan keselamatan anonim, jam istirahat awak kapal terpantau digital, serta program beasiswa sertifikasi pelaut muda.',
    descEn:
      'Anonymous safety reporting channels, digitally monitored crew rest hours, and certification scholarships for young seafarers.',
    stat: '890 Pelaut Tersertifikasi',
  },
];

function VesselImage({ src, alt, className = '' }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E4E1D7] text-[#0F2942] border-b border-[#D6D2C4] ${className}`}
      >
        <Ship className="w-10 h-10 text-[#2B6CB0] mb-2" strokeWidth={1.6} />
        <span className="text-xs font-medium text-[#5A6572] px-4 text-center">{alt}</span>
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
    <div id="top" className="min-h-screen flex flex-col bg-[#EDEBE3] text-[#1E293B]">
      {/* Top Utility Bar */}
      <div className="bg-[#E5E2D8] border-b border-[#D6D2C4] text-xs text-[#5A6572]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-wider text-[#0F2942]">
              NUSANTARA MARITIME GROUP
            </span>
            <span className="hidden sm:inline text-[#C5C0B0]">|</span>
            <span className="hidden sm:inline">{t.topTagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
              <span>{t.topStatus}</span>
            </span>

            <div className="inline-flex rounded border border-[#D6D2C4] bg-[#FAF9F5] overflow-hidden">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2.5 py-0.5 text-[11px] font-semibold transition ${
                  lang === 'id'
                    ? 'bg-[#0F2942] text-white'
                    : 'text-[#5A6572] hover:text-[#0F2942]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 text-[11px] font-semibold transition ${
                  lang === 'en'
                    ? 'bg-[#0F2942] text-white'
                    : 'text-[#5A6572] hover:text-[#0F2942]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#EDEBE3]/95 backdrop-blur-md border-b border-[#D6D2C4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-[#0F2942] flex items-center justify-center text-white group-hover:bg-[#2B6CB0] transition">
                <Anchor className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <div className="font-bold text-[#0F2942] text-base leading-tight tracking-tight">
                  PT Samudra Nusantara Ferry
                </div>
                <div className="text-[11px] text-[#5A6572] tracking-wide">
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
                        ? 'text-[#0F2942] font-semibold'
                        : 'text-[#5A6572] hover:text-[#0F2942] font-medium'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2B6CB0]" />
                    )}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#0F2942] hover:bg-[#E4E1D7] border border-transparent hover:border-[#D6D2C4]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D6D2C4] bg-[#FAF9F5] px-4 py-3 space-y-1">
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
                    ? 'bg-[#E4E1D7] text-[#0F2942] font-semibold'
                    : 'text-[#5A6572] hover:bg-[#E4E1D7] hover:text-[#0F2942]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-[#0F2942] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1800&q=80"
          alt="KMP Samudra Nusantara Ferry"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="relative"
          style={{
            background:
              'linear-gradient(90deg, rgba(15, 41, 66, 0.92) 0%, rgba(15, 41, 66, 0.76) 55%, rgba(15, 41, 66, 0.44) 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-200 mb-6">
                <Compass className="w-3.5 h-3.5 text-sky-300" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#fleet"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EDEBE3] text-[#0F2942] font-semibold text-sm hover:bg-white transition shadow-sm"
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
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 bg-[#EDEBE3]">
        {/* SECTION 1: ABOUT US & ORGANIZATIONAL STRUCTURE */}
        <section id="about" className="py-20 bg-[#EDEBE3] border-b border-[#D6D2C4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2B6CB0]">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                {t.about.title}
              </h2>
              <p className="mt-3 text-[#5A6572] leading-relaxed">{t.about.desc}</p>
            </div>

            {/* Corporate Profile Table */}
            <div className="mt-12 bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl overflow-hidden shadow-xs">
              <div className="px-6 py-4 bg-[#F6F4EE] border-b border-[#D6D2C4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#2B6CB0]" />
                  <h3 className="font-semibold text-[#0F2942] text-base">{t.about.tableTitle}</h3>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#5A6572] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileQuery}
                    onChange={(e) => setProfileQuery(e.target.value)}
                    placeholder={t.about.searchPlaceholder}
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FAF9F5] border border-[#D6D2C4] rounded-lg focus:outline-none focus:border-[#2B6CB0]"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#D6D2C4]">
                {filteredProfileRows.map((row, idx) => {
                  const label = lang === 'id' ? row.keyId : row.keyEn;
                  const value = lang === 'id' ? row.valId : row.valEn;
                  return (
                    <div
                      key={idx}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F6F4EE]/80 transition"
                    >
                      <div className="sm:w-1/3 text-xs sm:text-sm font-medium text-[#5A6572]">
                        {label}
                      </div>
                      <div className="sm:w-2/3 flex items-center justify-between gap-4">
                        <span className="text-sm font-medium text-[#1E293B]">{value}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyText(`${label}: ${value}`, idx)}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs text-[#5A6572] hover:text-[#0F2942] hover:bg-[#E4E1D7] border border-transparent hover:border-[#D6D2C4] transition"
                        >
                          {copiedRow === idx ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                              <span className="text-emerald-800 font-medium">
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
                <h3 className="text-xl font-bold text-[#0F2942]">{t.about.orgTitle}</h3>
                <p className="mt-1 text-sm text-[#5A6572]">{t.about.orgSubtitle}</p>
              </div>

              <div className="bg-[#F6F4EE] border border-[#D6D2C4] rounded-xl p-6 sm:p-8">
                <div className="flex flex-col items-center">
                  <div className="w-full max-w-md bg-[#FAF9F5] border border-[#D6D2C4] rounded-lg px-5 py-3.5 text-center shadow-2xs">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6572]">
                      {lang === 'id'
                        ? 'Rapat Umum Pemegang Saham & Dewan Komisaris'
                        : 'General Meeting of Shareholders & Board of Commissioners'}
                    </div>
                    <div className="mt-0.5 font-semibold text-[#0F2942] text-sm">
                      {lang === 'id'
                        ? 'Komisaris Utama: Drs. Ahmad Suryadi, M.M.'
                        : 'President Commissioner: Drs. Ahmad Suryadi, M.M.'}
                    </div>
                  </div>

                  <div className="w-px h-6 bg-[#C5C0B0]" />

                  <div className="w-full max-w-md bg-[#0F2942] text-white rounded-lg px-5 py-4 text-center shadow-xs">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-sky-200">
                      {lang === 'id' ? 'Direktur Utama' : 'President Director & CEO'}
                    </div>
                    <div className="mt-0.5 font-bold text-base">
                      Capt. Budi Santoso, M.Mar., M.B.A.
                    </div>
                  </div>

                  <div className="w-px h-6 bg-[#C5C0B0]" />
                  <div className="hidden lg:block w-3/4 h-px bg-[#C5C0B0]" />
                </div>

                <div className="mt-4 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {ORG_DIRECTORATES.map((dir) => {
                    const isSelected = dir.id === selectedDirId;
                    return (
                      <div key={dir.id} className="flex flex-col items-center">
                        <div className="hidden lg:block w-px h-4 bg-[#C5C0B0]" />
                        <button
                          type="button"
                          onClick={() => setSelectedDirId(dir.id)}
                          className={`w-full text-left rounded-lg p-4 border transition ${
                            isSelected
                              ? 'bg-[#FAF9F5] border-[#2B6CB0] ring-2 ring-[#2B6CB0]/15 shadow-xs'
                              : 'bg-[#FAF9F5]/75 border-[#D6D2C4] hover:bg-[#FAF9F5] hover:border-[#C2BDB0]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-wider text-[#2B6CB0]">
                              {dir.code}
                            </span>
                            <ChevronRight
                              className={`w-4 h-4 transition ${
                                isSelected ? 'text-[#2B6CB0] translate-x-0.5' : 'text-[#5A6572]'
                              }`}
                            />
                          </div>
                          <div className="mt-1.5 font-semibold text-sm text-[#0F2942] leading-snug">
                            {lang === 'id' ? dir.titleId : dir.titleEn}
                          </div>
                          <div className="mt-2 text-xs text-[#5A6572]">{dir.head}</div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 bg-[#FAF9F5] border border-[#D6D2C4] rounded-lg p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#D6D2C4]">
                    <div>
                      <span className="text-xs font-semibold text-[#2B6CB0]">
                        {selectedDirectorate.code}
                      </span>
                      <h4 className="font-bold text-[#0F2942] text-base sm:text-lg">
                        {lang === 'id' ? selectedDirectorate.titleId : selectedDirectorate.titleEn}
                      </h4>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F6F4EE] border border-[#D6D2C4] text-xs font-medium text-[#0F2942]">
                      <Users className="w-3.5 h-3.5 text-[#2B6CB0]" />
                      <span>{selectedDirectorate.staff}</span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-[#5A6572]">
                        {lang === 'id' ? 'Kepala Direktorat' : 'Director in Charge'}
                      </div>
                      <div className="mt-0.5 font-semibold text-[#1E293B]">
                        {selectedDirectorate.head}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#5A6572]">
                        {lang === 'id' ? 'Wilayah Kerja / Pelabuhan' : 'Operational Coverage'}
                      </div>
                      <div className="mt-0.5 font-medium text-[#1E293B]">
                        {lang === 'id' ? selectedDirectorate.portsId : selectedDirectorate.portsEn}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#5A6572]">
                        {lang === 'id' ? 'Mandat Utama' : 'Primary Mandate'}
                      </div>
                      <p className="mt-0.5 text-[#1E293B] leading-relaxed">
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
              <h3 className="text-xl font-bold text-[#0F2942] mb-6">{t.about.milestoneTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {MILESTONES.map((item) => (
                  <div
                    key={item.year}
                    className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl p-5 hover:border-[#C2BDB0] transition"
                  >
                    <div className="inline-block px-2.5 py-0.5 rounded bg-[#F6F4EE] border border-[#D6D2C4] font-bold text-sm text-[#2B6CB0]">
                      {item.year}
                    </div>
                    <h4 className="mt-3 font-semibold text-[#0F2942] text-base">
                      {lang === 'id' ? item.titleId : item.titleEn}
                    </h4>
                    <p className="mt-2 text-sm text-[#5A6572] leading-relaxed">
                      {lang === 'id' ? item.descId : item.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FERRY & MARITIME BUSINESS */}
        <section id="business" className="py-20 bg-[#E6E3D9] border-b border-[#D6D2C4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2B6CB0]">
                {t.business.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                {t.business.title}
              </h2>
              <p className="mt-3 text-[#5A6572] leading-relaxed">{t.business.desc}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BUSINESS_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#C2BDB0] transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs tracking-widest text-[#2B6CB0] bg-[#F6F4EE] border border-[#D6D2C4] px-2.5 py-1 rounded">
                        UNIT {pillar.code}
                      </span>
                      <Ship className="w-5 h-5 text-[#5A6572]" strokeWidth={1.7} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0F2942]">
                      {lang === 'id' ? pillar.titleId : pillar.titleEn}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5A6572] leading-relaxed">
                      {lang === 'id' ? pillar.descId : pillar.descEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D6D2C4] flex items-center justify-between text-xs">
                    <span className="text-[#5A6572]">
                      {lang === 'id' ? 'Kapasitas Layanan' : 'Service Volume'}
                    </span>
                    <span className="font-semibold text-[#0F2942]">
                      {lang === 'id' ? pillar.metricId : pillar.metricEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: FLEET & VESSELS GALLERY */}
        <section id="fleet" className="py-20 bg-[#EDEBE3] border-b border-[#D6D2C4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#2B6CB0]">
                  {t.fleet.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                  {t.fleet.title}
                </h2>
                <p className="mt-3 text-[#5A6572] leading-relaxed">{t.fleet.desc}</p>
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
                        ? 'bg-[#0F2942] text-white border-[#0F2942]'
                        : 'bg-[#FAF9F5] text-[#5A6572] border-[#D6D2C4] hover:text-[#0F2942] hover:border-[#C2BDB0]'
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
                  className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl overflow-hidden flex flex-col hover:border-[#C2BDB0] hover:shadow-md transition"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#E4E1D7]">
                    <VesselImage
                      src={vessel.image}
                      alt={vessel.name}
                      className="w-full h-full hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#FAF9F5]/95 backdrop-blur-xs text-[11px] font-semibold text-[#0F2942] border border-[#D6D2C4]">
                      {lang === 'id' ? vessel.typeId : vessel.typeEn}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-lg text-[#0F2942]">{vessel.name}</h3>
                        <span className="text-xs font-medium text-[#5A6572]">
                          Built {vessel.year}
                        </span>
                      </div>

                      <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#2B6CB0]">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{vessel.route}</span>
                      </div>

                      <div className="mt-4 pt-4 border-t border-[#D6D2C4] grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[#5A6572] block">Gross Tonnage</span>
                          <span className="font-semibold text-[#1E293B]">{vessel.gt}</span>
                        </div>
                        <div>
                          <span className="text-[#5A6572] block">
                            {lang === 'id' ? 'Kecepatan Dinas' : 'Service Speed'}
                          </span>
                          <span className="font-semibold text-[#1E293B]">{vessel.speed}</span>
                        </div>
                        <div>
                          <span className="text-[#5A6572] block">
                            {lang === 'id' ? 'Kapasitas Penumpang' : 'Passengers'}
                          </span>
                          <span className="font-semibold text-[#1E293B]">{vessel.passengers}</span>
                        </div>
                        <div>
                          <span className="text-[#5A6572] block">
                            {lang === 'id' ? 'Kapasitas Kendaraan' : 'Vehicles'}
                          </span>
                          <span className="font-semibold text-[#1E293B]">{vessel.vehicles}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedVessel(vessel)}
                      className="mt-5 w-full py-2.5 px-4 rounded-lg bg-[#F6F4EE] hover:bg-[#0F2942] text-[#0F2942] hover:text-white border border-[#D6D2C4] hover:border-[#0F2942] text-xs font-semibold transition flex items-center justify-center gap-1.5"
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
        <section id="sustainability" className="py-20 bg-[#E6E3D9] border-b border-[#D6D2C4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2B6CB0]">
                {t.sustainability.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                {t.sustainability.title}
              </h2>
              <p className="mt-3 text-[#5A6572] leading-relaxed">{t.sustainability.desc}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {SUSTAINABILITY_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-[#2B6CB0]">
                        {item.tag}
                      </span>
                      <ShieldCheck className="w-5 h-5 text-[#0F2942]" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-3 font-bold text-base text-[#0F2942]">
                      {lang === 'id' ? item.titleId : item.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-[#5A6572] leading-relaxed">
                      {lang === 'id' ? item.descId : item.descEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D6D2C4] flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                    <Award className="w-4 h-4 text-[#2B6CB0]" />
                    <span>{item.stat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: CONTACT US */}
        <section id="contact" className="py-20 bg-[#EDEBE3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#2B6CB0]">
                  {t.contact.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-sm text-[#5A6572] leading-relaxed">{t.contact.desc}</p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#D6D2C4] text-[#0F2942]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F2942]">
                        {lang === 'id' ? 'Kantor Pusat Jakarta' : 'Jakarta Head Office'}
                      </div>
                      <p className="mt-0.5 text-[#5A6572]">
                        Menara Maritim Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 45, Jakarta Selatan
                        12930
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#D6D2C4] text-[#0F2942]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F2942]">
                        {lang === 'id' ? 'Pusat Kendali Operasi (24 Jam)' : '24/7 Operations Desk'}
                      </div>
                      <p className="mt-0.5 text-[#5A6572]">+62 (21) 5088-9400</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#D6D2C4] text-[#0F2942]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F2942]">Email Korporat</div>
                      <p className="mt-0.5 text-[#5A6572]">corporate@samudranusantara.co.id</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#D6D2C4] text-[#0F2942]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0F2942]">
                        {lang === 'id' ? 'Jam Operasional Kantor' : 'Office Hours'}
                      </div>
                      <p className="mt-0.5 text-[#5A6572]">
                        {lang === 'id'
                          ? 'Senin – Jumat, 08:00 – 17:00 WIB'
                          : 'Monday – Friday, 08:00 – 17:00 WIB'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl p-6 sm:p-8 shadow-2xs">
                  <h3 className="font-bold text-lg text-[#0F2942]">{t.contact.formTitle}</h3>

                  {submittedTicket ? (
                    <div className="mt-6 bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg p-6">
                      <div className="flex items-center gap-2.5 text-emerald-800 font-semibold text-sm">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>
                          {lang === 'id'
                            ? 'Permintaan Korporat Berhasil Diterima'
                            : 'Corporate Inquiry Successfully Received'}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#5A6572]">
                        {lang === 'id'
                          ? `Terima kasih, ${submittedTicket.name}. Tim komersial kami akan meninjau topik "${submittedTicket.topic}" dan menghubungi Anda dalam 1 hari kerja.`
                          : `Thank you, ${submittedTicket.name}. Our commercial team will review "${submittedTicket.topic}" and respond within 1 business day.`}
                      </p>
                      <div className="mt-4 px-3.5 py-2 bg-[#FAF9F5] border border-[#D6D2C4] rounded text-xs font-mono text-[#0F2942] inline-block">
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
                          className="text-xs font-semibold text-[#2B6CB0] hover:underline"
                        >
                          {lang === 'id' ? 'Kirim pesan lainnya' : 'Send another inquiry'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                            {t.contact.nameLabel} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2B6CB0]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                            {t.contact.companyLabel} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2B6CB0]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                            {t.contact.emailLabel} *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2B6CB0]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                            {t.contact.topicLabel}
                          </label>
                          <select
                            value={formData.topic}
                            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2B6CB0]"
                          >
                            <option>Kemitraan Logistik &amp; Kargo Ro-Ro</option>
                            <option>Penyewaan Kapal (Vessel Charter)</option>
                            <option>Layanan Penumpang &amp; Agen Tiket</option>
                            <option>Informasi Korporat &amp; Media</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                          {t.contact.messageLabel} *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2B6CB0]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F2942] hover:bg-[#2B6CB0] text-white font-semibold text-sm transition"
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
      <footer className="bg-[#0F2942] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <Anchor className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-base">PT Samudra Nusantara Ferry</div>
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
          className="fixed inset-0 z-50 bg-[#0F2942]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedVessel(null)}
        >
          <div
            className="bg-[#FAF9F5] border border-[#D6D2C4] rounded-xl max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-[#E4E1D7]">
              <VesselImage
                src={selectedVessel.image}
                alt={selectedVessel.name}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setSelectedVessel(null)}
                className="absolute top-3 right-3 p-2 rounded-lg bg-[#FAF9F5]/95 text-[#0F2942] hover:bg-white border border-[#D6D2C4]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded bg-[#0F2942] text-white text-xs font-semibold">
                {lang === 'id' ? selectedVessel.typeId : selectedVessel.typeEn}
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-[#0F2942]">{selectedVessel.name}</h3>
                  <p className="text-xs text-[#2B6CB0] font-medium mt-0.5">
                    {lang === 'id' ? 'Lintasan Aktif:' : 'Active Corridor:'} {selectedVessel.route}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F6F4EE] border border-[#D6D2C4] text-[#0F2942]">
                  {lang === 'id' ? 'Tahun Pembuatan' : 'Year Built'}: {selectedVessel.year}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#F6F4EE] border border-[#D6D2C4] rounded-lg p-4 text-xs">
                <div>
                  <span className="text-[#5A6572] block">Gross Tonnage</span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.gt}</span>
                </div>
                <div>
                  <span className="text-[#5A6572] block">Length Overall (LOA)</span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.loa}</span>
                </div>
                <div>
                  <span className="text-[#5A6572] block">Breadth (Beam)</span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.beam}</span>
                </div>
                <div>
                  <span className="text-[#5A6572] block flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-[#2B6CB0]" />
                    {lang === 'id' ? 'Kecepatan' : 'Speed'}
                  </span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.speed}</span>
                </div>
                <div>
                  <span className="text-[#5A6572] block flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#2B6CB0]" />
                    {lang === 'id' ? 'Penumpang' : 'Passengers'}
                  </span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.passengers}</span>
                </div>
                <div>
                  <span className="text-[#5A6572] block flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#2B6CB0]" />
                    {lang === 'id' ? 'Kapasitas Dek' : 'Vehicle Deck'}
                  </span>
                  <span className="font-semibold text-[#0F2942]">{selectedVessel.vehicles}</span>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-2.5">
                  {lang === 'id'
                    ? 'Fasilitas Utama & Sistem Keselamatan'
                    : 'Key Facilities & Safety Systems'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(lang === 'id' ? selectedVessel.featuresId : selectedVessel.featuresEn).map(
                    (feat, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-[#1E293B] bg-[#F6F4EE] border border-[#D6D2C4] rounded-md px-3 py-2"
                      >
                        <Check className="w-3.5 h-3.5 text-[#2B6CB0] shrink-0" />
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