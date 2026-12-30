const id = {
  navbar: {
    home: "Beranda",
    about: "Tentang",
    skills: "Teknologi",
    projects: "Proyek",
    experience: "Pengalaman",
    contact: "Kontak",
  },

  hero: {
    greeting: "Halo, Saya",
    description:
      "Saya memiliki ketertarikan dalam pengembangan website, mempelajari teknologi serta terus meningkatkan kemampuan dalam pengembangan website yang responsif, fungsional, dan user-friendly.",
    contactButton: "Hubungi Saya",
    cvButton: "Lihat CV",
  },

  about: {
    title: "Tentang Saya",
    about: "Lulusan Sistem Informasi & IT Enthusiast.",
    description1:
      "Saya adalah seorang yang tertarik pada pengembangan website, khususnya frontend development. Saya senang dalam mempelajari hal baru khususnya di bidang teknologi.",
    description2:
      "Saya merupakan lulusan Sistem Informasi ITB STIKOM Bali (2021-2025), dimana fokus utama yang dipelajari yaitu bagaimana proses bisnis dari sistem, manajemen IT, dan juga teknis pengembangan sistem.",
  },

  skills: {
    title: "Teknologi",
    description: "Beberapa Tools yang saya gunakan.",
  },

  projects: {
    eyebrow: "Proyek",
    title: "Project yang pernah Saya kerjakan.",
    description:
      "Beberapa project khususnya website yang pernah saya kerjakan dan kembangkan menggunakan berbagai teknologi web.",
    viewProject: "Lihat Proyek",
    detail: {
      backButton: "Kembali ke Proyek",
      eyebrow: "Proyek",
      liveButton: "Kunjungi Website",
      overviewTitle: "Ringkasan Proyek",
      roleTitle: "Peran Saya",
      featuresTitle: "Fitur",
      technologiesTitle: "Teknologi",
    },
    items: {
      "ar-trail-hike": {
        description:
          "Website landing page pribadi untuk menampilkan aktivitas hiking serta trail running.",
        overview:
          "AR Trail & Hike merupakan website landing page yang dibuat untuk menampilkan informasi mengenai aktivitas hiking dan trail running.",
        role: [
          "Merancang tampilan website dan mengembangkan frontend agar dapat responsif di berbagai perangkat.",
          "Deploy website",
          "Update & Push perubahan ke repository GitHub",
        ],
        features: [
          "Responsive design",
          "Informasi aktivitas hiking (summit)",
          "Gallery",
          "Contact section",
        ],
      },
      "bcic-website": {
        description:
          "Website company profile dengan sistem CMS untuk pengelolaan konten.",
        overview:
          "Website company profile dengan sistem CMS untuk membantu pengelolaan berbagai konten website.",
        role: [
          "Mengembangkan dan melakukan pemeliharaan fitur website serta CMS.",
          "Menambahkan beberapa fitur untuk menampilkan data seperti Informasi Publik (frontend)",
          "Melakukan update pada fitur CMS untuk fitur Informasi Publik",
          "Migrasi data ke dalam database",
          "Menambahkan beberapa menu pada Navbar",
          "Melakukan push update fitur yang dibuat ke repository vendor dengan Git",
        ],
        features: ["CMS", "Informasi Publik", "Tenant"],
      },
      nanoscapes_web: {
        description:
          "Merupakan project untuk tugas akhir, dimana project ini merupakan Website landing page dan sistem POS untuk owner serta rekap laporan untuk Admin (dengan dashboard Admin). Dilengkapi dengan sistem CMS untuk pengelolaan data produk yang tampil di landing page.",
        overview:
          "Website dengan sistem POS dan kelola data produk untuk owner, dashboard Admin untuk kelola data produk dan rekap laporan, serta Landing page.",
        role: [
          "Merancang desain sistem dengan ERD, DFD (Data Flow Diagram) dan Figma untuk desain UI sistem.",
          "Melakukan proses implementasi sistem ke dalam kode program.",
          "Migrasi data ke dalam database",
          "Melakukan testing pada setiap fitur agar sesuai dengan perancangan",
          "Melakukan analisa terkait error serta bug yang terjadi",
        ],
        features: [
          "Dashboard Admin",
          "Sistem POS",
          "Kelola data produk",
          "Report Harian, Mingguan, dan Bulanan",
          "Riwayat Transaksi",
        ],
      },
      "redesignweb-bpifk": {
        description:
          "Merupakan project redesign beberapa tampilan website BPIFK yang nantinya akan digunakan sebagai acuan untuk pengembangan kedepannya.",
        overview:
          "Project redesign beberapa tampilan halaman website BPIFK menggunakan software Figma, dimana proses ini dilakukan sebagai acuan pengembangan website kedepannya.",
        role: [
          "Menentukan frame, icon, serta prototype desain seperti apa",
          "Melakukan proses pengumpulan asset seperti gambar, logo dan deskripsi",
          "Melakukan proses desain dengan menentukan frame, layout, menentukan effect scroll dan hover",
        ],
        features: ["Design yang responsif"],
      },
    },
  },

  experience: {
    label: "Pengalaman",
    heading: "Pengalaman Saya",
    description:
      "Beberapa pengalaman saya selama menempuh pendidikan maupun setelah lulus.",
    more: "Selengkapnya",
    less: "Lebih sedikit",

    items: [
      {
        startDate: "2025-12",
        endDate: "2026-06",
        title: "Magang Pranata Komputer (Maganghub Kemnaker)",
        company: "Balai Pemberdayaan Industri Fesyen dan Kriya (BPIFK)",
        description: [
          "Mengembangkan dan melakukan pemeliharaan website menggunakan Laravel, PHP, dan MySQL.",
          "Melakukan deploy fitur baru ke repository Git dari vendor penyedia website.",
          "Melakukan redesign tampilan website BPIFK menggunakan Figma.",
          "Menganalisis fitur-fitur website satuan kerja lain di bawah Kementerian Perindustrian.",
          "Melakukan maintenance peralatan kantor seperti printer dan komputer.",
          "Mendukung operasional kantor.",
        ],
      },
      {
        startDate: "2024-02",
        endDate: "2024-05",
        title: "Magang DISKOMINFO",
        company: "Dinas Komunikasi dan Informatika Kabupaten Badung",
        description: [
          "Mengelola konten website Pemerintah Kabupaten Badung.",
          "Melakukan peliputan kegiatan yang diselenggarakan oleh dinas lain di Kabupaten Badung.",
          "Mengedit foto hasil peliputan menggunakan software Photoshop.",
          "Membuat rilis berita kegiatan.",
          "Melakukan backup laporan unggahan konten menggunakan Google Spreadsheet.",
        ],
      },
    ],
  },

  contact: {
    eyebrow: "KONTAK",
    title: "Mari Terhubung",
    description:
      "Saya selalu terbuka terkait masukan, berdiskusi mengenai project, ide kreatif, maupun peluang untuk bekerja sama.",
    info: {
      emailLabel: "Email",
      phoneLabel: "HP / WhatsApp",
      locationLabel: "Lokasi",
      locationValue: "Bongkasa, Abiansemal, Badung, Bali, Indonesia",
    },
    form: {
      heading: "Kirim Pesan",
      fields: {
        name: {
          label: "Nama",
          placeholder: "Masukkan Nama",
        },
        email: {
          label: "Email",
          placeholder: "alamat@email.com",
        },
        message: {
          label: "Pesan",
          placeholder: "Masukkan Pesan...",
        },
      },
      submit: {
        idle: "Kirim Pesan",
        loading: "Mengirim...",
      },
      errors: {
        nameRequired: "Nama wajib diisi.", // EN: "Name is required."
        emailRequired: "Email wajib diisi.", // EN: "Email is required."
        emailInvalid: "Mohon masukkan email yang valid!", // EN: "Please enter a valid email!"
        messageRequired: "Pesan wajib diisi.", // EN: "Message is required."
      },
      status: {
        success: "Pesan berhasil dikirim!", // EN: "Message sent successfully!"
        sendFailed: "Gagal mengirim pesan!", // EN: "Failed to send message!"
        unknownError: "Terjadi kesalahan.", // EN: "Something went wrong."
      },
    },
  },

  footer: {
    home: "Beranda",
    about: "Tentang",
    skills: "Teknologi",
    projects: "Proyek",
    experience: "Pengalaman",
    contact: "Kontak",
  },
};

export default id;
