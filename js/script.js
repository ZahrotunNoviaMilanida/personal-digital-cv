/* ==========================================================================
   Personal Digital CV — Zahrotun Novia Milanida
   Vanilla JavaScript: IT Code Rain + Network Packets, Navigation, i18n, CV
   ========================================================================== */

'use strict';

/**
 * Konfigurasi file CV PDF asli.
 * File berada di: assets/documents/CV-Zahrotun-Novia-Milanida.pdf
 */
const CV_CONFIG = {
  available: true,
  path: 'assets/documents/CV-Zahrotun-Novia-Milanida.pdf',
  downloadName: 'CV-Zahrotun-Novia-Milanida.pdf',
};

/**
 * Konfigurasi file sertifikat asli di folder assets/certificates/.
 * Isi `null` untuk sertifikat yang filenya belum dimasukkan.
 */
const CERTIFICATE_FILES = {
  'rce-reyee': 'assets/certificates/rce-reyee.jpg',
  'ccna-srwe': 'assets/certificates/ccna-srwe.pdf',
  'ccna-ensa': 'assets/certificates/ccna-ensa.pdf',
  'linux-unhatched': 'assets/certificates/linux-unhatched.pdf',
};

/**
 * Kamus terjemahan ID <-> EN (mempertahankan makna asli CV tanpa menambah klaim).
 */
const TRANSLATIONS = {
  id: {
    skipLink: 'Lewati ke konten utama',
    locationText: 'Semarang, Jawa Tengah',
    heroGreeting: 'HALO, SAYA',
    heroRole: 'D4 Teknik Telekomunikasi · Politeknik Negeri Semarang',
    heroDesc:
      'Mahasiswa Teknik Telekomunikasi dengan minat pada jaringan komputer, infrastruktur telekomunikasi, dan teknologi jaringan fiber optik.',
    heroProjectsBtn: 'Lihat Proyek',
    cvPendingNote:
      'Tombol Download CV akan aktif setelah file PDF CV asli diletakkan di <code>assets/documents/CV-Zahrotun-Novia-Milanida.pdf</code>.',
    cvReadyNote: 'File CV PDF resmi siap diunduh.',
    metaInstitutionLabel: 'Institusi',
    metaProgramLabel: 'Program Studi',
    metaProgramValue: 'D4 Teknik Telekomunikasi',
    profileCaption: 'Telecommunication & Network Enthusiast',
    aboutTag: 'Tentang Saya',
    aboutTitle: 'Profil & Latar Belakang',
    aboutCardTitle: 'Ringkasan Profil',
    aboutParagraph:
      'Mahasiswa D4 Teknik Telekomunikasi di Politeknik Negeri Semarang yang memiliki minat pada jaringan komputer, infrastruktur telekomunikasi, dan teknologi jaringan fiber optik. Memiliki pengalaman magang di PT Telkom Akses Semarang pada Divisi Service Area serta pengalaman PKL di bidang teknisi komputer. Memahami dasar konfigurasi jaringan, troubleshooting, dan sistem operasi. Memiliki kemampuan komunikasi, kerja sama tim, ketelitian, serta kemauan untuk terus belajar.',
    infoStudyKey: 'Pendidikan Saat Ini',
    infoStudyVal: 'D4 Teknik Telekomunikasi',
    infoLocKey: 'Domisili',
    careerGoalTitle: 'Tujuan Karir',
    careerGoalText:
      'Berkontribusi pada operasional, pemeliharaan, dan pengembangan jaringan komputer maupun infrastruktur telekomunikasi—khususnya layanan fiber optik (FTTH) dan jaringan enterprise—dengan memadukan pengalaman magang pemantauan tiket gangguan melalui IOAN di PT Telkom Akses Semarang serta dasar routing, switching, cloud router, dan sistem Linux. Ke depan, menargetkan peran teknis tingkat awal seperti Network Operations Center (NOC), Network Support, atau Junior Network Engineer untuk menjaga keandalan koneksi sekaligus bertumbuh ke bidang keamanan dan otomasi jaringan.',
    careerRoleKey: 'Target Peran',
    careerRoleVal: 'NOC, Network Support & Junior Network Engineer',
    careerFocusKey: 'Fokus Pengembangan',
    careerFocusVal: 'FTTH, Cloud Router & Otomasi Jaringan',
    interestsTitle: 'Bidang Minat',
    interestsSubtitle: 'Fokus minat akademik dan teknologi berdasarkan profil CV',
    interest1Title: 'Jaringan Komputer',
    interest2Title: 'Infrastruktur Telekomunikasi',
    interest3Title: 'Teknologi Jaringan Fiber Optik',
    interest4Title: 'Operasional & Monitoring Jaringan',
    interest5Title: 'Keamanan & Otomasi Jaringan',
    interest6Title: 'Jaringan Cloud & Administrasi Sistem',
    eduTag: 'Pendidikan',
    eduTitle: 'Riwayat Pendidikan',
    edu1Program: 'D4 Teknik Telekomunikasi',
    edu1Period: '2023–Sekarang',
    edu2Program: 'Teknik Komputer dan Jaringan',
    skillsTag: 'Kemampuan',
    skillsTitle: 'Kompetensi & Keahlian',
    skillCat1: 'Jaringan & Telekomunikasi',
    skill1_1: 'LAN, TCP/IP & Subnetting',
    skill1_2: 'Switching, Routing & Wireless (CCNA SRWE)',
    skill1_3: 'Operasional Jaringan FTTH & Monitoring Tiket (IOAN)',
    skill1_4: 'Konfigurasi & Troubleshooting Jaringan',
    skillCat2: 'Cloud, Enterprise & Sistem',
    skill2_1: 'Manajemen Cloud Router (Reyee / RCE)',
    skill2_2: 'Konsep Enterprise Networking, Security & Automation',
    skill2_3: 'Sistem Operasi Windows & Linux (Linux Unhatched)',
    skill2_4: 'Instalasi, Perakitan & Pemeliharaan Komputer',
    skillCat3: 'Kolaborasi & Operasional',
    skill3_1: 'Koordinasi Gangguan & Pelayanan Pelanggan',
    skill3_2: 'Negosiasi Mitra & Penyusunan Proposal',
    skill3_3: 'Komunikasi & Kerja Sama Tim Lintas Divisi',
    skill3_4: 'Dokumentasi & Pelaporan (Microsoft Office)',
    expTag: 'Pengalaman',
    expTitle: 'Pengalaman Magang & PKL',
    exp1Type: 'Magang',
    exp1Div: 'Divisi: Service Area',
    exp1Period: 'Februari 2026 – 31 Juli 2026',
    exp1_1: 'Mempelajari proses monitoring dan pengelolaan tiket gangguan pelanggan pada jaringan FTTH.',
    exp1_2: 'Mengenal penggunaan sistem Integrated Operation Access Network (IOAN) dalam pemantauan tiket gangguan.',
    exp1_3: 'Memahami alur penanganan tiket, mulai dari analisis hingga penyelesaian.',
    exp1_4: 'Mempelajari koordinasi penanganan gangguan jaringan dan pelayanan pelanggan.',
    exp2Type: 'Praktik Kerja Lapangan (PKL)',
    exp2Title: 'Praktik Kerja Lapangan',
    exp2Div: 'Bidang Teknisi Komputer',
    exp2Period: 'Maret 2022 – Mei 2022',
    exp2_1: 'Melakukan instalasi sistem operasi Windows dan konfigurasi perangkat komputer.',
    exp2_2: 'Membantu perakitan dan pemeliharaan perangkat komputer.',
    exp2_3: 'Melakukan troubleshooting dasar terhadap permasalahan perangkat.',
    orgTag: 'Organisasi',
    orgTitle: 'Pengalaman Organisasi',
    org1Type: 'Organisasi Kemahasiswaan',
    org1Div: 'Divisi: Kewirausahaan dan Sponsorship',
    org1Period: 'Mei 2024 – Mei 2025',
    org1_1: 'Mengelola dan mengoordinasikan kebutuhan sponsorship untuk acara jurusan.',
    org1_2: 'Melakukan pendekatan dan negosiasi dengan mitra untuk mendapatkan dukungan dana atau fasilitas.',
    org1_3: 'Menyusun proposal sponsorship sebuah kegiatan.',
    org1_4: 'Berkoordinasi dengan divisi terkait untuk memastikan kebutuhan acara terpenuhi dengan baik.',
    org2Type: 'Panitia Kegiatan',
    org2Title: 'Panitia Sosialisasi Kampus',
    org2Div: 'Bendahara 1',
    org2Period: 'Kepanitiaan',
    org2_1: 'Menyusun Rencana Anggaran Biaya (RAB) kegiatan bersama ketua pelaksana dan koordinator tiap divisi sebelum pelaksanaan sosialisasi.',
    org2_2: 'Mengelola arus kas masuk dan keluar kegiatan, termasuk pencatatan dana anggaran, pemasukan pendukung, serta pencairan dana operasional divisi.',
    org2_3: 'Memverifikasi nota, kuitansi, dan bukti transaksi dari setiap divisi agar realisasi belanja sesuai pos anggaran yang disetujui.',
    org2_4: 'Menyusun laporan pertanggungjawaban (LPJ) keuangan kegiatan secara rapi dan transparan setelah acara selesai.',
    org3Type: 'Panitia Kegiatan',
    org3Title: 'Panitia Acara Pengajian Masyarakat Elektro',
    org3Div: 'Penanggung Jawab Sie Sponsorship',
    org3Period: 'Kepanitiaan',
    org3_1: 'Menyusun paket kerja sama serta proposal sponsorship sesuai kebutuhan pendanaan dan fasilitas acara Pengajian Masyarakat Elektro.',
    org3_2: 'Memetakan calon mitra maupun donatur, melakukan pendekatan, serta menegosiasikan bentuk dukungan dana atau barang.',
    org3_3: 'Memastikan pemenuhan hak publikasi atau kontraprestasi sponsor berjalan sesuai kesepakatan bersama divisi acara dan publikasi.',
    org3_4: 'Berkoordinasi dengan bendahara dan panitia inti terkait pencatatan dukungan sponsor serta pelaporan pascakegiatan.',
    org4Type: 'Panitia Kegiatan',
    org4Title: 'Panitia Acara Pekan Literasi',
    org4Div: 'Penanggung Jawab Sie Konsumsi',
    org4Period: 'Kepanitiaan',
    org4_1: 'Merencanakan kebutuhan konsumsi peserta, pembicara, tamu undangan, dan panitia beserta estimasi anggarannya.',
    org4_2: 'Melakukan survei penyedia, pemesanan, serta pemeriksaan kualitas dan ketepatan jumlah konsumsi sebelum acara dimulai.',
    org4_3: 'Mengatur alur distribusi konsumsi di lokasi agar tertib dan tepat waktu mengikuti susunan acara Pekan Literasi.',
    org4_4: 'Mengoordinasikan anggota sie konsumsi serta menyerahkan bukti transaksi pembelian kepada bendahara untuk laporan keuangan.',
    projectsTag: 'Proyek',
    projectsTitle: 'Proyek & Karya Teknis',
    projectsSubtitle:
      'Dokumentasi proyek terkait otomasi berbasis IoT dan perancangan antena telekomunikasi.',
    proj1Type: 'IoT & Web Dashboard',
    proj1Title: 'Smart Parking Automation',
    proj1Sub: 'Integrasi Sensor IoT dan Web Dashboard',
    proj1_1: 'Mengintegrasikan sensor IoT untuk mendeteksi status ketersediaan slot parkir secara otomatis.',
    proj1_2: 'Menghubungkan pembacaan data sensor ke web dashboard untuk pemantauan kondisi area parkir.',
    proj1_3: 'Menyajikan informasi status slot parkir secara terstruktur guna mendukung pengelolaan parkir yang lebih efisien.',
    proj1Status: 'Foto dokumentasi tersedia',
    proj2Type: 'RF & Antena Telekomunikasi',
    proj2Title: 'Antena Mikrostrip Array Frekuensi 2,3 GHz',
    proj2Sub: 'Perancangan & Realisasi Antena Telekomunikasi',
    proj2_1: 'Merancang antena mikrostrip susunan (array) yang bekerja pada frekuensi 2,3 GHz.',
    proj2_2: 'Menyusun konfigurasi elemen array dan saluran pencatu untuk mendukung kebutuhan radiasi pada pita frekuensi kerja.',
    proj2_3: 'Merealisasikan prototipe fisik antena mikrostrip array sebagai bagian dari proyek bidang teknik telekomunikasi.',
    proj2Status: 'Foto dokumentasi tersedia',
    projViewBtn: 'Lihat Foto',
    certTag: 'Sertifikasi & Pelatihan',
    certTitle: 'Daftar Sertifikasi dan Pelatihan',
    certPlaceholder: 'Placeholder Dokumen Sertifikat',
    cert1Date: 'Juli 2026',
    cert2Date: 'Juni 2025',
    certEnSaDate: 'Desember 2026',
    cert3Date: 'April 2025',
    certUnavailable: 'File belum tersedia',
    certAvailable: 'Sertifikat tersedia',
    certViewBtn: 'Lihat',
    contactTag: 'Kontak',
    contactTitle: 'Hubungi Saya',
    contactSubtitle:
      'Informasi kontak resmi sesuai CV untuk keperluan akademik, magang, atau kolaborasi profesional.',
    contactPhoneLabel: 'Telepon',
    contactLocLabel: 'Lokasi',
    contactLinkedinLabel: 'LinkedIn',
    contactWhatsappLabel: 'WhatsApp',
    modalDefaultTitle: 'Pratinjau',
    emailCopied: 'Alamat email berhasil disalin.',
    copyFailed: 'Gagal menyalin teks. Silakan salin secara manual.',
  },
  en: {
    skipLink: 'Skip to main content',
    locationText: 'Semarang, Central Java',
    heroGreeting: 'HELLO, I AM',
    heroRole: 'D4 Telecommunication Engineering · Politeknik Negeri Semarang',
    heroDesc:
      'Telecommunication Engineering student with interests in computer networking, telecommunication infrastructure, and fiber optic network technology.',
    heroProjectsBtn: 'View Projects',
    cvPendingNote:
      'The Download CV button will be enabled once the original CV PDF is placed at <code>assets/documents/CV-Zahrotun-Novia-Milanida.pdf</code>.',
    cvReadyNote: 'Official CV PDF is ready to download.',
    metaInstitutionLabel: 'Institution',
    metaProgramLabel: 'Study Program',
    metaProgramValue: 'D4 Telecommunication Engineering',
    profileCaption: 'Telecommunication & Network Enthusiast',
    aboutTag: 'About Me',
    aboutTitle: 'Profile & Background',
    aboutCardTitle: 'Profile Summary',
    aboutParagraph:
      'A D4 Telecommunication Engineering student at Politeknik Negeri Semarang with interests in computer networking, telecommunication infrastructure, and fiber optic network technology. Has internship experience at PT Telkom Akses Semarang in the Service Area Division as well as vocational fieldwork (PKL) experience as a computer technician. Understands basic network configuration, troubleshooting, and operating systems. Possesses communication skills, teamwork, attention to detail, and a willingness to continuously learn.',
    infoStudyKey: 'Current Education',
    infoStudyVal: 'D4 Telecommunication Engineering',
    infoLocKey: 'Location',
    careerGoalTitle: 'Career Objective',
    careerGoalText:
      'Contribute to the operation, maintenance, and development of computer networks and telecommunication infrastructure—particularly fiber optic (FTTH) services and enterprise networks—by combining internship experience in IOAN trouble ticket monitoring at PT Telkom Akses Semarang with foundations in routing, switching, cloud routers, and Linux systems. Aiming for entry-level technical roles such as Network Operations Center (NOC), Network Support, or Junior Network Engineer to maintain connection reliability while growing into network security and automation.',
    careerRoleKey: 'Target Role',
    careerRoleVal: 'NOC, Network Support & Junior Network Engineer',
    careerFocusKey: 'Growth Focus',
    careerFocusVal: 'FTTH, Cloud Router & Network Automation',
    interestsTitle: 'Areas of Interest',
    interestsSubtitle: 'Academic and technology interests based on CV profile',
    interest1Title: 'Computer Networking',
    interest2Title: 'Telecommunication Infrastructure',
    interest3Title: 'Fiber Optic Network Technology',
    interest4Title: 'Network Operations & Monitoring',
    interest5Title: 'Network Security & Automation',
    interest6Title: 'Cloud Networking & System Administration',
    eduTag: 'Education',
    eduTitle: 'Educational Background',
    edu1Program: 'D4 Telecommunication Engineering',
    edu1Period: '2023–Present',
    edu2Program: 'Computer and Network Engineering',
    skillsTag: 'Skills',
    skillsTitle: 'Technical & Soft Skills',
    skillCat1: 'Networking & Telecommunications',
    skill1_1: 'LAN, TCP/IP & Subnetting',
    skill1_2: 'Switching, Routing & Wireless (CCNA SRWE)',
    skill1_3: 'FTTH Network Operations & Trouble Ticket Monitoring (IOAN)',
    skill1_4: 'Network Configuration & Troubleshooting',
    skillCat2: 'Cloud, Enterprise & Systems',
    skill2_1: 'Cloud Router Management (Reyee / RCE)',
    skill2_2: 'Enterprise Networking, Security & Automation Fundamentals',
    skill2_3: 'Windows & Linux Operating Systems (Linux Unhatched)',
    skill2_4: 'Computer Assembly, Installation & Maintenance',
    skillCat3: 'Collaboration & Operations',
    skill3_1: 'Fault Coordination & Customer Service',
    skill3_2: 'Partner Negotiation & Proposal Drafting',
    skill3_3: 'Cross-Division Communication & Teamwork',
    skill3_4: 'Documentation & Reporting (Microsoft Office)',
    expTag: 'Experience',
    expTitle: 'Internship & Fieldwork Experience',
    exp1Type: 'Internship',
    exp1Div: 'Division: Service Area',
    exp1Period: 'February 2026 – July 31, 2026',
    exp1_1: 'Learned the monitoring and management process of customer trouble tickets on FTTH networks.',
    exp1_2: 'Became familiar with the Integrated Operation Access Network (IOAN) system in monitoring trouble tickets.',
    exp1_3: 'Understood the ticket handling workflow from analysis to resolution.',
    exp1_4: 'Learned coordination for network fault handling and customer service.',
    exp2Type: 'Vocational Fieldwork (PKL)',
    exp2Title: 'Vocational Fieldwork (PKL)',
    exp2Div: 'Computer Technician Field',
    exp2Period: 'March 2022 – May 2022',
    exp2_1: 'Performed Windows operating system installation and computer device configuration.',
    exp2_2: 'Assisted in computer assembly and hardware maintenance.',
    exp2_3: 'Performed basic troubleshooting for device issues.',
    orgTag: 'Organization',
    orgTitle: 'Organizational Experience',
    org1Type: 'Student Organization',
    org1Div: 'Division: Entrepreneurship and Sponsorship',
    org1Period: 'May 2024 – May 2025',
    org1_1: 'Managed and coordinated sponsorship requirements for department events.',
    org1_2: 'Approached and negotiated with partners to secure funding or facility support.',
    org1_3: 'Prepared event sponsorship proposals.',
    org1_4: 'Coordinated with relevant divisions to ensure event needs were fulfilled.',
    org2Type: 'Event Committee',
    org2Title: 'Campus Outreach Committee',
    org2Div: 'Treasurer 1',
    org2Period: 'Committee',
    org2_1: 'Prepared the event budget plan (RAB) with the committee chair and division coordinators prior to the outreach session.',
    org2_2: 'Managed event cash inflows and outflows, including budget allocation records, supporting funds, and division operational disbursements.',
    org2_3: 'Verified receipts, invoices, and transaction records from each division to keep spending aligned with approved budget items.',
    org2_4: 'Compiled a structured and transparent financial accountability report (LPJ) upon completion of the event.',
    org3Type: 'Event Committee',
    org3Title: 'Electrical Engineering Community Religious Gathering Committee',
    org3Div: 'Person in Charge of Sponsorship Division',
    org3Period: 'Committee',
    org3_1: 'Drafted partnership packages and sponsorship proposals tailored to the funding and facility needs of the event.',
    org3_2: 'Mapped prospective partners and donors, conducted outreach, and negotiated monetary or in-kind support.',
    org3_3: 'Ensured sponsor publicity deliverables and benefits were fulfilled as agreed alongside the event and publication divisions.',
    org3_4: 'Coordinated with the treasurer and core committee on recording sponsorship contributions and post-event reporting.',
    org4Type: 'Event Committee',
    org4Title: 'Literacy Week Event Committee',
    org4Div: 'Person in Charge of Refreshments Division',
    org4Period: 'Committee',
    org4_1: 'Planned refreshment needs and budget estimates for participants, speakers, invited guests, and committee members.',
    org4_2: 'Surveyed vendors, placed orders, and inspected refreshment quality and quantities prior to the event schedule.',
    org4_3: 'Organized on-site distribution flow so refreshments were served smoothly and on time according to the Literacy Week rundown.',
    org4_4: 'Coordinated division members and submitted purchase receipts to the treasurer for financial reporting.',
    projectsTag: 'Projects',
    projectsTitle: 'Technical Projects',
    projectsSubtitle:
      'Project documentation covering IoT-based automation and telecommunication antenna design.',
    proj1Type: 'IoT & Web Dashboard',
    proj1Title: 'Smart Parking Automation',
    proj1Sub: 'IoT Sensor Integration and Web Dashboard',
    proj1_1: 'Integrated IoT sensors to automatically detect parking slot availability status.',
    proj1_2: 'Connected sensor readings to a web dashboard for monitoring parking area conditions.',
    proj1_3: 'Presented structured parking slot status information to support more efficient parking management.',
    proj1Status: 'Documentation photo available',
    proj2Type: 'RF & Telecommunication Antenna',
    proj2Title: '2.3 GHz Microstrip Array Antenna',
    proj2Sub: 'Telecommunication Antenna Design & Realization',
    proj2_1: 'Designed a microstrip array antenna operating at a frequency of 2.3 GHz.',
    proj2_2: 'Arranged array element configurations and feed lines to support radiation requirements in the operating band.',
    proj2_3: 'Realized a physical microstrip array antenna prototype as part of a telecommunication engineering project.',
    proj2Status: 'Documentation photo available',
    projViewBtn: 'View Photo',
    certTag: 'Certifications & Training',
    certTitle: 'Certifications and Training',
    certPlaceholder: 'Certificate Document Placeholder',
    cert1Date: 'July 2026',
    cert2Date: 'June 2025',
    certEnSaDate: 'December 2026',
    cert3Date: 'April 2025',
    certUnavailable: 'File not yet available',
    certAvailable: 'Certificate available',
    certViewBtn: 'View',
    contactTag: 'Contact',
    contactTitle: 'Get In Touch',
    contactSubtitle:
      'Official contact details based on CV for academic, internship, or professional inquiries.',
    contactPhoneLabel: 'Phone',
    contactLocLabel: 'Location',
    contactLinkedinLabel: 'LinkedIn',
    contactWhatsappLabel: 'WhatsApp',
    modalDefaultTitle: 'Preview',
    emailCopied: 'Email address copied to clipboard.',
    copyFailed: 'Unable to copy automatically. Please copy manually.',
  },
};

let currentLang = 'id';
let toastTimer = null;

function initPortfolioApp() {
  initNetworkParticles();
  initNavbar();
  initActiveNavHighlight();
  initScrollReveal();
  initLanguageSwitcher();
  initDownloadCvButton();
  initProjects();
  initCertificates();
  initContactActions();
  initBackToTop();
  initFooterYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioApp);
} else {
  initPortfolioApp();
}

/* ==========================================================================
   1. IT Animated Background: Binary/Hex Streams + Network Topology & Packets
   ========================================================================== */
function initNetworkParticles() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let animationFrameId = null;
  let particles = [];
  let codeStreams = [];
  let dataPackets = [];
  let width = window.innerWidth;
  let height = window.innerHeight;
  let lastWidth = width;
  let resizeTimer = null;
  let pulsePhase = 0;

  const pointer = { x: null, y: null, radius: 185 };

  const IT_TOKENS = ['0', '1', '01', '10', 'FF', 'A8', 'C0', '1F', '::', 'IP', 'TX', 'RX'];

  const COLORS = [
    { dot: 'rgba(0, 217, 255, 0.92)', glow: 'rgba(0, 217, 255, 0.30)' },
    { dot: 'rgba(40, 120, 255, 0.92)', glow: 'rgba(40, 120, 255, 0.30)' },
  ];

  function randomToken() {
    return IT_TOKENS[Math.floor(Math.random() * IT_TOKENS.length)];
  }

  function getTargetParticleCount() {
    const area = width * height;
    if (width < 640) {
      return Math.min(24, Math.max(14, Math.floor(area / 25000)));
    }
    if (width < 1024) {
      return Math.min(40, Math.max(24, Math.floor(area / 25000)));
    }
    return Math.min(60, Math.max(36, Math.floor(area / 25000)));
  }

  function getConnectionDistance() {
    if (width < 640) return 125;
    if (width < 1024) return 155;
    return 180;
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createCodeStreams() {
    const colSpacing = width < 640 ? 48 : 58;
    const count = Math.max(8, Math.floor(width / colSpacing));
    codeStreams = [];

    for (let i = 0; i < count; i += 1) {
      const length = 7 + Math.floor(Math.random() * 8);
      const tokens = Array.from({ length }, () => randomToken());
      codeStreams.push({
        x: i * colSpacing + colSpacing * 0.5,
        y: Math.random() * (height + 220) - 120,
        speed: 1.1 + Math.random() * 1.3,
        lineHeight: 19,
        tokens,
      });
    }
  }

  function seedInitialPackets() {
    const maxDistSq = getConnectionDistance() ** 2;
    for (let i = 0; i < particles.length && dataPackets.length < 14; i += 1) {
      for (let j = i + 1; j < particles.length && dataPackets.length < 14; j += 1) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        if (dx * dx + dy * dy < maxDistSq && Math.random() < 0.35) {
          dataPackets.push({
            from: particles[i],
            to: particles[j],
            progress: Math.random(),
            speed: 0.016 + Math.random() * 0.014,
          });
        }
      }
    }
  }

  function createParticles() {
    const count = getTargetParticleCount();
    const speedFactor = width < 640 ? 0.55 : 0.78;
    particles = [];
    dataPackets = [];

    for (let i = 0; i < count; i += 1) {
      const palette = COLORS[i % COLORS.length];
      let vx = (Math.random() - 0.5) * 2 * speedFactor;
      let vy = (Math.random() - 0.5) * 2 * speedFactor;
      if (Math.hypot(vx, vy) < 0.25) {
        vx = speedFactor * 0.5;
        vy = speedFactor * 0.4;
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx,
        vy,
        radius: Math.random() * 1.6 + 1.8,
        isHub: i % 5 === 0,
        color: palette.dot,
        glow: palette.glow,
      });
    }

    seedInitialPackets();
  }

  function drawCodeStreams() {
    ctx.save();
    ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';

    for (let i = 0; i < codeStreams.length; i += 1) {
      const stream = codeStreams[i];
      stream.y += stream.speed;

      if (Math.random() < 0.05) {
        const idx = Math.floor(Math.random() * stream.tokens.length);
        stream.tokens[idx] = randomToken();
      }
      if (stream.y - stream.tokens.length * stream.lineHeight > height) {
        stream.y = -12;
        stream.speed = 1.1 + Math.random() * 1.3;
      }

      for (let j = 0; j < stream.tokens.length; j += 1) {
        const ty = stream.y - j * stream.lineHeight;
        if (ty < -18 || ty > height + 18) continue;

        if (j === 0) {
          ctx.fillStyle = 'rgba(0, 217, 255, 0.55)';
        } else {
          const fade = (1 - j / stream.tokens.length) * 0.27;
          ctx.fillStyle = `rgba(96, 175, 255, ${fade.toFixed(3)})`;
        }
        ctx.fillText(stream.tokens[j], stream.x, ty);
      }
    }

    ctx.restore();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    pulsePhase += 0.045;

    drawCodeStreams();

    const maxDist = getConnectionDistance();
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x <= 0 || p.x >= width) {
        p.vx *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
      }
      if (p.y <= 0 || p.y >= height) {
        p.vy *= -1;
        p.y = Math.max(0, Math.min(height, p.y));
      }

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / maxDist) * 0.36;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 217, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();

          if (dataPackets.length < 22 && Math.random() < 0.005) {
            dataPackets.push({
              from: p,
              to: q,
              progress: 0,
              speed: 0.016 + Math.random() * 0.015,
            });
          }
        }
      }

      if (pointer.x !== null && pointer.y !== null) {
        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        const pMaxSq = pointer.radius * pointer.radius;
        if (pDistSq < pMaxSq) {
          const pAlpha = (1 - Math.sqrt(pDistSq) / pointer.radius) * 0.48;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 217, 255, ${pAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    for (let i = dataPackets.length - 1; i >= 0; i -= 1) {
      const pkt = dataPackets[i];
      pkt.progress += pkt.speed;
      if (pkt.progress >= 1) {
        dataPackets.splice(i, 1);
        continue;
      }
      const px = pkt.from.x + (pkt.to.x - pkt.from.x) * pkt.progress;
      const py = pkt.from.y + (pkt.to.y - pkt.from.y) * pkt.progress;

      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 217, 255, 0.32)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(224, 251, 255, 0.98)';
      ctx.fill();
    }

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      if (p.isHub) {
        const ringScale = 3.2 + Math.sin(pulsePhase + i) * 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * ringScale, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 217, 255, 0.38)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = p.glow;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
  }

  function stopAnimation() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function tick() {
    if (document.hidden) {
      stopAnimation();
      return;
    }
    drawFrame();
    animationFrameId = requestAnimationFrame(tick);
  }

  function startAnimation() {
    stopAnimation();
    if (!document.hidden) {
      tick();
    }
  }

  resizeCanvas();
  createCodeStreams();
  createParticles();
  startAnimation();

  window.addEventListener(
    'mousemove',
    (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    },
    { passive: true }
  );

  window.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });

  window.addEventListener('pageshow', startAnimation);

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextWidth = window.innerWidth;
      resizeCanvas();
      if (Math.abs(nextWidth - lastWidth) > 40) {
        lastWidth = nextWidth;
        createCodeStreams();
        createParticles();
      }
    }, 160);
  });
}

/* ==========================================================================
   2. Navbar & Mobile Menu
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navbar) return;

  const updateScrollState = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 18);
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  if (!hamburger || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  };

  hamburger.addEventListener('click', () => {
    const isCurrentlyOpen = hamburger.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      !hamburger.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
}

/* ==========================================================================
   3. Active Navigation Highlight on Scroll & Click
   ========================================================================== */
function initActiveNavHighlight() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const navbar = document.getElementById('navbar');
  if (!navLinks.length) return;

  const uniqueIds = Array.from(new Set(navLinks.map((link) => link.dataset.section)));
  const sections = uniqueIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  let lockedSectionId = null;
  let lockTimer = null;
  let scrollTicking = false;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  };

  const releaseLock = () => {
    lockedSectionId = null;
    if (lockTimer !== null) {
      clearTimeout(lockTimer);
      lockTimer = null;
    }
  };

  const updateActiveFromScroll = () => {
    if (lockedSectionId) {
      setActiveLink(lockedSectionId);
      return;
    }

    const orderedSections = [...sections].sort(
      (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
    );

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      setActiveLink(orderedSections[orderedSections.length - 1].id);
      return;
    }

    const navHeight = navbar ? navbar.offsetHeight : 76;
    const activeLine = navHeight + 90;
    let activeId = orderedSections[0].id;

    for (let i = 0; i < orderedSections.length; i += 1) {
      const rect = orderedSections[i].getBoundingClientRect();
      if (rect.top <= activeLine) {
        activeId = orderedSections[i].id;
      } else {
        break;
      }
    }

    setActiveLink(activeId);
  };

  const lockSection = (sectionId) => {
    releaseLock();
    lockedSectionId = sectionId;
    setActiveLink(sectionId);
    lockTimer = setTimeout(() => {
      releaseLock();
      updateActiveFromScroll();
    }, 1000);
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      updateActiveFromScroll();
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.dataset.section;
      if (targetId) {
        lockSection(targetId);
      }
    });
  });

  window.addEventListener('wheel', releaseLock, { passive: true });
  window.addEventListener('touchstart', releaseLock, { passive: true });
  window.addEventListener('scrollend', () => {
    if (lockedSectionId) {
      const target = lockedSectionId;
      releaseLock();
      setActiveLink(target);
    } else {
      updateActiveFromScroll();
    }
  });
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('hashchange', () => {
    const hashId = window.location.hash.replace('#', '');
    if (hashId && uniqueIds.includes(hashId)) {
      lockSection(hashId);
    } else {
      releaseLock();
      requestScrollUpdate();
    }
  });

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && uniqueIds.includes(initialHash)) {
    setActiveLink(initialHash);
  } else {
    updateActiveFromScroll();
  }
}

/* ==========================================================================
   4. Scroll Reveal Animation
   ========================================================================== */
function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -32px 0px',
    }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. Bilingual Language Switcher (ID Primary / EN Secondary)
   ========================================================================== */
function initLanguageSwitcher() {
  const buttons = document.querySelectorAll('[data-lang-btn]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn;
      if (lang && TRANSLATIONS[lang] && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const isActive = btn.dataset.langBtn === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'cvPendingNote' && CV_CONFIG.available) {
      el.textContent = dict.cvReadyNote;
      return;
    }
    if (key === 'certUnavailable') {
      const card = el.closest('.cert-card');
      const btn = card ? card.querySelector('.cert-view-btn') : null;
      const certId = btn ? btn.dataset.certId : null;
      const hasFile = Boolean(certId && CERTIFICATE_FILES[certId]);
      el.textContent = hasFile ? dict.certAvailable : dict.certUnavailable;
      return;
    }
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      if (key === 'cvPendingNote') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  const downloadBtn = document.getElementById('download-cv-btn');
  if (downloadBtn && CV_CONFIG.available) {
    downloadBtn.setAttribute(
      'title',
      `${lang === 'en' ? 'Download' : 'Unduh'} ${CV_CONFIG.downloadName}`
    );
  }

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.setAttribute(
      'aria-label',
      lang === 'en' ? 'Copy email address' : 'Salin alamat email'
    );
  }

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.setAttribute(
      'aria-label',
      lang === 'en' ? 'Back to top' : 'Kembali ke atas'
    );
  }
}

/* ==========================================================================
   6. Download CV Button Control
   ========================================================================== */
function initDownloadCvButton() {
  const downloadBtn = document.getElementById('download-cv-btn');
  const cvNote = document.getElementById('cv-status-note');
  if (!downloadBtn) return;

  if (CV_CONFIG.available) {
    downloadBtn.disabled = false;
    downloadBtn.classList.remove('btn--disabled');
    downloadBtn.setAttribute('aria-disabled', 'false');
    downloadBtn.setAttribute('title', `Unduh ${CV_CONFIG.downloadName}`);

    if (cvNote) {
      cvNote.textContent = TRANSLATIONS[currentLang].cvReadyNote;
    }

    downloadBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.href = CV_CONFIG.path;
      link.download = CV_CONFIG.downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }
}

/* ==========================================================================
   7. Projects Photo Preview (reuses modal dialog)
   ========================================================================== */
function initProjects() {
  const buttons = document.querySelectorAll('.project-view-btn');
  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalBody = document.getElementById('cert-modal-body');

  if (!buttons.length || !modal || !modalTitle || !modalBody) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const imgPath = btn.dataset.projectImg;
      if (!imgPath) return;
      const card = btn.closest('.project-card');
      const titleEl = card ? card.querySelector('.project-card__title') : null;
      const title = titleEl ? titleEl.textContent.trim() : 'Proyek';
      openCertificateModal(modal, modalTitle, modalBody, title, imgPath);
    });
  });
}

/* ==========================================================================
   8. Certifications View & Modal Preview
   ========================================================================== */
function initCertificates() {
  const buttons = document.querySelectorAll('.cert-view-btn');
  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalBody = document.getElementById('cert-modal-body');

  buttons.forEach((btn) => {
    const certId = btn.dataset.certId;
    const filePath = certId ? CERTIFICATE_FILES[certId] : null;
    const card = btn.closest('.cert-card');
    const statusLabel = card ? card.querySelector('.cert-status') : null;
    const titleEl = card ? card.querySelector('.cert-card__title') : null;
    const previewBox = card ? card.querySelector('.cert-card__preview') : null;

    if (filePath) {
      const title = titleEl ? titleEl.textContent : 'Sertifikat';
      const isPdf = /\.pdf(\?.*)?$/i.test(filePath);

      btn.disabled = false;
      btn.classList.remove('btn--disabled');
      btn.setAttribute('aria-disabled', 'false');
      if (statusLabel) {
        statusLabel.textContent = TRANSLATIONS[currentLang].certAvailable;
      }

      if (previewBox) {
        previewBox.innerHTML = '';

        if (!isPdf) {
          const thumb = document.createElement('img');
          thumb.src = encodeURI(filePath);
          thumb.alt = title;
          thumb.style.width = '100%';
          thumb.style.height = '100%';
          thumb.style.objectFit = 'contain';
          previewBox.appendChild(thumb);
        } else {
          const pdfThumb = document.createElement('iframe');
          pdfThumb.src = `${encodeURI(filePath)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`;
          pdfThumb.title = title;
          pdfThumb.loading = 'lazy';
          pdfThumb.scrolling = 'no';
          pdfThumb.tabIndex = -1;
          pdfThumb.style.width = 'calc(100% + 18px)';
          pdfThumb.style.height = '100%';
          pdfThumb.style.border = '0';
          pdfThumb.style.display = 'block';
          pdfThumb.style.pointerEvents = 'none';
          pdfThumb.style.background = '#FFFFFF';
          previewBox.appendChild(pdfThumb);
        }
      }

      btn.addEventListener('click', () => {
        if (!modal || !modalBody || !modalTitle) return;
        openCertificateModal(modal, modalTitle, modalBody, title, filePath);
      });
    }
  });

  if (!modal) return;

  modal.querySelectorAll('[data-close-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => closeCertificateModal(modal, modalBody));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeCertificateModal(modal, modalBody);
    }
  });
}

function openCertificateModal(modal, modalTitle, modalBody, title, filePath) {
  modalTitle.textContent = title;
  modalBody.innerHTML = '';

  const safePath = encodeURI(filePath);
  const isPdf = /\.pdf(\?.*)?$/i.test(filePath);
  if (isPdf) {
    const iframe = document.createElement('iframe');
    iframe.src = safePath;
    iframe.title = title;
    modalBody.appendChild(iframe);
  } else {
    const img = document.createElement('img');
    img.src = safePath;
    img.alt = title;
    modalBody.appendChild(img);
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCertificateModal(modal, modalBody) {
  modal.hidden = true;
  if (modalBody) {
    modalBody.innerHTML = '';
  }
  document.body.style.overflow = '';
}

/* ==========================================================================
   9. Contact Actions, Back to Top & Footer Year
   ========================================================================== */
function initContactActions() {
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (!copyEmailBtn) return;

  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copy;
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        tempInput.remove();
      }
      showToast(TRANSLATIONS[currentLang].emailCopied);
    } catch {
      showToast(TRANSLATIONS[currentLang].copyFailed);
    }
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggleVisibility = () => {
    btn.classList.toggle('visible', window.scrollY > 360);
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}