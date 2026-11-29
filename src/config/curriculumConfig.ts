import { MaterialSpec } from '../types/lkpd';

/**
 * KONFIGURASI TERPUSAT MEDIA PEMBELAJARAN (MUDAH DIEDIT GURU)
 * Guru dapat mengubah identitas sekolah, materi, nilai parameter lab maya,
 * soal latihan, hingga soal evaluasi di satu file ini.
 */
export const CONFIG = {
  school: {
    name: 'SMPN 1 JELBUK',
    subject: 'Ilmu Pengetahuan Alam (IPA)',
    gradePhase: 'Kelas VII · Fase D',
    topic: 'Pemuaian Zat',
    duration: '4 JP (± 45 menit/sesi aktif)',
    localContext: 'Mata Pencaharian & Lingkungan Desa Jelbuk',
  },
  learningObjectives: [
    'Memahami konsep pemuaian dan gerak partikel saat benda mengalami perubahan suhu.',
    'Menyebutkan contoh peristiwa pemuaian dan penyusutan di lingkungan sekitar serta kaitannya dengan mata pencaharian masyarakat.',
    'Menghitung pertambahan panjang benda akibat perubahan suhu menggunakan rumus pemuaian panjang secara tepat.',
  ],
  mascot: {
    name: 'Detektif Raka',
    role: 'Detektif Sains Lingkungan SMPN 1 Jelbuk',
    intro:
      'Halo rekan detektif! Saya Detektif Raka. Hari ini kita mendapat laporan misterius dari para pekerja di sekitar Jelbuk—mulai dari bengkel pandai besi hingga jaringan kabel listrik desa. Ayo pecahkan kasus ini dengan sains dan Lab Maya!',
  },
  simulation: {
    t0Celsius: 25, // Suhu awal ruang/lingkungan (°C)
    minTCelsius: 10,
    maxTCelsius: 225,
    minL0Meters: 0.5,
    maxL0Meters: 5.0,
    stepL0Meters: 0.5,
    assumptions: [
      'Suhu dianggap merata di seluruh bagian batang (kesetimbangan termal tercapai).',
      'Nilai koefisien muai panjang (α) dianggap konstan pada rentang suhu 10 °C sampai 225 °C dan bahan tidak meleleh.',
      'Pada kenyataannya benda padat juga memuai ke arah lebar dan tebal (muai volume), tetapi simulasi memfokuskan pengukuran pada pertambahan panjang (ΔL).',
      'Gesekan pada rol penyangga, tiupan angin, dan pelepasan kalor ke udara sekitar diabaikan.',
    ],
    misconceptionAlert:
      'Ingat: Saat dipanaskan, ukuran tiap partikel zat TIDAK ikut membesar! Partikel hanya bergetar lebih cepat sehingga jarak rata-rata antarpartikel menjadi lebih renggang.',
  },
  materials: [
    {
      id: 'aluminium',
      name: 'Aluminium',
      alpha: 0.000024,
      alphaDisplay: '2,4 × 10⁻⁵ /°C',
      color: '#0284c7',
      accentColor: '#bae6fd',
      shapeMarker: 'circle',
      localUse: 'Panci pengukus, bingkai jendela, dan komponen alat pengering hasil panen',
    },
    {
      id: 'kuningan',
      name: 'Kuningan',
      alpha: 0.000019,
      alphaDisplay: '1,9 × 10⁻⁵ /°C',
      color: '#d97706',
      accentColor: '#fde68a',
      shapeMarker: 'square',
      localUse: 'Katup pompa air irigasi, kunci rumah, dan bagian alat ukur',
    },
    {
      id: 'tembaga',
      name: 'Tembaga',
      alpha: 0.000017,
      alphaDisplay: '1,7 × 10⁻⁵ /°C',
      color: '#c2410c',
      accentColor: '#fed7aa',
      shapeMarker: 'triangle',
      localUse: 'Kabel instalasi listrik desa dan lilitan dinamo mesin penggiling padi',
    },
    {
      id: 'baja',
      name: 'Besi / Baja',
      alpha: 0.000012,
      alphaDisplay: '1,2 × 10⁻⁵ /°C',
      color: '#334155',
      accentColor: '#cbd5e1',
      shapeMarker: 'diamond',
      localUse: 'Peralatan pandai besi (sabit, cangkul), lingkar roda pedati, dan rangka jembatan',
    },
    {
      id: 'kaca',
      name: 'Kaca Biasa',
      alpha: 0.000009,
      alphaDisplay: '0,9 × 10⁻⁵ /°C',
      color: '#0f766e',
      accentColor: '#99f6e4',
      shapeMarker: 'cross',
      localUse: 'Kaca jendela rumah, lampu petromaks/lentera, dan botol penyimpanan',
    },
  ] as MaterialSpec[],
  missions: [
    { id: 0, short: 'Identitas', title: 'Identitas & Briefing' },
    { id: 1, short: 'Masalah', title: 'Misi 1 · Temukan Masalah' },
    { id: 2, short: 'Konsep', title: 'Misi 2 · Pelajari Konsep' },
    { id: 3, short: 'Lab Maya', title: 'Misi 3 · Lab Maya' },
    { id: 4, short: 'Olah Data', title: 'Misi 4 · Olah Data & Hitung' },
    { id: 5, short: 'Solusi', title: 'Misi 5 · Rancang Solusi' },
    { id: 6, short: 'Simpulan', title: 'Misi 6 · Simpulkan & Refleksi' },
    { id: 7, short: 'Evaluasi', title: 'Misi 7 · Evaluasi' },
    { id: 8, short: 'Rekap PDF', title: 'Rekap & Unduh PDF' },
  ],
  mission1: {
    caseTitle: 'Dua Laporan Aneh dari Warga Jelbuk',
    story:
      'Pagi ini Detektif Raka menerima dua laporan lapangan:\n1) Di bengkel pandai besi Pak Slamet, lingkar besi roda pedati dibuat sedikit lebih kecil daripada roda kayunya. Pak Slamet memanaskan lingkar besi di atas bara api sampai memerah, lalu dengan mudah memasangnya ke roda kayu. Setelah disiram air dingin, lingkar besi itu menjepit roda kayu dengan sangat erat!\n2) Di pinggir jalan raya Jelbuk, teknisi listrik desa sengaja memasang kabel tembaga di antara dua tiang agak mengendur saat siang hari yang panas.',
    hypotheses: [
      {
        id: 'H1',
        label: 'Benda padat memuai (ukurannya bertambah) saat suhu naik dan menyusut saat suhu turun.',
      },
      {
        id: 'H2',
        label: 'Massa besi bertambah saat dipanaskan sehingga menjadi lebih berat dan mudah dipasang.',
      },
      {
        id: 'H3',
        label: 'Kabel dan besi hanya berubah bentuk karena ditiup angin, bukan karena pengaruh suhu.',
      },
    ],
  },
  mission2: {
    localExamples: [
      {
        id: 'ex1',
        title: 'Pemasangan Lingkar Besi Roda Pedati (Pandai Besi)',
        description:
          'Lingkar besi memanjang kelilingnya saat dipanaskan di bara api, lalu menyusut mengikat roda kayu saat didinginkan.',
        correctType: 'panjang',
      },
      {
        id: 'ex2',
        title: 'Kaca Jendela Bengkel Tukang Kayu Saat Terik',
        description:
          'Lembaran kaca jendela yang lebar memuai ke arah panjang dan lebar sehingga tukang kayu memberi celah pada kusen.',
        correctType: 'luas',
      },
      {
        id: 'ex3',
        title: 'Air Pengisi Radiator Mesin Penggiling Padi (Huller)',
        description:
          'Zat cair di dalam tangki radiator memuai ke segala arah mengisi ruang saat mesin bekerja dan suhunya tinggi.',
        correctType: 'volume',
      },
      {
        id: 'ex4',
        title: 'Balon atau Ban Sepeda Terjemur di Halaman Sekolah',
        description:
          'Udara (gas) di dalam ban memuai ke seluruh ruang tiga dimensi saat terkena panas matahari siang.',
        correctType: 'volume',
      },
    ],
    miniQuiz: [
      {
        id: 'mq1',
        question:
          'Apa yang sebenarnya terjadi pada partikel besi ketika Pak Slamet memanaskan lingkar besi di atas bara api?',
        options: [
          { id: 'a', text: 'Ukuran setiap partikel besi membesar seperti balon.' },
          { id: 'b', text: 'Partikel besi bergetar lebih cepat dan jarak antarpartikelnya merenggang.' },
          { id: 'c', text: 'Jumlah partikel besi bertambah banyak dari panas api.' },
        ],
        correctId: 'b',
        hint1: 'Petunjuk 1: Ingat bahwa jenis dan jumlah atom suatu benda padat tidak berubah hanya karena dipanaskan.',
        hint2: 'Petunjuk 2: Panas (kalor) memberi energi gerak, membuat partikel bergetar lebih kuat sehingga butuh jarak lebih lebar.',
      },
      {
        id: 'mq2',
        question:
          'Mengapa teknisi listrik desa memasang kabel tiang listrik sedikit kendur pada siang hari?',
        options: [
          { id: 'a', text: 'Agar kabel tidak putus ketika menyusut (memendek) pada malam hari yang dingin.' },
          { id: 'b', text: 'Agar kabel terlihat lebih panjang dan hemat tiang listrik.' },
          { id: 'c', text: 'Karena kabel hanya memuai saat malam hari yang lembap.' },
        ],
        correctId: 'a',
        hint1: 'Petunjuk 1: Bandingkan suhu siang hari yang terik dengan suhu malam atau dini hari di Jelbuk yang sejuk.',
        hint2: 'Petunjuk 2: Saat suhu turun di malam hari, logam menyusut (memendek). Jika dipasang terlalu tegang di siang hari, tarikan penyusutan bisa memutus kabel.',
      },
    ],
  },
  mission4: {
    calc1: {
      title: 'Kasus 1 · Bengkel Pandai Besi Pak Slamet',
      prompt:
        'Pak Slamet memanaskan batang baja sepanjang L₀ = 2,0 m dari suhu ruang 25 °C hingga mencapai 125 °C (ΔT = 100 °C). Diketahui koefisien muai panjang baja α = 0,000012 /°C (1,2 × 10⁻⁵ /°C). Berapakah pertambahan panjang batang baja tersebut dalam satuan milimeter (mm)?',
      expectedMm: 2.4,
      toleranceMm: 0.1,
      hint1: 'Petunjuk 1: Gunakan rumus ΔL = L₀ × α × ΔT. Hitung dulu dalam meter: 2,0 × 0,000012 × 100.',
      hint2: 'Petunjuk 2: Hasil dalam meter adalah 0,0024 m. Untuk mengubah meter ke milimeter (mm), kalikan dengan 1.000 → 0,0024 × 1000 = 2,4 mm.',
    },
    calc2: {
      title: 'Kasus 2 · Bentangan Kabel Tembaga Desa',
      prompt:
        'Seutas kabel tembaga antara dua tiang listrik memiliki panjang awal L₀ = 50 m pada suhu pagi 25 °C. Pada siang terik, suhu kabel naik menjadi 45 °C (ΔT = 20 °C). Jika α tembaga = 0,000017 /°C (1,7 × 10⁻⁵ /°C), berapa milimeter (mm) pertambahan panjang kabel tersebut?',
      expectedMm: 17.0,
      toleranceMm: 0.2,
      hint1: 'Petunjuk 1: Hitung ΔT = 45 - 25 = 20 °C. Lalu kalikan 50 × 0,000017 × 20 dalam satuan meter.',
      hint2: 'Petunjuk 2: 50 × 20 = 1000, lalu 1000 × 0,000017 = 0,017 m. Ubah ke milimeter dengan mengali 1.000 → 17 mm.',
    },
  },
  mission5: {
    scenarioTitle: 'Tantangan Rekayasa · Jembatan Rangka Baja Saluran Irigasi Jelbuk',
    scenarioDesc:
      'Pemerintah desa membangun jembatan penyeberangan berangka baja sepanjang L₀ = 10 m untuk petani mengangkut hasil panen. Pada pagi hari suhu lingkungan 25 °C, sedangkan saat terik ekstrem siang hari suhu baja bisa mencapai 50 °C (ΔT = 25 °C). Diketahui α baja = 0,000012 /°C.',
    expectedDeltaLMm: 3.0,
    designOptions: [
      {
        id: 'D1',
        label: 'Menyambung rangka baja rapat tanpa celah (0 mm) agar jembatan tampak mulus.',
      },
      {
        id: 'D2',
        label: 'Memberi celah pemuaian selebar 5 mm (lebih besar dari hitungan 3,0 mm) dengan sambungan rol/bantalan elastis.',
      },
      {
        id: 'D3',
        label: 'Mengganti seluruh rangka baja jembatan dengan kaca tipis agar tidak memuai.',
      },
    ],
  },
  mission7: {
    questions: [
      {
        id: 'q1',
        question:
          'Saat batang aluminium dipanaskan hingga suhunya naik 80 °C, pernyataan yang PALING BENAR mengenai partikel aluminium adalah...',
        options: [
          'Ukuran masing-masing partikel aluminium bertambah besar.',
          'Partikel aluminium bergetar lebih cepat dan jarak antarpartikel melebar.',
          'Massa batang aluminium bertambah karena menyerap kalor.',
          'Partikel aluminium berpindah tempat keluar dari batang.',
        ],
        correctIndex: 1,
        explanation:
          'Kalor menambah energi gerak partikel sehingga getarannya makin kuat dan jarak rata-rata antarpartikel melebar, sedangkan ukuran dan jumlah partikel tetap.',
      },
      {
        id: 'q2',
        question:
          'Berdasarkan hasil eksperimen di Lab Maya dengan panjang awal L₀ dan kenaikan suhu ΔT yang sama, logam manakah yang mengalami pertambahan panjang paling besar?',
        options: [
          'Besi/Baja (α = 1,2 × 10⁻⁵ /°C)',
          'Kuningan (α = 1,9 × 10⁻⁵ /°C)',
          'Tembaga (α = 1,7 × 10⁻⁵ /°C)',
          'Aluminium (α = 2,4 × 10⁻⁵ /°C)',
        ],
        correctIndex: 3,
        explanation:
          'Karena ΔL = L₀ · α · ΔT, untuk L₀ dan ΔT yang sama, semakin besar koefisien muai panjang (α), semakin besar pertambahan panjangnya. Aluminium memiliki α terbesar (2,4 × 10⁻⁵ /°C).',
      },
      {
        id: 'q3',
        question:
          'Seorang tukang kayu di Jelbuk selalu menyisakan sedikit ruang longgar pada bingkai kayu saat memasang kaca jendela. Tujuan tindakan ini adalah...',
        options: [
          'Agar udara luar tetap bisa masuk ke dalam rumah.',
          'Memberi ruang saat kaca memuai di siang hari yang panas agar kaca tidak retak atau pecah.',
          'Menghemat ukuran kaca yang dibeli dari toko bangunan.',
          'Supaya kaca dapat menyusut dan jatuh saat hujan turun.',
        ],
        correctIndex: 1,
        explanation:
          'Saat siang terik, kaca mengalami pemuaian luas. Jika dipasang terlalu rapat tanpa celah pada kusen, kaca akan tertekan dan berisiko retak atau pecah.',
      },
      {
        id: 'q4',
        question:
          'Sebatang tembaga sepanjang 4 m dipanaskan sehingga suhunya naik sebesar 50 °C. Jika koefisien muai panjang tembaga α = 1,7 × 10⁻⁵ /°C, berapakah pertambahan panjang batang tembaga tersebut?',
        options: ['0,34 mm', '1,70 mm', '3,40 mm', '34,0 mm'],
        correctIndex: 2,
        explanation:
          'ΔL = L₀ · α · ΔT = 4 m × (1,7 × 10⁻⁵ /°C) × 50 °C = 200 × 0,000017 m = 0,0034 m = 3,40 mm.',
      },
      {
        id: 'q5',
        question:
          'Sebuah setrika listrik otomatis atau alat pengatur suhu mesin pengering gabah menggunakan keping bimetal (dua logam berbeda koefisien muainya yang dikeling jadi satu). Saat suhu sangat panas, ke arah mana keping bimetal melengkung?',
        options: [
          'Melengkung ke arah logam yang koefisien muainya lebih KECIL.',
          'Melengkung ke arah logam yang koefisien muainya lebih BESAR.',
          'Tetap lurus karena kedua logam saling menahan.',
          'Memendek secara bersamaan ke arah tengah.',
        ],
        correctIndex: 0,
        explanation:
          'Logam dengan α lebih besar akan memuai lebih panjang daripada logam ber-α kecil. Karena keduanya terikat bersama, keping akan melengkung ke arah logam yang lebih pendek (α lebih kecil).',
      },
    ],
  },
  references: [
    'Kemendikbudristek. (2021). Ilmu Pengetahuan Alam untuk SMP Kelas VII (Kurikulum Merdeka). Jakarta: Pusat Perbukuan.',
    'Kemendikbud. (2017). Ilmu Pengetahuan Alam SMP/MTs Kelas VII Semester 1 (Edisi Revisi). Jakarta: Kementerian Pendidikan dan Kebudayaan.',
    'Halliday, D., Resnick, R., & Walker, J. Konsep Dasar Pemuaian Termal Zat Padat (Koefisien Muai Panjang Standar Bahan).',
  ],
  badges: [
    { id: 'b_mulai', name: 'Detektif Pemula', desc: 'Mengisi identitas dan merumuskan masalah awal' },
    { id: 'b_konsep', name: 'Penguak Partikel', desc: 'Menuntaskan materi konsep dan contoh lokal' },
    { id: 'b_lab', name: 'Eksperimenter Lab Maya', desc: 'Merekam minimal 3 data simulasi di Lab Maya' },
    { id: 'b_hitung', name: 'Ahli Kalkulasi Kalor', desc: 'Menyelesaikan analisis grafik dan hitungan pemuaian' },
    { id: 'b_rekayasa', name: 'Insinyur Desa Jelbuk', desc: 'Merancang solusi celah aman jembatan' },
    { id: 'b_tuntas', name: 'Detektif Sains Utama', desc: 'Menyelesaikan seluruh misi hingga evaluasi akhir' },
  ],
};
