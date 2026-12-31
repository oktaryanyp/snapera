/* ================================================================
   1. CONFIGURATION, PERSISTENCE & STATE MACHINE (SNAPERA)
   ================================================================ */
const STORAGE_KEY = "snapera_kiosk_state_v9";

const DEFAULT_LAYOUTS = [
  /* ========== 1. EDITORIAL MINIMAL (3x8 Photostrip, Tanpa Unsur Natal) ========== */
  {
    id: "ed_moments2",
    category: "Editorial Minimal",
    name: "Moments 2-Cut Offset",
    desc: "2 pose asimetris • Tipografi editorial bersih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_moments2",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 18, y: 184, w: 286, h: 312, shape: "sharp", r: 0 },
      { x: 56, y: 516, w: 286, h: 312, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_collage4",
    category: "Editorial Minimal",
    name: "Editorial 4-Cut Collage",
    desc: "4 pose kolase majalah • 1 atas, 2 tengah, 1 bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_collage4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 170, w: 312, h: 224, shape: "sharp", r: 0 },
      { x: 24, y: 406, w: 150, h: 236, shape: "sharp", r: 0 },
      { x: 186, y: 406, w: 150, h: 236, shape: "sharp", r: 0 },
      { x: 24, y: 654, w: 312, h: 236, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_side3",
    category: "Editorial Minimal",
    name: "Side Title 3-Cut",
    desc: "3 pose vertikal • Judul samping & aksen titik",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_side3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 44, w: 224, h: 274, shape: "sharp", r: 0 },
      { x: 24, y: 334, w: 224, h: 274, shape: "sharp", r: 0 },
      { x: 24, y: 624, w: 224, h: 274, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_grid6",
    category: "Editorial Minimal",
    name: "Daily Favorites 6-Grid",
    desc: "6 pose mini grid 2×3 • Catatan jurnal di bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_grid6",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 32, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 32, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 24, y: 228, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 228, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 24, y: 424, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 424, w: 150, h: 184, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_split4",
    category: "Editorial Minimal",
    name: "Good Vibes 4-Cut Split",
    desc: "4 pose simetris • Pita tipografi di tengah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_split4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 28, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 222, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 556, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 750, w: 312, h: 182, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_tags3",
    category: "Editorial Minimal",
    name: "Time Tags 3-Cut",
    desc: "3 pose bingkai tipis • Label pita hitam modern",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_tags3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 46, y: 52, w: 268, h: 274, shape: "sharp", r: 0 },
      { x: 46, y: 342, w: 268, h: 274, shape: "sharp", r: 0 },
      { x: 46, y: 632, w: 268, h: 274, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_details3",
    category: "Editorial Minimal",
    name: "Details 3-Cut",
    desc: "3 pose (1 foto utama + 2 detail) • Gaya editorial",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_details3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 128, w: 312, h: 422, shape: "sharp", r: 0 },
      { x: 24, y: 564, w: 150, h: 196, shape: "sharp", r: 0 },
      { x: 186, y: 564, w: 150, h: 196, shape: "sharp", r: 0 }
    ]
  },

  /* ========== 2. TRENDY TEMA (5x16 cm Custom Photostrip + Cutout Unik) ========== */
  {
    id: "th_blue_check",
    category: "Trendy Tema",
    name: "Blue Checker Happy",
    desc: "3 pose • Papan catur biru & stiker smiley",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_blue_check",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 30, y: 34, w: 300, h: 268, shape: "round", r: 12 },
      { x: 30, y: 326, w: 300, h: 268, shape: "round", r: 12 },
      { x: 30, y: 618, w: 300, h: 268, shape: "round", r: 12 }
    ]
  },
  {
    id: "th_bw_wave",
    category: "Trendy Tema",
    name: "Wavy B&W Checker",
    desc: "3 pose • Papan catur ombak monokrom & love you",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_bw_wave",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 30, y: 34, w: 300, h: 268, shape: "round", r: 14 },
      { x: 30, y: 326, w: 300, h: 268, shape: "round", r: 14 },
      { x: 30, y: 618, w: 300, h: 268, shape: "round", r: 14 }
    ]
  },
  {
    id: "th_floral_scallop",
    category: "Trendy Tema",
    name: "Floral Scallop",
    desc: "3 pose • Potongan gelombang bunga pastel",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_floral_scallop",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 40, y: 34, w: 280, h: 280, shape: "scallop", r: 0 },
      { x: 40, y: 334, w: 280, h: 280, shape: "scallop", r: 0 },
      { x: 40, y: 634, w: 280, h: 280, shape: "scallop", r: 0 }
    ]
  },
  {
    id: "th_midnight_sky",
    category: "Trendy Tema",
    name: "Midnight Happiness",
    desc: "3 pose campur (kotak-bulat-kotak) • Awan & bintang",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_midnight_sky",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 32, y: 34, w: 296, h: 268, shape: "round", r: 16 },
      { x: 44, y: 326, w: 272, h: 272, shape: "circle", r: 0 },
      { x: 32, y: 618, w: 296, h: 268, shape: "round", r: 16 }
    ]
  },
  {
    id: "th_star_circle",
    category: "Trendy Tema",
    name: "Y2K Star Circle",
    desc: "3 pose lingkaran • Catur pastel lilac & bintang Y2K",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_star_circle",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 48, y: 74, w: 264, h: 264, shape: "circle", r: 0, stroke: "#facc15", strokeW: 8 },
      { x: 48, y: 364, w: 264, h: 264, shape: "circle", r: 0, stroke: "#facc15", strokeW: 8 },
      { x: 48, y: 654, w: 264, h: 264, shape: "circle", r: 0, stroke: "#facc15", strokeW: 8 }
    ]
  },
  {
    id: "th_purple_clover",
    category: "Trendy Tema",
    name: "Purple Clover",
    desc: "3 pose kelopak clover • Motif abstrak ungu estetik",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_purple_clover",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 42, y: 40, w: 276, h: 276, shape: "clover", r: 0, stroke: "#ffffff", strokeW: 7 },
      { x: 42, y: 342, w: 276, h: 276, shape: "clover", r: 0, stroke: "#ffffff", strokeW: 7 },
      { x: 42, y: 644, w: 276, h: 276, shape: "clover", r: 0, stroke: "#ffffff", strokeW: 7 }
    ]
  },

  /* ========== 3. STRIP KLASIK (2x6 Photostrip 3-Pose & 4-Pose) ========== */
  {
    id: "cl_strip3",
    category: "Strip Klasik",
    name: "Classic Strip 3-Cut",
    desc: "3 pose klasik • Cetak strip 2×6 inch (bebas ganti warna)",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_classic",
    hasBuiltInFooter: false,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 34, w: 308, h: 264, shape: "round", r: 10 },
      { x: 26, y: 316, w: 308, h: 264, shape: "round", r: 10 },
      { x: 26, y: 598, w: 308, h: 264, shape: "round", r: 10 }
    ]
  },
  {
    id: "cl_strip4",
    category: "Strip Klasik",
    name: "Classic Strip 4-Cut",
    desc: "4 pose klasik • Gaya Life4Cuts 2×6 inch",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_classic",
    hasBuiltInFooter: false,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 28, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 240, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 452, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 664, w: 308, h: 198, shape: "round", r: 10 }
    ]
  },
  {
    id: "cl_maroon3",
    category: "Strip Klasik",
    name: "Deep Maroon 3-Cut",
    desc: "3 pose minimalis • Bingkai merah maroon elegan",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_maroon3",
    customBg: "#6d0c19",
    customTextCol: "#f5d0d5",
    hasBuiltInFooter: false,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 28, w: 308, h: 252, shape: "sharp", r: 0 },
      { x: 26, y: 302, w: 308, h: 252, shape: "sharp", r: 0 },
      { x: 26, y: 576, w: 308, h: 252, shape: "sharp", r: 0 }
    ]
  },

  /* ========== 4. TRENDY TEMA TAMBAHAN: MAROON STRIPE HEART ========== */
  {
    id: "th_maroon_heart",
    category: "Trendy Tema",
    name: "Maroon Stripe Heart",
    desc: "3 pose bentuk hati • Garis vintage & bingkai silver",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_maroon_heart",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 34, y: 34, w: 292, h: 274, shape: "heart", r: 0, stroke: "#d4d4d8", strokeW: 11 },
      { x: 34, y: 342, w: 292, h: 274, shape: "heart", r: 0, stroke: "#d4d4d8", strokeW: 11 },
      { x: 34, y: 650, w: 292, h: 274, shape: "heart", r: 0, stroke: "#d4d4d8", strokeW: 11 }
    ]
  },

  /* ========== 5. FILM & CINEMA (Analog, Sprocket, Clapperboard) ========== */
  {
    id: "film_sideband4",
    category: "Film & Cinema",
    name: "Classic Side-Band 4-Cut",
    desc: "4 pose penuh kiri • Pita branding vertikal retro di kanan",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_sideband4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 0, y: 0, w: 256, h: 237, shape: "sharp", r: 0 },
      { x: 0, y: 241, w: 256, h: 237, shape: "sharp", r: 0 },
      { x: 0, y: 482, w: 256, h: 237, shape: "sharp", r: 0 },
      { x: 0, y: 723, w: 256, h: 237, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "film_portrait3",
    category: "Film & Cinema",
    name: "Portrait 400 Film 3-Cut",
    desc: "3 pose film hitam • Kode negatif Portrait 400 di sisi",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_portrait3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 24, w: 308, h: 278, shape: "sharp", r: 0 },
      { x: 26, y: 318, w: 308, h: 278, shape: "sharp", r: 0 },
      { x: 26, y: 612, w: 308, h: 278, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "film_hello4",
    category: "Film & Cinema",
    name: "Dark Studio 4-Cut",
    desc: "4 pose hitam pekat • Header modern & nomor frame film",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_hello4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 102, w: 312, h: 196, shape: "sharp", r: 0 },
      { x: 24, y: 310, w: 312, h: 196, shape: "sharp", r: 0 },
      { x: 24, y: 518, w: 312, h: 196, shape: "sharp", r: 0 },
      { x: 24, y: 726, w: 312, h: 196, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "film_sprocket_check3",
    category: "Film & Cinema",
    name: "Sprocket Checker 3-Cut",
    desc: "3 pose rol film 35mm • Kilau bintang & tepi catur bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_sprocket_check3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 40, y: 34, w: 280, h: 230, shape: "round", r: 16 },
      { x: 40, y: 284, w: 280, h: 230, shape: "round", r: 16 },
      { x: 40, y: 534, w: 280, h: 230, shape: "round", r: 16 }
    ]
  },
  {
    id: "film_clapper3",
    category: "Film & Cinema",
    name: "Cinema Clapperboard 3-Cut",
    desc: "3 pose rol film bioskop • Papan Clapperboard di bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_clapper3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 38, y: 24, w: 284, h: 214, shape: "sharp", r: 0 },
      { x: 38, y: 256, w: 284, h: 214, shape: "sharp", r: 0 },
      { x: 38, y: 488, w: 284, h: 214, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "film_kodak4",
    category: "Film & Cinema",
    name: "Analog 35mm 4-Cut",
    desc: "4 pose klise film analog • Lubang sprocket & angka emas",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_kodak4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 52, y: 24, w: 256, h: 214, shape: "sharp", r: 0 },
      { x: 52, y: 256, w: 256, h: 214, shape: "sharp", r: 0 },
      { x: 52, y: 488, w: 256, h: 214, shape: "sharp", r: 0 },
      { x: 52, y: 720, w: 256, h: 214, shape: "sharp", r: 0 }
    ]
  },

  /* ========== 6. TIKET & SOSIAL (Ticket Stub, Airmail, Social Feed) ========== */
  {
    id: "tkt_daily3",
    category: "Tiket & Sosial",
    name: "Daily Ticket Red 3-Cut",
    desc: "3 pose tiket merah retro • Info kursi & barcode bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_daily3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 32, y: 176, w: 296, h: 204, shape: "round", r: 10 },
      { x: 32, y: 396, w: 296, h: 204, shape: "round", r: 10 },
      { x: 32, y: 616, w: 296, h: 204, shape: "round", r: 10 }
    ]
  },
  {
    id: "tkt_movie3",
    category: "Tiket & Sosial",
    name: "Vintage Movie Ticket",
    desc: "3 pose tiket bioskop klasik • Tepi perangko & bintang 5",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_movie3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 46, y: 196, w: 268, h: 202, shape: "sharp", r: 0 },
      { x: 46, y: 412, w: 268, h: 202, shape: "sharp", r: 0 },
      { x: 46, y: 628, w: 268, h: 202, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "tkt_airmail3",
    category: "Tiket & Sosial",
    name: "Par Avion Airmail 3-Cut",
    desc: "3 pose amplop pos udara • Tepi garis merah-biru & stempel",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_airmail3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 40, y: 54, w: 280, h: 244, shape: "sharp", r: 0 },
      { x: 40, y: 318, w: 280, h: 244, shape: "sharp", r: 0 },
      { x: 40, y: 582, w: 280, h: 244, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "social_insta2",
    category: "Tiket & Sosial",
    name: "Social Feed 2-Cut",
    desc: "2 pose kartu feed sosial media • Ikon like & bookmark",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "social_insta2",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 98, w: 312, h: 316, shape: "sharp", r: 0 },
      { x: 24, y: 536, w: 312, h: 316, shape: "sharp", r: 0 }
    ]
  },

  /* ========== BATCH 2: NEW ICONIC TEMPLATES (11 TEMPLATES) ========== */
  {
    id: "film_cute_sparkle3",
    category: "Film & Cinema",
    name: "Cute Film Sparkle 3-Cut",
    desc: "3 pose film hitam (kotak-lingkaran-kotak) • Kilau & catur",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_cute_sparkle3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 52, y: 42, w: 256, h: 224, shape: "round", r: 12 },
      { x: 58, y: 300, w: 244, h: 244, shape: "circle", r: 0 },
      { x: 52, y: 576, w: 256, h: 224, shape: "round", r: 12 }
    ]
  },
  {
    id: "social_music3",
    category: "Tiket & Sosial",
    name: "Music Player 3-Cut",
    desc: "3 pose hitam elegan • Pemutar lagu & tombol play di bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "social_music3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 22, y: 44, w: 316, h: 228, shape: "round", r: 8 },
      { x: 22, y: 286, w: 316, h: 228, shape: "round", r: 8 },
      { x: 22, y: 528, w: 316, h: 228, shape: "round", r: 8 }
    ]
  },
  {
    id: "ed_dark_date2",
    category: "Editorial Minimal",
    name: "Minimal Dark Quote 2-Cut",
    desc: "2 pose hitam dramatis • Kutipan tipis & tanggal di bawah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_dark_date2",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 52, w: 312, h: 382, shape: "sharp", r: 0 },
      { x: 24, y: 486, w: 312, h: 382, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "tkt_receipt3",
    category: "Tiket & Sosial",
    name: "Cute Receipt 3-Cut",
    desc: "3 pose struk belanja estetik • Daftar item & barcode penuh",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_receipt3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 218, w: 308, h: 190, shape: "round", r: 12 },
      { x: 26, y: 422, w: 308, h: 190, shape: "round", r: 12 },
      { x: 26, y: 626, w: 308, h: 190, shape: "round", r: 12 }
    ]
  },
  {
    id: "cl_navy_gold3",
    category: "Strip Klasik",
    name: "Royal Navy Gold 3-Cut",
    desc: "3 pose biru dongker elegan • Garis emas & kaligrafi hati",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_navy_gold3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 34, w: 308, h: 224, shape: "sharp", r: 0, stroke: "#e5d3a3", strokeW: 4 },
      { x: 26, y: 274, w: 308, h: 224, shape: "sharp", r: 0, stroke: "#e5d3a3", strokeW: 4 },
      { x: 26, y: 514, w: 308, h: 224, shape: "sharp", r: 0, stroke: "#e5d3a3", strokeW: 4 }
    ]
  },
  {
    id: "news_story3",
    category: "Editorial Minimal",
    name: "Newspaper Story 3-Cut",
    desc: "3 pose koran vintage • Tajuk Story Today & kolom artikel",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "news_story3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 22, y: 152, w: 316, h: 192, shape: "sharp", r: 0 },
      { x: 22, y: 410, w: 316, h: 192, shape: "sharp", r: 0 },
      { x: 22, y: 618, w: 316, h: 192, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "tkt_nutrition2",
    category: "Tiket & Sosial",
    name: "Nutrition Facts 2-Cut",
    desc: "2 pose label nutrisi unik • Serving Size 1 Heart & barcode",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_nutrition2",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 186, w: 312, h: 276, shape: "sharp", r: 0 },
      { x: 24, y: 478, w: 312, h: 276, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "tkt_kraft_cinema3",
    category: "Tiket & Sosial",
    name: "Kraft Cinema Ticket 3-Cut",
    desc: "3 pose tiket bioskop kraft • Admit One & barcode retro",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_kraft_cinema3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 162, w: 312, h: 192, shape: "sharp", r: 0 },
      { x: 24, y: 368, w: 312, h: 192, shape: "sharp", r: 0 },
      { x: 24, y: 574, w: 312, h: 192, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "news_breaking4",
    category: "Editorial Minimal",
    name: "Breaking News 4-Cut",
    desc: "4 pose koran gothic • Headline The Main Character In This Town",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "news_breaking4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 204, w: 312, h: 170, shape: "sharp", r: 0 },
      { x: 24, y: 388, w: 312, h: 170, shape: "sharp", r: 0 },
      { x: 24, y: 572, w: 312, h: 170, shape: "sharp", r: 0 },
      { x: 24, y: 756, w: 312, h: 170, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "tkt_blue_movie4",
    category: "Tiket & Sosial",
    name: "Blue Scallop Movie 4-Cut",
    desc: "4 pose tiket film biru • Tepi perangko & Admit More",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_blue_movie4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 42, y: 158, w: 276, h: 168, shape: "sharp", r: 0 },
      { x: 42, y: 338, w: 276, h: 168, shape: "sharp", r: 0 },
      { x: 42, y: 518, w: 276, h: 168, shape: "sharp", r: 0 },
      { x: 42, y: 698, w: 276, h: 168, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "th_diner_checker4",
    category: "Trendy Tema",
    name: "Retro Diner Checker 4-Cut",
    desc: "4 pose catur merah-krem retro • Bingkai merah & stiker lucu",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_diner_checker4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 28, y: 126, w: 304, h: 176, shape: "round", r: 16, stroke: "#dc2626", strokeW: 4 },
      { x: 28, y: 318, w: 304, h: 176, shape: "round", r: 16, stroke: "#dc2626", strokeW: 4 },
      { x: 28, y: 510, w: 304, h: 176, shape: "round", r: 16, stroke: "#dc2626", strokeW: 4 },
      { x: 28, y: 702, w: 304, h: 176, shape: "round", r: 16, stroke: "#dc2626", strokeW: 4 }
    ]
  },

  /* ========== BATCH 3A: VERSI HITAM DARI SEMUA FRAME PUTIH POLOS (9 TEMPLATES) ========== */
  {
    id: "cl_strip3_dark",
    category: "Strip Klasik",
    name: "Classic Strip 3-Cut (Hitam)",
    desc: "3 pose klasik versi hitam pekat • Cetak strip 2×6 inch",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_classic",
    customBg: "#0e0e12",
    customTextCol: "#ffffff",
    darkMode: true,
    hasBuiltInFooter: false,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 34, w: 308, h: 264, shape: "round", r: 10 },
      { x: 26, y: 316, w: 308, h: 264, shape: "round", r: 10 },
      { x: 26, y: 598, w: 308, h: 264, shape: "round", r: 10 }
    ]
  },
  {
    id: "cl_strip4_dark",
    category: "Strip Klasik",
    name: "Classic Strip 4-Cut (Hitam)",
    desc: "4 pose klasik versi hitam pekat • Gaya Life4Cuts",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "cl_classic",
    customBg: "#0e0e12",
    customTextCol: "#ffffff",
    darkMode: true,
    hasBuiltInFooter: false,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 28, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 240, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 452, w: 308, h: 198, shape: "round", r: 10 },
      { x: 26, y: 664, w: 308, h: 198, shape: "round", r: 10 }
    ]
  },
  {
    id: "ed_moments2_dark",
    category: "Editorial Minimal",
    name: "Moments 2-Cut (Hitam)",
    desc: "2 pose asimetris versi hitam • Tipografi putih bersih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_moments2",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 18, y: 184, w: 286, h: 312, shape: "sharp", r: 0 },
      { x: 56, y: 516, w: 286, h: 312, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_collage4_dark",
    category: "Editorial Minimal",
    name: "Editorial 4-Cut (Hitam)",
    desc: "4 pose kolase majalah versi hitam elegan",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_collage4",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 170, w: 312, h: 224, shape: "sharp", r: 0 },
      { x: 24, y: 406, w: 150, h: 236, shape: "sharp", r: 0 },
      { x: 186, y: 406, w: 150, h: 236, shape: "sharp", r: 0 },
      { x: 24, y: 654, w: 312, h: 236, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_side3_dark",
    category: "Editorial Minimal",
    name: "Side Title 3-Cut (Hitam)",
    desc: "3 pose vertikal versi hitam • Judul samping putih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_side3",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 44, w: 224, h: 274, shape: "sharp", r: 0 },
      { x: 24, y: 334, w: 224, h: 274, shape: "sharp", r: 0 },
      { x: 24, y: 624, w: 224, h: 274, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_grid6_dark",
    category: "Editorial Minimal",
    name: "Daily Favorites 6-Grid (Hitam)",
    desc: "6 pose mini grid 2×3 versi hitam • Jurnal putih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_grid6",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 32, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 32, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 24, y: 228, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 228, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 24, y: 424, w: 150, h: 184, shape: "sharp", r: 0 },
      { x: 186, y: 424, w: 150, h: 184, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_split4_dark",
    category: "Editorial Minimal",
    name: "Good Vibes 4-Cut (Hitam)",
    desc: "4 pose simetris versi hitam • Pita tipografi tengah",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_split4",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 28, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 222, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 556, w: 312, h: 182, shape: "sharp", r: 0 },
      { x: 24, y: 750, w: 312, h: 182, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_tags3_dark",
    category: "Editorial Minimal",
    name: "Time Tags 3-Cut (Hitam)",
    desc: "3 pose bingkai tipis versi hitam • Label pita putih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_tags3",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 46, y: 52, w: 268, h: 274, shape: "sharp", r: 0 },
      { x: 46, y: 342, w: 268, h: 274, shape: "sharp", r: 0 },
      { x: 46, y: 632, w: 268, h: 274, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_details3_dark",
    category: "Editorial Minimal",
    name: "Details 3-Cut (Hitam)",
    desc: "3 pose (1 utama + 2 detail) versi hitam editorial",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_details3",
    darkMode: true,
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 128, w: 312, h: 422, shape: "sharp", r: 0 },
      { x: 24, y: 564, w: 150, h: 196, shape: "sharp", r: 0 },
      { x: 186, y: 564, w: 150, h: 196, shape: "sharp", r: 0 }
    ]
  },

  /* ========== BATCH 3B: 12 TEMPLATE REFERENSI BARU ========== */
  {
    id: "th_ocean_scrap4",
    category: "Trendy Tema",
    name: "Ocean Scrapbook 4-Cut",
    desc: "4 pose scrapbook biru kobalt • Bintang & label 2026",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_ocean_scrap4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 146, w: 308, h: 174, shape: "sharp", r: 0 },
      { x: 26, y: 334, w: 308, h: 174, shape: "sharp", r: 0 },
      { x: 26, y: 522, w: 308, h: 174, shape: "sharp", r: 0 },
      { x: 26, y: 710, w: 308, h: 174, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "film_retro_tv4",
    category: "Film & Cinema",
    name: "Retro CRT TV 4-Cut",
    desc: "4 pose di dalam layar TV tabung antik • Latar kraft",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "film_retro_tv4",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 34, y: 92, w: 222, h: 162, shape: "round", r: 18 },
      { x: 34, y: 308, w: 222, h: 162, shape: "round", r: 18 },
      { x: 34, y: 524, w: 222, h: 162, shape: "round", r: 18 },
      { x: 34, y: 740, w: 222, h: 162, shape: "round", r: 18 }
    ]
  },
  {
    id: "th_blue_doodle3",
    category: "Trendy Tema",
    name: "Blue Doodle Cute 3-Cut",
    desc: "3 pose putih bersih • Stiker mahkota, bintang & hati biru",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_blue_doodle3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 34, y: 122, w: 292, h: 226, shape: "sharp", r: 0, stroke: "#1d4ed8", strokeW: 3 },
      { x: 34, y: 382, w: 292, h: 226, shape: "sharp", r: 0, stroke: "#1d4ed8", strokeW: 3 },
      { x: 34, y: 642, w: 292, h: 226, shape: "sharp", r: 0, stroke: "#1d4ed8", strokeW: 3 }
    ]
  },
  {
    id: "th_wavy_white3",
    category: "Trendy Tema",
    name: "Wavy Love Putih 3-Cut",
    desc: "3 pose bingkai bergelombang biru • Love Yourself putih",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_wavy_white3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 102, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#283593", strokeW: 7 },
      { x: 24, y: 350, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#283593", strokeW: 7 },
      { x: 24, y: 598, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#283593", strokeW: 7 }
    ]
  },
  {
    id: "th_wavy_navy3",
    category: "Trendy Tema",
    name: "Wavy Love Neon 3-Cut",
    desc: "3 pose bingkai bergelombang pink-kuning • Latar biru tua",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_wavy_navy3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 24, y: 102, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#ec4899", strokeW: 7 },
      { x: 24, y: 350, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#facc15", strokeW: 7 },
      { x: 24, y: 598, w: 312, h: 230, shape: "wavyrect", r: 0, stroke: "#ec4899", strokeW: 7 }
    ]
  },
  {
    id: "tkt_red_stamp3",
    category: "Tiket & Sosial",
    name: "Red Stamp Memories 3-Cut",
    desc: "3 pose perangko merah klasik • A Box Of Memories",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "tkt_red_stamp3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 42, y: 162, w: 276, h: 204, shape: "sharp", r: 0 },
      { x: 42, y: 382, w: 276, h: 204, shape: "sharp", r: 0 },
      { x: 42, y: 602, w: 276, h: 204, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "th_ruby_arch3",
    category: "Trendy Tema",
    name: "Ruby Velvet Arch 3-Cut",
    desc: "3 pose kubah atas & bawah • Velvet merah rubi dramatis",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_ruby_arch3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 32, y: 92, w: 296, h: 272, shape: "archTop", r: 0 },
      { x: 32, y: 384, w: 296, h: 244, shape: "sharp", r: 0 },
      { x: 32, y: 648, w: 296, h: 272, shape: "archBottom", r: 0 }
    ]
  },
  {
    id: "social_playlist_dark3",
    category: "Tiket & Sosial",
    name: "Playlist Card (Gelap)",
    desc: "3 pose kartu playlist gelap di atas bingkai terang",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "social_playlist_dark3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 42, y: 112, w: 276, h: 214, shape: "sharp", r: 0 },
      { x: 42, y: 340, w: 276, h: 214, shape: "sharp", r: 0 },
      { x: 42, y: 568, w: 276, h: 214, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "social_playlist_light3",
    category: "Tiket & Sosial",
    name: "Playlist Card (Terang)",
    desc: "3 pose kartu playlist putih di atas bingkai abu gelap",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "social_playlist_light3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 42, y: 112, w: 276, h: 214, shape: "sharp", r: 0 },
      { x: 42, y: 340, w: 276, h: 214, shape: "sharp", r: 0 },
      { x: 42, y: 568, w: 276, h: 214, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "ed_cobalt_grad3",
    category: "Editorial Minimal",
    name: "Every Moment Cobalt 3-Cut",
    desc: "3 pose gradasi biru kobalt • Tipografi modern & barcode",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "ed_cobalt_grad3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 32, y: 242, w: 296, h: 214, shape: "round", r: 24 },
      { x: 32, y: 474, w: 296, h: 214, shape: "round", r: 24 },
      { x: 32, y: 706, w: 296, h: 214, shape: "round", r: 24 }
    ]
  },
  {
    id: "th_kpop_scrap3",
    category: "Trendy Tema",
    name: "Scrapbook Doodle Hitam 3-Cut",
    desc: "3 pose hitam kolase • Selotip warna, bintang & doodle",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_kpop_scrap3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 26, y: 118, w: 308, h: 236, shape: "sharp", r: 0 },
      { x: 26, y: 378, w: 308, h: 236, shape: "sharp", r: 0 },
      { x: 26, y: 638, w: 308, h: 236, shape: "sharp", r: 0 }
    ]
  },
  {
    id: "th_hangtag3",
    category: "Trendy Tema",
    name: "Pop Hangtag Color 3-Cut",
    desc: "3 pose bingkai warna-warni (hijau-merah-kuning) • Hangtag lucu",
    priceDelta: 0,
    canvasW: 360,
    canvasH: 960,
    themeId: "th_hangtag3",
    hasBuiltInFooter: true,
    enabled: true,
    builtIn: true,
    slots: [
      { x: 38, y: 176, w: 284, h: 214, shape: "round", r: 18, stroke: "#059669", strokeW: 12 },
      { x: 38, y: 422, w: 284, h: 214, shape: "round", r: 18, stroke: "#dc2626", strokeW: 12 },
      { x: 38, y: 668, w: 284, h: 214, shape: "round", r: 18, stroke: "#eab308", strokeW: 12 }
    ]
  }
];
