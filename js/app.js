    /* ================================================================
       1. CONFIGURATION, PERSISTENCE & STATE MACHINE (SNAPERA)
       ================================================================ */
    const STORAGE_KEY = "snapera_kiosk_state_v11";

    const REMOVED_DUPLICATE_FRAME_IDS = new Set(["ed_moments2_dark", "ed_collage4_dark", "ed_side3_dark", "ed_grid6_dark", "ed_split4_dark", "ed_tags3_dark", "ed_details3_dark", "cl_strip3_dark", "cl_strip4_dark", "th_wavy_white3", "social_playlist_light3", "th_maroon_heart", "tkt_blue_movie4", "social_playlist_dark3", "tr_lace_heart4", "tr_gallery_frames3", "tr_baroque_gold3", "tr_collage_kitchen3", "tr_collage_pop3", "tk_music_crimson"]);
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
        desc: "3 pose full-box film hitam • Aksen kotak-lingkaran-kotak & kilau",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "film_cute_sparkle3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 40, y: 30, w: 280, h: 248, shape: "round", r: 14 },
          { x: 40, y: 292, w: 280, h: 260, shape: "round", r: 14 },
          { x: 40, y: 564, w: 280, h: 248, shape: "round", r: 14 }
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
      },
      {
        id: "tk_boarding_air",
        category: "Tiket & Sosial",
        name: "Boarding Pass Air 2×2",
        desc: "4 pose grid 2×2 • Tiket pesawat burgundy lengkap barcode & QR",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tk_boarding_air",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 28, y: 274, w: 146, h: 276, shape: "sharp", r: 0 },
          { x: 186, y: 274, w: 146, h: 276, shape: "sharp", r: 0 },
          { x: 28, y: 568, w: 146, h: 276, shape: "sharp", r: 0 },
          { x: 186, y: 568, w: 146, h: 276, shape: "sharp", r: 0 }
        ]
      },
      /* ========== BATCH 4: KOLEKSI 16 TEMPLATE REFERENSI BARU ========== */
      {
        id: "tr_mspaint3",
        category: "Trendy Tema",
        name: "Retro Paint 3-Cut",
        desc: "UI Windows 95 Paint retro • Palet alat & kanvas transparan",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_mspaint3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 56, y: 74, w: 280, h: 248, shape: "sharp", r: 0 },
          { x: 56, y: 332, w: 280, h: 248, shape: "sharp", r: 0 },
          { x: 56, y: 590, w: 280, h: 248, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tr_digicam_cat3",
        category: "Trendy Tema",
        name: "Digicam Pop 3-Cut",
        desc: "3 layar kamera digital silver retro • Latar langit pop ceria",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_digicam_cat3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 40, y: 58, w: 222, h: 190, shape: "round", r: 8 },
          { x: 34, y: 346, w: 222, h: 190, shape: "round", r: 8 },
          { x: 40, y: 634, w: 222, h: 190, shape: "round", r: 8 }
        ]
      },
      {
        id: "tr_blob_num4",
        category: "Trendy Tema",
        name: "Organic Quiz 4-Cut",
        desc: "4 bingkai organik warna-warni • Nomor soal & label (a)-(e)",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_blob_num4",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 56, y: 68, w: 248, h: 186, shape: "round", r: 44 },
          { x: 56, y: 282, w: 248, h: 186, shape: "round", r: 48 },
          { x: 56, y: 496, w: 248, h: 186, shape: "round", r: 44 },
          { x: 56, y: 710, w: 248, h: 186, shape: "round", r: 48 }
        ]
      },
      {
        id: "tr_circle_pop3",
        category: "Trendy Tema",
        name: "Crimson Pop Circle 3-Cut",
        desc: "3 pose lingkaran di atas strip merah pop • Tipografi tebal",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_circle_pop3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 70, y: 122, w: 220, h: 220, shape: "circle", r: 0 },
          { x: 70, y: 374, w: 220, h: 220, shape: "circle", r: 0 },
          { x: 70, y: 626, w: 220, h: 220, shape: "circle", r: 0 }
        ]
      },
      {
        id: "ed_orange_side3",
        category: "Editorial Minimal",
        name: "Orange Editorial Side 3-Cut",
        desc: "3 pose full-bleed • Garis tepi oranye vertikal bergaya streetwear",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "ed_orange_side3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 46, y: 0, w: 268, h: 320, shape: "sharp", r: 0 },
          { x: 46, y: 320, w: 268, h: 320, shape: "sharp", r: 0 },
          { x: 46, y: 640, w: 268, h: 320, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tr_cream_dots3",
        category: "Trendy Tema",
        name: "Cream Polka Red 3-Cut",
        desc: "3 pose tajam di atas krem • Polkadot merah besar modern",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_cream_dots3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 38, y: 84, w: 284, h: 260, shape: "sharp", r: 0 },
          { x: 38, y: 364, w: 284, h: 260, shape: "sharp", r: 0 },
          { x: 38, y: 644, w: 284, h: 260, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tr_ruby_polka_circle3",
        category: "Trendy Tema",
        name: "Ruby Polka Circle 3-Cut",
        desc: "3 pose lingkaran • Latar merah maroon polkadot putih manis",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_ruby_polka_circle3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 64, y: 112, w: 232, h: 232, shape: "circle", r: 0 },
          { x: 64, y: 374, w: 232, h: 232, shape: "circle", r: 0 },
          { x: 64, y: 636, w: 232, h: 232, shape: "circle", r: 0 }
        ]
      },
      {
        id: "cl_stamp_clip3",
        category: "Strip Klasik",
        name: "Red Stamp Clip 3-Cut",
        desc: "3 pose perangko bergerigi putih • Klip besi & latar merah glitter",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "cl_stamp_clip3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 42, y: 138, w: 276, h: 238, shape: "sharp", r: 0 },
          { x: 42, y: 400, w: 276, h: 238, shape: "sharp", r: 0 },
          { x: 42, y: 662, w: 276, h: 238, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tkt_menes_be4",
        category: "Tiket & Sosial",
        name: "Classic Ticket 4-Cut",
        desc: "Tiket bioskop bergerigi krem • Header tanggal/seat & pita BE MORE",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tkt_menes_be4",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 38, y: 152, w: 284, h: 158, shape: "sharp", r: 0 },
          { x: 38, y: 324, w: 284, h: 158, shape: "sharp", r: 0 },
          { x: 38, y: 496, w: 284, h: 158, shape: "sharp", r: 0 },
          { x: 38, y: 668, w: 284, h: 158, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tkt_train3",
        category: "Tiket & Sosial",
        name: "Snap Express Train 3-Cut",
        desc: "Tiket kereta vintage • Ilustrasi lokomotif & bingkai maroon",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tkt_train3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 36, y: 164, w: 288, h: 212, shape: "round", r: 6 },
          { x: 36, y: 392, w: 288, h: 212, shape: "round", r: 6 },
          { x: 36, y: 620, w: 288, h: 212, shape: "round", r: 6 }
        ]
      },
      {
        id: "tr_queen_hearts2",
        category: "Trendy Tema",
        name: "Queen of Hearts 2-Cut",
        desc: "2 pose kartu remi Q♥ elegan • Aksen hati merah di tengah",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_queen_hearts2",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 32, y: 80, w: 296, h: 378, shape: "round", r: 10 },
          { x: 32, y: 502, w: 296, h: 378, shape: "round", r: 10 }
        ]
      },
      {
        id: "ed_magazine_cover2",
        category: "Editorial Minimal",
        name: "Magazine Cover 2-Cut",
        desc: "2 pose sampul majalah mode • Masthead serif & barcode bawah",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "ed_magazine_cover2",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 20, y: 120, w: 320, h: 372, shape: "sharp", r: 0 },
          { x: 20, y: 506, w: 320, h: 372, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "ed_wedding_post2",
        category: "Editorial Minimal",
        name: "The Daily Post 2-Cut",
        desc: "2 pose koran edisi spesial • Tipografi serif klasik krem",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "ed_wedding_post2",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 24, y: 146, w: 312, h: 368, shape: "sharp", r: 0 },
          { x: 24, y: 528, w: 312, h: 368, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tkt_hello_receipt2",
        category: "Tiket & Sosial",
        name: "Hello Crown Receipt 2-Cut",
        desc: "2 pose struk kafe estetik • Header HËLLÖ oranye & barcode",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tkt_hello_receipt2",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 26, y: 184, w: 308, h: 300, shape: "sharp", r: 0 },
          { x: 26, y: 502, w: 308, h: 300, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tr_scallop_best3",
        category: "Trendy Tema",
        name: "Best Friends Scallop 3-Cut",
        desc: "3 pose bingkai gelombang tinta tipis • Aksen Best Friends",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_scallop_best3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 34, y: 54, w: 292, h: 262, shape: "sharp", r: 0 },
          { x: 34, y: 348, w: 292, h: 262, shape: "sharp", r: 0 },
          { x: 34, y: 642, w: 292, h: 262, shape: "sharp", r: 0 }
        ]
      },
      /* ========== BATCH 5: 12 TEMPLATE REFERENSI BARU ========== */
      {
        id: "tr_chrome_liquid2",
        category: "Trendy Tema",
        name: "Chrome Liquid 2-Cut",
        desc: "2 bingkai chrome metalik cair ungu-silver • Teks bubble 3D",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_chrome_liquid2",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 48, y: 66, w: 264, h: 274, shape: "circle", r: 0 },
          { x: 48, y: 576, w: 264, h: 274, shape: "circle", r: 0 }
        ]
      },
      {
        id: "ed_grid_terracotta3",
        category: "Editorial Minimal",
        name: "Terracotta Grid 3-Cut",
        desc: "3 pose di atas grid cokelat hangat • Barcode & bintang retro",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "ed_grid_terracotta3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 46, y: 74, w: 268, h: 218, shape: "sharp", r: 0 },
          { x: 46, y: 312, w: 268, h: 218, shape: "sharp", r: 0 },
          { x: 46, y: 550, w: 268, h: 218, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "film_grid_double6",
        category: "Film & Cinema",
        name: "Film Strip Double 6-Cut",
        desc: "6 pose dalam 2 strip film 35mm vertikal • Latar grid hangat",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "film_grid_double6",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 64, y: 58, w: 196, h: 112, shape: "sharp", r: 0 },
          { x: 64, y: 184, w: 196, h: 112, shape: "sharp", r: 0 },
          { x: 64, y: 310, w: 196, h: 112, shape: "sharp", r: 0 },
          { x: 64, y: 472, w: 196, h: 112, shape: "sharp", r: 0 },
          { x: 64, y: 598, w: 196, h: 112, shape: "sharp", r: 0 },
          { x: 64, y: 724, w: 196, h: 112, shape: "sharp", r: 0 }
        ]
      },
      {
        id: "tkt_lace_oval3",
        category: "Tiket & Sosial",
        name: "Burgundy Lace Ticket 3-Cut",
        desc: "3 pose lingkaran tiket maroon • Renda putih & barcode bawah",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tkt_lace_oval3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 68, y: 112, w: 224, h: 202, shape: "circle", r: 0 },
          { x: 68, y: 336, w: 224, h: 202, shape: "circle", r: 0 },
          { x: 68, y: 560, w: 224, h: 202, shape: "circle", r: 0 }
        ]
      },
      {
        id: "tr_pearl_heart3",
        category: "Trendy Tema",
        name: "Pearlcore Y2K Heart 3-Cut",
        desc: "3 pose hati mutiara Y2K • Gradasi berry pink & kontrol audio",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_pearl_heart3",
        darkMode: true,
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 62, y: 56, w: 236, h: 212, shape: "heart", r: 0 },
          { x: 62, y: 292, w: 236, h: 212, shape: "heart", r: 0 },
          { x: 62, y: 528, w: 236, h: 212, shape: "heart", r: 0 }
        ]
      },
      {
        id: "tkt_snack_pack3",
        category: "Tiket & Sosial",
        name: "Retro Snack Pack 3-Cut",
        desc: "3 pose lingkaran kemasan camilan retro • Biru & pink starburst",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tkt_snack_pack3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 68, y: 158, w: 224, h: 224, shape: "circle", r: 0 },
          { x: 68, y: 406, w: 224, h: 224, shape: "circle", r: 0 },
          { x: 68, y: 654, w: 224, h: 224, shape: "circle", r: 0 }
        ]
      },
      {
        id: "tr_doodle_eyes3",
        category: "Trendy Tema",
        name: "Grid Doodle Eyes 3-Cut",
        desc: "3 pose grid putus-putus • Pita merah, mata kartun & bintang",
        priceDelta: 0,
        canvasW: 360,
        canvasH: 960,
        themeId: "tr_doodle_eyes3",
        hasBuiltInFooter: true,
        enabled: true,
        builtIn: true,
        slots: [
          { x: 52, y: 72, w: 256, h: 240, shape: "round", r: 78 },
          { x: 52, y: 360, w: 256, h: 240, shape: "round", r: 78 },
          { x: 52, y: 648, w: 256, h: 240, shape: "round", r: 78 }
        ]
      }
    ];

    let LAYOUTS = JSON.parse(JSON.stringify(DEFAULT_LAYOUTS));
    const overlayImgCache = {};

    const FILTERS = [
      { id: "none", name: "Asli", css: "none" },
      { id: "glow_milk", name: "Glow Milk", css: "brightness(1.10) contrast(0.95) saturate(1.06)" },
      { id: "clean_girl", name: "Clean Girl", css: "brightness(1.05) contrast(1.04) saturate(1.08) sepia(0.06)" },
      { id: "peach_bloom", name: "Peach Bloom", css: "brightness(1.06) saturate(1.22) sepia(0.14) hue-rotate(-10deg)" },
      { id: "y2k_digicam", name: "Y2K Digicam", css: "brightness(1.07) contrast(1.12) saturate(0.90) hue-rotate(8deg)" },
      { id: "vintage_film", name: "Vintage Film", css: "sepia(0.30) contrast(1.08) brightness(1.01) saturate(1.12)" },
      { id: "cool_seoul", name: "Cool Seoul", css: "brightness(1.06) contrast(1.05) saturate(0.88) hue-rotate(12deg)" },
      { id: "bw", name: "B&W Classic", css: "grayscale(100%) contrast(1.18) brightness(1.03)" }
    ];

    const BACKGROUNDS = [
      { id: "frameDefault", name: "Bawaan Frame", type: "theme", preview: "linear-gradient(135deg,#0024c3 0%,#a855f7 50%,#fde047 100%)", textCol: "#12121a" },
      // Viral TikTok Solid Aesthetic
      { id: "white", name: "Pure White", type: "solid", value: "#ffffff", textCol: "#12121a" },
      { id: "butterYellow", name: "Butter Yellow", type: "solid", value: "#fef08a", textCol: "#713f12" },
      { id: "coquettePink", name: "Coquette Pink", type: "solid", value: "#ffd6e7", textCol: "#591c37" },
      { id: "matchaLatte", name: "Matcha Latte", type: "solid", value: "#cfe1b9", textCol: "#283618" },
      { id: "babyBlue", name: "Baby Blue", type: "solid", value: "#cfe8ff", textCol: "#1e3a8a" },
      { id: "lavender", name: "Soft Lavender", type: "solid", value: "#e9d8fd", textCol: "#3c1e66" },
      { id: "cream", name: "Warm Cream", type: "solid", value: "#fff3d6", textCol: "#5c4014" },
      { id: "cherryBurgundy", name: "Cherry Burgundy", type: "solid", value: "#6d1429", textCol: "#ffffff" },
      { id: "mochaEspresso", name: "Mocha Espresso", type: "solid", value: "#4a3525", textCol: "#ffffff" },
      { id: "cobaltBlue", name: "Cobalt Blue", type: "solid", value: "#1d4ed8", textCol: "#ffffff" },
      { id: "noir", name: "Midnight Noir", type: "solid", value: "#16161c", textCol: "#ffffff" },
      // Viral TikTok Gradients
      { id: "gradAura", name: "Aura Dream", type: "gradient", colors: ["#ffafcc", "#cdb4db", "#a2d2ff"], textCol: "#2b1d3d" },
      { id: "gradSunset", name: "Peach Sunset", type: "gradient", colors: ["#ffcdb2", "#ffb4a2", "#e5989b"], textCol: "#4a1c24" },
      { id: "gradChrome", name: "Chrome Silver", type: "gradient", colors: ["#f4f4f5", "#cbd5e1", "#e2e8f0"], textCol: "#18181b" },
      { id: "gradBerry", name: "Berry Aura", type: "gradient", colors: ["#fda4af", "#c084fc", "#818cf8"], textCol: "#2e1065" },
      // Viral Kotak Catur (Checkerboard)
      { id: "checkerBw", name: "Catur Hitam Putih", type: "checker", c1: "#ffffff", c2: "#18181b", textCol: "#12121a" },
      { id: "checkerPink", name: "Catur Pink Y2K", type: "checker", c1: "#fff0f6", c2: "#ff9ebb", textCol: "#4a1530" },
      { id: "checkerBlue", name: "Catur Biru", type: "checker", c1: "#eff6ff", c2: "#3b82f6", textCol: "#1e3a8a" },
      { id: "checkerMatcha", name: "Catur Matcha", type: "checker", c1: "#f4f9ed", c2: "#84a98c", textCol: "#283618" },
      { id: "checkerButter", name: "Catur Butter", type: "checker", c1: "#fefce8", c2: "#facc15", textCol: "#713f12" },
      { id: "checkerCherry", name: "Catur Cherry", type: "checker", c1: "#fff1f2", c2: "#9f1239", textCol: "#881337" },
      { id: "checkerLilac", name: "Catur Lilac", type: "checker", c1: "#f5f3ff", c2: "#a78bfa", textCol: "#3b0764" },
      // Cute Patterns
      { id: "polka", name: "Sky Polka", type: "polka", c1: "#e0f2fe", c2: "#93c5fd", textCol: "#1e3a8a" },
      { id: "hearts", name: "Mini Hearts", type: "hearts", c1: "#fff5f7", c2: "#f472b6", textCol: "#831843" }
    ];

    const STICKER_CATEGORIES = [
      { id: "all", label: "Semua" },
      { id: "birthday", label: "Birthday" },
      { id: "y2k", label: "Y2K" },
      { id: "coquette", label: "Coquette" },
      { id: "props", label: "Props" },
      { id: "stamp", label: "Teks" }
    ];

    const svgToDataUrl = (svgStr) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr.replace(/\s+/g, " ").trim());

    const STICKERS = [
      // Y2K & Sparkle
      {
        id: "y2k_chrome_star", label: "Chrome Star", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="45%" stop-color="#818cf8"/><stop offset="100%" stop-color="#f472b6"/></linearGradient></defs><path d="M56 12 C58 40 72 54 100 56 C72 58 58 72 56 100 C54 72 40 58 12 56 C40 54 54 40 56 12 Z" fill="url(#g1)" stroke="#ffffff" stroke-width="8" stroke-linejoin="round"/><path d="M56 12 C58 40 72 54 100 56 C72 58 58 72 56 100 C54 72 40 58 12 56 C40 54 54 40 56 12 Z" fill="url(#g1)" stroke="#18181b" stroke-width="2.2" stroke-linejoin="round"/><path d="M92 16 C93 25 98 30 107 31 C98 32 93 37 92 46 C91 37 86 32 77 31 C86 30 91 25 92 16 Z" fill="#fef08a" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/><path d="M92 16 C93 25 98 30 107 31 C98 32 93 37 92 46 C91 37 86 32 77 31 C86 30 91 25 92 16 Z" fill="#fde047" stroke="#18181b" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="47" cy="44" rx="7" ry="4" transform="rotate(-35 47 44)" fill="#ffffff" opacity="0.8"/></svg>`
      },
      {
        id: "y2k_holo_butterfly", label: "Holo Butterfly", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#c084fc"/><stop offset="100%" stop-color="#fb7185"/></linearGradient></defs><g stroke="#ffffff" stroke-width="8" stroke-linejoin="round"><path d="M58 56 C44 22 14 20 14 48 C14 66 36 68 54 64 C32 70 22 92 38 100 C50 106 58 88 58 72 Z"/><path d="M62 56 C76 22 106 20 106 48 C106 66 84 68 66 64 C88 70 98 92 82 100 C70 106 62 88 62 72 Z"/></g><g fill="url(#g2)" stroke="#18181b" stroke-width="2.2" stroke-linejoin="round"><path d="M58 56 C44 22 14 20 14 48 C14 66 36 68 54 64 C32 70 22 92 38 100 C50 106 58 88 58 72 Z"/><path d="M62 56 C76 22 106 20 106 48 C106 66 84 68 66 64 C88 70 98 92 82 100 C70 106 62 88 62 72 Z"/></g><circle cx="34" cy="46" r="6" fill="#ffffff" opacity="0.65"/><circle cx="86" cy="46" r="6" fill="#ffffff" opacity="0.65"/><rect x="56" y="38" width="8" height="44" rx="4" fill="#18181b"/><path d="M58 38 Q50 22 44 24 M62 38 Q70 22 76 24" fill="none" stroke="#18181b" stroke-width="2.4" stroke-linecap="round"/></svg>`
      },
      {
        id: "y2k_glossy_heart", label: "Glossy Heart", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><radialGradient id="g3" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fda4af"/><stop offset="45%" stop-color="#ec4899"/><stop offset="100%" stop-color="#9d174d"/></radialGradient></defs><path d="M60 100 C28 78 14 58 14 40 C14 24 27 14 41 14 C50 14 57 19 60 27 C63 19 70 14 79 14 C93 14 106 24 106 40 C106 58 92 78 60 100 Z" fill="url(#g3)" stroke="#ffffff" stroke-width="9" stroke-linejoin="round"/><path d="M60 100 C28 78 14 58 14 40 C14 24 27 14 41 14 C50 14 57 19 60 27 C63 19 70 14 79 14 C93 14 106 24 106 40 C106 58 92 78 60 100 Z" fill="url(#g3)" stroke="#18181b" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="36" cy="36" rx="10" ry="6" transform="rotate(-32 36 36)" fill="#ffffff" opacity="0.82"/><circle cx="28" cy="48" r="3.5" fill="#ffffff" opacity="0.75"/></svg>`
      },
      {
        id: "y2k_orbit", label: "Y2K Orbit", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#f472b6"/></linearGradient></defs><ellipse cx="60" cy="60" rx="48" ry="20" transform="rotate(-24 60 60)" fill="none" stroke="#ffffff" stroke-width="11"/><ellipse cx="60" cy="60" rx="48" ry="20" transform="rotate(-24 60 60)" fill="none" stroke="url(#g4)" stroke-width="5.5"/><circle cx="60" cy="60" r="18" fill="url(#g4)" stroke="#ffffff" stroke-width="6"/><circle cx="60" cy="60" r="16" fill="url(#g4)" stroke="#18181b" stroke-width="2"/><circle cx="53" cy="53" r="4.5" fill="#ffffff" opacity="0.85"/><path d="M98 22 L101 30 L109 33 L101 36 L98 44 L95 36 L87 33 L95 30 Z" fill="#fef08a" stroke="#18181b" stroke-width="1.5"/></svg>`
      },
      {
        id: "y2k_bolt", label: "Cyber Bolt", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#fb923c"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><polygon points="68,10 26,64 56,64 46,110 94,52 64,52" fill="url(#g5)" stroke="#ffffff" stroke-width="10" stroke-linejoin="round"/><polygon points="68,10 26,64 56,64 46,110 94,52 64,52" fill="url(#g5)" stroke="#18181b" stroke-width="2.5" stroke-linejoin="round"/></svg>`
      },
      {
        id: "y2k_cd_disc", label: "Holo CD", cat: "y2k",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0e7ff"/><stop offset="30%" stop-color="#a5f3fc"/><stop offset="60%" stop-color="#fbcfe8"/><stop offset="100%" stop-color="#fde68a"/></linearGradient></defs><circle cx="60" cy="60" r="46" fill="url(#g6)" stroke="#ffffff" stroke-width="8"/><circle cx="60" cy="60" r="44" fill="url(#g6)" stroke="#18181b" stroke-width="2.2"/><path d="M60 16 L76 46 L60 60 Z" fill="#ffffff" opacity="0.55"/><path d="M60 104 L44 74 L60 60 Z" fill="#ffffff" opacity="0.55"/><circle cx="60" cy="60" r="15" fill="#ffffff" stroke="#18181b" stroke-width="2"/><circle cx="60" cy="60" r="7" fill="#18181b"/></svg>`
      },

      // Coquette & Cute
      {
        id: "coq_bow", label: "Satin Bow", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbcfe8"/><stop offset="100%" stop-color="#f472b6"/></linearGradient></defs><g stroke="#ffffff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M55 56 C32 24 10 34 14 56 C18 76 42 70 55 62 Z"/><path d="M65 56 C88 24 110 34 106 56 C102 76 78 70 65 62 Z"/><path d="M54 64 C44 82 32 94 26 106 L44 98 L58 70 Z"/><path d="M66 64 C76 82 88 94 94 106 L76 98 L62 70 Z"/></g><g fill="url(#g7)" stroke="#9d174d" stroke-width="2.2" stroke-linejoin="round"><path d="M54 64 C44 82 32 94 26 106 L44 98 L58 70 Z"/><path d="M66 64 C76 82 88 94 94 106 L76 98 L62 70 Z"/><path d="M55 56 C32 24 10 34 14 56 C18 76 42 70 55 62 Z"/><path d="M65 56 C88 24 110 34 106 56 C102 76 78 70 65 62 Z"/><rect x="51" y="48" width="18" height="20" rx="8" fill="#f9a8d4"/></g><ellipse cx="32" cy="48" rx="7" ry="3.5" transform="rotate(-15 32 48)" fill="#ffffff" opacity="0.7"/><ellipse cx="88" cy="48" rx="7" ry="3.5" transform="rotate(15 88 48)" fill="#ffffff" opacity="0.7"/></svg>`
      },
      {
        id: "coq_cherry", label: "Glossy Cherry", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M36 74 Q48 34 68 20 Q72 44 84 74" fill="none"/><ellipse cx="80" cy="24" rx="18" ry="9" transform="rotate(-18 80 24)"/><circle cx="36" cy="82" r="22"/><circle cx="82" cy="86" r="22"/></g><path d="M36 74 Q48 34 68 20 Q72 44 84 74" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/><ellipse cx="80" cy="24" rx="18" ry="9" transform="rotate(-18 80 24)" fill="#4ade80" stroke="#166534" stroke-width="2"/><circle cx="36" cy="82" r="21" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2"/><circle cx="82" cy="86" r="21" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2"/><ellipse cx="29" cy="74" rx="6" ry="3.5" transform="rotate(-35 29 74)" fill="#ffffff" opacity="0.85"/><ellipse cx="75" cy="78" rx="6" ry="3.5" transform="rotate(-35 75 78)" fill="#ffffff" opacity="0.85"/></svg>`
      },
      {
        id: "coq_daisy", label: "Pastel Daisy", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g stroke="#ffffff" stroke-width="8"><circle cx="60" cy="28" r="16"/><circle cx="88" cy="44" r="16"/><circle cx="88" cy="76" r="16"/><circle cx="60" cy="92" r="16"/><circle cx="32" cy="76" r="16"/><circle cx="32" cy="44" r="16"/></g><g fill="#fff1f2" stroke="#f472b6" stroke-width="2"><circle cx="60" cy="28" r="16"/><circle cx="88" cy="44" r="16"/><circle cx="88" cy="76" r="16"/><circle cx="60" cy="92" r="16"/><circle cx="32" cy="76" r="16"/><circle cx="32" cy="44" r="16"/></g><circle cx="60" cy="60" r="19" fill="#fde047" stroke="#ca8a04" stroke-width="2.2"/><circle cx="54" cy="57" r="2.2" fill="#18181b"/><circle cx="66" cy="57" r="2.2" fill="#18181b"/><path d="M55 64 Q60 69 65 64" fill="none" stroke="#18181b" stroke-width="2" stroke-linecap="round"/></svg>`
      },
      {
        id: "coq_cloud", label: "Dream Cloud", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M30 86 H90 A18 18 0 0 0 92 50 A26 26 0 0 0 42 42 A20 20 0 0 0 30 86 Z" fill="#e0f2fe" stroke="#ffffff" stroke-width="9" stroke-linejoin="round"/><path d="M30 86 H90 A18 18 0 0 0 92 50 A26 26 0 0 0 42 42 A20 20 0 0 0 30 86 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/><circle cx="50" cy="64" r="2.5" fill="#0f172a"/><circle cx="70" cy="64" r="2.5" fill="#0f172a"/><ellipse cx="43" cy="69" rx="4.5" ry="2.5" fill="#f9a8d4"/><ellipse cx="77" cy="69" rx="4.5" ry="2.5" fill="#f9a8d4"/><path d="M56 69 Q60 73 64 69" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/><path d="M96 22 L99 29 L106 32 L99 35 L96 42 L93 35 L86 32 L93 29 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.3"/></svg>`
      },
      {
        id: "coq_paw", label: "Kitty Paw", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g stroke="#ffffff" stroke-width="9"><ellipse cx="60" cy="76" rx="28" ry="22"/><circle cx="28" cy="48" r="12"/><circle cx="49" cy="34" r="13"/><circle cx="71" cy="34" r="13"/><circle cx="92" cy="48" r="12"/></g><g fill="#fce7f3" stroke="#db2777" stroke-width="2.2"><ellipse cx="60" cy="76" rx="28" ry="22"/><circle cx="28" cy="48" r="12"/><circle cx="49" cy="34" r="13"/><circle cx="71" cy="34" r="13"/><circle cx="92" cy="48" r="12"/></g><ellipse cx="60" cy="78" rx="16" ry="12" fill="#f472b6"/><circle cx="28" cy="48" r="6" fill="#f472b6"/><circle cx="49" cy="34" r="6.5" fill="#f472b6"/><circle cx="71" cy="34" r="6.5" fill="#f472b6"/><circle cx="92" cy="48" r="6" fill="#f472b6"/></svg>`
      },
      {
        id: "coq_halo", label: "Angel Halo", cat: "coquette",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="44" ry="16" fill="none" stroke="#ffffff" stroke-width="14"/><ellipse cx="60" cy="60" rx="44" ry="16" fill="none" stroke="#facc15" stroke-width="8"/><ellipse cx="60" cy="60" rx="44" ry="16" fill="none" stroke="#fef9c3" stroke-width="3"/><path d="M18 32 L21 39 L28 42 L21 45 L18 52 L15 45 L8 42 L15 39 Z" fill="#fef08a" stroke="#ffffff" stroke-width="2"/><path d="M102 68 L104 73 L109 75 L104 77 L102 82 L100 77 L95 75 L100 73 Z" fill="#fef08a" stroke="#ffffff" stroke-width="2"/></svg>`
      },

      // Props (Wajah & Aksesori)
      {
        id: "prop_pixel_shades", label: "Pixel Shades", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 70"><path d="M8 22 H132 V34 H122 V48 H110 V56 H80 V48 H74 V34 H66 V48 H60 V56 H30 V48 H18 V34 H8 Z" fill="#18181b" stroke="#ffffff" stroke-width="7" stroke-linejoin="round"/><path d="M8 22 H132 V34 H122 V48 H110 V56 H80 V48 H74 V34 H66 V48 H60 V56 H30 V48 H18 V34 H8 Z" fill="#18181b"/><rect x="26" y="30" width="8" height="8" fill="#ffffff"/><rect x="34" y="38" width="8" height="8" fill="#ffffff"/><rect x="82" y="30" width="8" height="8" fill="#ffffff"/><rect x="90" y="38" width="8" height="8" fill="#ffffff"/></svg>`
      },
      {
        id: "prop_cat_ears", label: "Cat Ears", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90"><g stroke="#ffffff" stroke-width="8" stroke-linejoin="round"><path d="M18 76 L28 16 L60 56 Z"/><path d="M122 76 L112 16 L80 56 Z"/></g><path d="M24 74 Q70 50 116 74" fill="none" stroke="#18181b" stroke-width="6" stroke-linecap="round"/><path d="M18 76 L28 16 L60 56 Z" fill="#18181b" stroke="#18181b" stroke-width="2" stroke-linejoin="round"/><path d="M26 68 L32 30 L50 56 Z" fill="#f9a8d4"/><path d="M122 76 L112 16 L80 56 Z" fill="#18181b" stroke="#18181b" stroke-width="2" stroke-linejoin="round"/><path d="M114 68 L108 30 L90 56 Z" fill="#f9a8d4"/></svg>`
      },
      {
        id: "prop_bunny_ears", label: "Bunny Ears", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120"><g stroke="#ffffff" stroke-width="9" stroke-linejoin="round"><ellipse cx="44" cy="58" rx="18" ry="44" transform="rotate(-12 44 58)"/><ellipse cx="96" cy="58" rx="18" ry="44" transform="rotate(12 96 58)"/></g><ellipse cx="44" cy="58" rx="18" ry="44" transform="rotate(-12 44 58)" fill="#ffffff" stroke="#18181b" stroke-width="2.4"/><ellipse cx="44" cy="60" rx="9" ry="29" transform="rotate(-12 44 60)" fill="#fbcfe8"/><ellipse cx="96" cy="58" rx="18" ry="44" transform="rotate(12 96 58)" fill="#ffffff" stroke="#18181b" stroke-width="2.4"/><ellipse cx="96" cy="60" rx="9" ry="29" transform="rotate(12 96 60)" fill="#fbcfe8"/></svg>`
      },
      {
        id: "prop_crown", label: "Mini Crown", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100"><defs><linearGradient id="g8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><path d="M18 80 L12 34 L42 54 L60 20 L78 54 L108 34 L102 80 Z" fill="url(#g8)" stroke="#ffffff" stroke-width="9" stroke-linejoin="round"/><path d="M18 80 L12 34 L42 54 L60 20 L78 54 L108 34 L102 80 Z" fill="url(#g8)" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="12" cy="30" r="6" fill="#fef9c3" stroke="#92400e" stroke-width="2"/><circle cx="60" cy="16" r="7" fill="#fef9c3" stroke="#92400e" stroke-width="2"/><circle cx="108" cy="30" r="6" fill="#fef9c3" stroke="#92400e" stroke-width="2"/><circle cx="60" cy="64" r="5" fill="#ec4899"/></svg>`
      },
      {
        id: "prop_heart_glasses", label: "Heart Shades", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 76"><g stroke="#ffffff" stroke-width="7" stroke-linejoin="round"><path d="M40 64 C20 50 12 38 12 26 C12 16 20 10 29 10 C35 10 38 14 40 19 C42 14 45 10 51 10 C60 10 68 16 68 26 C68 38 60 50 40 64 Z"/><path d="M110 64 C90 50 82 38 82 26 C82 16 90 10 99 10 C105 10 108 14 110 19 C112 14 115 10 121 10 C130 10 138 16 138 26 C138 38 130 50 110 64 Z"/></g><path d="M66 26 Q75 20 84 26" fill="none" stroke="#be185d" stroke-width="4" stroke-linecap="round"/><path d="M40 64 C20 50 12 38 12 26 C12 16 20 10 29 10 C35 10 38 14 40 19 C42 14 45 10 51 10 C60 10 68 16 68 26 C68 38 60 50 40 64 Z" fill="rgba(244,114,182,0.58)" stroke="#be185d" stroke-width="3"/><path d="M110 64 C90 50 82 38 82 26 C82 16 90 10 99 10 C105 10 108 14 110 19 C112 14 115 10 121 10 C130 10 138 16 138 26 C138 38 130 50 110 64 Z" fill="rgba(244,114,182,0.58)" stroke="#be185d" stroke-width="3"/><path d="M22 24 L30 18" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><path d="M92 24 L100 18" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/></svg>`
      },
      {
        id: "prop_blush", label: "Cute Blush", cat: "props",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 60"><ellipse cx="32" cy="32" rx="24" ry="14" fill="#fb7185" opacity="0.55"/><ellipse cx="108" cy="32" rx="24" ry="14" fill="#fb7185" opacity="0.55"/><path d="M22 36 L28 26 M32 36 L38 26 M98 36 L104 26 M108 36 L114 26" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round"/></svg>`
      },

      // Teks & Stamp Badges
      {
        id: "stamp_bestie", label: "BESTIE", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 72"><g transform="rotate(-5 80 36)"><rect x="10" y="14" width="140" height="44" rx="22" fill="#ec4899" stroke="#ffffff" stroke-width="7"/><rect x="10" y="14" width="140" height="44" rx="22" fill="#ec4899" stroke="#18181b" stroke-width="2.2"/><text x="80" y="43" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="22" fill="#ffffff" letter-spacing="2">BESTIE ★</text></g></svg>`
      },
      {
        id: "stamp_socute", label: "SO CUTE!", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 72"><g transform="rotate(4 80 36)"><rect x="10" y="14" width="140" height="44" rx="14" fill="#38bdf8" stroke="#ffffff" stroke-width="7"/><rect x="10" y="14" width="140" height="44" rx="14" fill="#38bdf8" stroke="#0f172a" stroke-width="2.2"/><text x="80" y="43" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="21" fill="#fef08a" stroke="#0f172a" stroke-width="0.9" letter-spacing="1.5">SO CUTE!</text></g></svg>`
      },
      {
        id: "stamp_xoxo", label: "XOXO", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 72"><g transform="rotate(-6 75 36)"><rect x="12" y="14" width="126" height="44" rx="22" fill="#fff1f2" stroke="#ffffff" stroke-width="7"/><rect x="12" y="14" width="126" height="44" rx="22" fill="#fff1f2" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="6 3"/><text x="75" y="44" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="26" fill="#e11d48" letter-spacing="3">XOXO</text></g></svg>`
      },
      {
        id: "stamp_vip", label: "MAIN CHAR", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 72"><g transform="rotate(3 85 36)"><rect x="8" y="14" width="154" height="44" rx="10" fill="#18181b" stroke="#ffffff" stroke-width="7"/><rect x="8" y="14" width="154" height="44" rx="10" fill="#18181b" stroke="#c084fc" stroke-width="2.4"/><text x="85" y="42" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="16" fill="#e9d5ff" letter-spacing="1.5">✦ ICONIC ✦</text></g></svg>`
      },
      {
        id: "stamp_lucky", label: "LUCKY DAY", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 166 72"><g transform="rotate(-3 83 36)"><rect x="10" y="14" width="146" height="44" rx="12" fill="#10b981" stroke="#ffffff" stroke-width="7"/><rect x="10" y="14" width="146" height="44" rx="12" fill="#10b981" stroke="#064e3b" stroke-width="2.2"/><text x="83" y="42" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="18" fill="#fef9c3" letter-spacing="1">LUCKY DAY</text></g></svg>`
      },
      {
        id: "stamp_2026", label: "2026", cat: "stamp",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 72"><defs><linearGradient id="g9" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><g transform="rotate(-4 70 36)"><rect x="12" y="12" width="116" height="48" rx="16" fill="url(#g9)" stroke="#ffffff" stroke-width="7"/><rect x="12" y="12" width="116" height="48" rx="16" fill="url(#g9)" stroke="#18181b" stroke-width="2.2"/><text x="70" y="46" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="28" fill="#ffffff" letter-spacing="2">2026</text></g></svg>`
      },

      // Birthday Pack (inspired by party hat, cupcake, glitter blue stars, red bolts, pop burst)
      {
        id: "bday_party_hat", label: "Birthday Hat", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><defs><linearGradient id="bh1" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#e9e08a"/><stop offset="100%" stop-color="#bfb365"/></linearGradient></defs><g transform="rotate(-16 70 74)"><path d="M64 12 L18 118 Q64 130 112 118 Z" fill="url(#bh1)" stroke="#ffffff" stroke-width="7" stroke-linejoin="round"/><path d="M64 12 L18 118 Q64 130 112 118 Z" fill="url(#bh1)" stroke="#a16207" stroke-width="1.6" stroke-linejoin="round"/><g font-family="Arial Black, sans-serif" font-weight="900" font-size="16" text-anchor="middle"><text x="41" y="76" fill="#ec4899">H</text><text x="53" y="75" fill="#16a34a">A</text><text x="65" y="75" fill="#2563eb">P</text><text x="77" y="76" fill="#0ea5e9">P</text><text x="89" y="78" fill="#dc2626">Y</text></g><g font-family="Arial Black, sans-serif" font-weight="900" font-size="14" text-anchor="middle"><text x="29" y="97" fill="#2563eb">B</text><text x="38" y="96" fill="#16a34a">I</text><text x="47" y="96" fill="#7c3aed">R</text><text x="57" y="96" fill="#dc2626">T</text><text x="68" y="96" fill="#15803d">H</text><text x="79" y="97" fill="#0284c7">D</text><text x="90" y="98" fill="#2563eb">A</text><text x="100" y="100" fill="#ec4899">Y</text></g></g></svg>`
      },
      {
        id: "bday_cupcake", label: "Birthday Cupcake", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><defs><linearGradient id="bc1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f3d5a5"/><stop offset="50%" stop-color="#e7be82"/><stop offset="100%" stop-color="#c9975b"/></linearGradient><linearGradient id="bcFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="55%" stop-color="#fde047"/><stop offset="100%" stop-color="#ffffff"/></linearGradient></defs><g stroke="#ffffff" stroke-width="7" stroke-linejoin="round"><path d="M56 36 L64 36 L65 82 L55 82 Z"/><path d="M30 96 C26 78 44 68 60 72 C76 68 94 78 90 96 Z"/><path d="M30 96 L38 134 Q60 140 82 134 L90 96 Z"/></g><path d="M60 10 C66 20 67 30 60 36 C53 30 54 20 60 10 Z" fill="url(#bcFlame)"/><path d="M60 18 C63 24 63 30 60 34 C57 30 57 24 60 18 Z" fill="#fef9c3"/><line x1="60" y1="34" x2="60" y2="39" stroke="#18181b" stroke-width="2"/><rect x="55" y="38" width="10" height="44" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/><path d="M55 46 L65 42 M55 55 L65 51 M55 64 L65 60 M55 73 L65 69" stroke="#38bdf8" stroke-width="3.2"/><path d="M30 96 L38 134 Q60 140 82 134 L90 96 Z" fill="url(#bc1)" stroke="#92400e" stroke-width="1.6"/><path d="M42 98 L46 134 M54 98 L55 135 M66 98 L65 135 M78 98 L74 134" stroke="#b45309" stroke-width="1.3" opacity="0.45"/><path d="M27 97 C24 83 38 74 49 75 C51 67 69 67 71 75 C82 74 96 83 93 97 Q60 104 27 97 Z" fill="#fffdf9" stroke="#d4d4d8" stroke-width="1.5"/><circle cx="34" cy="94" r="2.6" fill="#ef4444"/><circle cx="42" cy="96" r="2.6" fill="#facc15"/><circle cx="50" cy="95" r="2.6" fill="#3b82f6"/><circle cx="58" cy="97" r="2.6" fill="#22c55e"/><circle cx="66" cy="96" r="2.6" fill="#ec4899"/><circle cx="74" cy="95" r="2.6" fill="#f97316"/><circle cx="83" cy="94" r="2.6" fill="#8b5cf6"/><circle cx="45" cy="83" r="2.2" fill="#ec4899"/><circle cx="69" cy="82" r="2.2" fill="#38bdf8"/><circle cx="57" cy="78" r="2.2" fill="#facc15"/></svg>`
      },
      {
        id: "bday_blue_stars", label: "Glitter Blue Stars", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 120"><defs><linearGradient id="bs1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2563eb"/><stop offset="50%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><polygon points="48,12 58,36 84,38 64,55 70,80 48,66 26,80 32,55 12,38 38,36" fill="url(#bs1)" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/><polygon points="48,12 58,36 84,38 64,55 70,80 48,66 26,80 32,55 12,38 38,36" fill="url(#bs1)" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/><polygon points="96,54 102,68 118,69 106,79 109,94 96,86 83,94 86,79 74,69 90,68" fill="url(#bs1)" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/><polygon points="96,54 102,68 118,69 106,79 109,94 96,86 83,94 86,79 74,69 90,68" fill="url(#bs1)" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/><circle cx="44" cy="40" r="2.2" fill="#93c5fd"/><circle cx="56" cy="48" r="1.8" fill="#ffffff"/><circle cx="38" cy="56" r="1.8" fill="#bfdbfe"/><circle cx="94" cy="72" r="1.8" fill="#93c5fd"/><circle cx="101" cy="77" r="1.5" fill="#ffffff"/></svg>`
      },
      {
        id: "bday_red_bolts", label: "Pop Red Bolts", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130"><g stroke="#ffffff" stroke-width="6" stroke-linejoin="round"><polygon points="42,10 18,60 36,56 32,96 58,44 40,48"/><polygon points="88,36 62,64 76,63 66,88 102,54 84,56"/><polygon points="104,76 62,92 78,96 52,116 116,96 96,90"/></g><g fill="#b91c1c" stroke="#1e3a8a" stroke-width="2.4" stroke-linejoin="round"><polygon points="42,10 18,60 36,56 32,96 58,44 40,48"/><polygon points="88,36 62,64 76,63 66,88 102,54 84,56"/><polygon points="104,76 62,92 78,96 52,116 116,96 96,90"/></g><g fill="none" stroke="#e2e8f0" stroke-width="1.4" stroke-dasharray="3 2"><polygon points="42,10 18,60 36,56 32,96 58,44 40,48"/><polygon points="88,36 62,64 76,63 66,88 102,54 84,56"/><polygon points="104,76 62,92 78,96 52,116 116,96 96,90"/></g></svg>`
      },
      {
        id: "bday_pop_burst", label: "Pop Star Burst", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130"><polygon points="68,8 78,44 110,28 92,58 122,70 88,82 96,114 68,94 42,120 46,84 12,78 44,62 28,28 58,46" fill="#facc15" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/><polygon points="68,8 78,44 110,28 92,58 122,70 88,82 96,114 68,94 42,120 46,84 12,78 44,62 28,28 58,46" fill="#facc15" stroke="#ca8a04" stroke-width="1.8" stroke-linejoin="round"/><polygon points="67,24 74,50 96,40 84,61 106,70 82,78 88,100 67,86 48,104 52,79 28,74 51,63 40,40 60,52" fill="#6366f1" stroke="#312e81" stroke-width="1.6" stroke-linejoin="round"/></svg>`
      },
      {
        id: "bday_hbd_badge", label: "HAPPY BDAY!", cat: "birthday",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 76"><defs><linearGradient id="bh2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#facc15"/><stop offset="50%" stop-color="#f472b6"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><g transform="rotate(-4 85 38)"><rect x="10" y="14" width="150" height="48" rx="24" fill="url(#bh2)" stroke="#ffffff" stroke-width="7"/><rect x="10" y="14" width="150" height="48" rx="24" fill="url(#bh2)" stroke="#18181b" stroke-width="2.2"/><text x="85" y="45" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="18" fill="#ffffff" stroke="#18181b" stroke-width="0.9" letter-spacing="1.2">HAPPY BDAY!</text></g></svg>`
      }
    ].map(st => ({ ...st, dataUrl: svgToDataUrl(st.svg) }));

    const STICKER_IMG_CACHE = new Map();
    function getStickerImage(src, onReady) {
      if (!src) return null;
      const existing = STICKER_IMG_CACHE.get(src);
      if (existing) return existing;
      const img = new Image();
      img.onload = () => {
        if (typeof onReady === "function") onReady();
        else if (typeof renderEditorCanvas === "function" && state && state.screen === "editor") renderEditorCanvas();
      };
      img.src = src;
      STICKER_IMG_CACHE.set(src, img);
      return img;
    }
    // Preload curated die-cut SVG stickers so HD PNG & Live GIF always have them immediately ready
    STICKERS.forEach(st => getStickerImage(st.dataUrl));
    let activeStickerCat = "all";
    const TEXT_COLORS = ["#12121a", "#ffffff", "#0024c3", "#ec4899", "#7c3aed", "#f59e0b", "#0ea5e9", "#10b981"];

    const state = {
      mode: "kiosk",
      screen: "welcome",
      isPureStandby: true,
      soundOn: true,
      admin: {
        brandName: "Snapera",
        startBtnText: "Mulai",
        startBtnPos: "bottom-center",
        animatedLogo: true,
        customLogoUrl: null,
        customBgUrl: null,
        primaryColor: "#1d1654",
        secondaryColor: "#ffffff",
        buttonColor: "#4c35f5",
        borderColor: "#12121a",
        paperStock: 48,
        paperThreshold: 10,
        totalRevenue: 0,
        totalTx: 0,
        statsResetV1: true,
        flowMode: "hybrid",
        facingModeDefault: "user",
        mirrorDefault: true,
        standbyTime: 10,
        paymentTime: 90,
        frameTime: 180,
        photoTimer: 300,
        initialCountdown: 3,
        editorTimer: 240,
        endScreenTime: 180,
        emailConfig: {
          provider: "share",
          webhookUrl: "",
          emailjsService: "",
          emailjsTemplate: "",
          emailjsPublicKey: ""
        },
        vouchers: [
          { code: "FREE", type: "free", value: 100 },
          { code: "DISKON10", type: "nominal", value: 10000 },
          { code: "PROMO20", type: "percent", value: 20 }
        ],
        transactions: [],
        gallery: []
      },
      payment: {
        basePrice: 25000,
        extraPrintPrice: 10000,
        printQty: 1,
        voucherCode: null,
        discountAmount: 0,
        methodUsed: "QRIS",
        paid: false
      },
      selectedCategory: "Trendy Tema",
      selectedLayoutId: "tr_scallop_best3",
      camera: {
        stream: null,
        ready: false,
        facingMode: "user",
        mirror: true,
        isCapturing: false,
        activeSlotIdx: -1,
        selectedRetakeSlot: -1,
        countdownInterval: null,
        sessionToken: 0
      },
      capturedPhotos: [],
      editor: {
        activeWizTab: "photos",
        slotAssignments: [],
        slotTransforms: [],
        selectedType: "slot",
        selectedSlotIdx: 0,
        selectedOverlayId: null,
        filterId: "none",
        bgId: "frameDefault",
        showDateStamp: true,
        overlays: []
      },
      review: {
        activeTab: "photo",
        printInterval: null,
        pngDataUrl: null,
        pngBlob: null,
        gifDataUrl: null,
        gifBlob: null,
        gifObjectUrl: null,
        sheetDataUrl: null
      },
      timer: {
        interval: null,
        remaining: 0,
        standbyTick: null
      },
      builder: {
        mode: "list", // 'list' | 'editor'
        editingId: null,
        name: "Custom Frame Baru",
        category: "Custom Event",
        bgColor: "#0024c3",
        textColor: "#ffffff",
        footerText: "snapera",
        overlayDataUrl: null,
        overlayImg: null,
        printSecondary: false,
        selectedKind: "slot",
        selectedIdx: 0,
        selectedDecorIdx: -1,
        dragging: false,
        dragMoved: false,
        dragOffsetX: 0,
        dragOffsetY: 0,
        themeId: null,
        hasBuiltInFooter: false,
        useThemeBackdrop: false,
        history: [],
        historyIdx: -1,
        decorations: [],
        slots: [
          { x: 30, y: 58, w: 192, h: 250, shape: "round", r: 14 },
          { x: 238, y: 58, w: 192, h: 250, shape: "round", r: 14 },
          { x: 30, y: 326, w: 192, h: 250, shape: "round", r: 14 },
          { x: 238, y: 326, w: 192, h: 250, shape: "round", r: 14 }
        ]
      },
      kbTargetInput: null,
      dragging: { active: false, overlayId: null, offsetX: 0, offsetY: 0 }
    };

    let revenueChartInstance = null;

    let isApplyingRemoteCloudState = false;
    let cloudStateSaveTimer = null;
    let lastLocalLayoutMutationAt = 0;

    function getDisabledLayoutSet() {
      if (!Array.isArray(state.admin.disabledLayoutIds)) {
        state.admin.disabledLayoutIds = [];
      }
      return new Set(state.admin.disabledLayoutIds);
    }

    function getDeletedLayoutSet() {
      if (!Array.isArray(state.admin.deletedLayoutIds)) {
        state.admin.deletedLayoutIds = [];
      }
      return new Set(state.admin.deletedLayoutIds);
    }

    function syncDisabledFlagsToLayouts() {
      const disabledSet = getDisabledLayoutSet();
      const deletedSet = getDeletedLayoutSet();
      if (deletedSet.size > 0) {
        LAYOUTS = LAYOUTS.filter(l => l && !deletedSet.has(l.id));
      }
      LAYOUTS.forEach(l => {
        if (l) l.enabled = !disabledSet.has(l.id);
      });
    }

    function isLayoutEnabled(tpl) {
      if (!tpl) return false;
      const disabledSet = getDisabledLayoutSet();
      const deletedSet = getDeletedLayoutSet();
      return !deletedSet.has(tpl.id) && !disabledSet.has(tpl.id) && tpl.enabled !== false;
    }

    function savePersistentState(immediate = false) {
      try {
        const payload = {
          admin: {
            ...state.admin,
            disabledLayoutIds: Array.isArray(state.admin.disabledLayoutIds) ? [...new Set(state.admin.disabledLayoutIds)] : [],
            deletedLayoutIds: Array.isArray(state.admin.deletedLayoutIds) ? [...new Set(state.admin.deletedLayoutIds)] : [],
            gallery: [] // stored in dedicated Firestore collection snapera_sessions
          },
          payment: {
            basePrice: state.payment.basePrice,
            extraPrintPrice: state.payment.extraPrintPrice
          },
          layouts: LAYOUTS
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        if (!isApplyingRemoteCloudState && window.SnaperaCloud && window.SnaperaCloud.ready) {
          clearTimeout(cloudStateSaveTimer);
          if (immediate) {
            window.SnaperaCloud.saveStateToCloud(payload).catch(() => {});
          } else {
            cloudStateSaveTimer = setTimeout(() => {
              window.SnaperaCloud.saveStateToCloud(payload).catch(() => {});
            }, 500);
          }
        }
      } catch (e) {}
    }

    function loadPersistentState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed.admin) {
          Object.assign(state.admin, parsed.admin);
          if (parsed.admin.emailConfig) {
            Object.assign(state.admin.emailConfig, parsed.admin.emailConfig);
          }
        }
        if (parsed.payment) {
          if (typeof parsed.payment.basePrice === "number") state.payment.basePrice = parsed.payment.basePrice;
          if (typeof parsed.payment.extraPrintPrice === "number") state.payment.extraPrintPrice = parsed.payment.extraPrintPrice;
        }
        if (Array.isArray(parsed.layouts) && parsed.layouts.length > 0) {
          const deletedLocalSet = new Set(Array.isArray(state.admin.deletedLayoutIds) ? state.admin.deletedLayoutIds : []);
          const existingLoaded = parsed.layouts.filter(l => l && !REMOVED_DUPLICATE_FRAME_IDS.has(l.id) && !deletedLocalSet.has(l.id));
          const existingIds = new Set(existingLoaded.map(l => l.id));
          const missingDefaults = DEFAULT_LAYOUTS.filter(d => !existingIds.has(d.id) && !deletedLocalSet.has(d.id));
          LAYOUTS = [...existingLoaded, ...JSON.parse(JSON.stringify(missingDefaults))];
        }
        // Migrate any existing enabled:false flags into disabledLayoutIds for durable persistence
        const dSet = new Set(Array.isArray(state.admin.disabledLayoutIds) ? state.admin.disabledLayoutIds : []);
        LAYOUTS.forEach(l => {
          if (l && l.enabled === false) dSet.add(l.id);
        });
        state.admin.disabledLayoutIds = Array.from(dSet).filter(id => !REMOVED_DUPLICATE_FRAME_IDS.has(id));
        if (!parsed.admin || parsed.admin.statsResetV1 !== true) {
          state.admin.totalRevenue = 0;
          state.admin.totalTx = 0;
          state.admin.transactions = [];
          state.admin.statsResetV1 = true;
        }
        syncDisabledFlagsToLayouts();
      } catch (e) {}
    }

    /* ================================================================
       2. WEB AUDIO SYNTHESIZED SFX (UI, SHUTTER & LOGO RIBBON)
       ================================================================ */
    let audioCtx = null;
    let logoNoiseBuf = null;

    function getAudioCtx() {
      if (!state.soundOn) return null;
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playTone(freq, dur = 0.08, type = "sine", vol = 0.1) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    }

    function playShutterSound() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const bufferSize = Math.floor(ctx.sampleRate * 0.11);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      noise.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    }

    function playSuccessChime() {
      playTone(523.25, 0.11, "triangle", 0.11);
      setTimeout(() => playTone(659.25, 0.11, "triangle", 0.11), 90);
      setTimeout(() => playTone(783.99, 0.22, "triangle", 0.12), 180);
    }

    function playLogoWhoosh(dir = "in") {
      const ctx = getAudioCtx();
      if (!ctx || ctx.state !== "running") return;
      if (!logoNoiseBuf) {
        const sr = ctx.sampleRate;
        logoNoiseBuf = ctx.createBuffer(1, sr * 4, sr);
        const d = logoNoiseBuf.getChannelData(0);
        let b0 = 0, b1 = 0;
        for (let i = 0; i < d.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.995 * b0 + w * 0.03;
          b1 = 0.975 * b1 + w * 0.04;
          d[i] = (b0 + b1) * 1.2;
        }
      }
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = logoNoiseBuf;
      const flt = ctx.createBiquadFilter();
      flt.type = "bandpass";
      flt.Q.value = 2.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      if (dir === "in") {
        flt.frequency.setValueAtTime(260, now);
        flt.frequency.exponentialRampToValueAtTime(1150, now + 3.2);
        g.gain.linearRampToValueAtTime(0.045, now + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
      } else {
        flt.frequency.setValueAtTime(1000, now);
        flt.frequency.exponentialRampToValueAtTime(220, now + 3.4);
        g.gain.linearRampToValueAtTime(0.04, now + 0.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      }
      src.connect(flt); flt.connect(g); g.connect(ctx.destination);
      src.start(now); src.stop(now + 3.9);
    }

    /* ================================================================
       3. SILKY SNAPERA LOOPING SVG RIBBON ANIMATION (WELCOME SCREEN)
       ================================================================ */
    const standbySvgAnim = {
      rafId: null, elapsed: 0, lastTs: null, lastPhase: -1,
      totalLen: 0, lLeft: 0, lWord: 0,
      baseD: null, baseBody: null, baseLeftLead: 0, baseWordLen: 0,
      crossings: [], resizeBound: false
    };

    function measureSvgPathLength(d) {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      return p.getTotalLength();
    }

    function syncStandbySvgBounds() {
      const path = document.getElementById("snaperaStandbyPath");
      if (!path) return;
      if (!standbySvgAnim.baseD) {
        standbySvgAnim.baseD = path.getAttribute("d");
        standbySvgAnim.baseBody = standbySvgAnim.baseD.replace(/^M\s*-40\.0\s+157\.0\s*/, "");
        standbySvgAnim.baseLeftLead = measureSvgPathLength("M -40.0 157.0 C 20.0 157.0 95.0 156.6 155.0 157.0");
        standbySvgAnim.baseWordLen = measureSvgPathLength("M 155.0 157.0 C 188.0 158.0 218.0 148.0 246.0 124.0 C 278.0 96.0 306.0 54.0 326.0 26.0 C 336.0 12.0 330.0 2.0 312.0 4.0 C 288.0 7.0 266.0 26.0 266.0 48.0 C 266.0 74.0 294.0 92.0 318.0 112.0 C 340.0 130.0 348.0 156.0 336.0 178.0 C 324.0 198.0 294.0 204.0 270.0 196.0 C 246.0 188.0 238.0 170.0 248.0 156.0 C 260.0 140.0 298.0 146.0 328.0 141.0 C 342.0 138.6 351.0 136.6 359.7 130.7 C 366.2 126.2 371.5 122.2 377.2 115.3 C 382.9 108.4 389.7 95.4 393.9 89.3 C 398.1 83.3 401.9 76.1 402.3 79.0 C 402.6 82.0 398.1 98.3 396.0 107.0 C 393.9 115.7 391.8 123.3 389.9 131.3 C 388.0 139.2 386.4 146.1 384.5 154.6 C 382.6 163.1 379.2 179.1 378.5 182.4 C 377.9 185.6 378.8 181.0 380.7 174.2 C 382.5 167.5 386.4 151.4 389.5 142.1 C 392.7 132.8 395.7 125.5 399.4 118.5 C 403.2 111.4 406.7 105.7 411.9 99.8 C 417.0 93.9 423.1 86.5 430.3 83.0 C 437.5 79.4 449.4 75.5 455.0 78.5 C 460.7 81.5 463.2 93.2 464.1 101.0 C 465.0 108.8 462.4 117.0 460.4 125.1 C 458.4 133.2 453.3 141.2 451.8 149.4 C 450.3 157.5 447.8 168.0 451.3 174.0 C 454.8 179.9 466.0 185.3 473.0 184.9 C 480.1 184.5 487.8 177.3 493.6 171.6 C 499.3 165.8 503.6 157.6 507.7 150.4 C 511.9 143.2 514.9 135.6 518.6 128.3 C 522.4 121.1 525.6 113.7 530.3 107.0 C 534.9 100.3 539.9 93.0 546.6 88.2 C 553.3 83.4 563.0 78.0 570.2 78.4 C 577.5 78.8 589.5 90.5 589.9 90.7 C 590.4 91.0 579.8 80.9 572.9 79.6 C 566.0 78.4 555.3 79.3 548.3 83.2 C 541.3 87.0 535.7 95.8 531.0 102.6 C 526.3 109.5 523.0 116.6 519.9 124.2 C 516.8 131.9 513.0 140.5 512.5 148.5 C 512.0 156.6 512.7 166.5 516.8 172.7 C 521.0 178.9 529.9 185.2 537.2 185.8 C 544.5 186.4 554.2 181.3 560.7 176.4 C 567.3 171.6 572.2 163.6 576.5 156.7 C 580.8 149.8 583.5 142.3 586.5 135.0 C 589.5 127.7 591.9 121.2 594.3 112.9 C 596.8 104.6 600.2 88.6 601.1 85.0 C 602.1 81.5 601.4 84.9 599.8 91.5 C 598.3 98.0 594.3 115.0 592.1 124.4 C 589.9 133.7 587.3 139.4 586.6 147.5 C 585.9 155.6 584.6 167.1 587.8 173.1 C 590.9 179.1 598.7 184.4 605.2 183.5 C 611.7 182.6 621.4 174.0 626.7 167.8 C 632.1 161.5 634.0 153.2 637.2 146.0 C 640.4 138.8 643.0 132.7 645.9 124.6 C 648.9 116.5 652.5 105.1 654.9 97.5 C 657.2 89.8 660.0 78.7 660.1 78.6 C 660.2 78.5 657.6 88.3 655.6 96.9 C 653.5 105.6 649.8 120.7 647.6 130.7 C 645.5 140.7 644.1 149.0 642.5 156.8 C 640.9 164.7 640.0 170.4 637.8 178.0 C 635.7 185.6 632.9 193.1 629.5 202.3 C 626.2 211.2 622.6 221.8 620.0 232.0 C 617.6 241.6 616.0 250.2 618.2 254.4 C 620.2 258.2 625.2 257.6 627.8 252.8 C 630.4 247.8 631.8 238.8 632.8 229.6 C 633.6 221.8 633.7 214.8 633.9 208.2 C 634.3 198.3 634.8 188.5 636.2 179.9 C 637.7 171.2 640.1 164.0 642.5 156.6 C 645.0 149.1 647.8 142.2 650.8 134.9 C 653.8 127.6 656.4 120.0 660.4 112.7 C 664.4 105.5 668.8 97.0 674.7 91.3 C 680.7 85.6 688.6 79.3 696.1 78.5 C 703.6 77.7 713.9 81.8 719.8 86.5 C 725.7 91.1 729.7 99.0 731.5 106.5 C 733.2 114.0 732.0 123.1 730.3 131.4 C 728.7 139.7 725.4 148.9 721.6 156.4 C 717.8 163.8 714.0 171.8 707.4 176.0 C 700.8 180.1 686.9 184.0 681.9 181.3 C 676.9 178.6 674.5 165.2 677.4 159.9 C 680.2 154.6 691.0 151.6 699.0 149.6 C 707.0 147.7 716.9 149.0 725.3 148.2 C 733.8 147.4 741.8 146.3 749.8 144.7 C 757.7 143.1 765.3 141.1 772.9 138.6 C 780.5 136.0 788.0 133.1 795.4 129.5 C 802.9 125.9 811.5 122.5 817.6 117.0 C 823.8 111.5 830.9 103.6 832.3 96.4 C 833.7 89.2 831.2 77.0 826.0 74.0 C 820.8 71.1 807.8 75.1 800.9 78.8 C 794.0 82.5 788.4 89.2 784.6 96.0 C 780.8 102.9 779.1 111.5 778.2 119.9 C 777.2 128.4 777.4 138.3 778.7 146.8 C 780.0 155.3 781.6 164.9 786.2 170.9 C 790.7 176.9 798.5 181.2 806.0 182.7 C 813.5 184.2 823.6 182.7 831.2 180.1 C 838.8 177.5 845.7 172.4 851.7 166.8 C 857.8 161.3 862.9 154.0 867.6 147.0 C 872.3 140.0 876.2 131.9 879.9 124.7 C 883.6 117.5 886.7 110.9 889.7 103.6 C 892.7 96.3 895.7 89.4 897.7 81.0 C 899.6 72.6 904.2 57.9 901.3 53.2 C 898.3 48.5 882.7 48.8 880.0 52.8 C 877.3 56.8 880.6 71.4 884.8 77.0 C 889.0 82.7 897.6 84.7 905.5 86.8 C 913.3 88.8 924.9 87.1 932.2 89.3 C 939.5 91.5 948.0 94.1 949.3 100.1 C 950.5 106.2 943.2 117.6 939.7 125.6 C 936.2 133.7 930.1 140.2 928.1 148.2 C 926.1 156.1 924.9 167.8 927.7 173.5 C 930.6 179.3 938.8 183.8 945.4 182.5 C 952.0 181.3 961.5 172.2 967.4 166.1 C 973.3 160.0 976.8 153.0 980.6 146.0 C 984.4 139.0 986.5 131.6 990.1 124.1 C 993.6 116.6 996.9 108.1 1001.7 101.2 C 1006.6 94.3 1012.3 86.4 1019.1 82.6 C 1025.9 78.8 1035.6 77.6 1042.7 78.5 C 1049.8 79.4 1062.7 88.1 1061.6 88.1 C 1060.5 88.1 1044.1 78.2 1036.1 78.3 C 1028.2 78.5 1020.1 84.0 1013.9 89.1 C 1007.6 94.1 1002.9 101.5 998.6 108.5 C 994.3 115.5 990.5 123.2 988.0 131.1 C 985.4 139.0 982.3 148.2 983.1 156.1 C 983.9 164.0 987.4 173.8 992.9 178.6 C 998.4 183.4 1008.4 186.1 1015.9 185.0 C 1023.4 183.8 1031.9 177.4 1037.8 171.7 C 1043.8 166.0 1047.8 157.9 1051.6 150.8 C 1055.4 143.8 1058.1 136.8 1060.6 129.2 C 1063.2 121.6 1065.4 113.4 1067.0 105.3 C 1068.5 97.2 1070.2 81.4 1070.0 80.7 C 1069.7 80.1 1067.5 92.8 1065.5 101.4 C 1063.4 110.0 1059.7 123.6 1057.7 132.6 C 1055.8 141.5 1053.3 147.1 1053.7 154.9 C 1054.2 162.6 1055.8 174.3 1060.5 179.0 C 1065.2 183.7 1074.2 184.4 1081.9 183.3 C 1089.5 182.2 1098.8 176.3 1106.4 172.3 C 1114.1 168.3 1120.7 163.2 1127.8 159.3 C 1134.9 155.3 1141.5 151.1 1149.0 148.6 C 1156.6 146.2 1164.9 144.5 1173.0 144.5");
        standbySvgAnim.crossings = Array.from(document.querySelectorAll("#standbySnaperaSvg .crossing-grp")).map((el) => ({
          el,
          su: parseFloat(el.dataset.su),
          so: parseFloat(el.dataset.so)
        }));
      }
      const svg = path.ownerSVGElement;
      const rect = svg ? svg.getBoundingClientRect() : null;
      let xLeft = -1400;
      let xRight = 2744;
      if (rect && rect.width > 10) {
        const pxPerUnit = rect.width / 1344;
        const leftUnits = Math.ceil(Math.max(40, Math.max(0, rect.left) / pxPerUnit + 60));
        const rightPx = Math.max(0, window.innerWidth - rect.right);
        const rightUnits = Math.ceil(Math.max(40, rightPx / pxPerUnit + 60));
        xLeft = -leftUnits;
        xRight = 1344 + rightUnits;
      }
      const fullD = `M ${xLeft.toFixed(1)} 157.0 L -40.0 157.0 ${standbySvgAnim.baseBody} C 1398.0 151.4 1412.0 151.0 1430.0 151.0 L ${xRight.toFixed(1)} 151.0`;
      path.setAttribute("d", fullD);

      const extraLeft = Math.max(0, -40 - xLeft);
      standbySvgAnim.totalLen = path.getTotalLength();
      standbySvgAnim.lLeft = extraLeft + standbySvgAnim.baseLeftLead;
      standbySvgAnim.lWord = standbySvgAnim.baseWordLen;
      path.style.strokeDasharray = `${standbySvgAnim.lWord} ${standbySvgAnim.totalLen + 400}`;
    }

    function startStandbySvgAnim() {
      const path = document.getElementById("snaperaStandbyPath");
      if (!path) return;
      syncStandbySvgBounds();
      if (!standbySvgAnim.resizeBound) {
        standbySvgAnim.resizeBound = true;
        window.addEventListener("resize", () => {
          if (state.mode === "kiosk" && state.screen === "welcome") {
            syncStandbySvgBounds();
          }
        });
      }
      stopStandbySvgAnim();
      standbySvgAnim.lastTs = null;
      standbySvgAnim.lastPhase = -1;

      const DURATION = 20400;
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

      const frame = (ts) => {
        if (state.mode !== "kiosk" || state.screen !== "welcome" || !state.admin.animatedLogo || state.admin.customLogoUrl) {
          standbySvgAnim.rafId = null;
          return;
        }
        if (standbySvgAnim.lastTs === null) standbySvgAnim.lastTs = ts;
        const dt = Math.min(100, ts - standbySvgAnim.lastTs);
        standbySvgAnim.lastTs = ts;
        standbySvgAnim.elapsed = (standbySvgAnim.elapsed + dt) % DURATION;

        const t = standbySvgAnim.elapsed;
        const { totalLen, lLeft, lWord, crossings } = standbySvgAnim;
        let offset = lWord;
        let phase = 0;

        let pathOpacity = 1;
        const padEdge = 48;
        if (t < 500) {
          offset = lWord + padEdge; phase = 0; pathOpacity = 0;
        } else if (t < 5300) {
          const rawP = (t - 500) / 4800;
          const p = ease(rawP);
          offset = (lWord + padEdge) - (lWord + padEdge + lLeft) * p;
          phase = 1;
          pathOpacity = rawP < 0.04 ? (rawP / 0.04) : 1;
        } else if (t < 15300) {
          offset = -lLeft; phase = 2; pathOpacity = 1;
        } else if (t < 19800) {
          const rawP = (t - 15300) / 4500;
          const p = ease(rawP);
          offset = -lLeft - (totalLen + padEdge - lLeft) * p;
          phase = 3;
          pathOpacity = rawP > 0.93 ? Math.max(0, (1 - rawP) / 0.07) : 1;
        } else {
          offset = -totalLen - padEdge; phase = 4; pathOpacity = 0;
        }
        path.style.opacity = pathOpacity.toFixed(3);

        if (phase !== standbySvgAnim.lastPhase) {
          const wrapEl = document.getElementById("standbyAnimatedSvgWrap");
          if (wrapEl) wrapEl.classList.toggle("is-logo-centered", phase === 2);
          if (phase === 1) playLogoWhoosh("in");
          else if (phase === 2) playTone(783.99, 0.35, "sine", 0.035);
          else if (phase === 3) playLogoWhoosh("out");
          standbySvgAnim.lastPhase = phase;
        }

        path.style.strokeDashoffset = `${offset}`;
        const wStart = -offset - lLeft;
        const wEnd = wStart + lWord;
        for (let i = 0; i < crossings.length; i++) {
          const c = crossings[i];
          const m = Math.min(c.su - wStart, wEnd - c.su, c.so - wStart, wEnd - c.so);
          const op = m <= 8 ? 0 : (m >= 38 ? 1 : (m - 8) / 30);
          c.el.style.opacity = op.toFixed(3);
        }
        standbySvgAnim.rafId = requestAnimationFrame(frame);
      };
      standbySvgAnim.rafId = requestAnimationFrame(frame);
    }

    function stopStandbySvgAnim() {
      if (standbySvgAnim.rafId) {
        cancelAnimationFrame(standbySvgAnim.rafId);
        standbySvgAnim.rafId = null;
      }
      const wrapEl = document.getElementById("standbyAnimatedSvgWrap");
      if (wrapEl) wrapEl.classList.remove("is-logo-centered");
    }

    /* ================================================================
       4. REAL BINARY GIF89a ENCODER (PURE JS — REAL .GIF FILE!)
       ================================================================ */
    function encodeGif89a(canvases, delayCs = 65) {
      if (!canvases || !canvases.length) return null;
      const w = canvases[0].width;
      const h = canvases[0].height;
      const bytes = [];

      const pushStr = (str) => { for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i)); };
      const pushU16 = (v) => { bytes.push(v & 0xff, (v >> 8) & 0xff); };

      // Extract raw RGBA pixels for every frame
      const framesRGBA = canvases.map(cvs => {
        const ctx = cvs.getContext("2d", { willReadFrequently: true });
        return ctx.getImageData(0, 0, w, h).data;
      });

      // Build an adaptive 256-color Global Color Table using Median-Cut quantization
      // across all frames so skin tones, gradients, and frame colors stay true-to-life!
      const buildAdaptivePalette = () => {
        const samples = [];
        const totalPixels = w * h * framesRGBA.length;
        const step = Math.max(1, Math.floor(totalPixels / 36000));
        for (let f = 0; f < framesRGBA.length; f++) {
          const d = framesRGBA[f];
          for (let p = 0; p < w * h; p += step) {
            const idx = p * 4;
            samples.push((d[idx] << 16) | (d[idx + 1] << 8) | d[idx + 2]);
          }
        }

        const makeBox = (arr) => {
          let rMin = 255, rMax = 0, gMin = 255, gMax = 0, bMin = 255, bMax = 0;
          for (let i = 0; i < arr.length; i++) {
            const c = arr[i];
            const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255;
            if (r < rMin) rMin = r; if (r > rMax) rMax = r;
            if (g < gMin) gMin = g; if (g > gMax) gMax = g;
            if (b < bMin) bMin = b; if (b > bMax) bMax = b;
          }
          const rSpan = (rMax - rMin) * 1.0;
          const gSpan = (gMax - gMin) * 1.35; // Perceptual weight for green/skin accuracy
          const bSpan = (bMax - bMin) * 0.9;
          const maxSpan = Math.max(rSpan, gSpan, bSpan);
          const channel = maxSpan === gSpan ? 1 : (maxSpan === rSpan ? 0 : 2);
          return { arr, maxSpan, channel, score: maxSpan * Math.sqrt(arr.length) };
        };

        const boxes = [makeBox(samples)];
        // Reserve 2 slots for pure black (#000000) and pure white (#ffffff) for crisp text/borders
        const targetColors = 254;
        while (boxes.length < targetColors) {
          let bestIdx = -1, bestScore = 0;
          for (let i = 0; i < boxes.length; i++) {
            if (boxes[i].arr.length > 1 && boxes[i].maxSpan > 0 && boxes[i].score > bestScore) {
              bestScore = boxes[i].score;
              bestIdx = i;
            }
          }
          if (bestIdx === -1) break;
          const box = boxes.splice(bestIdx, 1)[0];
          const ch = box.channel;
          const shift = ch === 0 ? 16 : (ch === 1 ? 8 : 0);
          box.arr.sort((a, b) => ((a >> shift) & 255) - ((b >> shift) & 255));
          const mid = box.arr.length >> 1;
          boxes.push(makeBox(box.arr.slice(0, mid)));
          boxes.push(makeBox(box.arr.slice(mid)));
        }

        const pal = new Uint8Array(256 * 3);
        // Slot 0 = pure black, Slot 1 = pure white
        pal[0] = 0; pal[1] = 0; pal[2] = 0;
        pal[3] = 255; pal[4] = 255; pal[5] = 255;
        let idx = 2;
        for (let i = 0; i < boxes.length && idx < 256; i++) {
          const arr = boxes[i].arr;
          let rSum = 0, gSum = 0, bSum = 0;
          for (let j = 0; j < arr.length; j++) {
            const c = arr[j];
            rSum += (c >> 16) & 255;
            gSum += (c >> 8) & 255;
            bSum += c & 255;
          }
          const n = Math.max(1, arr.length);
          pal[idx * 3] = Math.round(rSum / n);
          pal[idx * 3 + 1] = Math.round(gSum / n);
          pal[idx * 3 + 2] = Math.round(bSum / n);
          idx++;
        }
        return { pal, count: idx };
      };

      const { pal: palette, count: palCount } = buildAdaptivePalette();

      // Fast 15-bit RGB lookup cache (32x32x32) with perceptual nearest-color matching
      const lut = new Int16Array(32768);
      lut.fill(-1);
      const findNearestColor = (r, g, b) => {
        const cr = r < 0 ? 0 : (r > 255 ? 255 : r);
        const cg = g < 0 ? 0 : (g > 255 ? 255 : g);
        const cb = b < 0 ? 0 : (b > 255 ? 255 : b);
        const key = ((cr >> 3) << 10) | ((cg >> 3) << 5) | (cb >> 3);
        const cached = lut[key];
        if (cached !== -1) return cached;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < palCount; i++) {
          const pi = i * 3;
          const dr = cr - palette[pi];
          const dg = cg - palette[pi + 1];
          const db = cb - palette[pi + 2];
          // Perceptual weighted Euclidean distance (preserves natural skin & pastel tones)
          const dist = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
            if (dist === 0) break;
          }
        }
        lut[key] = best;
        return best;
      };

      // Header + Logical Screen Descriptor
      pushStr("GIF89a");
      pushU16(w); pushU16(h);
      bytes.push(0xf7, 0x00, 0x00); // GCT flag=1, color res=7, sort=0, size=7 (256 colors)
      for (let i = 0; i < palette.length; i++) bytes.push(palette[i]);

      // NETSCAPE2.0 Infinite Loop Extension
      bytes.push(0x21, 0xff, 0x0b);
      pushStr("NETSCAPE2.0");
      bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

      // LZW encoder for 8-bit indexed pixel array
      const writeLZW = (indices) => {
        const minCodeSize = 8;
        bytes.push(minCodeSize);
        const clearCode = 256;
        const eoiCode = 257;
        let codeSize = 9;
        let nextCode = 258;
        let dict = new Map();

        const sub = [];
        let bitBuf = 0, bitCnt = 0;
        const emit = (code) => {
          bitBuf |= (code << bitCnt);
          bitCnt += codeSize;
          while (bitCnt >= 8) {
            sub.push(bitBuf & 0xff);
            bitBuf >>= 8;
            bitCnt -= 8;
            if (sub.length === 255) {
              bytes.push(255);
              for (let i = 0; i < 255; i++) bytes.push(sub[i]);
              sub.length = 0;
            }
          }
        };

        emit(clearCode);
        let prefix = indices[0];
        for (let i = 1; i < indices.length; i++) {
          const k = indices[i];
          const key = (prefix << 8) | k;
          const found = dict.get(key);
          if (found !== undefined) {
            prefix = found;
          } else {
            emit(prefix);
            if (nextCode < 4096) {
              dict.set(key, nextCode++);
              if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
            } else {
              emit(clearCode);
              dict = new Map();
              codeSize = 9;
              nextCode = 258;
            }
            prefix = k;
          }
        }
        emit(prefix);
        emit(eoiCode);
        if (bitCnt > 0) sub.push(bitBuf & 0xff);
        if (sub.length > 0) {
          bytes.push(sub.length);
          for (let i = 0; i < sub.length; i++) bytes.push(sub[i]);
        }
        bytes.push(0x00); // Block terminator
      };

      // Encode each canvas frame with Floyd-Steinberg error-diffusion dithering
      const errR = new Float32Array(w * h);
      const errG = new Float32Array(w * h);
      const errB = new Float32Array(w * h);
      const ditherStrength = 0.78;

      for (const imgData of framesRGBA) {
        for (let p = 0, i = 0; p < w * h; p++, i += 4) {
          errR[p] = imgData[i];
          errG[p] = imgData[i + 1];
          errB[p] = imgData[i + 2];
        }
        const indices = new Uint8Array(w * h);
        for (let y = 0; y < h; y++) {
          const row = y * w;
          for (let x = 0; x < w; x++) {
            const p = row + x;
            const oldR = errR[p], oldG = errG[p], oldB = errB[p];
            const ci = findNearestColor(Math.round(oldR), Math.round(oldG), Math.round(oldB));
            indices[p] = ci;
            const newR = palette[ci * 3], newG = palette[ci * 3 + 1], newB = palette[ci * 3 + 2];
            const dr = (oldR - newR) * ditherStrength;
            const dg = (oldG - newG) * ditherStrength;
            const db = (oldB - newB) * ditherStrength;
            if (x + 1 < w) {
              const p1 = p + 1;
              errR[p1] += dr * (7 / 16); errG[p1] += dg * (7 / 16); errB[p1] += db * (7 / 16);
            }
            if (y + 1 < h) {
              const nextRow = row + w;
              if (x > 0) {
                const p2 = nextRow + x - 1;
                errR[p2] += dr * (3 / 16); errG[p2] += dg * (3 / 16); errB[p2] += db * (3 / 16);
              }
              const p3 = nextRow + x;
              errR[p3] += dr * (5 / 16); errG[p3] += dg * (5 / 16); errB[p3] += db * (5 / 16);
              if (x + 1 < w) {
                const p4 = nextRow + x + 1;
                errR[p4] += dr * (1 / 16); errG[p4] += dg * (1 / 16); errB[p4] += db * (1 / 16);
              }
            }
          }
        }
        // Graphic Control Extension
        bytes.push(0x21, 0xf9, 0x04, 0x04);
        pushU16(delayCs);
        bytes.push(0x00, 0x00);
        // Image Descriptor
        bytes.push(0x2c);
        pushU16(0); pushU16(0); pushU16(w); pushU16(h);
        bytes.push(0x00);
        writeLZW(indices);
      }

      bytes.push(0x3b); // GIF Trailer
      return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
    }

    function blobToDataUrl(blob) {
      return new Promise((resolve) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.readAsDataURL(blob);
      });
    }

    function dataUrlToBlob(dataUrl) {
      const parts = String(dataUrl || "").split(",");
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/data:([^;]+);base64/i);
      const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
      const binary = atob(parts[1]);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    }

    function resolveDownloadFilename(src, baseName, fallbackExt) {
      const cleanBase = String(baseName || "snapera-file").replace(/\.(png|jpe?g|gif|webp)$/i, "");
      if (typeof src === "string") {
        if (src.startsWith("data:image/gif")) return `${cleanBase}.gif`;
        if (src.startsWith("data:image/png")) return `${cleanBase}.png`;
        if (src.startsWith("data:image/jpeg") || src.startsWith("data:image/jpg")) return `${cleanBase}.jpg`;
        if (src.startsWith("data:image/webp")) return `${cleanBase}.webp`;
        if (/\.gif(\?|$)/i.test(src)) return `${cleanBase}.gif`;
        if (/\.png(\?|$)/i.test(src)) return `${cleanBase}.png`;
        if (/\.jpe?g(\?|$)/i.test(src)) return `${cleanBase}.jpg`;
      }
      return `${cleanBase}.${fallbackExt || "jpg"}`;
    }

    async function triggerRealDownload(blobOrUrl, filename) {
      if (!blobOrUrl) return false;
      const a = document.createElement("a");
      let objUrl = null;
      try {
        if (blobOrUrl instanceof Blob) {
          objUrl = URL.createObjectURL(blobOrUrl);
          a.href = objUrl;
        } else if (typeof blobOrUrl === "string" && blobOrUrl.startsWith("data:")) {
          const blob = dataUrlToBlob(blobOrUrl);
          if (blob) {
            objUrl = URL.createObjectURL(blob);
            a.href = objUrl;
          } else {
            a.href = blobOrUrl;
          }
        } else if (typeof blobOrUrl === "string" && /^https?:\/\//i.test(blobOrUrl)) {
          try {
            const resp = await fetch(blobOrUrl, { mode: "cors" });
            if (resp.ok) {
              const blob = await resp.blob();
              objUrl = URL.createObjectURL(blob);
              a.href = objUrl;
            } else {
              window.open(blobOrUrl, "_blank", "noopener");
              return true;
            }
          } catch (_) {
            window.open(blobOrUrl, "_blank", "noopener");
            return true;
          }
        } else {
          a.href = blobOrUrl;
        }
        a.download = filename || "snapera-download";
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (objUrl) setTimeout(() => URL.revokeObjectURL(objUrl), 10000);
        return true;
      } catch (err) {
        console.error("triggerRealDownload error:", err);
        return false;
      }
    }

    /* ================================================================
       5. HELPERS & TOAST
       ================================================================ */
    function formatRp(num) {
      return "Rp " + Math.max(0, Math.round(num)).toLocaleString("id-ID");
    }

    function getActiveLayouts() {
      const active = LAYOUTS.filter(l => isLayoutEnabled(l));
      return active.length ? active : [LAYOUTS[0]];
    }

    function getCurrentLayout() {
      const found = LAYOUTS.find(l => l.id === state.selectedLayoutId);
      if (found && isLayoutEnabled(found)) return found;
      return getActiveLayouts()[0];
    }

    function getRequiredShotCount() {
      const layout = getCurrentLayout();
      if (layout.isTwin) return 3;
      return layout.slots.length;
    }

    function showToast(msg, type = "info") {
      if (window.__snaperaAuthSession?.role === "booth" && window.__snaperaBoothLocked === true) {
        return;
      }
      const container = document.getElementById("toastContainer");
      const el = document.createElement("div");
      const colors = {
        info: "bg-[#12121a] text-white",
        success: "bg-emerald-600 text-white",
        warn: "bg-amber-500 text-zinc-950",
        error: "bg-rose-600 text-white"
      };
      el.className = `px-4 py-2.5 rounded-full text-xs font-extrabold shadow-xl ${colors[type] || colors.info} animate-[springEnter_0.22s_ease]`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }

    function loadImageObj(src) {
      return new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    function openModal(id) { const el = document.getElementById(id); if (el) el.classList.remove("hidden"); }
    function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.add("hidden"); }

    /* ================================================================
       6. MODE SWITCHING (KIOSK <-> FULL ADMIN SUITE)
       ================================================================ */
    function switchAppMode(targetMode) {
      clearAllTimers();
      closeVirtualKeyboard();
      state.mode = targetMode;

      const kioskEl = document.getElementById("kioskAppWrapper");
      const adminEl = document.getElementById("adminAppWrapper");

      if (targetMode === "admin") {
        stopStandbySvgAnim();
        stopWebcam();
        kioskEl.classList.add("hidden");
        document.body.classList.remove("is-welcome-korean", "is-welcome-cobalt", "is-welcome-chrome");
        if (typeof window.__snaperaApplyWelcomeTheme === "function") window.__snaperaApplyWelcomeTheme();
        adminEl.classList.remove("hidden");
        adminEl.classList.add("flex");
        const isBoothRole = window.__snaperaAuthSession?.role === "booth";
        setAdminPage(isBoothRole ? "settings" : "dashboard");
        if (isBoothRole) setSettingDeviceTab("general");
        if (window.__snaperaSyncMobileHeaderHeight) window.__snaperaSyncMobileHeaderHeight();
      } else {
        adminEl.classList.add("hidden");
        adminEl.classList.remove("flex");
        kioskEl.classList.remove("hidden");
        applyBrandingToUI();
        setScreen("welcome", { postSession: false });
      }
    }

    function applyBrandingToUI() {
      const root = document.documentElement;
      root.style.setProperty("--brand-primary", state.admin.primaryColor);
      root.style.setProperty("--brand-secondary", state.admin.secondaryColor);
      root.style.setProperty("--brand-btn", state.admin.buttonColor);
      root.style.setProperty("--brand-border", state.admin.borderColor);

      const rawBName = state.admin.brandName || "Snapera";
      const bName = rawBName === "snapera" ? "Snapera" : rawBName;
      document.getElementById("standbyBrandWordmark").textContent = bName;
      document.getElementById("headerBrandTitle").textContent = bName;
      document.getElementById("adminSidebarBrand").textContent = bName;
      document.getElementById("btnStartText").textContent = state.admin.startBtnText || "Mulai";
      const kStartTxt = document.getElementById("btnStartTextKorean");
      if (kStartTxt) kStartTxt.textContent = (state.admin.startBtnText || "MULAI").toUpperCase();
      if (typeof window.__snaperaApplyWelcomeTheme === "function") window.__snaperaApplyWelcomeTheme();

      // Logo mode: Custom Uploaded Logo > Animated Silky SVG > Static Wordmark
      const logoImg = document.getElementById("standbyLogoImg");
      const svgWrap = document.getElementById("standbyAnimatedSvgWrap");
      const wordmark = document.getElementById("standbyBrandWordmark");

      if (state.admin.customLogoUrl) {
        logoImg.src = state.admin.customLogoUrl;
        logoImg.classList.remove("hidden");
        svgWrap.classList.add("hidden");
        wordmark.classList.add("hidden");
        stopStandbySvgAnim();
      } else if (state.admin.animatedLogo && bName.toLowerCase() === "snapera") {
        logoImg.classList.add("hidden");
        svgWrap.classList.remove("hidden");
        wordmark.classList.add("hidden");
        if (state.mode === "kiosk" && state.screen === "welcome") startStandbySvgAnim();
      } else {
        logoImg.classList.add("hidden");
        svgWrap.classList.add("hidden");
        wordmark.classList.remove("hidden");
        stopStandbySvgAnim();
      }

      // Custom Background vs Living Grainy Aura
      const aura = document.querySelector(".aura-backdrop");
      if (state.admin.customBgUrl) {
        aura.style.backgroundImage = `url(${state.admin.customBgUrl})`;
        aura.style.backgroundSize = "cover";
        aura.style.backgroundPosition = "center";
        aura.style.animation = "none";
      } else {
        aura.style.backgroundImage = "";
        aura.style.backgroundSize = "";
        aura.style.backgroundPosition = "";
        aura.style.animation = "";
      }

      const posMap = {
        "top-left": "items-start justify-start",
        "top-center": "items-start justify-center",
        "top-right": "items-start justify-end",
        "center-left": "items-center justify-start",
        "center": "items-center justify-center",
        "center-right": "items-center justify-end",
        "bottom-left": "items-end justify-start",
        "bottom-center": "items-end justify-center",
        "bottom-right": "items-end justify-end"
      };
      const zone = document.getElementById("startButtonZone");
      zone.className = `absolute inset-0 p-4 sm:p-8 flex pointer-events-none z-20 ${posMap[state.admin.startBtnPos] || posMap["bottom-center"]}`;
    }

    /* ================================================================
       7. KIOSK STATE MACHINE & WATCHDOG TIMER
       ================================================================ */
    function clearAllTimers() {
      if (state.timer.interval) { clearInterval(state.timer.interval); state.timer.interval = null; }
      if (state.timer.standbyTick) { clearInterval(state.timer.standbyTick); state.timer.standbyTick = null; }
      if (state.review.printInterval) { clearInterval(state.review.printInterval); state.review.printInterval = null; }
      cancelCaptureCountdown();
    }

    function setPureStandbyVisual(pure) {
      state.isPureStandby = pure;
      const notice = document.getElementById("standbyNoticePill");
      const sub = document.getElementById("welcomeSubtagline");
      const headerBrand = document.getElementById("headerBrand");
      const soundBtn = document.getElementById("btnToggleSound");

      headerBrand.classList.add("opacity-0", "pointer-events-none");
      if (pure) {
        notice.classList.add("standby-hidden");
        sub.classList.add("standby-hidden");
        soundBtn.classList.add("opacity-0", "pointer-events-none");
      } else {
        notice.classList.remove("standby-hidden");
        sub.classList.remove("standby-hidden");
        soundBtn.classList.remove("opacity-0", "pointer-events-none");
      }
    }

    function startWatchdogTimer(seconds, onExpire) {
      if (state.timer.interval) clearInterval(state.timer.interval);
      state.timer.remaining = seconds;
      const pill = document.getElementById("timerPill");
      const text = document.getElementById("timerText");
      const layoutBadge = document.getElementById("layoutTimerHighlight");
      const layoutVal = document.getElementById("layoutTimerValue");
      pill.classList.remove("hidden", "timer-warn", "timer-danger");
      pill.classList.add("flex", "timer-active-glow");

      const updateDisplay = () => {
        const m = Math.floor(state.timer.remaining / 60);
        const s = state.timer.remaining % 60;
        const formatted = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
        text.textContent = formatted;
        if (layoutVal) layoutVal.textContent = formatted;

        const targets = layoutBadge ? [pill, layoutBadge] : [pill];
        targets.forEach(el => {
          el.classList.remove("timer-active-glow", "timer-warn", "timer-danger");
          if (state.timer.remaining <= 10) el.classList.add("timer-danger");
          else if (state.timer.remaining <= 30) el.classList.add("timer-warn");
          else el.classList.add("timer-active-glow");
        });
      };

      updateDisplay();
      state.timer.interval = setInterval(() => {
        state.timer.remaining--;
        updateDisplay();
        if (state.timer.remaining <= 0) {
          clearInterval(state.timer.interval);
          state.timer.interval = null;
          onExpire();
        }
      }, 1000);
    }

    function setScreen(target, opts = {}) {
      clearAllTimers();
      closeVirtualKeyboard();
      if (state.screen === "capture" && target !== "capture") stopWebcam();
      if (state.screen === "welcome" && target !== "welcome") stopStandbySvgAnim();
      state.screen = target;

      document.querySelectorAll(".screen-view").forEach(s => s.classList.remove("active"));
      const activeEl = document.getElementById(`screen-${target}`);
      if (activeEl) activeEl.classList.add("active");

      const btnBack = document.getElementById("btnGlobalBack");
      const stepper = document.getElementById("progressStepper");
      const mobileBadge = document.getElementById("mobileStepBadge");
      const timerPill = document.getElementById("timerPill");
      const adminLock = document.getElementById("btnAdminLock");
      const headerBrand = document.getElementById("headerBrand");
      const soundBtn = document.getElementById("btnToggleSound");

      if (target === "welcome") {
        btnBack.classList.add("hidden");
        stepper.classList.add("hidden");
        stepper.classList.remove("md:flex");
        mobileBadge.classList.add("hidden");
        mobileBadge.classList.remove("flex");
        timerPill.classList.add("hidden");
        timerPill.classList.remove("flex");
        adminLock.classList.remove("hidden");

        if (opts.postSession) {
          setPureStandbyVisual(false);
          let left = state.admin.standbyTime;
          document.getElementById("standbyCountdownLabel").textContent = `Terima kasih! Layar masuk mode standby kosong dalam ${left} detik...`;
          state.timer.standbyTick = setInterval(() => {
            left--;
            if (left > 0) {
              document.getElementById("standbyCountdownLabel").textContent = `Terima kasih! Layar masuk mode standby kosong dalam ${left} detik...`;
            } else {
              clearInterval(state.timer.standbyTick);
              state.timer.standbyTick = null;
              setPureStandbyVisual(true);
            }
          }, 1000);
        } else {
          setPureStandbyVisual(true);
        }
        applyBrandingToUI();
      } else {
        document.body.classList.remove("is-welcome-korean", "is-welcome-cobalt", "is-welcome-chrome");
        headerBrand.classList.remove("opacity-0", "pointer-events-none");
        soundBtn.classList.remove("opacity-0", "pointer-events-none");
        adminLock.classList.add("hidden");
        stepper.classList.add("hidden", "md:flex");
        mobileBadge.classList.remove("hidden");
        mobileBadge.classList.add("flex", "md:hidden");
        if (target === "paywall" || target === "layout" || target === "editor") {
          btnBack.classList.remove("hidden");
        } else {
          btnBack.classList.add("hidden");
        }
      }

      const order = ["paywall", "layout", "capture", "editor", "review"];
      const labels = ["Bayar", "Layout", "Foto", "Edit", "Cetak"];
      const idx = order.indexOf(target);
      if (idx >= 0) {
        document.getElementById("mobileStepText").textContent = `Langkah ${idx + 1}/5 • ${labels[idx]}`;
      }
      document.querySelectorAll(".step-pill").forEach((el, i) => {
        el.className = "step-pill text-xs font-bold px-3 py-1 rounded-full transition whitespace-nowrap";
        if (i === idx) el.classList.add("bg-[#12121a]", "text-white", "shadow-sm");
        else if (i < idx) el.classList.add("text-emerald-700", "bg-emerald-100/70");
        else el.classList.add("text-zinc-400");
      });

      if (target === "paywall") {
        showPaywallSub("method");
        updatePaywallSummary();
        startWatchdogTimer(state.admin.paymentTime, () => {
          showToast("Waktu pembayaran habis, kembali ke layar awal.", "warn");
          resetAndGoWelcome(false);
        });
      } else if (target === "layout") {
        renderLayoutPicker();
        startWatchdogTimer(state.admin.frameTime, () => {
          showToast("Melanjutkan otomatis dengan layout terpilih.", "info");
          setScreen("capture");
        });
      } else if (target === "capture") {
        initCaptureScreen();
        startWatchdogTimer(state.admin.photoTimer, () => {
          showToast("Waktu sesi foto habis.", "warn");
          if (state.capturedPhotos.some(Boolean)) {
            prepareDefaultEditorStateAndGo(state.admin.flowMode === "express" ? "review" : "editor");
          } else {
            resetAndGoWelcome(false);
          }
        });
      } else if (target === "editor") {
        initEditorScreen();
        startWatchdogTimer(state.admin.editorTimer, () => {
          showToast("Waktu editing selesai — melanjutkan ke Review & Cetak!", "info");
          setScreen("review");
        });
      } else if (target === "review") {
        initReviewScreen();
        startWatchdogTimer(state.admin.endScreenTime, () => {
          showToast("Sesi selesai. Data foto telah dihapus otomatis.", "info");
          resetAndGoWelcome(true);
        });
      }
    }

    function resetAndGoWelcome(postSession = true) {
      stopWebcam();
      if (state.review.gifObjectUrl) {
        URL.revokeObjectURL(state.review.gifObjectUrl);
        state.review.gifObjectUrl = null;
      }
      state.payment.printQty = 1;
      state.payment.voucherCode = null;
      state.payment.discountAmount = 0;
      state.payment.paid = false;
      state.capturedPhotos = [];
      state.editor.overlays = [];
      state.editor.filterId = "none";
      state.editor.bgId = "frameDefault";
      state.editor.selectedOverlayId = null;
      state.editor.selectedType = "slot";
      state.editor.selectedSlotIdx = 0;
      setScreen("welcome", { postSession });
    }

    /* ================================================================
       8. PAYWALL, VOUCHER & PROCEDURAL QRIS
       ================================================================ */
    function calcTotalPrice() {
      const base = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
      return Math.max(0, base - state.payment.discountAmount);
    }

    function updatePaywallSummary() {
      document.getElementById("printQtyDisplay").textContent = state.payment.printQty;
      document.getElementById("paywallPriceHint").textContent =
        `Harga dasar ${formatRp(state.payment.basePrice)} • Tambahan +${formatRp(state.payment.extraPrintPrice)} / lembar`;
      const total = calcTotalPrice();
      document.getElementById("paywallTotalPrice").textContent = formatRp(total);
      document.getElementById("qrisAmountDisplay").textContent = formatRp(total);

      const note = document.getElementById("paywallDiscountNote");
      if (state.payment.voucherCode && state.payment.discountAmount > 0) {
        note.textContent = `Voucher ${state.payment.voucherCode}: -${formatRp(state.payment.discountAmount)}`;
        note.classList.remove("hidden");
      } else {
        note.classList.add("hidden");
      }
    }

    function showPaywallSub(sub) {
      document.getElementById("paywallMethodView").classList.toggle("hidden", sub !== "method");
      document.getElementById("paywallQrisView").classList.toggle("hidden", sub !== "qris");
      document.getElementById("paywallTicketView").classList.toggle("hidden", sub !== "ticket");
      if (sub === "qris") {
        drawProceduralQR("qrisCanvas", "QRIS-SNAPERA-" + calcTotalPrice() + "-" + Date.now());
      }
    }

    function drawRealQR(canvasId, text) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const size = canvas.width;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);

      if (typeof window.qrcode === "function" && text) {
        try {
          const qr = window.qrcode(0, "M");
          qr.addData(String(text));
          qr.make();
          const count = qr.getModuleCount();
          const quiet = 4; // ISO standard 4-module quiet zone for instant mobile scanning
          const totalModules = count + quiet * 2;
          const scale = Math.max(1, Math.floor(size / totalModules));
          const drawSize = totalModules * scale;
          const offset = Math.floor((size - drawSize) / 2);

          ctx.fillStyle = "#111118";
          for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
              if (qr.isDark(r, c)) {
                ctx.fillRect(offset + (c + quiet) * scale, offset + (r + quiet) * scale, scale, scale);
              }
            }
          }
          return;
        } catch (err) {
          console.warn("QR render error:", err);
        }
      }

      ctx.fillStyle = "#111118";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("QR Offline", size / 2, size / 2);
    }

    function drawProceduralQR(canvasId, seedStr) {
      drawRealQR(canvasId, seedStr);
    }

    function completePayment(label, methodName = "QRIS", opts = {}) {
      playSuccessChime();
      const sess = window.__snaperaAuthSession;
      const isAdminSess = sess?.role === "admin" || Boolean(opts.isAdminTest);
      const isAdminTest = Boolean(opts.isAdminTest);
      state.payment.paid = true;
      state.payment.methodUsed = methodName;
      state.payment.isAdminTest = isAdminSess;
      const amt = calcTotalPrice();
      if (!isAdminTest) {
        state.admin.totalRevenue += amt;
        state.admin.totalTx += 1;
      }
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const dateIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const activeBoothLabel = isAdminSess ? "Akun Admin" : (sess?.label || state.admin.boothName || "Booth 1");
      state.admin.transactions.unshift({
        id: (isAdminTest ? "ADM-" : "SNP-") + (8942 + state.admin.transactions.length),
        date: dateIso,
        time: timeStr,
        createdAt: now.getTime(),
        booth: activeBoothLabel,
        method: methodName,
        qty: state.payment.printQty,
        amount: isAdminTest ? 0 : amt,
        status: isAdminTest ? "UJI COBA" : (amt === 0 ? "REDEEMED" : "PAID")
      });
      savePersistentState();
      showToast(label, "success");
      setScreen("layout");
    }

    /* ================================================================
       9. LAYOUT PICKER (ONLY ENABLED TEMPLATES)
       ================================================================ */
    function renderLayoutPicker() {
      const activeList = getActiveLayouts();
      if (!activeList.some(l => l.id === state.selectedLayoutId)) {
        state.selectedLayoutId = activeList[0].id;
        state.selectedCategory = activeList[0].category;
      }
      const CATEGORY_ORDER = ["Trendy Tema", "Editorial Minimal", "Film & Cinema", "Tiket & Sosial", "Strip Klasik"];
      const PRIORITY_FRAME_IDS = [
        // Trendy Tema best picks first
        "tr_scallop_best3", "tr_cream_dots3", "tr_chrome_liquid2", "tr_pearl_heart3",
        "tr_mspaint3", "tr_digicam_cat3", "tr_ruby_polka_circle3", "tr_circle_pop3",
        "tr_blob_num4", "tr_doodle_eyes3", "tr_queen_hearts2",
        // Editorial Minimal
        "ed_grid_terracotta3", "ed_orange_side3", "ed_magazine_cover2", "ed_wedding_post2", "ed_moments2", "ed_collage4",
        // Film & Cinema
        "film_grid_double6",
        // Tiket & Sosial
        "tkt_lace_oval3", "tkt_train3", "tkt_menes_be4", "tkt_snack_pack3", "tkt_hello_receipt2",
        // Strip Klasik
        "cl_stamp_clip3"
      ];
      const priorityRank = (id) => {
        const idx = PRIORITY_FRAME_IDS.indexOf(id);
        return idx === -1 ? 999 : idx;
      };
      const sortBestFirst = (arr) => [...arr].sort((a, b) => priorityRank(a.id) - priorityRank(b.id));

      const categories = [...new Set(activeList.map(l => l.category))].sort((a, b) => {
        const ia = CATEGORY_ORDER.indexOf(a);
        const ib = CATEGORY_ORDER.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      if (!categories.includes(state.selectedCategory)) state.selectedCategory = categories[0];

      const catEl = document.getElementById("layoutCategoryList");
      catEl.innerHTML = "";
      categories.forEach(cat => {
        const isActive = state.selectedCategory === cat;
        const btn = document.createElement("button");
        btn.className = `p-3.5 rounded-2xl text-left flex items-center justify-between transition ${
          isActive ? "bg-[#12121a] text-white shadow-md" : "bg-white/75 hover:bg-white text-zinc-800 border border-white"
        }`;
        btn.innerHTML = `
          <div>
            <div class="font-display font-bold text-sm">${cat}</div>
          </div>
          ${isActive ? '<span class="w-5 h-5 rounded-full bg-emerald-400 text-zinc-950 flex items-center justify-center text-[11px] font-black">✓</span>' : ''}
        `;
        btn.addEventListener("click", () => {
          playTone(440, 0.05);
          state.selectedCategory = cat;
          const first = sortBestFirst(activeList.filter(l => l.category === cat))[0];
          if (first) state.selectedLayoutId = first.id;
          renderLayoutPicker();
        });
        catEl.appendChild(btn);
      });

      const filtered = sortBestFirst(activeList.filter(l => l.category === state.selectedCategory));
      const gridEl = document.getElementById("layoutGridList");
      gridEl.innerHTML = "";
      document.getElementById("activeCategorySubtitle").textContent = state.selectedCategory;

      filtered.forEach(layout => {
        const isSel = state.selectedLayoutId === layout.id;
        const card = document.createElement("button");
        card.className = `p-3 rounded-2xl border-2 flex flex-col items-center gap-2 transition ${
          isSel ? "border-[#12121a] bg-white shadow-lg scale-[1.01]" : "border-transparent bg-white/70 hover:bg-white"
        }`;
        const miniCanvas = document.createElement("canvas");
        miniCanvas.width = 150;
        miniCanvas.height = 400;
        miniCanvas.className = "h-44 w-auto rounded-none shadow-sm ring-1 ring-black/10 bg-white";
        drawLayoutSchematic(miniCanvas, layout);

        const label = document.createElement("div");
        label.className = "text-center";
        label.innerHTML = `<div class="font-display font-bold text-xs text-zinc-900">${layout.name}</div><div class="text-[10px] text-zinc-500">${layout.isTwin ? "3 Pose Ganda" : layout.slots.length + " Pose"}</div>`;

        card.appendChild(miniCanvas);
        card.appendChild(label);
        card.addEventListener("click", () => {
          playTone(520, 0.05);
          state.selectedLayoutId = layout.id;
          renderLayoutPicker();
        });
        gridEl.appendChild(card);
      });

      const current = getCurrentLayout();
      document.getElementById("layoutSlotCountBadge").textContent = `${getRequiredShotCount()} Pose`;
      document.getElementById("layoutPreviewMeta").innerHTML = `
        <div class="font-display font-extrabold text-base text-zinc-900">${current.name}</div>
        <div class="text-xs text-zinc-500 font-medium">${current.desc}</div>
      `;
      drawLayoutSchematic(document.getElementById("layoutPreviewCanvas"), current);
    }

    function clipSlotShape(ctx, slot, sx = 1, sy = 1) {
      const x = slot.x * sx, y = slot.y * sy, w = slot.w * sx, h = slot.h * sy;
      ctx.beginPath();
      if (slot.shape === "circle") {
        const rad = Math.min(w, h) / 2;
        ctx.arc(x + w / 2, y + h / 2, rad, 0, Math.PI * 2);
      } else if (slot.shape === "scallop") {
        const cx = x + w / 2, cy = y + h / 2;
        const baseR = Math.min(w, h) * 0.455;
        const amp = Math.min(w, h) * 0.045;
        const lobes = 16;
        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const r = baseR + amp * Math.cos(lobes * a);
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      } else if (slot.shape === "clover") {
        const cx = x + w / 2, cy = y + h / 2;
        const s = Math.min(w, h) * 0.5;
        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          // Plump 4-leaf clover silhouette rotated 45 deg
          const r = s * (0.76 + 0.22 * Math.cos(4 * (a - Math.PI / 4)));
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      } else if (slot.shape === "wavyrect") {
        // Wavy scalloped rectangular perimeter
        const pad = 7 * Math.min(sx, sy);
        const rx = x + pad, ry = y + pad, rw = w - pad * 2, rh = h - pad * 2;
        const amp = 6.5 * Math.min(sx, sy);
        const waveLen = 22 * Math.min(sx, sy);
        const pts = [];
        const addEdge = (x0, y0, x1, y1, nx, ny) => {
          const dist = Math.hypot(x1 - x0, y1 - y0);
          const nWaves = Math.max(4, Math.round(dist / waveLen));
          const steps = nWaves * 10;
          for (let i = 0; i < steps; i++) {
            const t = i / steps;
            const wave = Math.sin(t * nWaves * Math.PI * 2) * amp;
            pts.push([x0 + (x1 - x0) * t + nx * wave, y0 + (y1 - y0) * t + ny * wave]);
          }
        };
        addEdge(rx, ry, rx + rw, ry, 0, -1);
        addEdge(rx + rw, ry, rx + rw, ry + rh, 1, 0);
        addEdge(rx + rw, ry + rh, rx, ry + rh, 0, 1);
        addEdge(rx, ry + rh, rx, ry, -1, 0);
        pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      } else if (slot.shape === "archTop") {
        const rad = w / 2;
        ctx.moveTo(x, y + h);
        ctx.lineTo(x, y + rad);
        ctx.arc(x + rad, y + rad, rad, Math.PI, 0, false);
        ctx.lineTo(x + w, y + h);
      } else if (slot.shape === "archBottom") {
        const rad = w / 2;
        ctx.moveTo(x, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + h - rad);
        ctx.arc(x + rad, y + h - rad, rad, 0, Math.PI, false);
      } else if (slot.shape === "heart") {
        const topCurveHeight = h * 0.3;
        ctx.moveTo(x + w / 2, y + h * 0.92);
        ctx.bezierCurveTo(x + w * 0.04, y + h * 0.62, x, y + topCurveHeight, x + w * 0.25, y + h * 0.08);
        ctx.bezierCurveTo(x + w * 0.42, y - h * 0.02, x + w / 2, y + h * 0.16, x + w / 2, y + h * 0.26);
        ctx.bezierCurveTo(x + w / 2, y + h * 0.16, x + w * 0.58, y - h * 0.02, x + w * 0.75, y + h * 0.08);
        ctx.bezierCurveTo(x + w, y + topCurveHeight, x + w * 0.96, y + h * 0.62, x + w / 2, y + h * 0.92);
      } else if (slot.shape === "sharp") {
        ctx.rect(x, y, w, h);
      } else {
        const r = (slot.r !== undefined ? slot.r : 12) * Math.min(sx, sy);
        if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
        else ctx.rect(x, y, w, h);
      }
      ctx.closePath();
    }

    function drawStarPolygon(ctx, cx, cy, spikes, outerR, innerR) {
      let rot = -Math.PI / 2;
      const step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerR);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
        rot += step;
        ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
        rot += step;
      }
      ctx.closePath();
    }

    function drawCloudShape(ctx, cx, cy, s) {
      ctx.beginPath();
      ctx.arc(cx - s * 0.65, cy + s * 0.12, s * 0.42, 0, Math.PI * 2);
      ctx.arc(cx - s * 0.15, cy - s * 0.15, s * 0.54, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.45, cy - s * 0.05, s * 0.46, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.85, cy + s * 0.18, s * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawSmiley(ctx, cx, cy, r) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "#fde047";
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, r * 0.1);
      ctx.strokeStyle = "#18181b";
      ctx.stroke();
      ctx.fillStyle = "#18181b";
      ctx.beginPath();
      ctx.arc(cx - r * 0.32, cy - r * 0.16, r * 0.11, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.32, cy - r * 0.16, r * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.06, r * 0.44, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    function drawThemeBackdrop(ctx, layout, w, h) {
      const sx = w / layout.canvasW;
      const sy = h / layout.canvasH;
      const t = layout.themeId || "cl_classic";

                  // ---- BATCH 5: 12 New Reference Templates Backdrops ----
      if (t === "tr_chrome_liquid2") {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#f5f4f0");
        bg.addColorStop(0.5, "#eceae6");
        bg.addColorStop(1, "#f3f2ee");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        // Subtle paper crease sheen
        ctx.strokeStyle = "rgba(180,175,168,0.22)";
        ctx.lineWidth = 2 * sx;
        ctx.beginPath(); ctx.moveTo(0, 210 * sy); ctx.lineTo(w, 340 * sy); ctx.moveTo(0, 620 * sy); ctx.lineTo(w, 510 * sy); ctx.stroke();
        // Metallic lilac-chrome rings behind slots
        const drawChromeRing = (cx, cy, rx, ry) => {
          const cg = ctx.createLinearGradient((cx - rx) * sx, (cy - ry) * sy, (cx + rx) * sx, (cy + ry) * sy);
          cg.addColorStop(0, "#e9d5ff");
          cg.addColorStop(0.28, "#7e22ce");
          cg.addColorStop(0.52, "#f8fafc");
          cg.addColorStop(0.75, "#3b0764");
          cg.addColorStop(1, "#c4b5fd");
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.ellipse(cx * sx, cy * sy, (rx + 22) * sx, (ry + 24) * sy, 0.14, 0, Math.PI * 2); ctx.fill();
        };
        drawChromeRing(180, 203, 134, 140);
        drawChromeRing(180, 713, 134, 140);
        // Floating chrome droplets
        [[46, 520, 14],[312, 468, 18]].forEach(([dx, dy, dr]) => {
          const dg = ctx.createRadialGradient((dx - 4) * sx, (dy - 4) * sy, 2 * sx, dx * sx, dy * sy, dr * sx);
          dg.addColorStop(0, "#ffffff");
          dg.addColorStop(0.4, "#d8b4fe");
          dg.addColorStop(0.85, "#4c1d95");
          dg.addColorStop(1, "#e9d5ff");
          ctx.fillStyle = dg;
          ctx.beginPath(); ctx.ellipse(dx * sx, dy * sy, dr * sx, (dr * 1.18) * sy, -0.3, 0, Math.PI * 2); ctx.fill();
        });
        return;
      }

      if (t === "ed_grid_terracotta3" || t === "film_grid_double6") {
        ctx.fillStyle = "#faf7f2";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(154, 78, 42, 0.25)";
        ctx.lineWidth = 1 * sx;
        const step = 20 * sx;
        for (let x = 0; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 0; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        if (t === "ed_grid_terracotta3") {
          // Left rust sprocket edge
          ctx.fillStyle = "#9a3412";
          for (let y = 14; y < 950; y += 20) ctx.fillRect(6 * sx, y * sy, 9 * sx, 9 * sy);
        } else {
          // Two dark rust 35mm film strips
          ctx.fillStyle = "#b45309";
          ctx.fillRect(42 * sx, 38 * sy, 240 * sx, 404 * sy);
          ctx.fillStyle = "#7c2d12";
          ctx.fillRect(42 * sx, 452 * sy, 240 * sx, 404 * sy);
        }
        return;
      }

      if (t === "tr_lace_heart4") {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#7f1d1d");
        bg.addColorStop(1, "#4c0519");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        // Subtle floral lace dots along side edges
        ctx.fillStyle = "rgba(255,255,255,0.14)";
        for (let y = 18; y < 950; y += 28) {
          ctx.beginPath(); ctx.arc(14 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(346 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
        }
        // White doily scallop ring behind each heart
        layout.slots.forEach(s => {
          ctx.fillStyle = "#fff5f7";
          ctx.beginPath();
          ctx.arc((s.x + s.w / 2) * sx, (s.y + s.h / 2) * sy, (s.w * 0.52) * sx, 0, Math.PI * 2);
          ctx.fill();
        });
        return;
      }

      if (t === "tkt_lace_oval3") {
        ctx.fillStyle = "#6e0f1c";
        ctx.fillRect(0, 0, w, h);
        // White ticket middle sheet with lace dots
        ctx.fillStyle = "#faf3f0";
        ctx.beginPath(); ctx.roundRect(22 * sx, 84 * sy, 316 * sx, 822 * sy, 12 * sx); ctx.fill();
        ctx.fillStyle = "#6e0f1c";
        for (let x = 26; x <= 334; x += 14) {
          ctx.beginPath(); ctx.arc(x * sx, 84 * sy, 4 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x * sx, 906 * sy, 4 * sx, 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(22 * sx, 796 * sy, 12 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(338 * sx, 796 * sy, 12 * sx, 0, Math.PI * 2); ctx.fill();
        return;
      }

      if (t === "tr_pearl_heart3") {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#701a3a");
        bg.addColorStop(0.5, "#be6b8c");
        bg.addColorStop(1, "#4a0f26");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        // Soft pearl sparkles
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        [[36, 120],[320, 190],[42, 410],[318, 490],[48, 690],[312, 740]].forEach(([sx0, sy0]) => {
          ctx.beginPath(); ctx.arc(sx0 * sx, sy0 * sy, 3.5 * sx, 0, Math.PI * 2); ctx.fill();
        });
        return;
      }

      if (t === "tkt_snack_pack3") {
        ctx.fillStyle = "#f9f8f3";
        ctx.fillRect(0, 0, w, h);
        // Retro blue star-stripe border
        ctx.strokeStyle = "#0284c7";
        ctx.lineWidth = 14 * sx;
        ctx.strokeRect(7 * sx, 7 * sy, (360 - 14) * sx, (960 - 14) * sy);
        ctx.fillStyle = "#ffffff";
        for (let x = 18; x < 344; x += 22) {
          ctx.beginPath(); ctx.arc(x * sx, 7 * sy, 2.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x * sx, 953 * sy, 2.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        // Jagged starburst rings behind circular slots
        const ringCols = ["#0284c7", "#db2777", "#0284c7"];
        layout.slots.forEach((s, i) => {
          const cx = (s.x + s.w / 2) * sx, cy = (s.y + s.h / 2) * sy;
          ctx.fillStyle = ringCols[i % ringCols.length];
          ctx.beginPath();
          const spikes = 36;
          for (let k = 0; k < spikes * 2; k++) {
            const rad = (k % 2 === 0 ? 126 : 114) * sx;
            const ang = (k * Math.PI) / spikes;
            if (k === 0) ctx.moveTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
            else ctx.lineTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
          }
          ctx.closePath(); ctx.fill();
        });
        return;
      }

      if (t === "tr_gallery_frames3" || t === "tr_baroque_gold3") {
        ctx.fillStyle = "#f7f5f0";
        ctx.fillRect(0, 0, w, h);
        // Vertical subtle striped wallpaper
        ctx.fillStyle = "rgba(210, 204, 194, 0.28)";
        for (let x = 0; x < w; x += 28 * sx) ctx.fillRect(x, 0, 12 * sx, h);
        return;
      }

      if (t === "tr_collage_kitchen3" || t === "tr_collage_pop3") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        if (t === "tr_collage_kitchen3") {
          // Top green enamel plate rim
          ctx.fillStyle = "#2f5d41";
          ctx.beginPath(); ctx.arc(180 * sx, 192 * sy, 134 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#d1fae5"; ctx.lineWidth = 6 * sx; ctx.stroke();
          // Middle hot-pink heart frame handle + rim
          ctx.fillStyle = "#ec4899";
          ctx.beginPath(); ctx.roundRect(10 * sx, 504 * sy, 90 * sx, 30 * sy, 14 * sx); ctx.fill();
          // Bottom golden ramen bowl rim
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(180 * sx, 730 * sy, 134 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 4 * sx; ctx.stroke();
        } else {
          // Top watermelon rind arc
          ctx.fillStyle = "#16a34a";
          ctx.beginPath(); ctx.arc(180 * sx, 192 * sy, 136 * sx, 0, Math.PI, false); ctx.fill();
          ctx.fillStyle = "#f43f5e";
          ctx.beginPath(); ctx.arc(180 * sx, 192 * sy, 124 * sx, 0, Math.PI, false); ctx.fill();
          // Middle strawberry plush body
          ctx.fillStyle = "#ef4444";
          ctx.beginPath(); ctx.roundRect(40 * sx, 336 * sy, 280 * sx, 266 * sy, 96 * sx); ctx.fill();
          // Strawberry green leaf crown
          ctx.fillStyle = "#22c55e";
          ctx.beginPath(); ctx.ellipse(180 * sx, 336 * sy, 68 * sx, 18 * sx, 0, 0, Math.PI * 2); ctx.fill();
          // Bottom golden noodle border
          ctx.fillStyle = "#facc15";
          ctx.beginPath(); ctx.roundRect(30 * sx, 602 * sy, 300 * sx, 288 * sy, 24 * sx); ctx.fill();
        }
        return;
      }

      if (t === "tr_doodle_eyes3") {
        ctx.fillStyle = "#f8f6ef";
        ctx.fillRect(0, 0, w, h);
        // Dashed graph grid
        ctx.strokeStyle = "rgba(24,24,27,0.2)";
        ctx.setLineDash([4 * sx, 4 * sx]);
        ctx.lineWidth = 1 * sx;
        for (let x = 0; x < w; x += 24 * sx) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 0; y < h; y += 24 * sy) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        ctx.setLineDash([]);
        return;
      }

// ---- BATCH 4: 16 New Reference Templates ----
      if (t === "ed_orange_side3") {
        ctx.fillStyle = "#e03e1a";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "ed_magazine_cover2") {
        ctx.fillStyle = "#f4f2ef";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "ed_wedding_post2") {
        ctx.fillStyle = "#f6f3ec";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tr_mspaint3") {
        ctx.fillStyle = "#dfdfdf";
        ctx.fillRect(0, 0, w, h);
        // Classic Win95 Title Bar
        const tbGrad = ctx.createLinearGradient(0, 0, w, 0);
        tbGrad.addColorStop(0, "#0a246a");
        tbGrad.addColorStop(1, "#5c88c4");
        ctx.fillStyle = tbGrad;
        ctx.fillRect(4 * sx, 4 * sy, w - 8 * sx, 30 * sy);
        // Menu bar
        ctx.fillStyle = "#ececec";
        ctx.fillRect(4 * sx, 34 * sy, w - 8 * sx, 26 * sy);
        // Left vertical tool palette
        ctx.fillStyle = "#dcdcdc";
        ctx.fillRect(4 * sx, 62 * sy, 44 * sx, 796 * sy);
        ctx.strokeStyle = "#808080";
        ctx.lineWidth = 1.2 * sx;
        ctx.strokeRect(4 * sx, 62 * sy, 44 * sx, 796 * sy);
        for (let i = 0; i < 14; i++) {
          const by = (72 + i * 44) * sy;
          ctx.fillStyle = i % 3 === 1 ? "#efefef" : "#d4d0c8";
          ctx.fillRect(10 * sx, by, 32 * sx, 32 * sy);
          ctx.strokeStyle = "#ffffff";
          ctx.beginPath(); ctx.moveTo(10 * sx, by + 32 * sy); ctx.lineTo(10 * sx, by); ctx.lineTo(42 * sx, by); ctx.stroke();
          ctx.strokeStyle = "#6e6e6e";
          ctx.beginPath(); ctx.moveTo(42 * sx, by); ctx.lineTo(42 * sx, by + 32 * sy); ctx.lineTo(10 * sx, by + 32 * sy); ctx.stroke();
        }
        // Bottom transparent checkerboard strip
        const ck = 12 * sx;
        for (let y = 846 * sy; y < 892 * sy; y += ck) {
          for (let x = 56 * sx; x < 336 * sx; x += ck) {
            const dark = (Math.floor(x / ck) + Math.floor(y / ck)) % 2 === 0;
            ctx.fillStyle = dark ? "#d8d8d8" : "#ffffff";
            ctx.fillRect(x, y, ck, ck);
          }
        }
        // Bottom color swatch bar
        const swatches = ["#000000","#7f7f7f","#880015","#ed1c24","#ff7f27","#fff200","#22b14c","#00a2e8","#3f48cc","#a349a4","#ffffff","#c3c3c3","#b97a57","#ffaec9","#ffc90e","#efe4b0","#b5e61d","#99d9ea","#7092be","#c8bfe7"];
        for (let i = 0; i < swatches.length; i++) {
          const row = Math.floor(i / 10), col = i % 10;
          ctx.fillStyle = swatches[i];
          ctx.fillRect((56 + col * 24) * sx, (904 + row * 22) * sy, 20 * sx, 18 * sy);
          ctx.strokeStyle = "#7f7f7f";
          ctx.strokeRect((56 + col * 24) * sx, (904 + row * 22) * sy, 20 * sx, 18 * sy);
        }
        ctx.fillStyle = "#000000";
        ctx.fillRect(14 * sx, 908 * sy, 22 * sx, 22 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(22 * sx, 916 * sy, 22 * sx, 22 * sy);
        ctx.strokeStyle = "#404040";
        ctx.strokeRect(22 * sx, 916 * sy, 22 * sx, 22 * sy);
        return;
      }

      if (t === "tr_digicam_cat3") {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#5ea9e6");
        sky.addColorStop(0.62, "#9fd1f5");
        sky.addColorStop(0.63, "#4d7c3f");
        sky.addColorStop(1, "#2f5228");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);
        // Fluffy clouds
        ctx.fillStyle = "rgba(255,255,255,0.72)";
        [[70, 32, 34],[110, 26, 26],[280, 285, 36],[315, 290, 28],[55, 590, 30]].forEach(([cx, cy, cr]) => {
          ctx.beginPath(); ctx.arc(cx * sx, cy * sy, cr * sx, 0, Math.PI * 2); ctx.fill();
        });
        // 3 silver retro digicam bodies framing each slot
        const cams = [42, 330, 618];
        cams.forEach((cy, idx) => {
          const cg = ctx.createLinearGradient(16 * sx, cy * sy, 344 * sx, (cy + 224) * sy);
          cg.addColorStop(0, "#e5e7eb");
          cg.addColorStop(0.5, "#cbd5e1");
          cg.addColorStop(1, "#94a3b8");
          ctx.fillStyle = cg;
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 2.5 * sx;
          ctx.beginPath();
          ctx.roundRect(18 * sx, cy * sy, 324 * sx, 222 * sy, 22 * sx);
          ctx.fill(); ctx.stroke();
          // Right grip panel & control dial
          ctx.fillStyle = "#64748b";
          ctx.beginPath();
          ctx.roundRect(274 * sx, (cy + 14) * sy, 56 * sx, 194 * sy, 12 * sx);
          ctx.fill();
          // Dial circle
          ctx.fillStyle = "#e2e8f0";
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 2 * sx;
          ctx.beginPath(); ctx.arc(302 * sx, (cy + 116) * sy, 22 * sx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#94a3b8";
          ctx.beginPath(); ctx.arc(302 * sx, (cy + 116) * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
          // Tiny red REC / indicator dots
          ctx.fillStyle = idx === 1 ? "#ef4444" : "#22c55e";
          ctx.beginPath(); ctx.arc(302 * sx, (cy + 44) * sy, 5 * sx, 0, Math.PI * 2); ctx.fill();
          // Small buttons
          ctx.fillStyle = "#cbd5e1";
          ctx.beginPath(); ctx.arc(289 * sx, (cy + 174) * sy, 7 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(315 * sx, (cy + 174) * sy, 7 * sx, 0, Math.PI * 2); ctx.fill();
        });
        return;
      }

      if (t === "tr_blob_num4") {
        ctx.fillStyle = "#f9f8f4";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tr_circle_pop3") {
        const rg = ctx.createLinearGradient(0, 0, w, h);
        rg.addColorStop(0, "#ef4444");
        rg.addColorStop(1, "#b91c1c");
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
        // Diamond confetti accents
        ctx.fillStyle = "#fde68a";
        [[36, 118],[320, 165],[42, 390],[318, 430],[40, 660],[316, 700],[28, 860],[330, 880]].forEach(([dx, dy]) => {
          ctx.save(); ctx.translate(dx * sx, dy * sy); ctx.rotate(Math.PI / 4);
          ctx.fillRect(-5 * sx, -5 * sy, 10 * sx, 10 * sy); ctx.restore();
        });
        return;
      }

      if (t === "tr_cream_dots3") {
        ctx.fillStyle = "#faf6ee";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#991b1b";
        [[18, 52, 46],[344, 160, 52],[8, 360, 42],[352, 520, 54],[24, 700, 44],[332, 855, 58],[95, 938, 40]].forEach(([dx, dy, dr]) => {
          ctx.beginPath(); ctx.arc(dx * sx, dy * sy, dr * sx, 0, Math.PI * 2); ctx.fill();
        });
        return;
      }

      if (t === "tr_ruby_polka_circle3") {
        ctx.fillStyle = "#881326";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#f9f1e7";
        for (let row = 0; row < 32; row++) {
          for (let col = 0; col < 12; col++) {
            const ox = (row % 2 === 0 ? 12 : 28) + col * 32;
            const oy = 14 + row * 31;
            ctx.beginPath(); ctx.arc(ox * sx, oy * sy, 5.2 * sx, 0, Math.PI * 2); ctx.fill();
          }
        }
        return;
      }

      if (t === "cl_stamp_clip3") {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#9f1239");
        bg.addColorStop(0.5, "#be123c");
        bg.addColorStop(1, "#7f1d1d");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        // Subtle glitter specks
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        for (let i = 0; i < 160; i++) {
          const gx = ((i * 73) % 360) * sx;
          const gy = ((i * 137) % 960) * sy;
          ctx.fillRect(gx, gy, 2.2 * sx, 2.2 * sy);
        }
        // White perforated postage-stamp paper sheet
        ctx.fillStyle = "#fffdf9";
        ctx.fillRect(26 * sx, 118 * sy, 308 * sx, 804 * sy);
        // Scalloped stamp perforation circles around edge
        ctx.fillStyle = "#9f1239";
        for (let x = 28; x <= 334; x += 18) {
          ctx.beginPath(); ctx.arc(x * sx, 118 * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x * sx, 922 * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        for (let y = 128; y <= 916; y += 18) {
          ctx.beginPath(); ctx.arc(26 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(334 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        // Metallic silver binder clip at top
        const mcg = ctx.createLinearGradient(130 * sx, 58 * sy, 230 * sx, 134 * sy);
        mcg.addColorStop(0, "#f1f5f9");
        mcg.addColorStop(0.5, "#94a3b8");
        mcg.addColorStop(1, "#e2e8f0");
        ctx.fillStyle = mcg;
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2 * sx;
        ctx.beginPath(); ctx.arc(180 * sx, 76 * sy, 18 * sx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#9f1239";
        ctx.beginPath(); ctx.arc(180 * sx, 76 * sy, 7 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = mcg;
        ctx.beginPath(); ctx.roundRect(126 * sx, 94 * sy, 108 * sx, 38 * sy, 8 * sx); ctx.fill(); ctx.stroke();
        return;
      }

      if (t === "tkt_menes_be4") {
        ctx.fillStyle = "#1e2952";
        ctx.fillRect(0, 0, w, h);
        // Cream perforated ticket inner sheet
        ctx.fillStyle = "#f9f1e5";
        ctx.beginPath(); ctx.roundRect(18 * sx, 18 * sy, 324 * sx, 924 * sy, 8 * sx); ctx.fill();
        // Perforated notches left/right
        ctx.fillStyle = "#1e2952";
        for (let y = 30; y < 940; y += 22) {
          ctx.beginPath(); ctx.arc(18 * sx, y * sy, 4.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(342 * sx, y * sy, 4.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        // Inner red ticket border
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 2 * sx;
        ctx.strokeRect(28 * sx, 28 * sy, 304 * sx, 904 * sy);
        return;
      }

      if (t === "tkt_train3") {
        ctx.fillStyle = "#f8f4e8";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#6b1523";
        ctx.lineWidth = 4 * sx;
        ctx.beginPath(); ctx.roundRect(14 * sx, 14 * sy, 332 * sx, 932 * sy, 26 * sx); ctx.stroke();
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath(); ctx.roundRect(22 * sx, 22 * sy, 316 * sx, 916 * sy, 22 * sx); ctx.stroke();
        return;
      }

      if (t === "tr_queen_hearts2") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#e5e7eb";
        ctx.lineWidth = 2 * sx;
        ctx.strokeRect(10 * sx, 10 * sy, 340 * sx, 940 * sy);
        return;
      }

      if (t === "social_spotify_dark3") {
        ctx.fillStyle = "#141418";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_hello_receipt2") {
        ctx.fillStyle = "#f3f4ef";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tr_scallop_best3") {
        ctx.fillStyle = "#f9f6ef";
        ctx.fillRect(0, 0, w, h);
        // Hand-drawn thin scalloped black border
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 2 * sx;
        ctx.beginPath();
        for (let x = 22; x < 338; x += 24) {
          ctx.arc((x + 12) * sx, 24 * sy, 12 * sx, Math.PI, 0, false);
        }
        for (let y = 24; y < 936; y += 24) {
          ctx.arc(336 * sx, (y + 12) * sy, 12 * sx, -Math.PI / 2, Math.PI / 2, false);
        }
        for (let x = 338; x > 22; x -= 24) {
          ctx.arc((x - 12) * sx, 936 * sy, 12 * sx, 0, Math.PI, false);
        }
        for (let y = 936; y > 24; y -= 24) {
          ctx.arc(24 * sx, (y - 12) * sy, 12 * sx, Math.PI / 2, -Math.PI / 2, false);
        }
        ctx.stroke();
        return;
      }

if (t.startsWith("ed_")) {
        ctx.fillStyle = layout.darkMode ? "#0e0e12" : "#ffffff";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_blue_check") {
        const cell = 24 * sx;
        for (let y = 0; y < h; y += cell) {
          for (let x = 0; x < w; x += cell) {
            const ix = Math.floor(x / cell), iy = Math.floor(y / cell);
            ctx.fillStyle = ((ix + iy) % 2 === 0) ? "#2e368f" : "#ffffff";
            ctx.fillRect(x, y, cell + 1, cell + 1);
          }
        }
        return;
      }

      if (t === "th_bw_wave") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        const cols = 10, rows = 28;
        const cw = w / cols, ch = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if ((r + c) % 2 === 0) {
              const waveX = Math.sin(r * 0.55) * cw * 0.28;
              const waveY = Math.cos(c * 0.65) * ch * 0.18;
              ctx.fillStyle = "#111115";
              ctx.fillRect(c * cw + waveX, r * ch + waveY, cw + 1.5, ch + 1.5);
            }
          }
        }
        return;
      }

      if (t === "th_floral_scallop") {
        ctx.fillStyle = "#fffdf8";
        ctx.fillRect(0, 0, w, h);
        const petals = ["#f472b6", "#facc15", "#60a5fa", "#a78bfa", "#fb923c", "#4ade80"];
        const centers = ["#fef08a", "#ffffff", "#fde047"];
        // Deterministic cute daisy scatter
        for (let i = 0; i < 68; i++) {
          const fx = ((i * 73 + 19) % 340 + 10) * sx;
          const fy = ((i * 137 + 23) % 940 + 10) * sy;
          const fr = (10 + (i % 5) * 3) * sx;
          const col = petals[i % petals.length];
          ctx.fillStyle = col;
          for (let p = 0; p < 6; p++) {
            const a = (p / 6) * Math.PI * 2 + (i * 0.3);
            ctx.beginPath();
            ctx.arc(fx + Math.cos(a) * fr * 0.62, fy + Math.sin(a) * fr * 0.62, fr * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = centers[i % centers.length];
          ctx.beginPath();
          ctx.arc(fx, fy, fr * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }

      if (t === "th_midnight_sky") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#312e81");
        g.addColorStop(0.5, "#3b389c");
        g.addColorStop(1, "#272472");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_star_circle") {
        const cols = 7, rows = 19;
        const cw = w / cols, ch = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.fillStyle = ((r + c) % 2 === 0) ? "#fef08a" : "#c7d2fe";
            ctx.fillRect(c * cw, r * ch, cw + 1, ch + 1);
          }
        }
        return;
      }

      if (t === "th_purple_clover") {
        ctx.fillStyle = "#e9d5ff";
        ctx.fillRect(0, 0, w, h);
        // Organic lavender & deep plum blobs
        const blobs = [
          { x: 40, y: 80, rx: 120, ry: 90, col: "#7e22ce" },
          { x: 320, y: 240, rx: 110, ry: 130, col: "#581c87" },
          { x: 60, y: 470, rx: 130, ry: 115, col: "#a855f7" },
          { x: 310, y: 690, rx: 125, ry: 120, col: "#6b21a8" },
          { x: 90, y: 890, rx: 150, ry: 100, col: "#581c87" }
        ];
        blobs.forEach(b => {
          ctx.save();
          ctx.fillStyle = b.col;
          ctx.beginPath();
          ctx.ellipse(b.x * sx, b.y * sy, b.rx * sx, b.ry * sy, 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        return;
      }

      if (t === "cl_maroon3") {
        ctx.fillStyle = layout.customBg || "#6d0c19";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_maroon_heart") {
        ctx.fillStyle = "#f5efe6";
        ctx.fillRect(0, 0, w, h);
        const unit = 32 * sx;
        for (let x = 0; x < w; x += unit) {
          ctx.fillStyle = "#7f141d";
          ctx.fillRect(x + 4 * sx, 0, 12 * sx, h);
          ctx.fillStyle = "#334155";
          ctx.fillRect(x + 21 * sx, 0, 2.2 * sx, h);
        }
        return;
      }

      if (t === "film_sideband4") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 256 * sx, h);
        ctx.fillStyle = "#ebeae2";
        ctx.fillRect(256 * sx, 0, w - 256 * sx, h);
        return;
      }

      if (t === "film_portrait3" || t === "film_hello4" || t === "film_sprocket_check3" || t === "film_clapper3") {
        ctx.fillStyle = "#0a0a0d";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "film_kodak4") {
        ctx.fillStyle = "#1c1410";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_daily3") {
        ctx.fillStyle = "#f8f4eb";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#d92b2b";
        ctx.fillRect(14 * sx, 16 * sy, w - 28 * sx, h - 32 * sy);
        return;
      }

      if (t === "tkt_movie3") {
        ctx.fillStyle = "#0c0c0f";
        ctx.fillRect(0, 0, w, h);
        // Cream ticket card with scalloped side edges
        ctx.fillStyle = "#f8eedc";
        ctx.fillRect(20 * sx, 22 * sy, w - 40 * sx, h - 44 * sy);
        ctx.fillStyle = "#0c0c0f";
        for (let y = 34; y < 936; y += 22) {
          ctx.beginPath(); ctx.arc(20 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(340 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        return;
      }

      if (t === "tkt_airmail3") {
        ctx.fillStyle = "#fbfaf6";
        ctx.fillRect(0, 0, w, h);
        // Classic Par Avion diagonal red/blue border stripes
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.rect(24 * sx, 24 * sy, w - 48 * sx, h - 48 * sy);
        ctx.clip("evenodd");
        const step = 36 * sx;
        for (let d = -h; d < w + h; d += step) {
          const idx = Math.round(d / step);
          ctx.fillStyle = (idx % 2 === 0) ? "#b91c1c" : "#1e3a5f";
          ctx.beginPath();
          ctx.moveTo(d, 0);
          ctx.lineTo(d + step * 0.45, 0);
          ctx.lineTo(d + step * 0.45 - h * 0.4, h);
          ctx.lineTo(d - h * 0.4, h);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      if (t === "social_insta2") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "film_cute_sparkle3") {
        ctx.fillStyle = "#0a0a0d";
        ctx.fillRect(0, 0, w, h);
        // White backing cards behind each mixed-shape slot
        ctx.fillStyle = "#ffffff";
        const cards = [
          { x: 40, y: 30, w: 280, h: 248 },
          { x: 40, y: 292, w: 280, h: 260 },
          { x: 40, y: 564, w: 280, h: 248 }
        ];
        cards.forEach(c => {
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(c.x * sx, c.y * sy, c.w * sx, c.h * sy, 14 * sx);
          else ctx.rect(c.x * sx, c.y * sy, c.w * sx, c.h * sy);
          ctx.fill();
        });
        return;
      }

      if (t === "social_music3" || t === "ed_dark_date2") {
        ctx.fillStyle = "#09090c";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_receipt3" || t === "tkt_nutrition2") {
        ctx.fillStyle = "#f4f4f1";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "cl_navy_gold3") {
        ctx.fillStyle = "#16325b";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "news_story3") {
        ctx.fillStyle = "#f7f5f0";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "news_breaking4") {
        ctx.fillStyle = "#eceae3";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_kraft_cinema3") {
        ctx.fillStyle = "#efe0c6";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_blue_movie4") {
        ctx.fillStyle = "#1e4e8c";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#f8f3e8";
        ctx.fillRect(20 * sx, 20 * sy, w - 40 * sx, h - 40 * sy);
        // Scalloped royal-blue stamp notches down left & right edges
        ctx.fillStyle = "#1e4e8c";
        for (let y = 32; y < 940; y += 22) {
          ctx.beginPath(); ctx.arc(20 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(340 * sx, y * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();
        }
        return;
      }

      if (t === "th_diner_checker4") {
        ctx.fillStyle = "#fbf6ec";
        ctx.fillRect(0, 0, w, h);
        // Red & white diner checker strips at top and bottom
        const cell = 18 * sx;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < Math.ceil(w / cell); c++) {
            ctx.fillStyle = ((r + c) % 2 === 0) ? "#dc2626" : "#ffffff";
            ctx.fillRect(c * cell, r * cell, cell + 0.5, cell + 0.5);
            ctx.fillRect(c * cell, h - (2 - r) * cell, cell + 0.5, cell + 0.5);
          }
        }
        return;
      }

      if (t === "th_ocean_scrap4") {
        ctx.fillStyle = "#f4f6fa";
        ctx.fillRect(0, 0, w, h);
        // Cobalt blue scrapbook accent strips on edges
        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(0, 120 * sy, 12 * sx, 160 * sy);
        ctx.fillRect(w - 12 * sx, 520 * sy, 12 * sx, 180 * sy);
        return;
      }

      if (t === "film_retro_tv4") {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#b19679");
        g.addColorStop(0.5, "#9c8064");
        g.addColorStop(1, "#8c7054");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Draw 4 vintage CRT TV housings behind slots
        [72, 288, 504, 720].forEach(ty => {
          ctx.save();
          // Outer TV cabinet
          ctx.fillStyle = "#262320";
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(14 * sx, ty * sy, 332 * sx, 202 * sy, 12 * sx);
          else ctx.rect(14 * sx, ty * sy, 332 * sx, 202 * sy);
          ctx.fill();
          ctx.strokeStyle = "#443d36";
          ctx.lineWidth = 3 * sx;
          ctx.stroke();

          // Right speaker wood panel + grille + 2 rotary knobs
          ctx.fillStyle = "#3b3228";
          ctx.fillRect(272 * sx, (ty + 14) * sy, 62 * sx, 84 * sy);
          ctx.strokeStyle = "#1f1a15";
          ctx.lineWidth = 1.5 * sx;
          for (let gy = ty + 20; gy < ty + 94; gy += 6) {
            ctx.beginPath(); ctx.moveTo(276 * sx, gy * sy); ctx.lineTo(330 * sx, gy * sy); ctx.stroke();
          }
          // Silver control bezel
          ctx.fillStyle = "#c4beb5";
          ctx.fillRect(272 * sx, (ty + 106) * sy, 62 * sx, 82 * sy);
          // 2 tuning dials
          [ty + 128, ty + 164].forEach(ky => {
            ctx.fillStyle = "#1c1917";
            ctx.beginPath(); ctx.arc(308 * sx, ky * sy, 15 * sx, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 2 * sx; ctx.stroke();
            ctx.fillStyle = "#d6d3d1";
            ctx.fillRect(306 * sx, (ky - 8) * sy, 4 * sx, 16 * sy);
          });
          // Small buttons column
          ctx.fillStyle = "#292524";
          for (let by = ty + 114; by < ty + 180; by += 14) {
            ctx.beginPath(); ctx.arc(282 * sx, by * sy, 3.5 * sx, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        });
        return;
      }

      if (t === "th_blue_doodle3") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_wavy_white3") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_wavy_navy3") {
        ctx.fillStyle = "#222f78";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "tkt_red_stamp3") {
        ctx.fillStyle = "#b91c1c";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#f7ede0";
        ctx.fillRect(22 * sx, 28 * sy, w - 44 * sx, h - 56 * sy);
        // Postage stamp scalloped notches on all 4 sides
        ctx.fillStyle = "#b91c1c";
        for (let y = 28; y <= 932; y += 30) {
          ctx.beginPath(); ctx.arc(22 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(338 * sx, y * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
        }
        for (let x = 22; x <= 338; x += 32) {
          ctx.beginPath(); ctx.arc(x * sx, 28 * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x * sx, 932 * sy, 9 * sx, 0, Math.PI * 2); ctx.fill();
        }
        return;
      }

      if (t === "th_ruby_arch3") {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#7f0c1d");
        g.addColorStop(0.5, "#991225");
        g.addColorStop(1, "#660916");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Subtle ruby sparkle speckles
        ctx.fillStyle = "rgba(255,228,230,0.22)";
        for (let i = 0; i < 42; i++) {
          const px = ((i * 89 + 17) % 344 + 8) * sx;
          const py = ((i * 151 + 11) % 944 + 8) * sy;
          ctx.beginPath(); ctx.arc(px, py, (1.5 + (i % 3)) * sx, 0, Math.PI * 2); ctx.fill();
        }
        return;
      }

      if (t === "social_playlist_dark3") {
        ctx.fillStyle = "#ececef";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#4b4b4f";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(22 * sx, 84 * sy, 316 * sx, 826 * sy, 28 * sx);
        else ctx.rect(22 * sx, 84 * sy, 316 * sx, 826 * sy);
        ctx.fill();
        return;
      }

      if (t === "social_playlist_light3") {
        ctx.fillStyle = "#525257";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(22 * sx, 84 * sy, 316 * sx, 826 * sy, 28 * sx);
        else ctx.rect(22 * sx, 84 * sy, 316 * sx, 826 * sy);
        ctx.fill();
        return;
      }

      if (t === "ed_cobalt_grad3") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#f1f5f9");
        g.addColorStop(0.28, "#dbeafe");
        g.addColorStop(0.68, "#60a5fa");
        g.addColorStop(1, "#1d4ed8");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_kpop_scrap3") {
        ctx.fillStyle = "#111115";
        ctx.fillRect(0, 0, w, h);
        return;
      }

      if (t === "th_hangtag3") {
        ctx.fillStyle = "#1e40af";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#faf8f2";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(14 * sx, 14 * sy, w - 28 * sx, h - 28 * sy, 24 * sx);
        else ctx.rect(14 * sx, 14 * sy, w - 28 * sx, h - 28 * sy);
        ctx.fill();
        // Hangtag slot cutout at top
        ctx.fillStyle = "#1e40af";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(136 * sx, 38 * sy, 88 * sx, 18 * sy, 9 * sx);
        else ctx.rect(136 * sx, 38 * sy, 88 * sx, 18 * sy);
        ctx.fill();
        ctx.beginPath(); ctx.arc(180 * sx, 38 * sy, 10 * sx, 0, Math.PI * 2); ctx.fill();
        return;
      }

      if (t === "tk_boarding_air") {
        // Off-white boarding pass paper
        ctx.fillStyle = "#f4f3ef";
        ctx.fillRect(0, 0, w, h);
        // Burgundy top header band
        ctx.fillStyle = "#7c292f";
        ctx.fillRect(0, 0, w, 54 * sy);
        // Subtle separator line below boarding pass stub
        ctx.strokeStyle = "#d4d0c8";
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath();
        ctx.moveTo(0, 252 * sy);
        ctx.lineTo(w, 252 * sy);
        ctx.stroke();
        // Burgundy bottom destination footer bar
        ctx.fillStyle = "#7c292f";
        ctx.fillRect(0, 872 * sy, w, h - 872 * sy);
        return;
      }

      if (t === "tk_music_crimson") {
        // Deep charcoal to rich crimson vertical gradient
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, "#1a1416");
        grad.addColorStop(0.55, "#421512");
        grad.addColorStop(1, "#7d1f18");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Sleek dark translucent rounded inner card framing 3 photos + music player
        ctx.fillStyle = "rgba(15, 11, 13, 0.78)";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(24 * sx, 28 * sy, 312 * sx, 836 * sy, 26 * sx);
        else ctx.rect(24 * sx, 28 * sy, 312 * sx, 836 * sy);
        ctx.fill();
        ctx.stroke();
        return;
      }

      // Default classic strip
      ctx.fillStyle = layout.customBg || "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }

    function drawThemeForeground(ctx, layout, w, h, isCustomBgOverride = false) {
      const sx = w / layout.canvasW;
      const sy = h / layout.canvasH;
      const t = layout.themeId || "cl_classic";
      const ink = layout.darkMode ? "#ffffff" : (isCustomBgOverride ? "#18181b" : "#12121a");

      // Optional slot stroke (e.g. yellow rings on Y2K Star Circle, white outline on Purple Clover)
      layout.slots.forEach(slot => {
        if (slot.stroke) {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = slot.stroke;
          ctx.lineWidth = (slot.strokeW || 5) * sx;
          ctx.stroke();
          ctx.restore();
        }
      });

                  const brand = (typeof state !== "undefined" && state.admin && state.admin.brandName) ? (state.admin.brandName === "snapera" ? "Snapera" : state.admin.brandName) : "Snapera";
      const stampDate = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".");
            // ---- BATCH 5: 12 New Reference Templates Foregrounds ----
      if (t === "tr_chrome_liquid2") {
        const tg = ctx.createLinearGradient(80 * sx, 390 * sy, 280 * sx, 520 * sy);
        tg.addColorStop(0, "#f5d0fe");
        tg.addColorStop(0.5, "#6b21a8");
        tg.addColorStop(1, "#e9d5ff");
        ctx.fillStyle = tg;
        ctx.strokeStyle = "#3b0764";
        ctx.lineWidth = 3 * sx;
        ctx.textAlign = "center";
        ctx.font = `italic 900 ${54 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.strokeText("SNAP", w / 2, 444 * sy);
        ctx.fillText("SNAP", w / 2, 444 * sy);
        ctx.strokeText("BOX", w / 2, 510 * sy);
        ctx.fillText("BOX", w / 2, 510 * sy);
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${12 * sx}px monospace`;
        ctx.fillText(brand.toUpperCase() + " • " + stampDate, w / 2, 924 * sy);
        return;
      }

      if (t === "ed_grid_terracotta3") {
        ctx.fillStyle = "#9a3412";
        ctx.font = `900 ${20 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText(brand.toLowerCase(), 46 * sx, 48 * sy);
        // Orange borders around slots
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 3 * sx;
        layout.slots.forEach(s => ctx.strokeRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy));
        // Dashed tear line
        ctx.strokeStyle = "#7c2d12";
        ctx.setLineDash([7 * sx, 5 * sx]);
        ctx.beginPath(); ctx.moveTo(26 * sx, 794 * sy); ctx.lineTo(334 * sx, 794 * sy); ctx.stroke();
        ctx.setLineDash([]);
        // Terracotta barcode box
        ctx.fillStyle = "#c27849";
        ctx.beginPath(); ctx.roundRect(46 * sx, 814 * sy, 268 * sx, 114 * sy, 14 * sx); ctx.fill();
        ctx.fillStyle = "#7c2d12";
        for (let i = 0; i < 36; i++) {
          const bw = (i % 3 === 0 ? 4 : 2) * sx;
          ctx.fillRect((64 + i * 6.5) * sx, 830 * sy, bw, 58 * sy);
        }
        ctx.font = `900 ${18 * sx}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("★ ★ ★", w / 2, 914 * sy);
        return;
      }

      if (t === "film_grid_double6") {
        ctx.save();
        ctx.translate(314 * sx, 460 * sy);
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = "#7c2d12";
        ctx.font = `900 ${34 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toLowerCase(), 0, 0);
        ctx.restore();
        ctx.fillStyle = "#b45309";
        ctx.font = `800 ${18 * sx}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("★ ★ ★", 306 * sx, 180 * sy);
        ctx.fillText("★ ★", 306 * sx, 720 * sy);
        ctx.fillStyle = "#7c2d12";
        ctx.font = `700 ${10 * sx}px monospace`;
        ctx.fillText(stampDate, w / 2, 918 * sy);
        return;
      }

      if (t === "tr_lace_heart4") {
        layout.slots.forEach(s => {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 4 * sx;
          ctx.setLineDash([6 * sx, 4 * sx]);
          ctx.beginPath();
          ctx.arc((s.x + s.w / 2) * sx, (s.y + s.h / 2) * sy, (s.w * 0.5) * sx, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.fillStyle = "#fff1f2";
        ctx.font = `italic 800 ${26 * sx}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("Love & Hope", w / 2, 904 * sy);
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.fillText(brand.toUpperCase() + " • " + stampDate, w / 2, 932 * sy);
        return;
      }

      if (t === "tkt_lace_oval3") {
        ctx.fillStyle = "#fff5f5";
        ctx.font = `italic 900 ${34 * sx}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("Moments", w / 2, 56 * sy);
        ctx.strokeStyle = "#6e0f1c";
        ctx.lineWidth = 2.5 * sx;
        ctx.setLineDash([5 * sx, 4 * sx]);
        layout.slots.forEach(s => {
          ctx.beginPath();
          ctx.arc((s.x + s.w / 2) * sx, (s.y + s.h / 2) * sy, (s.w / 2 + 5) * sx, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        // Bottom barcode
        ctx.fillStyle = "#1f2937";
        for (let i = 0; i < 36; i++) {
          const bw = (i % 3 === 0 ? 3.5 : 1.5) * sx;
          ctx.fillRect((88 + i * 5.2) * sx, 816 * sy, bw, 48 * sy);
        }
        ctx.font = `700 ${10 * sx}px monospace`;
        ctx.fillText(brand.toUpperCase() + " STUDIO", w / 2, 886 * sy);
        return;
      }

      if (t === "tr_pearl_heart3") {
        // Draw crisp white pearls along each heart border!
        layout.slots.forEach(s => {
          const cx = (s.x + s.w / 2) * sx, cy = (s.y + s.h * 0.5) * sy;
          const numPearls = 28;
          for (let i = 0; i < numPearls; i++) {
            const tt = (i / numPearls) * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(tt), 3);
            const hy = -(13 * Math.cos(tt) - 5 * Math.cos(2 * tt) - 2 * Math.cos(3 * tt) - Math.cos(4 * tt));
            const px = cx + hx * (s.w * 0.031) * sx;
            const py = cy + hy * (s.h * 0.031) * sy;
            ctx.fillStyle = "#fff1f2";
            ctx.strokeStyle = "#f9a8d4";
            ctx.lineWidth = 1.2 * sx;
            ctx.beginPath(); ctx.arc(px, py, 5.2 * sx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        });
        ctx.fillStyle = "#fff1f2";
        ctx.font = `italic 700 ${32 * sx}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("Your Love", w / 2, 796 * sy);
        // Audio waveform
        for (let i = 0; i < 34; i++) {
          const bh = (6 + Math.abs(Math.sin(i * 0.7)) * 24) * sy;
          ctx.fillRect((54 + i * 7.6) * sx, 834 * sy - bh / 2, 3 * sx, bh);
        }
        ctx.font = `800 ${24 * sx}px sans-serif`;
        ctx.fillText("⏮     ⏸     ⏭", w / 2, 898 * sy);
        return;
      }

      if (t === "tkt_snack_pack3") {
        ctx.fillStyle = "#0284c7";
        ctx.strokeStyle = "#db2777";
        ctx.lineWidth = 3 * sx;
        ctx.textAlign = "center";
        ctx.font = `900 ${28 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.strokeText("EDISI SPESIAL", w / 2, 66 * sy);
        ctx.fillText("EDISI SPESIAL", w / 2, 66 * sy);
        ctx.fillStyle = "#db2777";
        ctx.font = `900 ${20 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText(brand.toUpperCase() + " SNACK BOX", w / 2, 98 * sy);
        ctx.fillStyle = "#0284c7";
        ctx.font = `800 ${11 * sx}px monospace`;
        ctx.fillText("TASTY • YUMMY • " + stampDate, w / 2, 122 * sy);
        ctx.fillStyle = "#db2777";
        ctx.font = `900 ${18 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("★ IMUT BERNUTRISI ★", w / 2, 924 * sy);
        return;
      }

      if (t === "tr_gallery_frames3") {
        ctx.fillStyle = "#9a5b32";
        ctx.font = `800 ${18 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase(), w / 2, 46 * sy);
        // Frame 1: Blue-slate striped frame
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 14 * sx;
        ctx.strokeRect(46 * sx, 80 * sy, 268 * sx, 220 * sy);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4 * sx;
        ctx.strokeRect(46 * sx, 80 * sy, 268 * sx, 220 * sy);
        // Frame 2: Scalloped red-pink frame
        ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 10 * sx;
        ctx.beginPath(); ctx.roundRect(62 * sx, 344 * sy, 236 * sx, 220 * sy, 36 * sx); ctx.stroke();
        // Frame 3: Cerulean museum frame
        ctx.strokeStyle = "#3b82f6"; ctx.lineWidth = 14 * sx;
        ctx.strokeRect(46 * sx, 608 * sy, 268 * sx, 224 * sy);
        ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 3 * sx;
        ctx.strokeRect(52 * sx, 614 * sy, 256 * sx, 212 * sy);
        ctx.fillStyle = "#9a5b32";
        ctx.font = `italic 700 ${26 * sx}px Georgia, serif`;
        ctx.fillText("Framing the Feeling", w / 2, 908 * sy);
        return;
      }

      if (t === "tr_baroque_gold3") {
        ctx.fillStyle = "#9a5b32";
        ctx.font = `800 ${18 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase(), w / 2, 46 * sy);
        // Top ornate gold oval
        ctx.strokeStyle = "#b48a2c"; ctx.lineWidth = 16 * sx;
        ctx.beginPath(); ctx.arc(180 * sx, 195 * sy, 122 * sx, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3 * sx; ctx.stroke();
        // Middle braided brown wood frame
        ctx.strokeStyle = "#713f12"; ctx.lineWidth = 16 * sx;
        ctx.beginPath(); ctx.roundRect(46 * sx, 356 * sy, 268 * sx, 214 * sy, 22 * sx); ctx.stroke();
        // Bottom dusty-blue ornate oval
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 16 * sx;
        ctx.beginPath(); ctx.arc(180 * sx, 733 * sy, 120 * sx, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3 * sx; ctx.stroke();
        ctx.fillStyle = "#9a5b32";
        ctx.font = `italic 700 ${26 * sx}px Georgia, serif`;
        ctx.fillText("Framing the Feeling", w / 2, 908 * sy);
        return;
      }

      if (t === "tr_collage_kitchen3" || t === "tr_collage_pop3") {
        ctx.fillStyle = "#18181b";
        ctx.font = `900 ${20 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase(), w / 2, 44 * sy);
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.fillText("POP COLLAGE • " + stampDate, w / 2, 932 * sy);
        return;
      }

      if (t === "tr_doodle_eyes3") {
        layout.slots.forEach(s => {
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 9 * sx;
          ctx.beginPath();
          ctx.roundRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy, (s.r || 78) * sx);
          ctx.stroke();
        });
        // Cartoon blue googly eyes top-left
        [[56, 78],[96, 72]].forEach(([ex, ey]) => {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#1d4ed8";
          ctx.lineWidth = 4 * sx;
          ctx.beginPath(); ctx.ellipse(ex * sx, ey * sy, 18 * sx, 26 * sy, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#1d4ed8";
          ctx.beginPath(); ctx.arc((ex + 4) * sx, (ey + 4) * sy, 8 * sx, 0, Math.PI * 2); ctx.fill();
        });
        // Outlined cream stars
        drawStarPolygon(ctx, 304 * sx, 336 * sy, 5, 28 * sx, 13 * sx);
        ctx.fillStyle = "#fef9c3"; ctx.fill(); ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 2.5 * sx; ctx.stroke();
        drawStarPolygon(ctx, 64 * sx, 624 * sy, 5, 24 * sx, 11 * sx);
        ctx.fillStyle = "#fef9c3"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1d4ed8";
        ctx.font = `900 ${14 * sx}px monospace`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase() + " • " + stampDate, w / 2, 932 * sy);
        return;
      }

// ---- BATCH 4: 16 New Reference Templates Foregrounds ----
      if (t === "tr_mspaint3") {
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${13 * sx}px sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText("Snapera - Paint", 12 * sx, 24 * sy);
        // Window control boxes
        ["_", "□", "×"].forEach((sym, i) => {
          const bx = (284 + i * 24) * sx;
          ctx.fillStyle = "#d4d0c8";
          ctx.fillRect(bx, 9 * sy, 20 * sx, 18 * sy);
          ctx.fillStyle = "#000000";
          ctx.textAlign = "center";
          ctx.font = `bold ${12 * sx}px monospace`;
          ctx.fillText(sym, bx + 10 * sx, 22 * sy);
        });
        ctx.fillStyle = "#18181b";
        ctx.font = `${11 * sx}px sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText("File   Edit   View   Image   Colors   Help", 12 * sx, 51 * sy);
        ctx.strokeStyle = "#808080";
        ctx.lineWidth = 1.5 * sx;
        layout.slots.forEach(s => ctx.strokeRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy));
        return;
      }

      if (t === "tr_digicam_cat3") {
        layout.slots.forEach(s => {
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 2.5 * sx;
          ctx.beginPath();
          ctx.roundRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy, (s.r || 8) * sx);
          ctx.stroke();
        });
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${16 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("snapera digicam", w / 2, 912 * sy);
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.fillText(stampDate, w / 2, 932 * sy);
        return;
      }

      if (t === "tr_blob_num4") {
        const colors = ["#1d4ed8", "#b48a2c", "#dc3b1a", "#14532d"];
        ctx.fillStyle = "#111118";
        ctx.font = `800 ${20 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toLowerCase(), w / 2, 38 * sy);
        layout.slots.forEach((s, i) => {
          ctx.strokeStyle = colors[i % colors.length];
          ctx.lineWidth = 7 * sx;
          ctx.beginPath();
          ctx.roundRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy, (s.r || 44) * sx);
          ctx.stroke();
          // Number bubble badge
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 1.6 * sx;
          ctx.beginPath(); ctx.arc((s.x - 14) * sx, (s.y + 8) * sy, 13 * sx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#18181b";
          ctx.font = `800 ${12 * sx}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(String(i + 1), (s.x - 14) * sx, (s.y + 12) * sy);
          // MCQ labels (a) (b) (c)
          ctx.font = `600 ${10 * sx}px sans-serif`;
          ctx.fillText("(a)", (s.x + s.w + 16) * sx, (s.y + 38) * sy);
          ctx.fillText("(b)", (s.x - 16) * sx, (s.y + s.h - 24) * sy);
          ctx.fillText("(c)", (s.x + s.w + 16) * sx, (s.y + s.h - 14) * sy);
        });
        ctx.fillStyle = "#18181b";
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.textAlign = "center";
        ctx.fillText(stampDate, w / 2, 938 * sy);
        return;
      }

      if (t === "tr_circle_pop3") {
        ctx.fillStyle = "#fff5e4";
        ctx.font = `900 ${48 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase().slice(0, 7), w / 2, 74 * sy);
        layout.slots.forEach(s => {
          ctx.strokeStyle = "#fff5e4";
          ctx.lineWidth = 6 * sx;
          ctx.beginPath();
          ctx.arc((s.x + s.w / 2) * sx, (s.y + s.h / 2) * sy, (s.w / 2) * sx, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.fillStyle = "#fff5e4";
        ctx.font = `800 ${16 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.fillText(stampDate, w / 2, 916 * sy);
        return;
      }

      if (t === "ed_orange_side3") {
        const drawVerticalBrand = (xPos, rot) => {
          ctx.save();
          ctx.translate(xPos * sx, 0);
          ctx.rotate(rot);
          ctx.fillStyle = "#111118";
          ctx.textAlign = "left";
          for (let i = 0; i < 6; i++) {
            const ox = rot > 0 ? i * 162 * sy : -930 * sy + i * 162 * sy;
            ctx.font = `900 ${26 * sx}px 'Bricolage Grotesque', sans-serif`;
            ctx.fillText("Inc.", ox, -12 * sy);
            ctx.font = `600 ${8.5 * sx}px 'Plus Jakarta Sans', sans-serif`;
            ctx.fillText(brand.toUpperCase(), ox + 52 * sx, -21 * sy);
            ctx.fillText("PHOTO CLUB", ox + 52 * sx, -11 * sy);
          }
          ctx.restore();
        };
        drawVerticalBrand(40, Math.PI / 2);
        drawVerticalBrand(320, -Math.PI / 2);
        return;
      }

      if (t === "tr_cream_dots3") {
        ctx.fillStyle = "#991b1b";
        ctx.font = `900 ${22 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toLowerCase() + " ♥", w / 2, 50 * sy);
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.fillText(stampDate, w / 2, 938 * sy);
        return;
      }

      if (t === "tr_ruby_polka_circle3") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#881326";
        ctx.lineWidth = 4 * sx;
        ctx.font = `900 ${28 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.strokeText(brand.toLowerCase(), w / 2, 66 * sy);
        ctx.fillText(brand.toLowerCase(), w / 2, 66 * sy);
        ctx.font = `700 ${11 * sx}px monospace`;
        ctx.strokeText(stampDate, w / 2, 922 * sy);
        ctx.fillText(stampDate, w / 2, 922 * sy);
        return;
      }

      if (t === "cl_stamp_clip3") {
        ctx.fillStyle = "#fff1f2";
        ctx.font = `900 ${34 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.toUpperCase(), w / 2, 46 * sy);
        ctx.font = `700 ${9 * sx}px monospace`;
        ctx.fillText("STEP IN, SNAP OUT • " + stampDate, w / 2, 64 * sy);
        // Maroon dotted perforation lines between photos
        ctx.fillStyle = "#881337";
        [388, 650].forEach(py => {
          for (let x = 44; x <= 316; x += 14) {
            ctx.beginPath(); ctx.arc(x * sx, py * sy, 3.6 * sx, 0, Math.PI * 2); ctx.fill();
          }
        });
        return;
      }

      if (t === "tkt_menes_be4") {
        ctx.fillStyle = "#dc2626";
        ctx.font = `italic 900 ${34 * sx}px 'Bricolage Grotesque', serif`;
        ctx.textAlign = "center";
        ctx.fillText(brand.charAt(0).toUpperCase() + brand.slice(1), w / 2, 72 * sy);
        // Date / Row / Seat grid
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 1.2 * sx;
        ctx.beginPath();
        ctx.moveTo(36 * sx, 90 * sy); ctx.lineTo(324 * sx, 90 * sy);
        ctx.moveTo(36 * sx, 138 * sy); ctx.lineTo(324 * sx, 138 * sy);
        ctx.moveTo(186 * sx, 90 * sy); ctx.lineTo(186 * sx, 138 * sy);
        ctx.moveTo(256 * sx, 90 * sy); ctx.lineTo(256 * sx, 138 * sy);
        ctx.stroke();
        ctx.fillStyle = "#b91c1c";
        ctx.font = `700 ${11 * sx}px sans-serif`;
        ctx.fillText(stampDate, 111 * sx, 110 * sy);
        ctx.font = `800 ${12 * sx}px monospace`;
        ctx.fillText("21:30", 111 * sx, 128 * sy);
        ctx.font = `600 ${10 * sx}px sans-serif`;
        ctx.fillText("Row", 221 * sx, 108 * sy);
        ctx.fillText("Seat", 290 * sx, 108 * sy);
        ctx.font = `900 ${18 * sx}px sans-serif`;
        ctx.fillText("01", 221 * sx, 129 * sy);
        ctx.fillText("24", 290 * sx, 129 * sy);
        // Bottom banner
        ctx.fillStyle = "#1e2952";
        ctx.font = `800 ${7.5 * sx}px sans-serif`;
        ctx.fillText("THANK YOU ★ SEE YOU ★ THANK YOU ★ SEE YOU ★ THANK YOU", w / 2, 856 * sy);
        ctx.fillStyle = "#dc2626";
        ctx.font = `900 ${28 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("★ BE MORE! ★", w / 2, 904 * sy);
        return;
      }

      if (t === "tkt_train3") {
        ctx.fillStyle = "#6b1523";
        ctx.textAlign = "center";
        ctx.font = `800 ${12 * sx}px sans-serif`;
        ctx.fillText("THE", w / 2, 48 * sy);
        ctx.font = `900 ${28 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("SNAP", w / 2, 74 * sy);
        ctx.font = `900 ${30 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("EXPRESS", w / 2, 102 * sy);
        // Cute minimalist locomotive vector
        ctx.fillStyle = "#6b1523";
        ctx.fillRect(142 * sx, 122 * sy, 76 * sx, 22 * sy);
        ctx.fillRect(142 * sx, 108 * sy, 32 * sx, 16 * sy);
        ctx.fillRect(198 * sx, 110 * sy, 12 * sx, 14 * sy);
        for (let wx = 152; wx <= 208; wx += 14) {
          ctx.fillStyle = "#f8f4e8";
          ctx.beginPath(); ctx.arc(wx * sx, 142 * sy, 4 * sx, 0, Math.PI * 2); ctx.fill();
        }
        // Maroon frame borders around slots
        ctx.strokeStyle = "#6b1523";
        ctx.lineWidth = 5 * sx;
        layout.slots.forEach(s => {
          ctx.beginPath(); ctx.roundRect(s.x * sx, s.y * sy, s.w * sx, s.h * sy, (s.r || 6) * sx); ctx.stroke();
        });
        ctx.fillStyle = "#1f1d1d";
        ctx.font = `900 ${20 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("TRAIN TICKET", w / 2, 864 * sy);
        ctx.fillStyle = "#6b1523";
        ctx.font = `700 ${13 * sx}px sans-serif`;
        ctx.fillText("★ ★ ★", w / 2, 884 * sy);
        ctx.strokeStyle = "#6b1523";
        ctx.lineWidth = 2.4 * sx;
        ctx.beginPath(); ctx.roundRect(56 * sx, 894 * sy, 248 * sx, 34 * sy, 10 * sx); ctx.stroke();
        ctx.font = `800 ${15 * sx}px monospace`;
        ctx.fillText("ROW 45 • SEAT A33", w / 2, 916 * sy);
        return;
      }

      if (t === "tr_queen_hearts2") {
        ctx.fillStyle = "#dc2626";
        ctx.textAlign = "center";
        ctx.font = `900 ${34 * sx}px Georgia, serif`;
        ctx.fillText("Q", 28 * sx, 46 * sy);
        ctx.font = `${24 * sx}px sans-serif`;
        ctx.fillText("♥", 28 * sx, 72 * sy);
        // Upside-down bottom-right Q♥
        ctx.save();
        ctx.translate(332 * sx, 914 * sy);
        ctx.rotate(Math.PI);
        ctx.font = `900 ${34 * sx}px Georgia, serif`;
        ctx.fillText("Q", 0, 2 * sy);
        ctx.font = `${24 * sx}px sans-serif`;
        ctx.fillText("♥", 0, 28 * sy);
        ctx.restore();
        // Divider mini hearts
        ctx.font = `${20 * sx}px sans-serif`;
        ctx.fillText("♥ ♥ ♥", w / 2, 488 * sy);
        return;
      }

      if (t === "social_spotify_dark3") {
        // Tiny green spotify-style dots at right edge
        layout.slots.forEach(s => {
          ctx.fillStyle = "#22c55e";
          ctx.beginPath(); ctx.arc((s.x + s.w - 14) * sx, (s.y + s.h - 14) * sy, 5 * sx, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "left";
        ctx.font = `800 ${18 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.fillText("About You", 26 * sx, 818 * sy);
        ctx.fillStyle = "#9ca3af";
        ctx.font = `600 ${12 * sx}px 'Plus Jakarta Sans', sans-serif`;
        ctx.fillText(brand + " • " + stampDate, 26 * sx, 838 * sy);
        // Progress bar
        ctx.fillStyle = "#3f3f46";
        ctx.fillRect(26 * sx, 858 * sy, 308 * sx, 4 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(26 * sx, 858 * sy, 148 * sx, 4 * sy);
        ctx.beginPath(); ctx.arc(174 * sx, 860 * sy, 6 * sx, 0, Math.PI * 2); ctx.fill();
        // Playback controls
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${24 * sx}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("⏮     ⏸     ⏭", w / 2, 912 * sy);
        return;
      }

      if (t === "ed_magazine_cover2") {
        ctx.fillStyle = "#111118";
        ctx.textAlign = "center";
        ctx.font = `900 ${66 * sx}px Georgia, serif`;
        ctx.fillText("VOGUE", w / 2, 84 * sy);
        ctx.font = `700 ${10 * sx}px sans-serif`;
        ctx.fillText("SNAPERA EDITION  •  " + stampDate, w / 2, 104 * sy);
        // Bottom editorial barcode
        for (let i = 0; i < 34; i++) {
          const bw = (i % 3 === 0 ? 3 : 1.5) * sx;
          ctx.fillRect((112 + i * 4.1) * sx, 898 * sy, bw, 36 * sy);
        }
        return;
      }

      if (t === "ed_wedding_post2") {
        ctx.fillStyle = "#18181b";
        ctx.textAlign = "center";
        ctx.font = `italic 700 ${32 * sx}px Georgia, serif`;
        ctx.fillText("The Daily Post", w / 2, 54 * sy);
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 1.2 * sx;
        ctx.beginPath();
        ctx.moveTo(24 * sx, 68 * sy); ctx.lineTo(336 * sx, 68 * sy);
        ctx.moveTo(24 * sx, 94 * sy); ctx.lineTo(336 * sx, 94 * sy);
        ctx.stroke();
        ctx.font = `700 ${9 * sx}px sans-serif`;
        ctx.fillText(stampDate + "   •   " + brand.toUpperCase() + " STUDIO   •   VOL. 01", w / 2, 84 * sy);
        ctx.font = `900 ${20 * sx}px Georgia, serif`;
        ctx.fillText("TODAY'S BEST MOMENTS", w / 2, 126 * sy);
        ctx.font = `600 ${10 * sx}px sans-serif`;
        ctx.fillText("CAPTURED & PRINTED LIVE", w / 2, 926 * sy);
        return;
      }

      if (t === "tkt_hello_receipt2") {
        ctx.fillStyle = "#f97316";
        ctx.strokeStyle = "#ec4899";
        ctx.lineWidth = 2 * sx;
        ctx.textAlign = "center";
        ctx.font = `900 ${52 * sx}px 'Bricolage Grotesque', sans-serif`;
        ctx.fillText("HËLLÖ", w / 2, 88 * sy);
        // Receipt dashed lines
        ctx.strokeStyle = "#9ca3af";
        ctx.setLineDash([4 * sx, 4 * sx]);
        ctx.beginPath();
        ctx.moveTo(26 * sx, 118 * sy); ctx.lineTo(334 * sx, 118 * sy);
        ctx.moveTo(26 * sx, 168 * sy); ctx.lineTo(334 * sx, 168 * sy);
        ctx.moveTo(26 * sx, 822 * sy); ctx.lineTo(334 * sx, 822 * sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#3f3f46";
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.textAlign = "left";
        ctx.fillText("ORDER #" + brand.toUpperCase(), 28 * sx, 138 * sy);
        ctx.fillText("DATE: " + stampDate, 28 * sx, 155 * sy);
        ctx.textAlign = "right";
        ctx.fillText("2 POSES HD", 332 * sx, 155 * sy);
        ctx.textAlign = "left";
        ctx.fillText("TOTAL", 28 * sx, 846 * sy);
        ctx.textAlign = "right";
        ctx.fillText("PRICELESS", 332 * sx, 846 * sy);
        // Crisp receipt barcode
        ctx.fillStyle = "#18181b";
        for (let i = 0; i < 48; i++) {
          const bw = (i % 4 === 0 ? 3.5 : (i % 2 === 0 ? 2 : 1)) * sx;
          ctx.fillRect((42 + i * 5.8) * sx, 862 * sy, bw, 58 * sy);
        }
        return;
      }

      if (t === "tr_scallop_best3") {
        ctx.fillStyle = "#18181b";
        ctx.textAlign = "center";
        ctx.font = `italic 800 ${32 * sx}px Georgia, serif`;
        ctx.fillText("Best", w / 2, 336 * sy);
        ctx.fillText("Friends", w / 2, 630 * sy);
        ctx.font = `600 ${10 * sx}px monospace`;
        ctx.fillText(brand.toLowerCase() + " • " + stampDate, w / 2, 922 * sy);
        return;
      }

if (t === "ed_moments2") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("Snapera", 22 * sx, 44 * sy);
        ctx.fillText("Moments //", 22 * sx, 80 * sy);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath();
        ctx.moveTo(22 * sx, 166 * sy); ctx.lineTo(338 * sx, 166 * sy);
        ctx.moveTo(22 * sx, 846 * sy); ctx.lineTo(338 * sx, 846 * sy);
        ctx.stroke();

        // Vertical micro labels
        ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.save();
        ctx.translate(324 * sx, 340 * sy);
        ctx.rotate(Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillText("SNAPSHOT // NO.1  →", 0, 0);
        ctx.restore();

        ctx.save();
        ctx.translate(34 * sx, 672 * sy);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillText("SNAPSHOT // NO.2  →", 0, 0);
        ctx.restore();
        ctx.restore();
        return;
      }

      if (t === "ed_collage4") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("TODAY'S FAVORITE", w / 2, 54 * sy);
        ctx.font = `800 ${Math.round(34 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("WONDERFUL", w / 2, 92 * sy);
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("MOMENTS TOGETHER", w / 2, 128 * sy);
        ctx.restore();
        return;
      }

      if (t === "ed_side3") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.save();
        ctx.translate(298 * sx, 350 * sy);
        ctx.rotate(Math.PI / 2);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("capture the moment", 0, 0);
        ctx.restore();

        // Dot matrix pattern at bottom-right
        for (let r = 0; r < 14; r++) {
          for (let c = 0; c < 6; c++) {
            ctx.beginPath();
            ctx.arc((268 + c * 13) * sx, (696 + r * 14) * sy, 2 * sx, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
        return;
      }

      if (t === "ed_grid6") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("DAILY", w / 2, 650 * sy);
        ctx.font = `800 ${Math.round(36 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("✦ favorites ✦", w / 2, 686 * sy);

        // Journal lines 1..4
        ctx.textAlign = "left";
        ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.2 * sx;
        for (let i = 0; i < 4; i++) {
          const ly = (746 + i * 44) * sy;
          ctx.fillText(`${i + 1}.`, 28 * sx, ly - 6 * sy);
          ctx.beginPath();
          ctx.moveTo(50 * sx, ly);
          ctx.lineTo(332 * sx, ly);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }

      if (t === "ed_split4") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath();
        ctx.moveTo(28 * sx, 434 * sy); ctx.lineTo(332 * sx, 434 * sy);
        ctx.moveTo(28 * sx, 526 * sy); ctx.lineTo(332 * sx, 526 * sy);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("KEEP EVERY MOMENT", w / 2, 456 * sy);
        ctx.font = `800 ${Math.round(27 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("GOOD VIBES + JOY", w / 2, 492 * sy);
        ctx.restore();
        return;
      }

      if (t === "ed_tags3") {
        ctx.save();
        ctx.strokeStyle = "#71717a";
        ctx.lineWidth = 1.5 * sx;
        ctx.strokeRect(24 * sx, 24 * sy, 312 * sx, 912 * sy);

        const tags = [
          { x: 18, y: 244, w: 122, text: "morning //" },
          { x: 204, y: 546, w: 138, text: "// afternoon" },
          { x: 18, y: 842, w: 122, text: "evening //" }
        ];
        tags.forEach(tag => {
          ctx.fillStyle = layout.darkMode ? "#ffffff" : "#111115";
          ctx.fillRect(tag.x * sx, tag.y * sy, tag.w * sx, 30 * sy);
          ctx.fillStyle = layout.darkMode ? "#111115" : "#ffffff";
          ctx.font = `italic 700 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(tag.text, (tag.x + tag.w / 2) * sx, (tag.y + 15) * sy);
        });
        ctx.restore();
        return;
      }

      if (t === "ed_details3") {
        ctx.save();
        ctx.fillStyle = ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("Details //", 24 * sx, 76 * sy);
        ctx.strokeStyle = "#d4d4d8";
        ctx.lineWidth = 1.2 * sx;
        for (let i = 0; i < 3; i++) {
          const ly = (812 + i * 32) * sy;
          ctx.beginPath();
          ctx.moveTo(24 * sx, ly);
          ctx.lineTo(336 * sx, ly);
          ctx.stroke();
        }
        ctx.font = `600 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = "#71717a";
        ctx.fillText("snapera • little moments worth keeping", 24 * sx, 922 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_blue_check") {
        drawSmiley(ctx, 42 * sx, 314 * sy, 26 * sx);
        drawSmiley(ctx, 316 * sx, 874 * sy, 26 * sx);
        ctx.save();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.ellipse(w / 2, 916 * sy, 76 * sx, 22 * sy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111115";
        ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("happy", w / 2, 917 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_bw_wave") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(96 * sx, 898 * sy, 168 * sx, 36 * sy, 18 * sx);
        else ctx.rect(96 * sx, 898 * sy, 168 * sx, 36 * sy);
        ctx.fill();
        ctx.fillStyle = "#111115";
        ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("love you", w / 2, 917 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_midnight_sky") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        drawCloudShape(ctx, 300 * sx, 44 * sy, 32 * sx);
        drawCloudShape(ctx, 56 * sx, 606 * sy, 30 * sx);
        // Golden twinkling stars
        ctx.fillStyle = "#facc15";
        drawStarPolygon(ctx, 306 * sx, 560 * sy, 5, 16 * sx, 7 * sx);
        ctx.fill();
        drawStarPolygon(ctx, 322 * sx, 530 * sy, 5, 10 * sx, 4.5 * sx);
        ctx.fill();
        // Little spiral accent
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.5 * sx;
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 5; a += 0.25) {
          const r = a * 1.4 * sx;
          const px = 54 * sx + Math.cos(a) * r;
          const py = 294 * sy + Math.sin(a) * r;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = "#fde047";
        ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("happiness", w / 2, 922 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_star_circle") {
        ctx.save();
        // Top white pill "smile"
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(116 * sx, 22 * sy, 128 * sx, 34 * sy, 17 * sx);
        else ctx.rect(116 * sx, 22 * sy, 128 * sx, 34 * sy);
        ctx.fill();
        ctx.fillStyle = "#111115";
        ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("smile", w / 2, 40 * sy);

        // Y2K bold outlined white stars overlapping rings
        const stars = [
          { x: 292, y: 318, r: 30 },
          { x: 64, y: 616, r: 28 },
          { x: 274, y: 896, r: 38 }
        ];
        stars.forEach(st => {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#111115";
          ctx.lineWidth = 3 * sx;
          drawStarPolygon(ctx, st.x * sx, st.y * sy, 5, st.r * sx, st.r * 0.42 * sx);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
        return;
      }

      if (t === "th_maroon_heart") {
        // Double metallic silver bevel around each heart
        layout.slots.forEach(slot => {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = "#71717a";
          ctx.lineWidth = 13 * sx;
          ctx.stroke();
          ctx.strokeStyle = "#f4f4f5";
          ctx.lineWidth = 7 * sx;
          ctx.stroke();
          ctx.strokeStyle = "#a1a1aa";
          ctx.lineWidth = 2.5 * sx;
          ctx.stroke();
          ctx.restore();
        });
        return;
      }

      if (t === "film_sideband4") {
        ctx.save();
        // Vertical rotated SNAPERA classics branding on the warm ivory right band
        ctx.translate(296 * sx, 155 * sy);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(25 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", 0, 0);
        ctx.fillStyle = "#92400e";
        ctx.font = `italic 600 ${Math.round(14 * sx)}px Georgia, serif`;
        ctx.fillText("classics", 0, 22 * sx);
        ctx.restore();

        ctx.save();
        ctx.translate(332 * sx, 155 * sy);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillStyle = "#71717a";
        ctx.font = `600 ${Math.round(7.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ORIGINAL PHOTOBOOTH • EST. 2026", 0, 0);
        ctx.restore();

        // Bottom subtle repeat
        ctx.save();
        ctx.translate(296 * sx, 820 * sy);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", 0, 0);
        ctx.restore();
        return;
      }

      if (t === "film_portrait3") {
        ctx.save();
        ctx.fillStyle = "#d4d4d8";
        const labels = ["49", "48", "47"];
        labels.forEach((num, idx) => {
          const yMid = (160 + idx * 294) * sy;
          ctx.save();
          ctx.translate(12 * sx, yMid);
          ctx.rotate(-Math.PI / 2);
          ctx.textAlign = "center";
          ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
          ctx.fillText(`SNAPERA PORTRAIT 400`, 0, 0);
          ctx.restore();

          ctx.save();
          ctx.translate(12 * sx, (302 + idx * 294) * sy);
          ctx.rotate(-Math.PI / 2);
          ctx.textAlign = "center";
          ctx.font = `800 ${Math.round(10 * sx)}px monospace`;
          ctx.fillText(num, 0, 0);
          ctx.restore();

          // Tiny white triangle on right border
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          const ty = (260 + idx * 294) * sy;
          ctx.moveTo(348 * sx, ty - 5 * sy);
          ctx.lineTo(354 * sx, ty + 5 * sy);
          ctx.lineTo(342 * sx, ty + 5 * sy);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#d4d4d8";
        });
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(26 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("snapera", w / 2, 926 * sy);
        ctx.restore();
        return;
      }

      if (t === "film_hello4") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 52 * sy);
        ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = "#a1a1aa";
        ctx.fillText("PHOTO", w / 2 + 88 * sx, 34 * sy);

        // Side numbers 01..03 & micro labels
        ctx.fillStyle = "#e4e4e7";
        ["01 ▼", "02 ▼", "03 ▼"].forEach((lbl, idx) => {
          ctx.save();
          ctx.translate(12 * sx, (380 + idx * 212) * sy);
          ctx.rotate(Math.PI / 2);
          ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
          ctx.fillText(lbl, 0, 0);
          ctx.restore();
        });
        ctx.save();
        ctx.translate(348 * sx, 300 * sy);
        ctx.rotate(Math.PI / 2);
        ctx.font = `700 ${Math.round(8.5 * sx)}px monospace`;
        ctx.fillText("1 DAY 1 SNAPERA PHOTO", 0, 0);
        ctx.restore();
        ctx.save();
        ctx.translate(348 * sx, 720 * sy);
        ctx.rotate(Math.PI / 2);
        ctx.font = `700 ${Math.round(8.5 * sx)}px monospace`;
        ctx.fillText("100% PURE SNAPERA STUDIO", 0, 0);
        ctx.restore();
        ctx.restore();
        return;
      }

      if (t === "film_sprocket_check3") {
        ctx.save();
        // White film sprocket holes on left & right edges
        ctx.fillStyle = "#ffffff";
        for (let y = 18; y < 785; y += 32) {
          if (ctx.roundRect) {
            ctx.beginPath(); ctx.roundRect(10 * sx, y * sy, 18 * sx, 16 * sy, 4 * sx); ctx.fill();
            ctx.beginPath(); ctx.roundRect(332 * sx, y * sy, 18 * sx, 16 * sy, 4 * sx); ctx.fill();
          } else {
            ctx.fillRect(10 * sx, y * sy, 18 * sx, 16 * sy);
            ctx.fillRect(332 * sx, y * sy, 18 * sx, 16 * sy);
          }
        }
        // 4-point sparkles + bold SNAPERA studio badge
        drawStarPolygon(ctx, 48 * sx, 824 * sy, 4, 20 * sx, 5 * sx); ctx.fill();
        drawStarPolygon(ctx, 316 * sx, 868 * sy, 4, 16 * sx, 4 * sx); ctx.fill();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", w / 2, 830 * sy);
        ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = "#a1a1aa";
        ctx.fillText("PHOTOBOX • MOMENTS", w / 2, 862 * sy);

        // 3-row B&W checkered border at bottom
        const cell = 15 * sx;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < Math.ceil(w / cell); c++) {
            ctx.fillStyle = ((r + c) % 2 === 0) ? "#ffffff" : "#0a0a0d";
            ctx.fillRect(c * cell, (912 + r * 16) * sy, cell + 0.5, 16 * sy);
          }
        }
        ctx.restore();
        return;
      }

      if (t === "film_clapper3") {
        ctx.save();
        // Fine sprocket holes down both sides
        ctx.fillStyle = "#ffffff";
        for (let y = 12; y < 710; y += 22) {
          ctx.fillRect(10 * sx, y * sy, 14 * sx, 11 * sy);
          ctx.fillRect(336 * sx, y * sy, 14 * sx, 11 * sy);
        }
        // Cinema Clapperboard at bottom (y = 724..942)
        const cx0 = 24 * sx, cy0 = 726 * sy, cw = 312 * sx, ch = 216 * sy;
        ctx.fillStyle = "#141418";
        ctx.strokeStyle = "#3f3f46";
        ctx.lineWidth = 1.5 * sx;
        ctx.fillRect(cx0, cy0, cw, ch);
        ctx.strokeRect(cx0, cy0, cw, ch);

        // Top chevron stripes of clapperboard
        ctx.save();
        ctx.beginPath(); ctx.rect(cx0, cy0, cw, 34 * sy); ctx.clip();
        ctx.fillStyle = "#18181b"; ctx.fillRect(cx0, cy0, cw, 34 * sy);
        ctx.fillStyle = "#e4e4e7";
        for (let i = 0; i < 8; i++) {
          const sx0 = cx0 + (i * 48 - 10) * sx;
          ctx.beginPath();
          ctx.moveTo(sx0, cy0);
          ctx.lineTo(sx0 + 22 * sx, cy0);
          ctx.lineTo(sx0 + 38 * sx, cy0 + 17 * sy);
          ctx.lineTo(sx0 + 22 * sx, cy0 + 34 * sy);
          ctx.lineTo(sx0, cy0 + 34 * sy);
          ctx.lineTo(sx0 + 16 * sx, cy0 + 17 * sy);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Slate fields
        ctx.fillStyle = "#e4e4e7";
        ctx.strokeStyle = "#52525b";
        ctx.lineWidth = 1.2 * sx;
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        const rows = [
          { lbl: "PRODUCTION", val: "SNAPERA STUDIO", y: 794 },
          { lbl: "DIRECTOR", val: "PHOTOBOOTH", y: 828 },
          { lbl: "CAMERA", val: "HD LENS 35MM", y: 862 }
        ];
        rows.forEach(r => {
          ctx.font = `800 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillStyle = "#a1a1aa";
          ctx.fillText(r.lbl, 38 * sx, r.y * sy);
          ctx.fillStyle = "#ffffff";
          ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
          ctx.fillText(r.val, 146 * sx, r.y * sy);
          ctx.beginPath(); ctx.moveTo(138 * sx, (r.y + 4) * sy); ctx.lineTo(322 * sx, (r.y + 4) * sy); ctx.stroke();
        });

        // Bottom DATE | SCENE | TAKE row
        ctx.beginPath();
        ctx.moveTo(38 * sx, 898 * sy); ctx.lineTo(322 * sx, 898 * sy);
        ctx.moveTo(134 * sx, 898 * sy); ctx.lineTo(134 * sx, 934 * sy);
        ctx.moveTo(228 * sx, 898 * sy); ctx.lineTo(228 * sx, 934 * sy);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillStyle = "#a1a1aa";
        ctx.font = `800 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("DATE", 86 * sx, 892 * sy);
        ctx.fillText("SCENE", 181 * sx, 892 * sy);
        ctx.fillText("TAKE", 275 * sx, 892 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
        const now = new Date();
        ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}`, 86 * sx, 922 * sy);
        ctx.fillText("09", 181 * sx, 922 * sy);
        ctx.fillText("03", 275 * sx, 922 * sy);
        ctx.restore();
        return;
      }

      if (t === "film_kodak4") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        for (let y = 16; y < 944; y += 50) {
          if (ctx.roundRect) {
            ctx.beginPath(); ctx.roundRect(14 * sx, y * sy, 26 * sx, 24 * sy, 6 * sx); ctx.fill();
            ctx.beginPath(); ctx.roundRect(320 * sx, y * sy, 26 * sx, 24 * sy, 6 * sx); ctx.fill();
          } else {
            ctx.fillRect(14 * sx, y * sy, 26 * sx, 24 * sy);
            ctx.fillRect(320 * sx, y * sy, 26 * sx, 24 * sy);
          }
        }
        // Golden Kodak-style edge numbers
        ctx.fillStyle = "#eab308";
        const marks = [
          { x: 10, y: 120, txt: "4" },
          { x: 350, y: 120, txt: "4" },
          { x: 350, y: 380, txt: "◀ 3A" },
          { x: 10, y: 560, txt: "3" },
          { x: 350, y: 560, txt: "3" },
          { x: 350, y: 800, txt: "◀ 2A" }
        ];
        marks.forEach(m => {
          ctx.save();
          ctx.translate(m.x * sx, m.y * sy);
          ctx.rotate(-Math.PI / 2);
          ctx.textAlign = "center";
          ctx.font = `800 ${Math.round(11 * sx)}px monospace`;
          ctx.fillText(m.txt, 0, 0);
          ctx.restore();
        });
        ctx.restore();
        return;
      }

      if (t === "tkt_daily3") {
        ctx.save();
        ctx.fillStyle = "#f8f4eb";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(33 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("DAILY TICKET", w / 2, 56 * sy);

        // Ticket info boxes
        ctx.fillStyle = "#f8f4eb";
        ctx.fillRect(32 * sx, 84 * sy, 180 * sx, 74 * sy);
        ctx.fillRect(220 * sx, 84 * sy, 50 * sx, 74 * sy);
        ctx.fillRect(278 * sx, 84 * sy, 50 * sx, 74 * sy);

        ctx.fillStyle = "#1d4ed8";
        ctx.font = `800 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SNAPERA STUDIO", 122 * sx, 104 * sy);
        ctx.font = `800 ${Math.round(17 * sx)}px monospace`;
        ctx.fillText("12.00 PM", 122 * sx, 136 * sy);
        ctx.font = `800 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ROW", 245 * sx, 102 * sy);
        ctx.fillText("SEAT", 303 * sx, 102 * sy);
        ctx.font = `800 ${Math.round(22 * sx)}px monospace`;
        ctx.fillText("28", 245 * sx, 134 * sy);
        ctx.fillText("08", 303 * sx, 134 * sy);

        // Barcode at bottom
        ctx.fillStyle = "#f8f4eb";
        ctx.fillRect(32 * sx, 838 * sy, 296 * sx, 64 * sy);
        ctx.fillStyle = "#18181b";
        for (let bx = 46; bx < 312; bx += 6) {
          const bw = ((bx * 7) % 3 === 0) ? 3.8 : 1.8;
          ctx.fillRect(bx * sx, 846 * sy, bw * sx, 48 * sy);
        }
        ctx.fillStyle = "#f8f4eb";
        ctx.font = `800 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("★ SCAN YOUR TICKET ★", w / 2, 922 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_movie3") {
        ctx.save();
        // Crimson inner double frame
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 3 * sx;
        ctx.strokeRect(34 * sx, 38 * sy, 292 * sx, 884 * sy);
        ctx.lineWidth = 1.2 * sx;
        ctx.strokeRect(40 * sx, 44 * sy, 280 * sx, 872 * sy);

        ctx.fillStyle = "#b91c1c";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 800 ${Math.round(42 * sx)}px Georgia, serif`;
        ctx.fillText("Movie", w / 2, 86 * sy);
        ctx.font = `700 ${Math.round(15 * sx)}px sans-serif`;
        ctx.fillText("★ ★ ★ ★ ★", w / 2, 120 * sy);

        // Grid line for ROW / SEAT
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 1.5 * sx;
        ctx.strokeRect(46 * sx, 136 * sy, 268 * sx, 48 * sy);
        ctx.beginPath();
        ctx.moveTo(196 * sx, 136 * sy); ctx.lineTo(196 * sx, 184 * sy);
        ctx.moveTo(256 * sx, 136 * sy); ctx.lineTo(256 * sx, 184 * sy);
        ctx.stroke();

        ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
        ctx.fillText("SNAPERA • 19:30", 121 * sx, 160 * sy);
        ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ROW", 226 * sx, 148 * sy);
        ctx.fillText("SEAT", 285 * sx, 148 * sy);
        ctx.font = `800 ${Math.round(16 * sx)}px monospace`;
        ctx.fillText("08", 226 * sx, 170 * sy);
        ctx.fillText("28", 285 * sx, 170 * sy);

        // Bold retro footer
        ctx.font = `800 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 874 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_airmail3") {
        ctx.save();
        // Vintage red stamp & signature at bottom
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 2.5 * sx;
        ctx.save();
        ctx.translate(106 * sx, 882 * sy);
        ctx.rotate(-0.08);
        ctx.strokeRect(-54 * sx, -18 * sy, 108 * sx, 36 * sy);
        ctx.fillStyle = "#b91c1c";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("APPROVED", 0, 0);
        ctx.restore();

        ctx.fillStyle = "#1e3a5f";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.font = `italic 700 ${Math.round(22 * sx)}px Georgia, serif`;
        ctx.fillText("snapera", 316 * sx, 878 * sy);
        ctx.font = `700 ${Math.round(9 * sx)}px monospace`;
        ctx.fillStyle = "#64748b";
        ctx.fillText("PAR AVION • AIR MAIL", 316 * sx, 902 * sy);
        ctx.restore();
        return;
      }

      if (t === "social_insta2") {
        ctx.save();
        const drawPostChrome = (yTop) => {
          // Header bar
          ctx.fillStyle = "#18181b";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.font = `italic 800 ${Math.round(18 * sx)}px Georgia, serif`;
          ctx.fillText("snapera", 26 * sx, (yTop + 26) * sy);

          // Profile row
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 2.2 * sx;
          ctx.beginPath(); ctx.arc(38 * sx, (yTop + 62) * sy, 13 * sx, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#18181b";
          ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillText("snapera.studio", 60 * sx, (yTop + 62) * sy);
          ctx.textAlign = "right";
          ctx.fillText("•••", 336 * sx, (yTop + 62) * sy);

          // Action icons below photo
          const yAct = (yTop + 422) * sy;
          ctx.textAlign = "left";
          ctx.font = `${Math.round(18 * sx)}px sans-serif`;
          ctx.fillStyle = "#ef4444";
          ctx.fillText("♥", 26 * sx, yAct);
          ctx.fillStyle = "#18181b";
          ctx.fillText("💬  ➤", 52 * sx, yAct);
          ctx.textAlign = "right";
          ctx.fillText("🔖", 336 * sx, yAct);

          // Subtle divider
          ctx.strokeStyle = "#e4e4e7";
          ctx.lineWidth = 1.2 * sx;
          ctx.beginPath();
          ctx.moveTo(24 * sx, (yTop + 446) * sy);
          ctx.lineTo(336 * sx, (yTop + 446) * sy);
          ctx.stroke();
        };
        drawPostChrome(12);
        drawPostChrome(450);

        // Bottom app nav bar
        ctx.fillStyle = "#18181b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `${Math.round(16 * sx)}px sans-serif`;
        const navs = ["⌂", "⌕", "⊕", "♡", "☺"];
        navs.forEach((ic, idx) => {
          ctx.fillText(ic, (54 + idx * 63) * sx, 932 * sy);
        });
        ctx.restore();
        return;
      }

      if (t === "film_cute_sparkle3") {
        ctx.save();
        // Film sprocket holes on left & right
        ctx.fillStyle = "#ffffff";
        for (let y = 18; y < 860; y += 30) {
          if (ctx.roundRect) {
            ctx.beginPath(); ctx.roundRect(10 * sx, y * sy, 16 * sx, 14 * sy, 3 * sx); ctx.fill();
            ctx.beginPath(); ctx.roundRect(334 * sx, y * sy, 16 * sx, 14 * sy, 3 * sx); ctx.fill();
          } else {
            ctx.fillRect(10 * sx, y * sy, 16 * sx, 14 * sy);
            ctx.fillRect(334 * sx, y * sy, 16 * sx, 14 * sy);
          }
        }
        // Foreground decorative accents IN FRONT OF photos:
        // Rounded-box outlines on top & bottom frames + circle outline on middle frame
        const strokeAccentPath = (drawPath) => {
          ctx.save();
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          // Subtle dark outer halo so white accent stays crisp over bright photos
          ctx.strokeStyle = "rgba(10, 10, 13, 0.72)";
          ctx.lineWidth = 4.4 * sx;
          drawPath();
          ctx.stroke();
          // Crisp white inner accent line
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2.2 * sx;
          drawPath();
          ctx.stroke();
          ctx.restore();
        };

        // Top frame rounded-box accent
        strokeAccentPath(() => {
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(52 * sx, 42 * sy, 256 * sx, 224 * sy, 12 * sx);
          else ctx.rect(52 * sx, 42 * sy, 256 * sx, 224 * sy);
        });

        // Middle frame circle accent
        strokeAccentPath(() => {
          ctx.beginPath();
          ctx.arc(180 * sx, 422 * sy, 118 * sx, 0, Math.PI * 2);
        });

        // Bottom frame rounded-box accent
        strokeAccentPath(() => {
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(52 * sx, 576 * sy, 256 * sx, 224 * sy, 12 * sx);
          else ctx.rect(52 * sx, 576 * sy, 256 * sx, 224 * sy);
        });

        // Sparkles anchored cleanly on the foreground box & circle accents
        [
          { x: 52, y: 74, r: 9 }, { x: 52, y: 92, r: 6.5 },
          { x: 308, y: 214, r: 9 }, { x: 308, y: 232, r: 6.5 },
          { x: 268, y: 342, r: 10 }, { x: 92, y: 502, r: 10 },
          { x: 112, y: 576, r: 9 }, { x: 248, y: 576, r: 9 }
        ].forEach(sp => {
          ctx.save();
          drawStarPolygon(ctx, sp.x * sx, sp.y * sy, 4, sp.r * sx, sp.r * 0.28 * sx);
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(10, 10, 13, 0.72)";
          ctx.lineWidth = 2.4 * sx;
          ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.restore();
        });
        // White sparkles & bottom 2-row checker
        ctx.fillStyle = "#ffffff";
        drawStarPolygon(ctx, 56 * sx, 858 * sy, 4, 18 * sx, 5 * sx); ctx.fill();
        drawStarPolygon(ctx, 304 * sx, 872 * sy, 4, 15 * sx, 4 * sx); ctx.fill();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 864 * sy);
        const cell = 15 * sx;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < Math.ceil(w / cell); c++) {
            ctx.fillStyle = ((r + c) % 2 === 0) ? "#ffffff" : "#0a0a0d";
            ctx.fillRect(c * cell, (922 + r * 18) * sy, cell + 0.5, 19 * sy);
          }
        }
        ctx.restore();
        return;
      }

      if (t === "social_music3") {
        ctx.save();
        // Top minimal player chrome
        ctx.fillStyle = "#d4d4d8";
        ctx.font = `700 ${Math.round(14 * sx)}px sans-serif`;
        ctx.textAlign = "left"; ctx.fillText("⌄", 24 * sx, 26 * sy);
        ctx.textAlign = "right"; ctx.fillText("•••", 336 * sx, 26 * sy);

        // Song title + artist + green heart
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("GOLDEN HOUR", 26 * sx, 796 * sy);
        ctx.fillStyle = "#a1a1aa";
        ctx.font = `600 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("snapera studio", 26 * sx, 820 * sy);
        ctx.fillStyle = "#22c55e";
        ctx.textAlign = "right";
        ctx.font = `${Math.round(22 * sx)}px sans-serif`;
        ctx.fillText("♥", 334 * sx, 808 * sy);

        // Progress bar
        ctx.fillStyle = "#3f3f46";
        ctx.fillRect(26 * sx, 846 * sy, 308 * sx, 4 * sy);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(26 * sx, 846 * sy, 146 * sx, 4 * sy);
        ctx.beginPath(); ctx.arc(172 * sx, 848 * sy, 6 * sx, 0, Math.PI * 2); ctx.fill();

        // Transport controls
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = `700 ${Math.round(18 * sx)}px sans-serif`;
        ctx.fillStyle = "#22c55e"; ctx.fillText("⇄", 46 * sx, 902 * sy);
        ctx.fillStyle = "#ffffff"; ctx.fillText("⏮", 108 * sx, 902 * sy);
        ctx.beginPath(); ctx.arc(180 * sx, 900 * sy, 24 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#09090c";
        ctx.fillRect(172 * sx, 890 * sy, 5 * sx, 20 * sy);
        ctx.fillRect(183 * sx, 890 * sy, 5 * sx, 20 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.fillText("⏭", 252 * sx, 902 * sy);
        ctx.fillText("↻", 314 * sx, 902 * sy);
        ctx.restore();
        return;
      }

      if (t === "ed_dark_date2") {
        ctx.save();
        // Top minimal X mark
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3 * sx;
        ctx.beginPath();
        ctx.moveTo(164 * sx, 16 * sy); ctx.lineTo(196 * sx, 38 * sy);
        ctx.moveTo(196 * sx, 16 * sy); ctx.lineTo(164 * sx, 38 * sy);
        ctx.stroke();

        // Center micro quote between the 2 photos
        ctx.fillStyle = "#e4e4e7";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(10.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("WHO WOULD HAVE THOUGHT I'D GET YOU", w / 2, 460 * sy);

        // Date stamp & brand at bottom
        const now = new Date();
        const dt = `${String(now.getDate()).padStart(2,"0")} ${String(now.getMonth()+1).padStart(2,"0")} ${now.getFullYear()}`;
        ctx.fillStyle = "#a1a1aa";
        ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
        ctx.fillText(`${dt}  •  snapera`, w / 2, 916 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_receipt3") {
        ctx.save();
        ctx.fillStyle = "#18181b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(14 * sx)}px monospace`;
        ctx.fillText("SNAPERA", w / 2, 34 * sy);
        ctx.font = `800 ${Math.round(42 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("♥ RECEIPT ♥", w / 2, 74 * sy);

        // Dashed rules
        ctx.strokeStyle = "#71717a";
        ctx.lineWidth = 1.5 * sx;
        ctx.setLineDash([6 * sx, 5 * sx]);
        ctx.beginPath();
        ctx.moveTo(24 * sx, 108 * sy); ctx.lineTo(336 * sx, 108 * sy);
        ctx.moveTo(24 * sx, 134 * sy); ctx.lineTo(336 * sx, 134 * sy);
        ctx.moveTo(24 * sx, 204 * sy); ctx.lineTo(336 * sx, 204 * sy);
        ctx.moveTo(24 * sx, 834 * sy); ctx.lineTo(336 * sx, 834 * sy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.textAlign = "left";
        ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
        ctx.fillText("QTY      ITEMS", 28 * sx, 121 * sy);
        ctx.font = `600 ${Math.round(11 * sx)}px monospace`;
        ctx.fillText("99 ×     INSIDE JOKES", 28 * sx, 152 * sy);
        ctx.fillText("1  ×     QUALITY TIME", 28 * sx, 170 * sy);
        ctx.fillText("∞  ×     HAPPINESS", 28 * sx, 188 * sy);

        ctx.textAlign = "center";
        ctx.font = `700 ${Math.round(11 * sx)}px monospace`;
        ctx.fillText("••• SEE YOU IN THE NEXT FRAME! •••", w / 2, 854 * sy);

        // Full-width crisp barcode
        for (let bx = 28; bx < 330; bx += 5) {
          const bw = ((bx * 11) % 4 === 0) ? 3.6 : ((bx * 5) % 3 === 0 ? 2.2 : 1.2);
          ctx.fillRect(bx * sx, 872 * sy, bw * sx, 64 * sy);
        }
        ctx.restore();
        return;
      }

      if (t === "cl_navy_gold3") {
        ctx.save();
        ctx.fillStyle = "#e5d3a3";
        ctx.strokeStyle = "#e5d3a3";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 700 ${Math.round(38 * sx)}px Georgia, serif`;
        ctx.fillText("Snapera", w / 2, 792 * sy);
        ctx.font = `italic 600 ${Math.round(28 * sx)}px Georgia, serif`;
        ctx.fillText("♡  &  Memories  ♡", w / 2, 842 * sy);
        const now = new Date();
        const dt = `${String(now.getDate()).padStart(2,"0")}.${String(now.getMonth()+1).padStart(2,"0")}.${now.getFullYear()}`;
        ctx.font = `600 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(dt, w / 2, 888 * sy);
        ctx.font = `italic 500 ${Math.round(11 * sx)}px Georgia, serif`;
        ctx.fillText("#SnaperaMoments • @snapera.studio", w / 2, 916 * sy);
        ctx.restore();
        return;
      }

      if (t === "news_story3") {
        ctx.save();
        ctx.fillStyle = "#18181b";
        ctx.strokeStyle = "#18181b";
        // Top thin masthead strip
        ctx.lineWidth = 2 * sx;
        ctx.beginPath();
        ctx.moveTo(22 * sx, 22 * sy); ctx.lineTo(338 * sx, 22 * sy);
        ctx.moveTo(22 * sx, 56 * sy); ctx.lineTo(338 * sx, 56 * sy);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 700 ${Math.round(14 * sx)}px Georgia, serif`;
        ctx.fillText("✳  SNAPERA PRESS  ✳", w / 2, 39 * sy);

        // Headline
        ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SPECIAL EDITION", w / 2, 72 * sy);
        ctx.textAlign = "left"; ctx.fillText("VOL. 01, NO. 4", 22 * sx, 84 * sy);
        ctx.textAlign = "right"; ctx.fillText("2026", 338 * sx, 84 * sy);
        ctx.textAlign = "center";
        ctx.font = `italic 700 ${Math.round(24 * sx)}px Georgia, serif`;
        ctx.fillText("Capture your", w / 2, 88 * sy);
        ctx.font = `900 ${Math.round(35 * sx)}px Georgia, serif`;
        ctx.fillText("STORY TODAY", w / 2, 122 * sy);
        ctx.lineWidth = 3 * sx;
        ctx.beginPath(); ctx.moveTo(22 * sx, 142 * sy); ctx.lineTo(338 * sx, 142 * sy); ctx.stroke();

        // Mid black editorial callout box between slot 1 and slot 2
        ctx.fillStyle = "#18181b";
        ctx.fillRect(22 * sx, 354 * sy, 114 * sx, 46 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(12 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("WRITE YOUR", 79 * sx, 369 * sy);
        ctx.fillText("OWN STORY", 79 * sx, 386 * sy);
        ctx.fillStyle = "#3f3f46";
        ctx.textAlign = "left";
        ctx.font = `italic 600 ${Math.round(9.5 * sx)}px Georgia, serif`;
        ctx.fillText("Every day holds moments that will", 146 * sx, 364 * sy);
        ctx.fillText("never come again. This is your canvas", 146 * sx, 377 * sy);
        ctx.fillText("to capture parts of your story.", 146 * sx, 390 * sy);

        // Bottom paragraph + black newspaper footer bar
        ctx.fillStyle = "#27272a";
        ctx.font = `italic 600 ${Math.round(10 * sx)}px Georgia, serif`;
        ctx.fillText("Time moves quickly. What feels ordinary today", 22 * sx, 832 * sy);
        ctx.fillText("becomes deeply meaningful tomorrow. Keep every", 22 * sx, 848 * sy);
        ctx.fillText("laugh, smile, and warm moment right here.", 22 * sx, 864 * sy);

        ctx.fillStyle = "#18181b";
        ctx.fillRect(22 * sx, 892 * sy, 316 * sx, 32 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("PHOTOBOOTH   ✳   SNAPERA   ✳   NEWSPAPER", w / 2, 908 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_nutrition2") {
        ctx.save();
        ctx.fillStyle = "#18181b";
        // Top barcode
        for (let bx = 26; bx < 334; bx += 6) {
          const bw = ((bx * 9) % 4 === 0) ? 4 : 2;
          ctx.fillRect(bx * sx, 22 * sy, bw * sx, 46 * sy);
        }
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(21 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SERVING SIZE: 1 HEART", 24 * sx, 92 * sy);
        ctx.fillRect(24 * sx, 108 * sy, 312 * sx, 4 * sy);
        ctx.font = `700 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("INGREDIENTS: LOVE, LAUGHTER, WARM HUGS,", 24 * sx, 128 * sy);
        ctx.fillText("HONEST COMMUNICATION, PATIENCE, SHARED", 24 * sx, 144 * sy);
        ctx.fillText("DREAMS & PURE HAPPINESS.", 24 * sx, 160 * sy);

        // Bottom nutrition block
        ctx.font = `900 ${Math.round(26 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("NUTRITION", 24 * sx, 786 * sy);
        ctx.fillRect(24 * sx, 804 * sy, 312 * sx, 6 * sy);
        ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("LOVE", 28 * sx, 826 * sy); ctx.textAlign = "right"; ctx.fillText("100%", 332 * sx, 826 * sy);
        ctx.textAlign = "left"; ctx.fillText("TRUST & HAPPINESS", 28 * sx, 846 * sy); ctx.textAlign = "right"; ctx.fillText("∞%", 332 * sx, 846 * sy);
        ctx.fillRect(24 * sx, 862 * sy, 312 * sx, 3 * sy);
        ctx.textAlign = "center";
        ctx.font = `800 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 886 * sy);
        ctx.font = `700 ${Math.round(9.5 * sx)}px monospace`;
        ctx.fillText("BEST BEFORE: NEVER • MADE WITH 100% SINCERITY", w / 2, 910 * sy);
        ctx.fillStyle = "#dc2626";
        ctx.font = `800 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("KEEP STORED IN EACH OTHER'S HEART", w / 2, 932 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_kraft_cinema3") {
        ctx.save();
        // Top distressed brown cinema ticket box
        ctx.strokeStyle = "#7c5230";
        ctx.fillStyle = "#7c5230";
        ctx.lineWidth = 2 * sx;
        ctx.strokeRect(24 * sx, 22 * sy, 312 * sx, 122 * sy);
        ctx.lineWidth = 1 * sx;
        ctx.strokeRect(30 * sx, 28 * sy, 300 * sx, 110 * sy);
        ctx.beginPath();
        ctx.moveTo(64 * sx, 28 * sy); ctx.lineTo(64 * sx, 138 * sy);
        ctx.moveTo(296 * sx, 28 * sy); ctx.lineTo(296 * sx, 138 * sy);
        ctx.moveTo(64 * sx, 112 * sy); ctx.lineTo(296 * sx, 112 * sy);
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(33 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("CINEMA", w / 2, 56 * sy);
        ctx.fillText("TICKET", w / 2, 90 * sy);
        ctx.font = `800 ${Math.round(14 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ADMIT ONE", w / 2, 125 * sy);

        // Vertical serial numbers
        ctx.save(); ctx.translate(47 * sx, 83 * sy); ctx.rotate(-Math.PI / 2);
        ctx.font = `700 ${Math.round(11 * sx)}px monospace`; ctx.fillText("45612389", 0, 0); ctx.restore();
        ctx.save(); ctx.translate(313 * sx, 83 * sy); ctx.rotate(Math.PI / 2);
        ctx.font = `700 ${Math.round(11 * sx)}px monospace`; ctx.fillText("45612389", 0, 0); ctx.restore();

        // Bottom stub + vertical barcode
        const now = new Date();
        ctx.textAlign = "left";
        ctx.font = `700 ${Math.round(12 * sx)}px monospace`;
        ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}/${String(now.getFullYear()).slice(-2)}`, 24 * sx, 792 * sy);
        for (let by = 816; by < 932; by += 6) {
          const bh = ((by * 7) % 3 === 0) ? 3.5 : 1.8;
          ctx.fillRect(24 * sx, by * sy, 68 * sx, bh * sy);
        }

        // Right mini ticket badge
        ctx.fillStyle = "#f5ead6";
        ctx.strokeStyle = "#7c5230";
        ctx.lineWidth = 2 * sx;
        ctx.fillRect(116 * sx, 788 * sy, 220 * sx, 144 * sy);
        ctx.strokeRect(116 * sx, 788 * sy, 220 * sx, 144 * sy);
        ctx.fillStyle = "#7c5230";
        ctx.textAlign = "center";
        ctx.font = `900 ${Math.round(24 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("CINEMA TICKET", 226 * sx, 826 * sy);
        ctx.font = `700 ${Math.round(12 * sx)}px sans-serif`;
        ctx.fillText("★ ★ ★ ★ ★ ★", 226 * sx, 854 * sy);
        ctx.font = `800 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ADMIT ONE • SNAPERA", 226 * sx, 882 * sy);
        ctx.fillStyle = "#991b1b";
        ctx.font = `italic 800 ${Math.round(18 * sx)}px Georgia, serif`;
        ctx.fillText("Photo Star", 226 * sx, 912 * sy);
        ctx.restore();
        return;
      }

      if (t === "news_breaking4") {
        ctx.save();
        ctx.fillStyle = "#27272a";
        ctx.strokeStyle = "#27272a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(40 * sx)}px Georgia, serif`;
        ctx.fillText("Breaking News", w / 2, 46 * sy);
        ctx.lineWidth = 2 * sx;
        ctx.beginPath(); ctx.moveTo(22 * sx, 74 * sy); ctx.lineTo(338 * sx, 74 * sy); ctx.stroke();

        ctx.font = `700 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SPECIAL EDITION   ✳   SNAPERA STUDIOS   ✳   2026", w / 2, 92 * sy);

        ctx.font = `900 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("THE MAIN CHARACTER", w / 2, 134 * sy);
        ctx.fillText("IN THIS TOWN  📍", w / 2, 168 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_blue_movie4") {
        ctx.save();
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 1.6 * sx;
        ctx.strokeRect(36 * sx, 34 * sy, 288 * sx, 892 * sy);

        ctx.fillStyle = "#b91c1c";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 800 ${Math.round(40 * sx)}px Georgia, serif`;
        ctx.fillText("Movie", w / 2, 66 * sy);
        ctx.fillStyle = "#1e4e8c";
        ctx.font = `700 ${Math.round(11 * sx)}px sans-serif`;
        ctx.fillText("★  ★  ★", w / 2, 92 * sy);

        // Info table
        ctx.strokeStyle = "#b91c1c";
        ctx.lineWidth = 1.2 * sx;
        ctx.strokeRect(42 * sx, 104 * sy, 276 * sx, 44 * sy);
        ctx.beginPath();
        ctx.moveTo(186 * sx, 104 * sy); ctx.lineTo(186 * sx, 148 * sy);
        ctx.moveTo(252 * sx, 104 * sy); ctx.lineTo(252 * sx, 148 * sy);
        ctx.stroke();

        ctx.fillStyle = "#b91c1c";
        ctx.font = `700 ${Math.round(11 * sx)}px Georgia, serif`;
        ctx.fillText("Snapera • 19:30", 114 * sx, 126 * sy);
        ctx.font = `700 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("Row", 219 * sx, 115 * sy); ctx.fillText("Seat", 285 * sx, 115 * sy);
        ctx.font = `800 ${Math.round(17 * sx)}px monospace`;
        ctx.fillText("01", 219 * sx, 134 * sy); ctx.fillText("23", 285 * sx, 134 * sy);

        // Footer
        ctx.fillStyle = "#1e4e8c";
        ctx.font = `800 ${Math.round(8.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("THANK YOU ★ SEE YOU AGAIN ★ THANK YOU ★ SEE YOU AGAIN", w / 2, 886 * sy);
        ctx.fillStyle = "#b91c1c";
        ctx.font = `900 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("★  ADMIT MORE  ★", w / 2, 910 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_diner_checker4") {
        ctx.save();
        ctx.fillStyle = "#dc2626";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.save();
        ctx.translate(w / 2, 82 * sy);
        ctx.rotate(-0.04);
        ctx.font = `900 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = "#18181b";
        ctx.fillText("SNAPERA DINER CLUB", 0, -22 * sy);
        ctx.fillStyle = "#dc2626";
        ctx.font = `italic 900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("GOOD VIBES!", 0, 4 * sy);
        ctx.restore();

        // Cute retro diner yellow sparkles on corners
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 2 * sx;
        [
          { x: 38, y: 74, r: 13 },
          { x: 322, y: 92, r: 14 },
          { x: 328, y: 316, r: 12 },
          { x: 32, y: 506, r: 12 },
          { x: 326, y: 702, r: 14 }
        ].forEach(sp => {
          drawStarPolygon(ctx, sp.x * sx, sp.y * sy, 4, sp.r * sx, sp.r * 0.34 * sx);
          ctx.fill();
          ctx.stroke();
        });

        ctx.fillStyle = "#dc2626";
        ctx.font = `800 ${Math.round(16 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("★  snapera  ★", w / 2, 902 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_ocean_scrap4") {
        ctx.save();
        ctx.fillStyle = "#1d4ed8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 46 * sy);
        ctx.font = `italic 700 ${Math.round(17 * sx)}px Georgia, serif`;
        ctx.fillText("painted blue moments", w / 2, 78 * sy);

        // Cobalt star doodles + 2026 sticker badge
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 2.5 * sx;
        drawStarPolygon(ctx, 56 * sx, 118 * sy, 5, 22 * sx, 9 * sx); ctx.stroke();
        drawStarPolygon(ctx, 310 * sx, 892 * sy, 5, 26 * sx, 11 * sx);
        ctx.fillStyle = "#2563eb"; ctx.fill();
        ctx.fillStyle = "#ffffff";
        drawStarPolygon(ctx, 310 * sx, 892 * sy, 5, 13 * sx, 5 * sx); ctx.fill();

        // Cutout "2026" pills overlapping middle
        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(22 * sx, 502 * sy, 76 * sx, 28 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(16 * sx)}px monospace`;
        ctx.fillText("2026", 60 * sx, 517 * sy);

        // Blue "!!" badge on right
        ctx.fillStyle = "#2563eb";
        ctx.font = `900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("!!", 326 * sx, 332 * sy);

        ctx.fillStyle = "#1d4ed8";
        ctx.font = `700 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("everyday • everynight • snapera", 150 * sx, 920 * sy);
        ctx.restore();
        return;
      }

      if (t === "film_retro_tv4") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 38 * sy);
        // Subtle glossy CRT screen inner bezel highlight
        layout.slots.forEach(slot => {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = "rgba(255,255,255,0.22)";
          ctx.lineWidth = 3 * sx;
          ctx.stroke();
          ctx.restore();
        });
        ctx.restore();
        return;
      }

      if (t === "th_blue_doodle3") {
        ctx.save();
        const now = new Date();
        ctx.fillStyle = "#1e3a8a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(14 * sx)}px monospace`;
        ctx.fillText(`${String(now.getDate()).padStart(2,"0")}/${String(now.getMonth()+1).padStart(2,"0")}/${String(now.getFullYear()).slice(-2)}`, w / 2, 32 * sy);

        // Cute pastel stars & blue heart doodles
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#1e3a8a";
        ctx.lineWidth = 2.2 * sx;
        [{ x: 46, y: 66, r: 16 }, { x: 314, y: 72, r: 15 }, { x: 320, y: 368, r: 14 }, { x: 44, y: 626, r: 14 }].forEach(st => {
          drawStarPolygon(ctx, st.x * sx, st.y * sy, 5, st.r * sx, st.r * 0.48 * sx);
          ctx.fill(); ctx.stroke();
        });

        // Cute pill badges
        ctx.fillStyle = "#1d4ed8";
        ctx.font = `900 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("★ Cute ★", 180 * sx, 76 * sy);
        ctx.fillStyle = "#1e3a8a";
        ctx.font = `900 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", w / 2, 916 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_wavy_white3" || t === "th_wavy_navy3") {
        const isNavy = t === "th_wavy_navy3";
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isNavy ? "#facc15" : "#283593";
        ctx.font = `900 ${Math.round(24 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", w / 2, 38 * sy);
        ctx.font = `800 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("PHOTOBOX", w / 2, 66 * sy);

        // Footer LOVE YOURSELF
        ctx.fillStyle = isNavy ? "#facc15" : "#283593";
        ctx.font = `900 ${Math.round(30 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("✿ LOVE ✿", w / 2, 874 * sy);
        ctx.fillStyle = isNavy ? "#ec4899" : "#283593";
        ctx.font = `900 ${Math.round(32 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("YOURSELF", w / 2, 912 * sy);
        ctx.restore();
        return;
      }

      if (t === "tkt_red_stamp3") {
        ctx.save();
        ctx.fillStyle = "#b91c1c";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `italic 600 ${Math.round(26 * sx)}px Georgia, serif`;
        ctx.fillText("A Box Of Memories", w / 2, 114 * sy);
        ctx.fillStyle = "#451a03";
        ctx.font = `900 ${Math.round(38 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("snapera", w / 2, 868 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_ruby_arch3") {
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(34 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", w / 2, 48 * sy);
        // Subtle inner white arch hairline
        layout.slots.forEach(slot => {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = "rgba(255,255,255,0.45)";
          ctx.lineWidth = 2.5 * sx;
          ctx.stroke();
          ctx.restore();
        });
        // Cream ribbon bow accent at bottom-right
        ctx.fillStyle = "#fef3c7";
        ctx.beginPath(); ctx.ellipse(300 * sx, 896 * sy, 24 * sx, 12 * sx, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(326 * sx, 896 * sy, 24 * sx, 12 * sx, 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath(); ctx.arc(313 * sx, 896 * sy, 7 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return;
      }

      if (t === "social_playlist_dark3" || t === "social_playlist_light3") {
        const isDarkCard = t === "social_playlist_dark3";
        ctx.save();
        // Top header outside card
        ctx.fillStyle = isDarkCard ? "#27272a" : "#ffffff";
        ctx.strokeStyle = isDarkCard ? "#27272a" : "#ffffff";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(16 * sx)}px Georgia, serif`;
        ctx.fillText("Snapera's Playlist", 28 * sx, 48 * sy);
        ctx.lineWidth = 1.5 * sx;
        ctx.beginPath(); ctx.moveTo(196 * sx, 48 * sy); ctx.lineTo(334 * sx, 48 * sy); ctx.stroke();

        // Song title & player controls inside card
        const txtCol = isDarkCard ? "#ffffff" : "#27272a";
        const subCol = isDarkCard ? "#d4d4d8" : "#71717a";
        ctx.fillStyle = txtCol;
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("ABOUT YOU", 44 * sx, 804 * sy);
        ctx.fillStyle = subCol;
        ctx.font = `600 ${Math.round(10 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("Snapera Studio", 44 * sx, 820 * sy);

        // Progress bar
        ctx.fillStyle = isDarkCard ? "#71717a" : "#d4d4d8";
        ctx.fillRect(44 * sx, 838 * sy, 272 * sx, 3 * sy);
        ctx.fillStyle = txtCol;
        ctx.fillRect(44 * sx, 838 * sy, 62 * sx, 3 * sy);
        ctx.beginPath(); ctx.arc(106 * sx, 839.5 * sy, 5.5 * sx, 0, Math.PI * 2); ctx.fill();

        // Controls
        ctx.textAlign = "center";
        ctx.font = `700 ${Math.round(16 * sx)}px sans-serif`;
        ctx.fillText("⇄", 64 * sx, 876 * sy);
        ctx.fillText("⏮", 118 * sx, 876 * sy);
        ctx.beginPath(); ctx.arc(180 * sx, 876 * sy, 20 * sx, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isDarkCard ? "#4b4b4f" : "#ffffff";
        ctx.beginPath();
        ctx.moveTo(175 * sx, 867 * sy); ctx.lineTo(190 * sx, 876 * sy); ctx.lineTo(175 * sx, 885 * sy);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = txtCol;
        ctx.fillText("⏭", 242 * sx, 876 * sy);
        ctx.fillText("↻", 296 * sx, 876 * sy);
        ctx.restore();
        return;
      }

      if (t === "ed_cobalt_grad3") {
        ctx.save();
        ctx.fillStyle = "#1d4ed8";
        ctx.strokeStyle = "#1d4ed8";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(22 * sx)}px sans-serif`;
        ctx.fillText("✳", 32 * sx, 46 * sy);
        ctx.lineWidth = 1.6 * sx;
        ctx.beginPath(); ctx.moveTo(64 * sx, 46 * sy); ctx.lineTo(278 * sx, 46 * sy); ctx.stroke();
        ctx.textAlign = "right";
        ctx.font = `900 ${Math.round(14 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("1.0", 328 * sx, 46 * sy);

        ctx.textAlign = "center";
        ctx.font = `900 ${Math.round(42 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("EVERY", w / 2, 102 * sy);
        ctx.fillText("MOMENT", w / 2, 140 * sy);
        ctx.fillStyle = "#0f172a";
        ctx.font = `italic 800 ${Math.round(26 * sx)}px Georgia, serif`;
        ctx.fillText("matters", w / 2, 120 * sy);

        // Cobalt barcode
        ctx.fillStyle = "#1d4ed8";
        ctx.strokeRect(86 * sx, 174 * sy, 188 * sx, 40 * sy);
        for (let bx = 94; bx < 268; bx += 5) {
          const bw = ((bx * 7) % 3 === 0) ? 3 : 1.5;
          ctx.fillRect(bx * sx, 180 * sy, bw * sx, 28 * sy);
        }
        ctx.restore();
        return;
      }

      if (t === "th_kpop_scrap3") {
        ctx.save();
        // Top bubbly white title + green tape
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAP", 24 * sx, 48 * sy);

        ctx.save();
        ctx.translate(150 * sx, 84 * sy);
        ctx.rotate(-0.08);
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(-90 * sx, -14 * sy, 180 * sx, 28 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = `800 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SPECIAL MOMENTS", 0, 1 * sy);
        ctx.restore();

        // Red 5-star row between slot 1 and slot 2
        ctx.fillStyle = "#ef4444";
        for (let i = 0; i < 5; i++) {
          drawStarPolygon(ctx, (124 + i * 38) * sx, 366 * sy, 5, 11 * sx, 5 * sx);
          ctx.fill();
        }
        // Yellow squiggle on left
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3 * sx;
        ctx.beginPath();
        ctx.moveTo(12 * sx, 330 * sy); ctx.lineTo(54 * sx, 342 * sy);
        ctx.lineTo(14 * sx, 356 * sy); ctx.lineTo(52 * sx, 370 * sy);
        ctx.stroke();

        // White shooting sparkle + red quote strip at bottom
        ctx.fillStyle = "#ffffff";
        drawStarPolygon(ctx, 56 * sx, 634 * sy, 4, 22 * sx, 6 * sx); ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(114 * sx, 892 * sy, 220 * sx, 36 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = `italic 800 ${Math.round(15 * sx)}px Georgia, serif`;
        ctx.fillText("YOU ARE MY STAR ★", 224 * sx, 910 * sy);

        ctx.fillStyle = "#facc15";
        ctx.font = `${Math.round(28 * sx)}px sans-serif`;
        ctx.fillText("♥", 56 * sx, 910 * sy);
        ctx.restore();
        return;
      }

      if (t === "th_hangtag3") {
        ctx.save();
        // Bubbly red-outlined header "snapera"
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(44 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.lineWidth = 9 * sx;
        ctx.strokeStyle = "#dc2626";
        ctx.strokeText("snapera", w / 2, 106 * sy);
        ctx.fillStyle = "#ffffff";
        ctx.fillText("snapera", w / 2, 106 * sy);

        ctx.fillStyle = "#3f3f46";
        ctx.textAlign = "right";
        ctx.font = `700 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("vol. 1", 318 * sx, 144 * sy);

        // Number badges 01 (red), 02 (amber), 03 (red) + cute star stickers
        const badges = [
          { x: 64, y: 176, col: "#dc2626", txt: "01", sx: 298, sy: 392, scol: "#facc15" },
          { x: 296, y: 636, col: "#eab308", txt: "02", sx: 306, sy: 616, scol: "#059669" },
          { x: 64, y: 880, col: "#dc2626", txt: "03", sx: 320, sy: 822, scol: "#059669" }
        ];
        badges.forEach(b => {
          ctx.fillStyle = b.scol;
          drawStarPolygon(ctx, b.sx * sx, b.sy * sy, 5, 16 * sx, 8 * sx);
          ctx.fill();
          ctx.fillStyle = b.col;
          ctx.beginPath(); ctx.arc(b.x * sx, b.y * sy, 22 * sx, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.font = `900 ${Math.round(17 * sx)}px "Bricolage Grotesque", sans-serif`;
          ctx.fillText(b.txt, b.x * sx, b.y * sy + 1 * sy);
        });

        ctx.fillStyle = "#3f3f46";
        ctx.textAlign = "center";
        ctx.font = `700 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("#thenewlovelanguage • snapera", w / 2, 922 * sy);
        ctx.restore();
        return;
      }

      if (t === "tk_boarding_air") {
        ctx.save();
        // Dashed vertical perforation line dividing main pass & right stub
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.4 * sx;
        ctx.setLineDash([4 * sx, 3 * sx]);
        ctx.beginPath();
        ctx.moveTo(246 * sx, 0);
        ctx.lineTo(246 * sx, 54 * sy);
        ctx.stroke();

        ctx.strokeStyle = "#cbc6bc";
        ctx.beginPath();
        ctx.moveTo(246 * sx, 54 * sy);
        ctx.lineTo(246 * sx, 252 * sy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Header text in burgundy bar
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA AIR  ✈", 124 * sx, 28 * sy);
        ctx.font = `800 ${Math.round(13 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("USA ✈ CN", 303 * sx, 28 * sy);

        // Big route typography on left
        ctx.fillStyle = "#12121a";
        ctx.font = `900 ${Math.round(36 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("USA", 60 * sx, 118 * sy);
        ctx.fillStyle = "#8a8680";
        ctx.font = `700 ${Math.round(28 * sx)}px sans-serif`;
        ctx.fillText("✈", 126 * sx, 118 * sy);
        ctx.fillStyle = "#12121a";
        ctx.font = `900 ${Math.round(36 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("CN", 184 * sx, 118 * sy);

        // Horizontal barcode on bottom-left of ticket
        ctx.fillStyle = "#18181b";
        const bx0 = 18 * sx, by0 = 178 * sy, bh = 38 * sy;
        const barPattern = [2,1,3,1,1,2,1,4,1,2,1,1,3,2,1,2,1,3,1,2,1,1,2,3,1,2];
        let bx = bx0;
        barPattern.forEach((bw, idx) => {
          if (idx % 2 === 0) ctx.fillRect(bx, by0, bw * 1.45 * sx, bh);
          bx += bw * 1.55 * sx;
        });

        // Flight info columns next to barcode
        ctx.textAlign = "left";
        ctx.fillStyle = "#78716c";
        ctx.font = `700 ${Math.round(7.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("FLIGHT", 104 * sx, 184 * sy);
        ctx.fillText("GATE", 148 * sx, 184 * sy);
        ctx.fillText("SEAT", 178 * sx, 184 * sy);
        ctx.fillText("DEPART", 206 * sx, 184 * sy);

        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SN 6815", 104 * sx, 198 * sy);
        ctx.fillText("15", 148 * sx, 198 * sy);
        ctx.fillText("18A", 178 * sx, 198 * sy);
        ctx.fillStyle = "#991b1b";
        ctx.font = `800 ${Math.round(8.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("AUG 16", 206 * sx, 197 * sy);
        ctx.fillText("10:15", 206 * sx, 208 * sy);

        // Right stub metadata + mini QR + vertical barcode
        ctx.fillStyle = "#78716c";
        ctx.font = `700 ${Math.round(7.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("NAME", 254 * sx, 70 * sy);
        ctx.strokeStyle = "#a8a29e";
        ctx.lineWidth = 1 * sx;
        ctx.beginPath(); ctx.moveTo(254 * sx, 84 * sy); ctx.lineTo(318 * sx, 84 * sy); ctx.stroke();

        ctx.fillText("FLIGHT", 254 * sx, 98 * sy);
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SN 6815", 254 * sx, 110 * sy);

        ctx.fillStyle = "#78716c";
        ctx.font = `700 ${Math.round(7 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("GATE", 254 * sx, 126 * sy);
        ctx.fillText("SEAT", 286 * sx, 126 * sy);
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("15", 254 * sx, 138 * sy);
        ctx.fillText("18A", 286 * sx, 138 * sy);

        ctx.fillStyle = "#78716c";
        ctx.font = `700 ${Math.round(7 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("DEPARTURE", 254 * sx, 154 * sy);
        ctx.fillStyle = "#18181b";
        ctx.font = `800 ${Math.round(9 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("10:15 AM", 254 * sx, 166 * sy);

        // Mini procedural QR code on right stub
        const qx = 256 * sx, qy = 178 * sy, qCell = 4.6 * sx;
        const qrGrid = [
          [1,1,1,0,1,0,1,1,1],
          [1,0,1,1,0,1,1,0,1],
          [1,1,1,0,1,0,1,1,1],
          [0,1,0,1,1,1,0,1,0],
          [1,0,1,0,1,0,1,0,1],
          [0,1,1,1,0,1,0,1,0],
          [1,1,1,0,1,0,1,0,1],
          [1,0,1,1,0,1,0,1,1],
          [1,1,1,0,1,1,1,0,1]
        ];
        ctx.fillStyle = "#18181b";
        qrGrid.forEach((row, r) => row.forEach((v, c) => {
          if (v) ctx.fillRect(qx + c * qCell, qy + r * qCell, qCell - 0.3, qCell - 0.3);
        }));

        // Vertical barcode strip along far right of stub
        const vbx = 326 * sx, vbw = 20 * sx;
        let vby = 66 * sy;
        for (let k = 0; k < 44; k++) {
          const th = ((k * 7 + 3) % 3 + 1) * 1.15 * sy;
          if (k % 2 === 0) ctx.fillRect(vbx, vby, vbw, th);
          vby += th + 1.4 * sy;
        }

        // Rotated brand label beside bottom-left photo
        ctx.save();
        ctx.translate(14 * sx, 706 * sy);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = "#18181b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `900 ${Math.round(12 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA  ———", 0, 0);
        ctx.restore();

        // Bottom burgundy footer details
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = 1.2 * sx;
        ctx.setLineDash([3 * sx, 3 * sx]);
        ctx.beginPath();
        ctx.moveTo(122 * sx, 888 * sy); ctx.lineTo(122 * sx, 944 * sy);
        ctx.moveTo(238 * sx, 888 * sy); ctx.lineTo(238 * sx, 944 * sy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.textAlign = "left";
        ctx.font = `700 ${Math.round(7.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("🌐 DESTINATION", 16 * sx, 906 * sy);
        ctx.fillText("✈ DATE", 136 * sx, 906 * sy);
        ctx.fillText("📷 PHOTOBOOTH", 252 * sx, 906 * sy);

        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(11 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("CHINA", 16 * sx, 924 * sy);
        ctx.fillText("AUG 16, 2026", 136 * sx, 924 * sy);
        ctx.fillText("SNAPERA", 252 * sx, 924 * sy);

        ctx.restore();
        return;
      }

      if (t === "tk_music_crimson") {
        ctx.save();
        // Music Player UI inside the lower part of the dark card (y: 702..852)
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.font = `600 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("iPad", 44 * sx, 712 * sy);

        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(16 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("Stuck with U", 44 * sx, 732 * sy);

        ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
        ctx.font = `500 ${Math.round(12 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("Snapera Studio Sessions", 44 * sx, 750 * sy);

        // Progress bar + timestamps
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.font = `600 ${Math.round(9.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("3:07", 44 * sx, 772 * sy);
        ctx.textAlign = "right";
        ctx.fillText("-0:40", 316 * sx, 772 * sy);

        // Track bar
        const barX = 74 * sx, barY = 770 * sy, barW = 208 * sx, barH = 4 * sy;
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(barX, barY, barW, barH, 2 * sx);
        else ctx.rect(barX, barY, barW, barH);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(barX, barY, barW * 0.78, barH, 2 * sx);
        else ctx.rect(barX, barY, barW * 0.78, barH);
        ctx.fill();

        // Playback control icons row (y = 804)
        const cy = 804 * sy;
        ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
        ctx.textAlign = "center";
        ctx.font = `600 ${Math.round(16 * sx)}px sans-serif`;
        ctx.fillText("☆", 58 * sx, cy);

        // Rewind (◀◀)
        ctx.beginPath();
        ctx.moveTo(132 * sx, cy); ctx.lineTo(145 * sx, cy - 8 * sy); ctx.lineTo(145 * sx, cy + 8 * sy); ctx.closePath();
        ctx.moveTo(120 * sx, cy); ctx.lineTo(133 * sx, cy - 8 * sy); ctx.lineTo(133 * sx, cy + 8 * sy); ctx.closePath();
        ctx.fill();

        // Pause (❚❚)
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(171 * sx, cy - 11 * sy, 6 * sx, 22 * sy);
        ctx.fillRect(183 * sx, cy - 11 * sy, 6 * sx, 22 * sy);

        // Forward (▶▶)
        ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
        ctx.beginPath();
        ctx.moveTo(228 * sx, cy); ctx.lineTo(215 * sx, cy - 8 * sy); ctx.lineTo(215 * sx, cy + 8 * sy); ctx.closePath();
        ctx.moveTo(240 * sx, cy); ctx.lineTo(227 * sx, cy - 8 * sy); ctx.lineTo(227 * sx, cy + 8 * sy); ctx.closePath();
        ctx.fill();

        // AirPlay-style concentric waves on right
        ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
        ctx.lineWidth = 1.6 * sx;
        ctx.beginPath(); ctx.arc(302 * sx, cy, 4 * sx, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(302 * sx, cy, 8 * sx, -Math.PI * 0.8, Math.PI * 0.2); ctx.stroke();

        // Volume bar at bottom of dark card
        const vy = 836 * sy;
        ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(62 * sx, vy, 236 * sx, 3.5 * sy, 2 * sx);
        else ctx.rect(62 * sx, vy, 236 * sx, 3.5 * sy);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(62 * sx, vy, 150 * sx, 3.5 * sy, 2 * sx);
        else ctx.rect(62 * sx, vy, 150 * sx, 3.5 * sy);
        ctx.fill();

        // Studio badge stamp in crimson footer below card
        ctx.save();
        ctx.translate(w / 2, 914 * sy);
        ctx.rotate(-0.06);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = `900 ${Math.round(20 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText("SNAPERA", 0, 0);
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.font = `700 ${Math.round(8.5 * sx)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText("SELF-PHOTO BOOTH", 0, 18 * sy);
        ctx.restore();

        ctx.restore();
        return;
      }
    }

    const decorImgCache = {};
    function ensureDecorImage(src, onLoadCb) {
      if (!src) return null;
      if (decorImgCache[src]) return decorImgCache[src];
      const img = new Image();
      img.onload = () => {
        decorImgCache[src] = img;
        if (onLoadCb) onLoadCb();
      };
      img.src = src;
      return null;
    }

    function drawTemplateDecorations(ctx, decorations, sx = 1, sy = 1, selectedDecorIdx = -1) {
      if (!decorations || !decorations.length) return;
      decorations.forEach((d, idx) => {
        const cx = d.x * sx;
        const cy = d.y * sy;
        const rot = ((d.rotation || 0) * Math.PI) / 180;
        const sz = (d.size || 48) * sx;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);

        let boxW = sz * 1.15;
        let boxH = sz * 1.15;

        if (d.kind === "image" && d.src) {
          const img = ensureDecorImage(d.src, () => {
            if (state.mode === "admin" && state.builder.mode === "editor") renderBuilderCanvas();
          });
          if (img && img.complete && img.naturalWidth > 0) {
            const aspect = img.naturalHeight / img.naturalWidth;
            const drawW = sz;
            const drawH = sz * aspect;
            boxW = drawW + 10 * sx;
            boxH = drawH + 10 * sy;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          }
        } else if (d.kind === "text") {
          ctx.font = `800 ${Math.round(sz)}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = d.color || "#ffffff";
          const txt = d.content || "SNAPERA";
          const tw = ctx.measureText(txt).width;
          boxW = tw + 16 * sx;
          boxH = sz + 12 * sy;
          ctx.fillText(txt, 0, 0);
        } else {
          ctx.fillStyle = "#12121a";
          ctx.font = `${Math.round(sz)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(d.content || "✨", 0, 0);
        }

        if (idx === selectedDecorIdx) {
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 2 * sx;
          ctx.setLineDash([5 * sx, 4 * sx]);
          ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
        }
        ctx.restore();
      });
    }

    function drawLayoutSchematic(canvas, layout) {
      const ctx = canvas.getContext("2d");
      const sx = canvas.width / layout.canvasW;
      const sy = canvas.height / layout.canvasH;

      drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);

      layout.slots.forEach((slot, i) => {
        ctx.save();
        clipSlotShape(ctx, slot, sx, sy);
        ctx.fillStyle = (layout.themeId && layout.themeId.startsWith("th_")) ? "#9b879a" : "#c7dcf2";
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${Math.round(28 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const num = layout.isTwin ? (slot.sourceIdx + 1) : (i + 1);
        ctx.fillText(String(num), (slot.x + slot.w / 2) * sx, (slot.y + slot.h / 2) * sy);
      });

      drawThemeForeground(ctx, layout, canvas.width, canvas.height, false);

      if (layout.overlayDataUrl && overlayImgCache[layout.id]) {
        ctx.drawImage(overlayImgCache[layout.id], 0, 0, canvas.width, canvas.height);
      }
      if (layout.decorations && layout.decorations.length) {
        drawTemplateDecorations(ctx, layout.decorations, sx, sy, -1);
      }

      if (!layout.hasBuiltInFooter) {
        ctx.fillStyle = layout.customTextCol || "#12121a";
        ctx.font = `800 ${Math.round(18 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(layout.customFooter || state.admin.brandName, canvas.width / 2, canvas.height - 40 * sy);
      }
    }

    /* ================================================================
       10. SINGLE REAL CAMERA & ROCK-SOLID SELECTIVE RETAKE
       ================================================================ */
    function initCaptureScreen() {
      state.camera.selectedRetakeSlot = -1;
      const req = getRequiredShotCount();
      if (state.capturedPhotos.length !== req) {
        state.capturedPhotos = new Array(req).fill(null);
      }
      state.camera.isCapturing = false;
      state.camera.activeSlotIdx = -1;
      state.camera.mirror = state.admin.mirrorDefault;
      state.camera.facingMode = state.admin.facingModeDefault || "user";
      state.camera.sessionToken++;
      updateCameraUI();
      renderCapturePreview();
      startWebcam();
    }

    async function startWebcam() {
      stopWebcam();
      const statusChip = document.getElementById("camLiveStatusChip");
      const statusText = document.getElementById("camLiveStatusText");
      const fallback = document.getElementById("cameraFallbackOverlay");
      const video = document.getElementById("webcamVideo");

      statusText.textContent = "Menghubungkan Kamera...";
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("Browser tidak mendukung akses kamera langsung.");
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: state.camera.facingMode,
            width: { ideal: 1280 },
            height: { ideal: 960 }
          },
          audio: false
        });
        state.camera.stream = stream;
        state.camera.ready = true;
        video.srcObject = stream;
        await video.play().catch(() => {});
        fallback.classList.add("hidden");
        statusChip.className = "px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold flex items-center gap-1.5";
        statusText.textContent = state.camera.facingMode === "user" ? "Kamera Depan • LIVE" : "Kamera Belakang • LIVE";
        updateCameraUI();
      } catch (err) {
        state.camera.ready = false;
        statusChip.className = "px-3 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center gap-1.5";
        statusText.textContent = "Kamera Tidak Aktif";
        document.getElementById("cameraErrorMsg").textContent =
          "Akses kamera belum diizinkan atau tidak terdeteksi. Klik Aktifkan Kamera, atau unggah foto langsung dari perangkat.";
        fallback.classList.remove("hidden");
        updateCameraUI();
      }
    }

    function stopWebcam() {
      cancelCaptureCountdown();
      if (state.camera.stream) {
        state.camera.stream.getTracks().forEach(t => t.stop());
        state.camera.stream = null;
      }
      state.camera.ready = false;
      const video = document.getElementById("webcamVideo");
      if (video) video.srcObject = null;
    }

    function cancelCaptureCountdown() {
      state.camera.sessionToken++;
      if (state.camera.countdownInterval) {
        clearInterval(state.camera.countdownInterval);
        state.camera.countdownInterval = null;
      }
      state.camera.isCapturing = false;
      state.camera.activeSlotIdx = -1;
      const ov = document.getElementById("countdownOverlay");
      if (ov) ov.classList.add("hidden");
    }

    function updateCameraUI() {
      document.getElementById("mirrorStateText").textContent = state.camera.mirror ? "ON" : "OFF";
      const video = document.getElementById("webcamVideo");
      if (video) video.style.transform = `scaleX(${state.camera.mirror ? -1 : 1})`;

      const req = getRequiredShotCount();
      const filled = state.capturedPhotos.filter(Boolean).length;
      const nextEmpty = state.capturedPhotos.findIndex(p => !p);
      document.getElementById("captureProgressBadge").textContent = `${filled} / ${req}`;
      document.getElementById("btnRetakeAll").classList.toggle("hidden", filled === 0 || state.camera.isCapturing);

      const allDone = filled === req;
      document.getElementById("btnGoToEditor").disabled = !allDone || state.camera.isCapturing;
      document.getElementById("btnExpressSkip").disabled = !allDone || state.camera.isCapturing;
      document.getElementById("btnTriggerShutter").disabled = state.camera.isCapturing || allDone || !state.camera.ready;
      document.getElementById("btnSingleShot").disabled = state.camera.isCapturing || allDone || !state.camera.ready;

      const banner = document.getElementById("captureStatusBanner");
      if (state.camera.isCapturing && state.camera.activeSlotIdx >= 0) {
        const isRetaking = Boolean(state.capturedPhotos[state.camera.activeSlotIdx]);
        banner.textContent = isRetaking
          ? `Retake Foto #${state.camera.activeSlotIdx + 1} — Bersiap...`
          : `Bersiap untuk Foto #${state.camera.activeSlotIdx + 1} dari ${req}...`;
      } else if (allDone) {
        banner.textContent = state.camera.selectedRetakeSlot >= 0
          ? `Foto #${state.camera.selectedRetakeSlot + 1} dipilih — tekan tombol Retake di kanan.`
          : "Semua foto lengkap! Pilih foto di strip untuk Retake atau lanjut.";
        document.getElementById("btnShutterLabel").textContent = "Foto Lengkap ✓";
      } else if (!state.camera.ready) {
        banner.textContent = "Aktifkan kamera atau unggah foto untuk memulai";
        document.getElementById("btnShutterLabel").textContent = "Menunggu Kamera";
      } else {
        banner.textContent = `Siap untuk Foto ${nextEmpty + 1} dari ${req}`;
        document.getElementById("btnShutterLabel").textContent = filled === 0 ? "Ambil Semua Otomatis" : `Lanjutkan Sisa (${req - filled})`;
      }
    }

    function captureWebcamFrameToDataURL(targetW = 960, targetH = 720, quality = 0.92) {
      const video = document.getElementById("webcamVideo");
      const vw = video.videoWidth || 1280;
      const vh = video.videoHeight || 960;
      const off = document.createElement("canvas");
      off.width = targetW;
      off.height = targetH;
      const ctx = off.getContext("2d");

      ctx.save();
      ctx.translate(off.width / 2, off.height / 2);
      if (state.camera.mirror) ctx.scale(-1, 1);
      const scale = Math.max(off.width / vw, off.height / vh);
      ctx.drawImage(video, -(vw * scale) / 2, -(vh * scale) / 2, vw * scale, vh * scale);
      ctx.restore();
      return off.toDataURL("image/jpeg", quality);
    }

    function runSingleCountdown(slotIndex, seconds = state.admin.initialCountdown) {
      return new Promise((resolve) => {
        const token = state.camera.sessionToken;
        state.camera.activeSlotIdx = slotIndex;
        updateCameraUI();
        renderCapturePreview();

        const overlay = document.getElementById("countdownOverlay");
        const numEl = document.getElementById("countdownNumber");
        overlay.classList.remove("hidden");

        let count = Math.max(1, seconds);
        numEl.textContent = count;
        playTone(660, 0.08);

        // Record a rolling live burst (up to 5 frames) during countdown for this slot's own Live GIF motion
        const burstUrls = [];
        const recordBurstFrame = () => {
          if (token !== state.camera.sessionToken || state.screen !== "capture") return;
          try {
            burstUrls.push(captureWebcamFrameToDataURL(480, 360, 0.84));
            if (burstUrls.length > 5) burstUrls.shift();
          } catch (_) {}
        };
        recordBurstFrame();
        const burstInterval = setInterval(recordBurstFrame, 260);

        state.camera.countdownInterval = setInterval(() => {
          if (token !== state.camera.sessionToken || state.screen !== "capture") {
            clearInterval(burstInterval);
            clearInterval(state.camera.countdownInterval);
            state.camera.countdownInterval = null;
            overlay.classList.add("hidden");
            resolve(false);
            return;
          }
          count--;
          if (count > 0) {
            numEl.textContent = count;
            playTone(660, 0.08);
          } else {
            clearInterval(burstInterval);
            clearInterval(state.camera.countdownInterval);
            state.camera.countdownInterval = null;
            overlay.classList.add("hidden");

            const flash = document.getElementById("flashOverlay");
            flash.classList.remove("hidden", "shutter-flash");
            void flash.offsetWidth;
            flash.classList.add("shutter-flash");
            playShutterSound();

            const dataUrl = captureWebcamFrameToDataURL(960, 720, 0.92);
            Promise.all([loadImageObj(dataUrl), ...burstUrls.map(u => loadImageObj(u).catch(() => null))]).then(([imgObj, ...burstImgs]) => {
              if (token !== state.camera.sessionToken) return resolve(false);
              const liveFrames = [...burstImgs.filter(Boolean), imgObj];
              state.capturedPhotos[slotIndex] = { src: dataUrl, img: imgObj, liveFrames };
              renderCapturePreview();
              updateCameraUI();
              setTimeout(() => {
                flash.classList.add("hidden");
                resolve(true);
              }, 340);
            });
          }
        }, 850);
      });
    }

    async function runAutoCaptureSequence() {
      if (state.camera.isCapturing || !state.camera.ready) return;
      state.camera.isCapturing = true;
      const token = state.camera.sessionToken;
      updateCameraUI();
      const req = getRequiredShotCount();
      for (let i = 0; i < req; i++) {
        if (token !== state.camera.sessionToken || state.screen !== "capture") break;
        if (!state.capturedPhotos[i]) {
          const ok = await runSingleCountdown(i, state.admin.initialCountdown);
          if (!ok) break;
        }
      }
      if (token === state.camera.sessionToken) {
        state.camera.isCapturing = false;
        state.camera.activeSlotIdx = -1;
        updateCameraUI();
        renderCapturePreview();
        if (state.admin.flowMode === "express" && state.capturedPhotos.every(Boolean)) {
          showToast("Mode Express aktif — langsung menuju Review & Unduh!", "info");
          setTimeout(() => {
            if (state.screen === "capture") prepareDefaultEditorStateAndGo("review");
          }, 800);
        }
      }
    }

    async function runSingleNextShot() {
      if (state.camera.isCapturing || !state.camera.ready) return;
      const nextIdx = state.capturedPhotos.findIndex(p => !p);
      if (nextIdx === -1) return;
      state.camera.isCapturing = true;
      const token = state.camera.sessionToken;
      updateCameraUI();
      await runSingleCountdown(nextIdx, state.admin.initialCountdown);
      if (token === state.camera.sessionToken) {
        state.camera.isCapturing = false;
        state.camera.activeSlotIdx = -1;
        updateCameraUI();
        renderCapturePreview();
      }
    }

    async function retakeSpecificSlot(slotIdx) {
      if (state.camera.isCapturing) return;
      if (!state.camera.ready) {
        showToast("Aktifkan kamera terlebih dahulu untuk retake.", "warn");
        return;
      }
      state.camera.isCapturing = true;
      const token = state.camera.sessionToken;
      updateCameraUI();
      showToast(`Retake Foto #${slotIdx + 1} — bersiap di depan kamera!`, "info");
      await runSingleCountdown(slotIdx, state.admin.initialCountdown);
      if (token === state.camera.sessionToken) {
        state.camera.isCapturing = false;
        state.camera.activeSlotIdx = -1;
        state.camera.selectedRetakeSlot = -1;
        updateCameraUI();
        renderCapturePreview();
        showToast(`Foto #${slotIdx + 1} berhasil diperbarui!`, "success");
      }
    }

    function renderCapturePreview() {
      const layout = getCurrentLayout();
      const canvas = document.getElementById("capturePreviewCanvas");
      const ctx = canvas.getContext("2d");
      const sx = canvas.width / layout.canvasW;
      const sy = canvas.height / layout.canvasH;

      drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);

      layout.slots.forEach((slot, i) => {
        const photoIdx = layout.isTwin ? slot.sourceIdx : i;
        const entry = state.capturedPhotos[photoIdx];
        ctx.save();
        clipSlotShape(ctx, slot, sx, sy);
        ctx.clip();
        if (entry && entry.img) {
          drawCoverImage(ctx, entry.img, slot.x * sx, slot.y * sy, slot.w * sx, slot.h * sy);
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.fillStyle = "#d4d4d8";
          ctx.font = `800 ${Math.round(22 * sx)}px "Bricolage Grotesque", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(photoIdx + 1), (slot.x + slot.w / 2) * sx, (slot.y + slot.h / 2) * sy);
        }
        ctx.restore();

      });

      drawThemeForeground(ctx, layout, canvas.width, canvas.height, false);

      // Draw selection / active-capture highlight ON TOP of foreground so it's unmistakable
      layout.slots.forEach((slot, i) => {
        const photoIdx = layout.isTwin ? slot.sourceIdx : i;
        const isCapturingThis = state.camera.activeSlotIdx === photoIdx;
        const isSelectedForRetake = !state.camera.isCapturing && state.camera.selectedRetakeSlot === photoIdx && Boolean(state.capturedPhotos[photoIdx]);
        if (isCapturingThis || isSelectedForRetake) {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = isCapturingThis ? "#ec4899" : "#2563eb";
          ctx.lineWidth = 4.5;
          ctx.stroke();
          // Pill badge at top-left of selected slot
          const bx = (slot.x + 8) * sx;
          const by = (slot.y + 8) * sy;
          const bw = 62 * sx;
          const bh = 22 * sy;
          ctx.fillStyle = isCapturingThis ? "#ec4899" : "#2563eb";
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 11 * sx);
          else ctx.rect(bx, by, bw, bh);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 ${Math.round(11 * sx)}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(isCapturingThis ? `● #${photoIdx + 1}` : `Pilih #${photoIdx + 1}`, bx + bw / 2, by + bh / 2 + 0.5);
          ctx.restore();
        }
      });

      // Single Retake Button: user selects a photo on the strip first, then presses this button
      const bar = document.getElementById("selectiveRetakeBar");
      bar.innerHTML = "";
      const selIdx = state.camera.selectedRetakeSlot;
      const hasSelectedPhoto = selIdx >= 0 && Boolean(state.capturedPhotos[selIdx]);
      const isRetakingNow = state.camera.isCapturing && state.camera.activeSlotIdx >= 0 && Boolean(state.capturedPhotos[state.camera.activeSlotIdx]);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = state.camera.isCapturing || !hasSelectedPhoto;
      btn.className = `w-full max-w-[230px] px-4 py-2 rounded-full text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
        isRetakingNow
          ? "bg-pink-600 text-white shadow retake-slot-pulse"
          : hasSelectedPhoto
            ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-md active:scale-95"
            : "bg-white/80 text-zinc-400 border border-zinc-200 cursor-not-allowed"
      }`;
      if (isRetakingNow) {
        btn.textContent = `● Retake Foto #${state.camera.activeSlotIdx + 1}...`;
      } else if (hasSelectedPhoto) {
        btn.textContent = `↺ Retake Foto #${selIdx + 1}`;
      } else {
        const anyFilled = state.capturedPhotos.some(Boolean);
        btn.textContent = anyFilled ? "↺ Pilih Foto di Strip untuk Retake" : "↺ Retake Foto";
      }
      btn.addEventListener("click", () => {
        if (state.camera.selectedRetakeSlot >= 0 && state.capturedPhotos[state.camera.selectedRetakeSlot]) {
          retakeSpecificSlot(state.camera.selectedRetakeSlot);
        }
      });
      bar.appendChild(btn);
    }

    function drawCoverImage(ctx, img, x, y, w, h, tf = null) {
      const cx = x + w / 2;
      const cy = y + h / 2;
      const baseScale = Math.max((w + 2) / img.width, (h + 2) / img.height);
      const scale = baseScale * (tf ? tf.scale : 1);
      const drawW = img.width * scale;
      const drawH = img.height * scale;

      ctx.save();
      ctx.translate(cx + (tf ? tf.offsetX : 0), cy + (tf ? tf.offsetY : 0));
      if (tf && tf.rotate) ctx.rotate((tf.rotate * Math.PI) / 180);
      if (tf && tf.flipX) ctx.scale(-1, 1);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    }

    /* ================================================================
       11. STUDIO EDITOR 3-COLUMN ENGINE
       ================================================================ */
    function prepareDefaultEditorStateAndGo(nextScreen) {
      const layout = getCurrentLayout();
      const validCount = Math.max(1, state.capturedPhotos.length);
      state.editor.slotAssignments = layout.slots.map((s, i) => (layout.isTwin ? s.sourceIdx : i % validCount));
      state.editor.slotTransforms = layout.slots.map(() => ({ scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 }));
      state.editor.selectedType = "slot";
      state.editor.selectedSlotIdx = 0;
      state.editor.selectedOverlayId = null;
      state.editor.bgId = "frameDefault";
      state.editor.activeWizTab = "photos";
      setScreen(nextScreen);
    }

    function initEditorScreen() {
      stopWebcam();
      setWizardTab(state.editor.activeWizTab);
      renderEditorPhotoGallery();
      renderEditorFilterGrid();
      renderEditorBgGrid();
      renderEditorStickerGrid();
      renderTextColorSwatches();
      syncLeftControls();
      renderEditorCanvas();
    }

    function setWizardTab(tabId) {
      state.editor.activeWizTab = tabId;
      const tabs = ["photos", "filter", "bg", "decor"];
      document.querySelectorAll(".wiz-tab").forEach(btn => {
        const active = btn.dataset.wizTab === tabId;
        btn.className = `wiz-tab py-2 px-1 rounded-xl text-[11px] font-bold transition flex flex-col items-center gap-0.5 ${
          active ? "bg-white text-[#12121a] shadow-sm" : "text-zinc-300 hover:text-white"
        }`;
      });
      document.querySelectorAll(".wiz-pane").forEach(p => p.classList.add("hidden"));
      const pane = document.getElementById(`wiz-${tabId}`);
      if (pane) pane.classList.remove("hidden");
      const idx = tabs.indexOf(tabId);
      document.getElementById("btnWizPrev").style.visibility = idx === 0 ? "hidden" : "visible";
      document.getElementById("btnWizNextLabel").textContent = idx === tabs.length - 1 ? "Review & Cetak" : "Lanjut";
    }

    function renderEditorPhotoGallery() {
      const gal = document.getElementById("editorPhotoGallery");
      gal.innerHTML = "";
      document.getElementById("activeSlotLabel").textContent = state.editor.selectedSlotIdx + 1;

      state.capturedPhotos.forEach((item, idx) => {
        if (!item) return;
        const card = document.createElement("div");
        card.draggable = true;
        card.className = "relative rounded-2xl overflow-hidden border-2 border-white hover:border-[#12121a] cursor-pointer transition shadow-sm";
        card.innerHTML = `
          <img src="${item.src}" alt="Foto ${idx + 1}" class="w-full aspect-[4/3] object-cover pointer-events-none" />
          <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold">Foto #${idx + 1}</span>
        `;
        card.addEventListener("click", () => {
          playTone(540, 0.05);
          assignPhotoToSlot(state.editor.selectedSlotIdx, idx);
        });
        card.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", String(idx)));
        gal.appendChild(card);
      });
    }

    function assignPhotoToSlot(slotIdx, photoIdx) {
      const layout = getCurrentLayout();
      if (layout.isTwin) {
        const group = layout.slots[slotIdx].sourceIdx;
        layout.slots.forEach((s, i) => { if (s.sourceIdx === group) state.editor.slotAssignments[i] = photoIdx; });
      } else {
        state.editor.slotAssignments[slotIdx] = photoIdx;
      }
      renderEditorCanvas();
      showToast(`Foto #${photoIdx + 1} dipasang ke Slot ${slotIdx + 1}`, "info");
    }

    function renderEditorFilterGrid() {
      const grid = document.getElementById("editorFilterGrid");
      grid.innerHTML = "";
      const sampleSrc = state.capturedPhotos.find(Boolean)?.src || "";

      FILTERS.forEach(f => {
        const active = state.editor.filterId === f.id;
        const btn = document.createElement("button");
        btn.className = `p-1.5 rounded-2xl border-2 text-center transition relative ${
          active ? "border-[#12121a] bg-white shadow-md" : "border-transparent bg-white/70 hover:bg-white"
        }`;
        btn.innerHTML = `
          <div class="relative rounded-xl overflow-hidden aspect-[4/3] mb-1 bg-zinc-200">
            ${sampleSrc ? `<img src="${sampleSrc}" alt="${f.name}" class="w-full h-full object-cover" style="filter:${f.css}" />` : ''}
            ${active ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center">✓</span>' : ''}
          </div>
          <div class="text-[11px] font-bold text-zinc-800 truncate">${f.name}</div>
        `;
        btn.addEventListener("click", () => {
          playTone(580, 0.05);
          state.editor.filterId = f.id;
          renderEditorFilterGrid();
          renderEditorCanvas();
        });
        grid.appendChild(btn);
      });
    }

    function renderEditorBgGrid() {
      const grid = document.getElementById("editorBgGrid");
      grid.innerHTML = "";
      BACKGROUNDS.forEach(bg => {
        const active = state.editor.bgId === bg.id;
        const btn = document.createElement("button");
        btn.className = `p-2.5 rounded-2xl border-2 flex items-center gap-2.5 text-left transition ${
          active ? "border-[#12121a] bg-white shadow-sm" : "border-transparent bg-white/70 hover:bg-white"
        }`;
        let swatchStyle = `background:${bg.value || bg.c1}`;
        if (bg.type === "theme" && bg.preview) swatchStyle = `background:${bg.preview}`;
        else if (bg.type === "gradient") swatchStyle = `background:linear-gradient(135deg, ${bg.colors.join(",")})`;
        else if (bg.type === "checker") swatchStyle = `background:repeating-conic-gradient(${bg.c1} 0% 25%, ${bg.c2} 0% 50%) 50% / 10px 10px`;
        else if (bg.type === "polka") swatchStyle = `background:radial-gradient(${bg.c2} 28%, ${bg.c1} 30%) 0 0 / 9px 9px`;
        else if (bg.type === "hearts") swatchStyle = `background:radial-gradient(${bg.c2} 25%, ${bg.c1} 27%) 0 0 / 10px 10px`;
        btn.innerHTML = `
          <span class="w-7 h-7 rounded-xl border border-black/10 shrink-0" style="${swatchStyle}"></span>
          <span class="text-xs font-bold text-zinc-800 truncate">${bg.name}</span>
        `;
        btn.addEventListener("click", () => {
          playTone(500, 0.05);
          state.editor.bgId = bg.id;
          renderEditorBgGrid();
          renderEditorCanvas();
        });
        grid.appendChild(btn);
      });
    }

    function renderEditorStickerGrid() {
      const catWrap = document.getElementById("editorStickerCats");
      if (catWrap) {
        catWrap.innerHTML = "";
        STICKER_CATEGORIES.forEach(c => {
          const pill = document.createElement("button");
          pill.type = "button";
          const active = activeStickerCat === c.id;
          pill.className = `px-2.5 py-1 rounded-full text-[10px] font-extrabold transition ${
            active
              ? "bg-[#12121a] text-white shadow-sm"
              : "bg-white/75 text-zinc-600 hover:bg-white"
          }`;
          pill.textContent = c.label;
          pill.addEventListener("click", () => {
            activeStickerCat = c.id;
            renderEditorStickerGrid();
          });
          catWrap.appendChild(pill);
        });
      }

      const grid = document.getElementById("editorStickerGrid");
      if (!grid) return;
      grid.innerHTML = "";
      const list = activeStickerCat === "all" ? STICKERS : STICKERS.filter(st => st.cat === activeStickerCat);
      list.forEach(st => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.title = st.label;
        btn.className = "group h-14 p-1.5 rounded-2xl bg-white/85 hover:bg-white border border-zinc-900/5 hover:border-pink-300 flex items-center justify-center shadow-sm hover:shadow transition active:scale-90";
        const img = document.createElement("img");
        img.src = st.dataUrl;
        img.alt = st.label;
        img.className = "max-h-11 max-w-full object-contain drop-shadow-sm group-hover:scale-110 transition-transform pointer-events-none";
        btn.appendChild(img);
        btn.addEventListener("click", () => addOverlay("sticker", st));
        grid.appendChild(btn);
      });
    }

    let selectedTextColor = "#12121a";
    function renderTextColorSwatches() {
      const wrap = document.getElementById("textColorSwatches");
      if (!wrap) return;
      wrap.innerHTML = "";
      TEXT_COLORS.forEach(col => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `w-6 h-6 rounded-full border-2 transition ${selectedTextColor === col ? "border-[#12121a] scale-110 ring-2 ring-pink-400/50" : "border-zinc-300"}`;
        btn.style.backgroundColor = col;
        btn.addEventListener("click", () => {
          selectedTextColor = col;
          const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
          if (ov && ov.kind === "text") {
            ov.color = col;
            renderEditorCanvas();
          }
          renderTextColorSwatches();
        });
        wrap.appendChild(btn);
      });
    }

    function addOverlay(kind, content) {
      const layout = getCurrentLayout();
      const id = "ov_" + Date.now() + "_" + Math.floor(Math.random() * 999);
      const idx = state.editor.overlays.length;
      const isSvgSticker = kind === "sticker" && content && typeof content === "object" && content.dataUrl;
      const label = isSvgSticker ? content.label : String(content);
      const ov = {
        id,
        kind,
        content: label,
        label,
        imgSrc: isSvgSticker ? content.dataUrl : null,
        x: Math.round(layout.canvasW / 2),
        y: Math.round(layout.canvasH * 0.22) + ((idx * 82) % Math.round(layout.canvasH * 0.56)),
        size: kind === "sticker" ? (isSvgSticker ? 88 : 56) : 28,
        rot: 0,
        color: selectedTextColor
      };
      if (ov.imgSrc) getStickerImage(ov.imgSrc, () => renderEditorCanvas());
      state.editor.overlays.push(ov);
      state.editor.selectedType = "overlay";
      state.editor.selectedOverlayId = id;
      playTone(620, 0.05);
      syncLeftControls();
      renderEditorCanvas();
      showToast(kind === "sticker" ? `Stiker "${label}" ditambahkan! Seret di kanvas untuk atur posisi.` : `Teks "${label}" ditambahkan ke frame!`, "success");
    }

    function syncLeftControls() {
      const titleEl = document.getElementById("leftPanelTitle");
      const badge = document.getElementById("leftSelectionBadge");
      const slotBox = document.getElementById("photoControlsBox");
      const ovBox = document.getElementById("overlayControlsBox");
      const colorRow = document.getElementById("overlayColorRow");

      if (state.editor.selectedType === "overlay" && state.editor.selectedOverlayId) {
        const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
        if (ov) {
          if (titleEl) titleEl.textContent = ov.kind === "sticker" ? `Stiker ${ov.content}` : `Teks "${ov.content.slice(0, 12)}"`;
          if (badge) badge.textContent = ov.kind === "sticker" ? "Stiker" : "Teks";
          if (slotBox) slotBox.classList.add("hidden");
          if (ovBox) { ovBox.classList.remove("hidden"); ovBox.classList.add("flex"); }
          if (colorRow) colorRow.classList.toggle("hidden", ov.kind !== "text");
          if (ov.kind === "text" && ov.color) {
            selectedTextColor = ov.color;
            renderTextColorSwatches();
          }
          document.getElementById("sliderOverlaySize").value = ov.size;
          document.getElementById("valOverlaySize").textContent = `${ov.size}px`;
          document.getElementById("sliderOverlayRot").value = ov.rot;
          document.getElementById("valOverlayRot").textContent = `${ov.rot}°`;
          return;
        }
      }

      const idx = state.editor.selectedSlotIdx;
      const tf = state.editor.slotTransforms[idx] || { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };
      if (titleEl) titleEl.textContent = `Edit Foto (Slot ${idx + 1})`;
      if (badge) badge.textContent = "Foto";
      const activeSlotEl = document.getElementById("activeSlotLabel");
      if (activeSlotEl) activeSlotEl.textContent = idx + 1;
      if (slotBox) slotBox.classList.remove("hidden");
      if (ovBox) { ovBox.classList.add("hidden"); ovBox.classList.remove("flex"); }
      document.getElementById("sliderZoom").value = tf.scale;
      document.getElementById("valZoom").textContent = `${tf.scale.toFixed(2)}x`;
      document.getElementById("sliderRotate").value = tf.rotate;
      document.getElementById("valRotate").textContent = `${tf.rotate}°`;
    }

    function drawFrameBackground(ctx, bg, w, h, customBg) {
      if (bg.type === "solid") {
        ctx.fillStyle = bg.value;
        ctx.fillRect(0, 0, w, h);
      } else if (bg.type === "gradient") {
        const g = ctx.createLinearGradient(0, 0, w, h);
        bg.colors.forEach((c, i) => g.addColorStop(i / (bg.colors.length - 1), c));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else if (bg.type === "checker") {
        const cell = Math.max(18, Math.round(w / 14));
        for (let y = 0; y < h; y += cell) {
          for (let x = 0; x < w; x += cell) {
            ctx.fillStyle = ((x / cell + y / cell) % 2 === 0) ? bg.c1 : bg.c2;
            ctx.fillRect(x, y, cell, cell);
          }
        }
      } else if (bg.type === "polka") {
        ctx.fillStyle = bg.c1;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = bg.c2;
        const step = Math.round(w / 10);
        for (let y = step / 2; y < h; y += step) {
          for (let x = step / 2; x < w; x += step) {
            ctx.beginPath();
            ctx.arc(x + ((Math.floor(y / step) % 2) * step / 2), y, step * 0.16, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (bg.type === "hearts") {
        ctx.fillStyle = bg.c1;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = bg.c2;
        ctx.font = `${Math.round(w / 20)}px sans-serif`;
        const step = Math.round(w / 8);
        for (let y = step; y < h; y += step) {
          for (let x = step / 2; x < w; x += step) ctx.fillText("♥", x, y);
        }
      }
    }

    function parseCssColorRgba(colorStr) {
      if (typeof colorStr !== "string") return null;
      const s = colorStr.trim().toLowerCase();
      if (s === "white") return { r: 255, g: 255, b: 255, a: 1 };
      if (s === "black") return { r: 0, g: 0, b: 0, a: 1 };
      if (s.startsWith("#")) {
        let hex = s.slice(1);
        if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
        if (hex.length === 6) {
          return {
            r: parseInt(hex.slice(0, 2), 16),
            g: parseInt(hex.slice(2, 4), 16),
            b: parseInt(hex.slice(4, 6), 16),
            a: 1
          };
        }
        return null;
      }
      const m = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
      if (m) {
        return {
          r: Math.min(255, Math.max(0, Number(m[1]))),
          g: Math.min(255, Math.max(0, Number(m[2]))),
          b: Math.min(255, Math.max(0, Number(m[3]))),
          a: m[4] !== undefined ? Number(m[4]) : 1
        };
      }
      return null;
    }

    const themeDarkCache = new Map();
    function isThemeBackdropDark(layout) {
      const key = (layout.themeId || layout.id || "") + "|" + (layout.customBg || "");
      if (themeDarkCache.has(key)) return themeDarkCache.get(key);
      const probe = document.createElement("canvas");
      probe.width = 16; probe.height = 16;
      const pctx = probe.getContext("2d", { willReadFrequently: true });
      drawThemeBackdrop(pctx, layout, 16, 16);
      const data = pctx.getImageData(0, 0, 16, 16).data;
      // Sample border/corner pixels (outside center photo cards) to read true frame backdrop polarity
      let lumSum = 0, cnt = 0;
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          if (x <= 1 || x >= 14 || y <= 1 || y >= 14) {
            const idx = (y * 16 + x) * 4;
            lumSum += (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
            cnt++;
          }
        }
      }
      const isDark = (lumSum / Math.max(1, cnt)) < 0.48;
      themeDarkCache.set(key, isDark);
      return isDark;
    }

    function getBgEstimatedLuminance(bgObj) {
      const val = bgObj && typeof bgObj.value === "string" ? bgObj.value : "";
      const bgParsed = parseCssColorRgba(val);
      if (bgParsed) {
        return (0.299 * bgParsed.r + 0.587 * bgParsed.g + 0.114 * bgParsed.b) / 255;
      }
      const ink = parseCssColorRgba((bgObj && bgObj.textCol) || "#12121a") || { r: 18, g: 18, b: 26, a: 1 };
      const inkLum = (0.299 * ink.r + 0.587 * ink.g + 0.114 * ink.b) / 255;
      return inkLum > 0.55 ? 0.10 : 0.92;
    }

    function ensureReadableTextColor(colorVal, bgObj) {
      const fallbackInk = (bgObj && bgObj.textCol) || "#12121a";
      if (typeof colorVal !== "string") return fallbackInk;
      const c = parseCssColorRgba(colorVal);
      if (!c) return colorVal;
      const bgLum = getBgEstimatedLuminance(bgObj);
      const textLum = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
      const hi = Math.max(bgLum, textLum) + 0.05;
      const lo = Math.min(bgLum, textLum) + 0.05;
      const ratio = hi / lo;
      if (ratio < 3.4) {
        return fallbackInk;
      }
      return colorVal;
    }

    function createContrastAdaptingCtx(realCtx, bgObj, layout) {
      const targetInk = parseCssColorRgba(bgObj.textCol || "#12121a") || { r: 18, g: 18, b: 26, a: 1 };
      const targetLum = (0.299 * targetInk.r + 0.587 * targetInk.g + 0.114 * targetInk.b) / 255;
      const isDarkBg = targetLum > 0.55; // Dark backgrounds use light textCol (#ffffff)
      const isDarkTheme = isThemeBackdropDark(layout);

      // Always wrap fillText/strokeText so colored or low-contrast template text stays legible on ANY frame color!
      if (isDarkTheme === isDarkBg) {
        return new Proxy(realCtx, {
          get(target, prop) {
            if (prop === "fillText") {
              return function (...args) {
                const prev = target.fillStyle;
                target.fillStyle = ensureReadableTextColor(prev, bgObj);
                const res = target.fillText(...args);
                target.fillStyle = prev;
                return res;
              };
            }
            if (prop === "strokeText") {
              return function (...args) {
                const prev = target.strokeStyle;
                target.strokeStyle = ensureReadableTextColor(prev, bgObj);
                const res = target.strokeText(...args);
                target.strokeStyle = prev;
                return res;
              };
            }
            const v = Reflect.get(target, prop);
            return typeof v === "function" ? v.bind(target) : v;
          }
        });
      }

      // Opposite polarity (e.g. Dark Clapperboard/Music theme on Pure White, or Light theme on Midnight Noir):
      // Invert neutral luminance smoothly so BOTH outer text/icons AND nested dark/light sub-cards
      // (clapperboard box + white stripes/text, play button circle + inner icon) stay 100% readable!
      const lightSurface = { r: 244, g: 244, b: 247 };
      const darkSurface = { r: 20, g: 20, b: 26 };

      const adaptColor = (val) => {
        if (typeof val !== "string") return val;
        const c = parseCssColorRgba(val);
        if (!c) return val;
        const sat = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
        if (sat >= 48) return val; // Preserve vivid accent colors (green, pink, red, gold, blue)

        const lum = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
        const inv = 1 - lum; // 1.0 (white) -> 0.0 (dark ink); 0.08 (dark box) -> 0.92 (light box)
        if (!isDarkBg) {
          // Mapping dark-theme neutrals onto a LIGHT background:
          // inv=0 -> targetInk (dark), inv=1 -> lightSurface (#f4f4f7)
          const r = Math.round(targetInk.r + (lightSurface.r - targetInk.r) * inv);
          const g = Math.round(targetInk.g + (lightSurface.g - targetInk.g) * inv);
          const b = Math.round(targetInk.b + (lightSurface.b - targetInk.b) * inv);
          return `rgba(${r}, ${g}, ${b}, ${c.a.toFixed(3)})`;
        } else {
          // Mapping light-theme neutrals onto a DARK background:
          // inv=0 -> darkSurface (#14141a), inv=1 -> targetInk (white)
          const r = Math.round(darkSurface.r + (targetInk.r - darkSurface.r) * inv);
          const g = Math.round(darkSurface.g + (targetInk.g - darkSurface.g) * inv);
          const b = Math.round(darkSurface.b + (targetInk.b - darkSurface.b) * inv);
          return `rgba(${r}, ${g}, ${b}, ${c.a.toFixed(3)})`;
        }
      };

      return new Proxy(realCtx, {
        get(target, prop) {
          if (prop === "fillText") {
            return function (...args) {
              const prev = target.fillStyle;
              target.fillStyle = ensureReadableTextColor(prev, bgObj);
              const res = target.fillText(...args);
              target.fillStyle = prev;
              return res;
            };
          }
          if (prop === "strokeText") {
            return function (...args) {
              const prev = target.strokeStyle;
              target.strokeStyle = ensureReadableTextColor(prev, bgObj);
              const res = target.strokeText(...args);
              target.strokeStyle = prev;
              return res;
            };
          }
          const v = Reflect.get(target, prop);
          return typeof v === "function" ? v.bind(target) : v;
        },
        set(target, prop, value) {
          if (prop === "fillStyle" || prop === "strokeStyle") {
            target[prop] = adaptColor(value);
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
    }

    function applyPixelFilterToCtx(ctx, w, h, filterId) {
      if (!filterId || filterId === "none" || w <= 0 || h <= 0) return;
      let imgData;
      try {
        imgData = ctx.getImageData(0, 0, w, h);
      } catch (_) {
        return;
      }
      const d = imgData.data;
      const clamp = (v) => v < 0 ? 0 : (v > 255 ? 255 : v);
      for (let i = 0; i < d.length; i += 4) {
        let r = d[i], g = d[i + 1], b = d[i + 2];
        if (filterId === "bw") {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = (lum - 128) * 1.18 + 128 + 6;
          r = g = b = c;
        } else if (filterId === "glow_milk") {
          // Viral TikTok bright creamy skin glow
          r = (r - 128) * 0.94 + 128 + 19;
          g = (g - 128) * 0.94 + 128 + 17;
          b = (b - 128) * 0.94 + 128 + 18;
        } else if (filterId === "clean_girl") {
          // Natural radiant editorial balance
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = lum + (r - lum) * 1.09;
          g = lum + (g - lum) * 1.06;
          b = lum + (b - lum) * 1.03;
          r = (r - 128) * 1.04 + 128 + 10;
          g = (g - 128) * 1.04 + 128 + 8;
          b = (b - 128) * 1.04 + 128 + 5;
        } else if (filterId === "peach_bloom") {
          // Soft rosy Korean/Douyin peach blush
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = lum + (r - lum) * 1.22 + 16;
          g = lum + (g - lum) * 1.08 + 5;
          b = lum + (b - lum) * 1.05 + 9;
        } else if (filterId === "y2k_digicam") {
          // Trendy cool-flash retro digicam nostalgia
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = lum + (r - lum) * 0.92;
          g = lum + (g - lum) * 0.94;
          b = lum + (b - lum) * 1.02;
          r = (r - 128) * 1.12 + 128 + 8;
          g = (g - 128) * 1.12 + 128 + 11;
          b = (b - 128) * 1.12 + 128 + 17;
        } else if (filterId === "vintage_film") {
          // Warm Kodak/Fuji film look
          const sr = r * 0.96 + g * 0.10 + b * 0.04;
          const sg = r * 0.05 + g * 0.93 + b * 0.04;
          const sb = r * 0.04 + g * 0.09 + b * 0.78;
          r = (sr - 128) * 1.06 + 128 + 8;
          g = (sg - 128) * 1.06 + 128 + 4;
          b = (sb - 128) * 1.06 + 128 - 4;
        } else if (filterId === "cool_seoul") {
          // Clean cool-toned Korean booth aesthetic
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = lum + (r - lum) * 0.88;
          g = lum + (g - lum) * 0.90;
          b = lum + (b - lum) * 0.96;
          r = (r - 128) * 1.05 + 128 + 7;
          g = (g - 128) * 1.05 + 128 + 11;
          b = (b - 128) * 1.05 + 128 + 19;
        }
        d[i] = clamp(r);
        d[i + 1] = clamp(g);
        d[i + 2] = clamp(b);
      }
      ctx.putImageData(imgData, 0, 0);
    }

    function createThemeBackdropTintCtx(realCtx, bgObj, layout, w, h) {
      const targetInk = parseCssColorRgba(bgObj.textCol || "#12121a") || { r: 18, g: 18, b: 26, a: 1 };
      const targetLum = (0.299 * targetInk.r + 0.587 * targetInk.g + 0.114 * targetInk.b) / 255;
      const isDarkBg = targetLum > 0.55;
      const isDarkTheme = isThemeBackdropDark(layout);
      const areaThreshold = w * h * 0.72;

      const adaptBackdropColor = (val) => {
        if (typeof val !== "string") return val;
        const c = parseCssColorRgba(val);
        if (!c) return val;
        const sat = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
        if (sat >= 42) return val; // Preserve vivid accent shapes (hearts, dots, ribbons, borders)
        if (isDarkTheme === isDarkBg) return val;
        const lum = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
        const inv = 1 - lum;
        if (!isDarkBg) {
          const r = Math.round(targetInk.r + (244 - targetInk.r) * inv);
          const g = Math.round(targetInk.g + (244 - targetInk.g) * inv);
          const b = Math.round(targetInk.b + (247 - targetInk.b) * inv);
          return `rgba(${r}, ${g}, ${b}, ${c.a.toFixed(3)})`;
        } else {
          const r = Math.round(24 + (targetInk.r - 24) * inv);
          const g = Math.round(24 + (targetInk.g - 24) * inv);
          const b = Math.round(30 + (targetInk.b - 30) * inv);
          return `rgba(${r}, ${g}, ${b}, ${c.a.toFixed(3)})`;
        }
      };

      return new Proxy(realCtx, {
        get(target, prop) {
          if (prop === "fillRect") {
            return function (x, y, rw, rh) {
              // Skip opaque full-canvas background fills so chosen frame color stays visible underneath!
              if (Math.abs(rw * rh) >= areaThreshold) return;
              return target.fillRect(x, y, rw, rh);
            };
          }
          if (prop === "fillText") {
            return function (...args) {
              const prev = target.fillStyle;
              target.fillStyle = ensureReadableTextColor(prev, bgObj);
              const res = target.fillText(...args);
              target.fillStyle = prev;
              return res;
            };
          }
          if (prop === "strokeText") {
            return function (...args) {
              const prev = target.strokeStyle;
              target.strokeStyle = ensureReadableTextColor(prev, bgObj);
              const res = target.strokeText(...args);
              target.strokeStyle = prev;
              return res;
            };
          }
          const v = Reflect.get(target, prop);
          return typeof v === "function" ? v.bind(target) : v;
        },
        set(target, prop, value) {
          if (prop === "fillStyle" || prop === "strokeStyle") {
            target[prop] = adaptBackdropColor(value);
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
    }

    function renderCompositeCanvas(canvas, opts = {}) {
      const { showSelection = false, liveFrameIdx = -1, liveFrameTotal = 6 } = opts;
      const layout = getCurrentLayout();
      const ctx = canvas.getContext("2d");
      const sx = canvas.width / layout.canvasW;
      const sy = canvas.height / layout.canvasH;
      const bg = BACKGROUNDS.find(b => b.id === state.editor.bgId) || BACKGROUNDS[0];
      const filterObj = FILTERS.find(f => f.id === state.editor.filterId) || FILTERS[0];

      if (bg.type === "theme") {
        drawThemeBackdrop(ctx, layout, canvas.width, canvas.height);
      } else {
        // Draw chosen background color/pattern FIRST, then layer theme elements/borders on top without erasing them!
        drawFrameBackground(ctx, bg, canvas.width, canvas.height, layout.customBg);
        const tintedBgCtx = createThemeBackdropTintCtx(ctx, bg, layout, canvas.width, canvas.height);
        drawThemeBackdrop(tintedBgCtx, layout, canvas.width, canvas.height);
      }

      layout.slots.forEach((slot, i) => {
        const photoIdx = state.editor.slotAssignments[i] !== undefined
          ? state.editor.slotAssignments[i]
          : (layout.isTwin ? slot.sourceIdx : i);
        const entry = state.capturedPhotos[photoIdx];
        const tf = state.editor.slotTransforms[i] || { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };

        ctx.save();
        clipSlotShape(ctx, slot, sx, sy);
        ctx.clip();
        if (entry && entry.img) {
          let drawImg = entry.img;
          let extraScale = 1;
          if (liveFrameIdx >= 0) {
            if (entry.liveFrames && entry.liveFrames.length > 1) {
              const mappedIdx = Math.min(
                entry.liveFrames.length - 1,
                Math.floor((liveFrameIdx / Math.max(1, liveFrameTotal)) * entry.liveFrames.length)
              );
              drawImg = entry.liveFrames[mappedIdx] || entry.img;
            } else {
              // Subtle smooth zoom motion fallback for static uploaded photos (never swaps slots)
              extraScale = 1 + 0.035 * Math.sin((liveFrameIdx / Math.max(1, liveFrameTotal)) * Math.PI);
            }
          }
          if (filterObj.id && filterObj.id !== "none") {
            // Render photo to isolated offscreen canvas & apply pure-JS pixel filter (works 100% on iOS Safari!)
            const sw = Math.max(1, Math.round(slot.w * sx));
            const sh = Math.max(1, Math.round(slot.h * sy));
            const off = document.createElement("canvas");
            off.width = sw;
            off.height = sh;
            const octx = off.getContext("2d");
            drawCoverImage(octx, drawImg, 0, 0, sw, sh, {
              ...tf, scale: (tf.scale || 1) * extraScale, offsetX: tf.offsetX * sx, offsetY: tf.offsetY * sy
            });
            applyPixelFilterToCtx(octx, sw, sh, filterObj.id);
            ctx.drawImage(off, slot.x * sx, slot.y * sy, slot.w * sx, slot.h * sy);
          } else {
            drawCoverImage(ctx, drawImg, slot.x * sx, slot.y * sy, slot.w * sx, slot.h * sy, {
              ...tf, scale: (tf.scale || 1) * extraScale, offsetX: tf.offsetX * sx, offsetY: tf.offsetY * sy
            });
          }
        } else {
          ctx.fillStyle = "#f4f4f5";
          ctx.fill();
        }
        ctx.restore();

        if (showSelection && state.editor.selectedType === "slot" && state.editor.selectedSlotIdx === i) {
          ctx.save();
          clipSlotShape(ctx, slot, sx, sy);
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 4 * sx;
          ctx.stroke();
          ctx.restore();
        }
      });

      // Built-in Editorial / Trendy Theme foreground accents (auto-adapt contrast when custom frame color is applied)
      const fgCtx = bg.type !== "theme" ? createContrastAdaptingCtx(ctx, bg, layout) : ctx;
      drawThemeForeground(fgCtx, layout, canvas.width, canvas.height, bg.type !== "theme");

      // Optional Custom PNG Overlay uploaded in Admin Template Builder
      if (layout.overlayDataUrl && overlayImgCache[layout.id]) {
        ctx.drawImage(overlayImgCache[layout.id], 0, 0, canvas.width, canvas.height);
      }
      if (layout.decorations && layout.decorations.length) {
        drawTemplateDecorations(ctx, layout.decorations, sx, sy, -1);
      }

      if (state.editor.showDateStamp && !layout.hasBuiltInFooter) {
        ctx.fillStyle = (bg.type === "theme")
          ? (layout.customTextCol || "#12121a")
          : (bg.textCol || "#12121a");
        ctx.font = `800 ${Math.round(16 * sx)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const now = new Date();
        const dateStr = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
        ctx.fillText(`${layout.customFooter || state.admin.brandName}  •  ${dateStr}`, canvas.width / 2, canvas.height - 38 * sy);
      }

      if (showSelection && state.dragging.active) {
        const m = 18 * sx;
        ctx.save();
        ctx.setLineDash([6 * sx, 6 * sx]);
        ctx.strokeStyle = "rgba(236, 72, 153, 0.75)";
        ctx.lineWidth = 1.5 * sx;
        ctx.strokeRect(m, m, canvas.width - m * 2, canvas.height - m * 2);
        ctx.restore();
      }

      state.editor.overlays.forEach(ov => {
        ctx.save();
        ctx.translate(ov.x * sx, ov.y * sy);
        ctx.rotate((ov.rot * Math.PI) / 180);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        let selW = ov.size * 1.2;
        let selH = ov.size * 1.2;
        if (ov.kind === "sticker" && ov.imgSrc) {
          const img = getStickerImage(ov.imgSrc);
          if (img && img.complete && img.naturalWidth > 0) {
            const aspect = img.naturalWidth / img.naturalHeight;
            const maxDim = ov.size * sx;
            const dw = aspect >= 1 ? maxDim : maxDim * aspect;
            const dh = aspect >= 1 ? maxDim / aspect : maxDim;
            ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
            selW = (dw / sx) * 1.12;
            selH = (dh / sy) * 1.12;
          }
        } else if (ov.kind === "sticker") {
          ctx.fillStyle = "#12121a";
          ctx.font = `${Math.round(ov.size * sx)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
          ctx.fillText(ov.content, 0, 0);
        } else {
          ctx.font = `800 ${Math.round(ov.size * sx)}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
          ctx.fillStyle = ov.color || "#12121a";
          ctx.fillText(ov.content, 0, 0);
          selW = Math.max(80, ov.content.length * ov.size * 0.62);
          selH = ov.size * 1.25;
        }
        if (showSelection && state.editor.selectedType === "overlay" && state.editor.selectedOverlayId === ov.id) {
          const bw = selW * sx;
          const bh = selH * sy;
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 2 * sx;
          ctx.setLineDash([4 * sx, 4 * sx]);
          ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
        }
        ctx.restore();
      });
    }

    function renderEditorCanvas() {
      renderCompositeCanvas(document.getElementById("editorCanvas"), { showSelection: true });
    }

    function getCanvasCoords(canvas, clientX, clientY, refW = 360, refH = 960) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * refW,
        y: ((clientY - rect.top) / rect.height) * refH
      };
    }

    function hitTestOverlay(x, y) {
      for (let i = state.editor.overlays.length - 1; i >= 0; i--) {
        const ov = state.editor.overlays[i];
        const rx = ov.kind === "sticker" ? Math.max(36, ov.size * 0.8) : Math.max(52, ov.content.length * ov.size * 0.36);
        const ry = Math.max(36, ov.size * 0.8);
        if (Math.abs(x - ov.x) <= rx && Math.abs(y - ov.y) <= ry) return ov;
      }
      return null;
    }

    function hitTestSlot(x, y) {
      const layout = getCurrentLayout();
      for (let i = 0; i < layout.slots.length; i++) {
        const s = layout.slots[i];
        if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return i;
      }
      return -1;
    }

    function bindEditorCanvasEvents() {
      const canvas = document.getElementById("editorCanvas");
      canvas.addEventListener("pointerdown", (e) => {
        const layout = getCurrentLayout();
        const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
        const hitOv = hitTestOverlay(x, y);
        if (hitOv) {
          state.editor.selectedType = "overlay";
          state.editor.selectedOverlayId = hitOv.id;
          state.dragging.active = true;
          state.dragging.overlayId = hitOv.id;
          state.dragging.offsetX = x - hitOv.x;
          state.dragging.offsetY = y - hitOv.y;
          canvas.setPointerCapture(e.pointerId);
          syncLeftControls();
          renderEditorCanvas();
          return;
        }
        const hitSlot = hitTestSlot(x, y);
        if (hitSlot !== -1) {
          state.editor.selectedType = "slot";
          state.editor.selectedSlotIdx = hitSlot;
          state.editor.selectedOverlayId = null;
          playTone(460, 0.04);
          syncLeftControls();
          renderEditorCanvas();
        }
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!state.dragging.active) return;
        const layout = getCurrentLayout();
        const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
        const ov = state.editor.overlays.find(o => o.id === state.dragging.overlayId);
        if (ov) {
          let nx = Math.max(16, Math.min(layout.canvasW - 16, Math.round(x - state.dragging.offsetX)));
          let ny = Math.max(16, Math.min(layout.canvasH - 16, Math.round(y - state.dragging.offsetY)));
          const midX = Math.round(layout.canvasW / 2);
          if (Math.abs(nx - midX) <= 7) nx = midX;
          ov.x = nx;
          ov.y = ny;
          renderEditorCanvas();
        }
      });

      const endDrag = () => {
        if (state.dragging.active) {
          state.dragging.active = false;
          state.dragging.overlayId = null;
          renderEditorCanvas();
        }
      };
      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      canvas.addEventListener("dragover", (e) => e.preventDefault());
      canvas.addEventListener("drop", (e) => {
        e.preventDefault();
        const photoIdx = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (isNaN(photoIdx)) return;
        const layout = getCurrentLayout();
        const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
        const slotIdx = hitTestSlot(x, y);
        assignPhotoToSlot(slotIdx !== -1 ? slotIdx : state.editor.selectedSlotIdx, photoIdx);
      });
    }

    /* ================================================================
       12. REVIEW SCREEN — REAL PNG, REAL GIF89a & REAL EMAIL DELIVERY
       ================================================================ */
    async function buildRealSessionArtifacts() {
      try {
        // Generate Session ID & draw REAL scannable QR IMMEDIATELY so customer never waits!
        const sessionId = "GAL-" + Date.now();
        const isHttpHost = /^https?:\/\//i.test(window.location.href) && !/about:srcdoc/i.test(window.location.href);
        const shareUrl = isHttpHost
          ? `${window.location.origin}${window.location.pathname}?session=${encodeURIComponent(sessionId)}`
          : `https://oktaryanyp.github.io/snapera/?session=${encodeURIComponent(sessionId)}`;
        state.review.shareUrl = shareUrl;
        drawRealQR("downloadQrCanvas", shareUrl);
        const qrOverlay = document.getElementById("qrLoadingOverlay");
        if (qrOverlay) qrOverlay.classList.add("hidden");

        // 1) High-Res Photostrip PNG (900x2400 — 300 DPI Photostrip)
        const hd = document.createElement("canvas");
        hd.width = 900; hd.height = 2400;
        renderCompositeCanvas(hd, { showSelection: false });
        state.review.pngDataUrl = hd.toDataURL("image/png");
        state.review.pngBlob = await new Promise(res => hd.toBlob(res, "image/png"));
        // High-quality 900x2400 JPEG (0.93) for super-sharp Cloud download without exceeding 1MB doc limit
        let cloudHdStripDataUrl = hd.toDataURL("image/jpeg", 0.93);
        if (cloudHdStripDataUrl.length > 740000) {
          cloudHdStripDataUrl = hd.toDataURL("image/jpeg", 0.86);
        }

        // 2) Real Animated Live Strip GIF89a (360x960 full resolution photostrip frame)
        const layout = getCurrentLayout();
        const maxBurst = state.capturedPhotos.reduce((m, p) => Math.max(m, (p && p.liveFrames) ? p.liveFrames.length : 1), 1);
        const liveTotal = Math.max(4, Math.min(5, maxBurst));
        const frameCanvases = Array.from({ length: liveTotal }, (_, fIdx) => {
          const fc = document.createElement("canvas");
          fc.width = layout.canvasW || 360;
          fc.height = layout.canvasH || 960;
          renderCompositeCanvas(fc, { showSelection: false, liveFrameIdx: fIdx, liveFrameTotal: liveTotal });
          return fc;
        });
        const gifBlob = encodeGif89a(frameCanvases, 22);
        state.review.gifBlob = gifBlob;
        if (state.review.gifObjectUrl) URL.revokeObjectURL(state.review.gifObjectUrl);
        state.review.gifObjectUrl = URL.createObjectURL(gifBlob);
        state.review.gifDataUrl = await blobToDataUrl(gifBlob);

        const gifImg = document.getElementById("finalGifPreviewImg");
        if (gifImg) gifImg.src = state.review.gifObjectUrl;

        // Keep full 360x960 HD GIF for dedicated Cloud GIF doc; only step down gently to 300x800 if > 760KB
        let cloudHdGifDataUrl = state.review.gifDataUrl;
        if (!cloudHdGifDataUrl || cloudHdGifDataUrl.length > 760000) {
          try {
            const hdMidFrames = [0, 1, 2, 3].map(idx => {
              const mc = document.createElement("canvas");
              mc.width = 300;
              mc.height = 800;
              renderCompositeCanvas(mc, { showSelection: false, liveFrameIdx: idx, liveFrameTotal: 4 });
              return mc;
            });
            const midBlob = encodeGif89a(hdMidFrames, 24);
            if (midBlob) {
              const midUrl = await blobToDataUrl(midBlob);
              if (midUrl.length <= 780000) cloudHdGifDataUrl = midUrl;
            }
          } catch (_) {}
        }
        if (!cloudHdGifDataUrl || cloudHdGifDataUrl.length > 780000) {
          try {
            const miniFrames = [0, 1, 2, 3].map(idx => {
              const mc = document.createElement("canvas");
              mc.width = 240;
              mc.height = 640;
              renderCompositeCanvas(mc, { showSelection: false, liveFrameIdx: idx, liveFrameTotal: 4 });
              return mc;
            });
            const miniBlob = encodeGif89a(miniFrames, 26);
            if (miniBlob) cloudHdGifDataUrl = await blobToDataUrl(miniBlob);
          } catch (_) {}
        }

        // Original individual photo downloads removed (only Photostrip HD JPG & Live GIF)
        const singlePhotosDataUrls = [];

        // Save locally & upload silently to Firebase Cloud (snapera-b25e3)
        const nowTs = new Date();
        const sessionDateStr = nowTs.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
        const activeAuthSess = window.__snaperaAuthSession;
        const isAdminOrigin = activeAuthSess?.role === "admin" || state.payment.isAdminTest === true;
        const sessionBoothName = isAdminOrigin ? "Akun Admin" : (activeAuthSess?.label || state.admin.boothName || "Booth 1");
        const sessionItem = {
          id: sessionId,
          pngUrl: cloudHdStripDataUrl || state.review.pngDataUrl,
          gifUrl: state.review.gifDataUrl,
          photos: singlePhotosDataUrls,
          label: getCurrentLayout().name,
          date: sessionDateStr,
          time: nowTs.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          booth: sessionBoothName,
          createdAt: Date.now(),
          cloudSaved: false
        };
        state.admin.gallery.unshift(sessionItem);
        if (state.admin.gallery.length > 100) state.admin.gallery.pop();
        try { savePersistentState(); } catch (_) {}

        const uploadPayload = {
          id: sessionId,
          label: sessionItem.label,
          date: sessionItem.date,
          time: sessionItem.time,
          booth: sessionItem.booth,
          createdAt: sessionItem.createdAt,
          device: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "HP" : "PC",
          pngBlob: state.review.pngBlob,
          gifBlob: state.review.gifBlob,
          pngDataUrl: cloudHdStripDataUrl || state.review.pngDataUrl,
          gifDataUrl: cloudHdGifDataUrl || state.review.gifDataUrl,
          singlePhotos: singlePhotosDataUrls
        };
        state.review.lastUploadPayload = uploadPayload;
        state.review.lastSessionItem = sessionItem;

        // Silent background cloud upload (no status badges/messages shown on Screen 5)
        let retryCount = 0;
        const runCloudUpload = () => {
          if (!window.SnaperaCloud) {
            window.addEventListener("snapera-firebase-ready", runCloudUpload, { once: true });
            return;
          }

          window.SnaperaCloud.uploadSessionFiles(uploadPayload)
            .then(res => {
              if (res && res.ok) {
                sessionItem.cloudSaved = true;
                if (res.pngUrl) sessionItem.pngUrl = res.pngUrl;
                if (res.gifUrl) sessionItem.gifUrl = res.gifUrl;
                sessionItem.storageMode = res.mode;
                if (state.mode === "admin") renderAdminGallery();
              } else if (retryCount < 2) {
                retryCount += 1;
                setTimeout(runCloudUpload, 2500);
              }
            })
            .catch(() => {
              if (retryCount < 2) {
                retryCount += 1;
                setTimeout(runCloudUpload, 2500);
              }
            });
        };

        state.review.runCloudUpload = runCloudUpload;
        runCloudUpload();
      } catch (err) {
        console.error("buildRealSessionArtifacts error:", err);
      }
    }

    function initReviewScreen() {
      state.review.activeTab = "photo";
      document.getElementById("emailDeliveryStatus").classList.add("hidden");
      updateEmailModeBadge();
      setReviewTab("photo");
      const qrOv = document.getElementById("qrLoadingOverlay");
      if (qrOv) qrOv.classList.remove("hidden");
      startAutoPrintSimulation();

      setTimeout(() => {
        buildRealSessionArtifacts();
      }, 120);

      if (typeof confetti === "function") {
        confetti({ particleCount: 55, spread: 65, origin: { y: 0.7 } });
      }
    }

    function updateEmailModeBadge() {
      const cfg = state.admin.emailConfig;
      const badge = document.getElementById("emailModeBadge");
      if (!badge) return;
      if (cfg.provider === "webhook" && cfg.webhookUrl) {
        badge.textContent = "Otomatis (Webhook)";
        badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700";
      } else if (cfg.provider === "emailjs" && cfg.emailjsService && cfg.emailjsTemplate && cfg.emailjsPublicKey) {
        badge.textContent = "Otomatis (EmailJS)";
        badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700";
      } else {
        badge.textContent = "";
        badge.className = "hidden";
      }
    }

    function setReviewTab(tab) {
      state.review.activeTab = tab;
      document.querySelectorAll(".review-tab").forEach(b => {
        const active = b.dataset.reviewTab === tab;
        b.className = `review-tab py-2.5 rounded-xl text-xs font-extrabold transition ${
          active ? "bg-white text-[#12121a]" : "text-zinc-300 hover:text-white"
        }`;
      });

      const liveBadge = document.getElementById("liveModeBadge");
      const canvas = document.getElementById("finalOutputCanvas");
      const gifImg = document.getElementById("finalGifPreviewImg");

      if (tab === "photo") {
        liveBadge.classList.add("hidden");
        gifImg.classList.add("hidden");
        canvas.classList.remove("hidden");
        canvas.width = 360; canvas.height = 960;
        renderCompositeCanvas(canvas, { showSelection: false });
      } else if (tab === "gif") {
        liveBadge.classList.remove("hidden");
        canvas.classList.add("hidden");
        gifImg.classList.remove("hidden");
        if (state.review.gifObjectUrl) gifImg.src = state.review.gifObjectUrl;
      }
    }

    function buildHighResPrintDataUrl() {
      if (state.review.pngDataUrl && state.review.pngDataUrl.startsWith("data:image")) {
        return state.review.pngDataUrl;
      }
      const hd = document.createElement("canvas");
      hd.width = 900;
      hd.height = 2400;
      renderCompositeCanvas(hd, { showSelection: false });
      return hd.toDataURL("image/png");
    }

    function applyPrintPageSizeCss(paperSize) {
      const styleEl = document.getElementById("snaperaDynamicPageStyle");
      if (!styleEl) return;
      const sizeMap = {
        "4R": "4in 6in",
        "2x6": "2in 6in",
        "A6": "105mm 148mm"
      };
      const sz = sizeMap[paperSize] || "4in 6in";
      styleEl.textContent = `@page { size: ${sz}; margin: 0; }`;
    }

    function triggerBrowserRealPrint(imgDataUrl, copies, paperSize) {
      const sheet = document.getElementById("snaperaPrintSheet");
      if (!sheet) return false;
      applyPrintPageSizeCss(paperSize);
      const count = Math.max(1, Number(copies) || 1);
      sheet.innerHTML = Array.from({ length: count }, () =>
        `<div class="snapera-print-page"><img src="${imgDataUrl}" alt="Snapera Print" /></div>`
      ).join("");
      setTimeout(() => {
        try { window.print(); } catch (_) {}
      }, 180);
      return true;
    }

    async function dispatchRealPrinterJob(opts = {}) {
      const cfg = typeof window.__snaperaGetActivePrinterConfig === "function"
        ? window.__snaperaGetActivePrinterConfig()
        : { mode: "simulate", printerName: "Printer Default OS", paperSize: "4R", bridgeUrl: "http://localhost:9100/print", autoPrint: true };

      const isAdminSess = window.__snaperaAuthSession?.role === "admin";
      const effectiveMode = (isAdminSess && !opts.forceReal) ? "simulate" : (cfg.mode || "browser");
      const qty = Math.max(1, Number(opts.copies ?? state.payment.printQty) || 1);
      const imgDataUrl = opts.imageDataUrl || buildHighResPrintDataUrl();

      if (effectiveMode === "bridge" && cfg.bridgeUrl && isSafeBridgeUrl(cfg.bridgeUrl)) {
        try {
          const ctrl = new AbortController();
          const tId = setTimeout(() => ctrl.abort(), 6000);
          const resp = await fetch(cfg.bridgeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              boothId: window.__snaperaAuthSession?.boothId || "admin",
              boothName: window.__snaperaAuthSession?.label || "Admin",
              printerName: cfg.printerName || "Printer Default OS",
              paperSize: cfg.paperSize || "4R",
              copies: qty,
              imageDataUrl: imgDataUrl,
              timestamp: Date.now()
            }),
            signal: ctrl.signal
          });
          clearTimeout(tId);
          if (resp.ok) {
            return { ok: true, used: "bridge", printerName: cfg.printerName };
          }
        } catch (_) {}
        triggerBrowserRealPrint(imgDataUrl, qty, cfg.paperSize);
        return { ok: true, used: "browser-fallback", printerName: cfg.printerName };
      }

      if (effectiveMode === "browser") {
        triggerBrowserRealPrint(imgDataUrl, qty, cfg.paperSize);
        return { ok: true, used: "browser", printerName: cfg.printerName };
      }

      return { ok: true, used: "simulate", printerName: cfg.printerName };
    }
    window.__snaperaDispatchRealPrinterJob = dispatchRealPrinterJob;
    window.__snaperaTriggerBrowserRealPrint = triggerBrowserRealPrint;

    function startAutoPrintSimulation(forceManual = false) {
      const bar = document.getElementById("printProgressBar");
      const pctEl = document.getElementById("printStatusPct");
      const title = document.getElementById("printStatusTitle");
      const sub = document.getElementById("printStatusSub");
      const iconWrap = document.getElementById("printIconWrap");

      const cfg = typeof window.__snaperaGetActivePrinterConfig === "function"
        ? window.__snaperaGetActivePrinterConfig()
        : { mode: "browser", printerName: "Printer Default OS", paperSize: "4R", autoPrint: true };

      const isAdminSess = window.__snaperaAuthSession?.role === "admin";
      if (!forceManual && !isAdminSess && cfg.autoPrint === false) {
        bar.style.width = "0%";
        pctEl.textContent = "Siap";
        title.textContent = `Siap Cetak (${state.payment.printQty} Lembar)`;
        sub.textContent = `Printer: ${cfg.printerName} (${cfg.paperSize}) — Klik Cetak Ulang untuk mencetak`;
        iconWrap.className = "w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0";
        return;
      }

      if (state.review.printInterval) {
        clearInterval(state.review.printInterval);
        state.review.printInterval = null;
      }

      let pct = 15;
      bar.style.width = "15%";
      pctEl.textContent = "15%";
      const modeDesc = (isAdminSess && !forceManual)
        ? "Mode Uji Coba Admin (Simulasi — klik Cetak Ulang untuk tes printer fisik)"
        : cfg.mode === "bridge"
          ? `Mengirim ke Bridge Printer: ${cfg.printerName} (${cfg.paperSize})...`
          : cfg.mode === "browser"
            ? `Mengirim ke Printer: ${cfg.printerName} (${cfg.paperSize})...`
            : "Simulasi cetak berjalan otomatis di latar belakang";
      title.textContent = `Mencetak ${state.payment.printQty} lembar foto...`;
      sub.textContent = modeDesc;
      iconWrap.className = "w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0";

      setTimeout(() => {
        dispatchRealPrinterJob({ forceReal: forceManual }).then((res) => {
          if (res?.used === "browser-fallback") {
            sub.textContent = `Bridge offline — dialihkan ke Driver Printer OS (${cfg.printerName})`;
          }
        });
      }, 350);

      state.review.printInterval = setInterval(() => {
        pct = Math.min(100, pct + 22);
        bar.style.width = `${pct}%`;
        pctEl.textContent = `${pct}%`;
        if (pct >= 100) {
          clearInterval(state.review.printInterval);
          state.review.printInterval = null;
          if (!isAdminSess) {
            state.admin.paperStock = Math.max(0, state.admin.paperStock - state.payment.printQty);
            if (window.__snaperaUpdateActiveBoothPaper) {
              window.__snaperaUpdateActiveBoothPaper(-state.payment.printQty, false);
            }
            savePersistentState();
          }
          title.textContent = isAdminSess && !forceManual
            ? `Simulasi Cetak Selesai (${state.payment.printQty} Lembar) ✓`
            : `Selesai Dicetak (${state.payment.printQty} Lembar) ✓`;
          sub.textContent = isAdminSess && !forceManual
            ? "Sesi uji coba tersimpan dengan label Dari Akun Admin di Galeri"
            : `Printer ${cfg.printerName} (${cfg.paperSize}) • Ambil hasil di slot booth`;
          iconWrap.className = "w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0";
          playSuccessChime();
          if (!isAdminSess && state.admin.paperStock <= state.admin.paperThreshold) {
            showToast(`Notifikasi Admin: Sisa kertas ${state.admin.paperStock} lembar!`, "warn");
          }
        }
      }, 550);
    }

    const btnReprintManual = document.getElementById("btnReprintManual");
    if (btnReprintManual) {
      btnReprintManual.addEventListener("click", () => {
        startAutoPrintSimulation(true);
      });
    }

    function exportHighResPNG() {
      const name = `${(state.admin.brandName && state.admin.brandName !== "snapera" ? state.admin.brandName : "Snapera").toLowerCase()}-foto-${Date.now()}.png`;
      if (state.review.pngBlob) {
        triggerRealDownload(state.review.pngBlob, name);
      } else {
        const hd = document.createElement("canvas");
        hd.width = 900; hd.height = 2400;
        renderCompositeCanvas(hd, { showSelection: false });
        triggerRealDownload(hd.toDataURL("image/png"), name);
      }
      showToast("Foto HD (.png) berhasil diunduh!", "success");
    }

    function exportRealGIF() {
      if (!state.review.gifBlob) {
        showToast("Sedang memproses Live GIF, tunggu sebentar...", "info");
        return;
      }
      const name = `${(state.admin.brandName && state.admin.brandName !== "snapera" ? state.admin.brandName : "Snapera").toLowerCase()}-live-${Date.now()}.gif`;
      triggerRealDownload(state.review.gifBlob, name);
      showToast("Animasi Live GIF (.gif) berhasil diunduh!", "success");
    }

    async function sendSoftfileToEmail() {
      const email = document.getElementById("inputReviewEmail").value.trim();
      const statusEl = document.getElementById("emailDeliveryStatus");
      if (!email || !email.includes("@")) {
        showToast("Masukkan alamat email yang valid.", "warn");
        return;
      }
      closeVirtualKeyboard();

      if (!state.review.shareUrl || !state.review.pngBlob) {
        await buildRealSessionArtifacts();
      }

      const shareUrl = state.review.shareUrl || `${window.location.origin}${window.location.pathname}`;
      const layoutName = getCurrentLayout().name;
      const brandName = (state.admin.brandName && state.admin.brandName !== "snapera") ? state.admin.brandName : "Snapera";
      const emailSubject = `Hasil Foto HD & Live GIF — ${brandName}`;
      const emailMessage = `Halo!

Hasil Photostrip HD (JPG) dan Live GIF kamu dari ${brandName} (${layoutName}) sudah terlampir di email ini.

Terima kasih sudah berfoto di ${brandName}!`;

      const cfg = state.admin.emailConfig;
      const btn = document.getElementById("btnSendEmail");
      btn.disabled = true;
      statusEl.classList.remove("hidden");
      statusEl.className = "text-[11px] text-indigo-700 font-bold mt-2";
      statusEl.textContent = `Mengirim link foto HD ke ${email}...`;

      try {
        if (cfg.provider === "webhook" && cfg.webhookUrl) {
          // Build guaranteed JPG strip + Live GIF for email attachment (without original individual photos)
          let stripJpgBase64 = (state.review.lastUploadPayload && state.review.lastUploadPayload.pngDataUrl) || state.review.pngDataUrl || "";
          if (stripJpgBase64 && stripJpgBase64.startsWith("data:image/png")) {
            try {
              const tmpImg = new Image();
              await new Promise((res, rej) => { tmpImg.onload = res; tmpImg.onerror = rej; tmpImg.src = stripJpgBase64; });
              const jc = document.createElement("canvas");
              jc.width = tmpImg.naturalWidth || 900;
              jc.height = tmpImg.naturalHeight || 2400;
              jc.getContext("2d").drawImage(tmpImg, 0, 0);
              stripJpgBase64 = jc.toDataURL("image/jpeg", 0.92);
            } catch (_) {}
          }
          const gifBase64Payload = (state.review.lastUploadPayload && state.review.lastUploadPayload.gifDataUrl) || state.review.gifDataUrl || "";

          const gasPayload = JSON.stringify({
            to: email,
            subject: emailSubject,
            brandName,
            layoutName,
            message: emailMessage,
            jpgBase64: stripJpgBase64,
            pngBase64: stripJpgBase64,
            gifBase64: gifBase64Payload,
            timestamp: new Date().toISOString()
          });
          const isGasUrl = /script\.google\.com/i.test(cfg.webhookUrl);
          try {
            const resp = await fetch(cfg.webhookUrl, {
              method: "POST",
              mode: isGasUrl ? "no-cors" : "cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: gasPayload
            });
            if (!isGasUrl && !resp.ok && resp.type !== "opaque") {
              throw new Error("Server webhook menolak permintaan (" + resp.status + ")");
            }
          } catch (netErr) {
            // Retry with no-cors for redirects
            await fetch(cfg.webhookUrl, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: gasPayload
            });
          }
          playSuccessChime();
          statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
          statusEl.textContent = `✓ File JPG & Live GIF otomatis terkirim ke ${email}!`;
          showToast(`Email otomatis terkirim ke ${email}!`, "success");
        } else if (cfg.provider === "emailjs" && cfg.emailjsService && cfg.emailjsTemplate && cfg.emailjsPublicKey) {
          const resp = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: cfg.emailjsService,
              template_id: cfg.emailjsTemplate,
              user_id: cfg.emailjsPublicKey,
              template_params: {
                to_email: email,
                email: email,
                brand_name: brandName,
                layout_name: layoutName,
                download_link: shareUrl,
                subject: emailSubject,
                message: emailMessage
              }
            })
          });
          if (!resp.ok) {
            const errTxt = await resp.text().catch(() => "");
            throw new Error(`EmailJS error (${resp.status})${errTxt ? ": " + errTxt.slice(0, 40) : ""}`);
          }
          playSuccessChime();
          statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
          statusEl.textContent = `✓ Link foto HD & Live GIF terkirim otomatis ke ${email}!`;
          showToast(`Email terkirim ke ${email}!`, "success");
        } else {
          // Real instant email delivery without backend: opens Gmail compose (PC) or native Mail app (HP) pre-filled with the real Cloud HD download link!
          const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
          if (isMobile) {
            window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailMessage)}`;
          } else {
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailMessage)}`;
            const popup = window.open(gmailUrl, "_blank", "noopener,noreferrer");
            if (!popup) {
              window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailMessage)}`;
            }
          }
          playSuccessChime();
          statusEl.className = "text-[11px] text-emerald-700 font-bold mt-2";
          statusEl.textContent = `✓ Draft email berisi link unduh HD untuk ${email} dibuka — klik Kirim di email. (Aktifkan EmailJS di Admin untuk kirim otomatis tanpa buka tab).`;
          showToast("Draft email dengan link HD dibuka!", "success");
        }
      } catch (err) {
        statusEl.className = "text-[11px] text-rose-600 font-bold mt-2";
        statusEl.textContent = `Gagal kirim otomatis (${err.message}). Gunakan tombol Unduh IMG & GIF di atas.`;
        showToast("Pengiriman otomatis gagal — cek konfigurasi Email di Admin.", "error");
      } finally {
        btn.disabled = false;
      }
    }

    /* ================================================================
       13. FULL ADMIN SUITE (ZERO DUPLICATES, TEMPLATE MANAGER & BUILDER)
       ================================================================ */
    function setAdminPage(page) {
      if (window.__snaperaAuthSession?.role === "booth" && page !== "settings") {
        page = "settings";
      }
      if (page === "pricing") {
        page = "transactions";
        if (typeof window.__snaperaSetFinanceTab === "function") window.__snaperaSetFinanceTab("pricing");
      }
      const titles = {
        dashboard: "Dashboard",
        booths: "Kelola Booth & Detail",
        template: "Manajemen Template",
        transactions: "Keuangan & Promo",
        gallery: "Galeri Sesi",
        settings: "Pengaturan"
      };
      const headingEl = document.getElementById("adminPageHeading");
      if (headingEl) headingEl.textContent = titles[page] || "Dashboard";
      document.querySelectorAll(".admin-view").forEach(v => {
        v.classList.add("hidden");
        v.classList.remove("flex");
      });
      const view = document.getElementById(`admin-view-${page}`);
      if (view) { view.classList.remove("hidden"); view.classList.add("flex"); }

      document.querySelectorAll(".admin-nav-btn").forEach(btn => {
        const active = btn.dataset.adminPage === page;
        btn.setAttribute("data-active", active ? "true" : "false");
        btn.classList.toggle("is-active", active);
        btn.classList.toggle("bg-white/20", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("font-bold", active);
        btn.classList.toggle("shadow-sm", active);
        btn.classList.toggle("opacity-85", !active);
      });
      document.querySelectorAll(".hp-nav-pill").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.adminPage === page);
      });

      const mainScroll = document.getElementById("adminMainScroll");
      if (mainScroll) mainScroll.scrollTop = 0;
      if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: "instant" });

      if (page === "dashboard") {
        refreshAdminDashboard();
        if (typeof window.__snaperaRenderTopTemplates === "function") window.__snaperaRenderTopTemplates();
      }
      if (page === "booths") {
        if (typeof window.__snaperaRenderBoothDetail === "function") window.__snaperaRenderBoothDetail();
      }
      if (page === "template") {
        setTemplateAdminMode("list");
        renderAdminTemplateList();
      }
      if (page === "transactions") {
        renderAdminVouchers();
        renderAdminTransactions();
        const bp = document.getElementById("bundleBasePrice");
        const ep = document.getElementById("bundleExtraPrice");
        if (bp) bp.value = state.payment.basePrice;
        if (ep) ep.value = state.payment.extraPrintPrice;
        renderPricingPreview();
      }
      if (page === "gallery") renderAdminGallery();
      if (page === "settings") {
        populateSettingsForm();
        const tp = document.getElementById("adminTopPaperPill");
        if (tp && window.__snaperaGetActiveBoothPaper) tp.textContent = `Kertas: ${window.__snaperaGetActiveBoothPaper()} lbr`;
      }
      if (window.lucide) lucide.createIcons();
    }
    window.__snaperaSwitchAdminPage = setAdminPage;

    function refreshAdminDashboard() {
      document.getElementById("kpiTotalNominal").textContent = formatRp(state.admin.totalRevenue);
      document.getElementById("kpiTotalTx").textContent = state.admin.totalTx.toLocaleString("id-ID");
      document.getElementById("kpiTemplateCount").textContent = `${getActiveLayouts().length} / ${LAYOUTS.length} Frame`;
      document.getElementById("kpiVoucherCount").textContent = `${state.admin.vouchers.length} Kode`;
      document.getElementById("adminTopPaperPill").textContent = `Kertas: ${state.admin.paperStock} lbr`;

      const cfg = state.admin.emailConfig;
      document.getElementById("dashEmailStatusText").textContent =
        cfg.provider === "webhook" && cfg.webhookUrl ? "Webhook Aktif"
          : cfg.provider === "emailjs" && cfg.emailjsService ? "EmailJS Aktif" : "Share / Mailto";

      if (window.__snaperaRenderAdminNotifications) window.__snaperaRenderAdminNotifications();
      renderRevenueChart();
    }

    function renderRevenueChart() {
      const ctx = document.getElementById("revenueChart");
      if (!ctx || typeof Chart === "undefined") return;
      if (revenueChartInstance) revenueChartInstance.destroy();

      const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
      const labels = [];
      const dayKeys = [];
      const totals = [0, 0, 0, 0, 0, 0, 0];
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        labels.push(dayNames[d.getDay()]);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        dayKeys.push(key);
      }
      (state.admin.transactions || []).forEach((tx) => {
        const amt = Number(tx?.amount) || 0;
        if (amt <= 0) return;
        const dt = tx.timestamp ? new Date(tx.timestamp) : null;
        if (dt && !isNaN(dt.getTime())) {
          const k = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
          const idx = dayKeys.indexOf(k);
          if (idx !== -1) totals[idx] += amt;
        } else {
          totals[6] += amt;
        }
      });

      const isKorean = document.body.classList.contains("theme-korean");
      const isChrome = document.body.classList.contains("theme-chrome");
      const chartBorder = isKorean ? "#7c6ae8" : isChrome ? "#3b82f6" : "#1238d6";
      const chartFill = isKorean ? "rgba(124, 106, 232, 0.14)" : isChrome ? "rgba(59, 130, 246, 0.16)" : "rgba(18, 56, 214, 0.12)";
      const chartPoint = isKorean ? "#ef837b" : isChrome ? "#93c5fd" : "#12121a";
      revenueChartInstance = new Chart(ctx, {
        type: "line",
        data: {
          labels,
          datasets: [{
            label: "Pendapatan (Rp)",
            data: totals,
            borderColor: chartBorder,
            backgroundColor: chartFill,
            borderWidth: 3,
            tension: 0.35,
            fill: true,
            pointBackgroundColor: chartPoint,
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: {
              beginAtZero: true,
              suggestedMax: Math.max(100000, ...totals),
              grid: { color: "rgba(0,0,0,0.05)" },
              ticks: {
                callback: (v) => v >= 1000000 ? "Rp " + (v / 1000000).toFixed(1) + "jt" : v >= 1000 ? "Rp " + Math.round(v / 1000) + "rb" : "Rp " + v,
                font: { size: 10 }
              }
            },
            x: { grid: { display: false }, ticks: { font: { size: 11, weight: "bold" } } }
          }
        }
      });
    }

    /* --- TEMPLATE MANAGER (LIST + EDIT + DUPLICATE + CREATE NEW) --- */
    function setTemplateAdminMode(mode) {
      state.builder.mode = mode;
      const isList = mode === "list";
      document.getElementById("tplSubList").classList.toggle("hidden", !isList);
      document.getElementById("tplSubBuilder").classList.toggle("hidden", isList);
      document.getElementById("tplSubBuilder").classList.toggle("grid", !isList);
      const stickyCat = document.getElementById("tplStickyCategoryBar"); if (stickyCat) stickyCat.classList.toggle("hidden", !isList);

      document.getElementById("btnTplModeList").className = `px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap shrink-0 transition flex items-center gap-1.5 ${
        isList ? "bg-[#12121a] text-white shadow" : "bg-white/80 text-zinc-700 hover:bg-white border border-zinc-200/80"
      }`;
      document.getElementById("btnTplModeCreate").className = `px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap shrink-0 transition flex items-center gap-1.5 ${
        !isList ? "bg-[#12121a] text-white shadow" : "bg-white/80 text-zinc-700 hover:bg-white border border-zinc-200/80"
      }`;
    }

    let activeAdminTplCategory = "ALL";
    function renderAdminTemplateList() {
      const barEl = document.getElementById("tplCategoryBar");
      const CAT_ORDER = ["Trendy Tema", "Editorial Minimal", "Film & Cinema", "Tiket & Sosial", "Strip Klasik", "Custom Event"];
      const uniqueCats = [...new Set(LAYOUTS.map(l => l.category).filter(Boolean))].sort((a, b) => {
        const ia = CAT_ORDER.indexOf(a), ib = CAT_ORDER.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      if (activeAdminTplCategory !== "ALL" && !uniqueCats.includes(activeAdminTplCategory)) {
        activeAdminTplCategory = "ALL";
      }
      if (barEl) {
        barEl.innerHTML = "";
        const allCats = [{ id: "ALL", label: `Semua (${LAYOUTS.length})` }].concat(
          uniqueCats.map(c => ({ id: c, label: `${c} (${LAYOUTS.filter(l => l.category === c).length})` }))
        );
        allCats.forEach(item => {
          const isAct = activeAdminTplCategory === item.id;
          const b = document.createElement("button");
          b.type = "button";
          b.className = `px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
            isAct
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
          }`;
          b.textContent = item.label;
          b.addEventListener("click", () => {
            activeAdminTplCategory = item.id;
            renderAdminTemplateList();
          });
          barEl.appendChild(b);
        });
      }

      const catFilter = activeAdminTplCategory;
      document.getElementById("tplTotalBadge").textContent = LAYOUTS.length;
      const listEl = document.getElementById("tplSubList");
      listEl.innerHTML = "";

      const items = catFilter === "ALL" ? LAYOUTS : LAYOUTS.filter(l => l.category === catFilter);
      if (!items.length) {
        listEl.innerHTML = `<div class="col-span-full glass-card p-8 text-center text-sm font-bold text-zinc-500">Belum ada template di kategori ini. Klik <strong>Buat Template Baru</strong> untuk menambah.</div>`;
        return;
      }
      items.forEach(tpl => {
        const isOn = isLayoutEnabled(tpl);
        const card = document.createElement("div");
        card.className = `glass-card p-4 flex flex-col gap-3 transition ${isOn ? "" : "opacity-65"}`;

        const previewWrap = document.createElement("div");
        previewWrap.className = "bg-white/65 rounded-2xl p-3 flex items-center justify-center relative";
        const mini = document.createElement("canvas");
        mini.width = 150; mini.height = 400;
        mini.className = "h-44 w-auto rounded-none shadow-md ring-1 ring-black/10 bg-white";
        drawLayoutSchematic(mini, tpl);
        previewWrap.appendChild(mini);

        const statusBadge = document.createElement("span");
        statusBadge.className = `absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
          isOn ? "bg-emerald-100 text-emerald-800" : "bg-zinc-200 text-zinc-600"
        }`;
        statusBadge.textContent = isOn ? "Aktif" : "Nonaktif";
        previewWrap.appendChild(statusBadge);

        const meta = document.createElement("div");
        meta.innerHTML = `
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">${escapeHtml(tpl.category)}</div>
          <div class="font-display font-extrabold text-sm text-[#12121a] truncate">${escapeHtml(tpl.name)}</div>
          <div class="text-[11px] text-zinc-500">${tpl.isTwin ? "3 Pose Ganda" : tpl.slots.length + " Slot Foto"}</div>
        `;

        const actions = document.createElement("div");
        actions.className = "grid grid-cols-2 gap-1.5 pt-1";

        const btnEdit = document.createElement("button");
        btnEdit.className = "py-2 px-3 rounded-xl bg-[#12121a] hover:bg-zinc-800 text-white text-[11px] font-extrabold transition";
        btnEdit.textContent = "Edit Template";
        btnEdit.addEventListener("click", () => openTemplateInBuilder(tpl));

        const btnToggle = document.createElement("button");
        btnToggle.className = `py-2 px-3 rounded-xl text-[11px] font-extrabold transition ${
          isOn ? "bg-amber-100 text-amber-900 hover:bg-amber-200" : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
        }`;
        btnToggle.textContent = isOn ? "Nonaktifkan" : "Aktifkan";
        btnToggle.addEventListener("click", () => {
          const target = LAYOUTS.find(x => x.id === tpl.id);
          if (!target) return;
          const currentlyOn = isLayoutEnabled(target);
          if (currentlyOn && getActiveLayouts().length <= 1) {
            showToast("Minimal 1 template harus tetap aktif di Kiosk.", "warn");
            return;
          }
          const nextEnabled = !currentlyOn;
          const dSet = getDisabledLayoutSet();
          if (nextEnabled) {
            dSet.delete(target.id);
          } else {
            dSet.add(target.id);
          }
          state.admin.disabledLayoutIds = Array.from(dSet);
          target.enabled = nextEnabled;
          lastLocalLayoutMutationAt = Date.now();
          if (!nextEnabled && state.selectedLayoutId === target.id) {
            const fallback = getActiveLayouts()[0];
            if (fallback) state.selectedLayoutId = fallback.id;
          }
          savePersistentState(true);
          renderAdminTemplateList();
          const kpiEl = document.getElementById("kpiTemplateCount");
          if (kpiEl) kpiEl.textContent = `${getActiveLayouts().length} / ${LAYOUTS.length} Frame`;
          if (typeof renderLayoutSelector === "function") {
            try { renderLayoutSelector(); } catch (_) {}
          }
          showToast(`Template "${target.name}" ${nextEnabled ? "diaktifkan" : "dinonaktifkan"}.`, "info");
        });

        const btnDup = document.createElement("button");
        btnDup.className = "py-1.5 px-3 rounded-xl bg-white/90 border border-zinc-200 hover:bg-white text-[11px] font-bold text-zinc-700 transition";
        btnDup.textContent = "Duplikat";
        btnDup.addEventListener("click", () => {
          const clone = JSON.parse(JSON.stringify(tpl));
          clone.id = "custom_" + Date.now();
          clone.name = tpl.name + " (Salinan)";
          clone.builtIn = false;
          clone.enabled = true;
          LAYOUTS.push(clone);
          savePersistentState();
          renderAdminTemplateList();
          showToast(`Template "${clone.name}" dibuat!`, "success");
        });

        const btnDel = document.createElement("button");
        btnDel.className = "py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition";
        btnDel.textContent = "Hapus";
        btnDel.addEventListener("click", () => {
          if (LAYOUTS.length <= 1) {
            showToast("Tidak bisa menghapus template terakhir.", "warn");
            return;
          }
          const modal = document.getElementById("modalConfirmDeleteTemplate");
          const nameEl = document.getElementById("delTplConfirmName");
          const btnCancel = document.getElementById("btnCancelDeleteTpl");
          const btnConfirm = document.getElementById("btnConfirmDeleteTpl");
          if (!modal || !btnConfirm) return;
          if (nameEl) nameEl.textContent = `"${tpl.name}"`;
          const closeDelModal = () => modal.classList.add("hidden");
          if (btnCancel) btnCancel.onclick = closeDelModal;
          btnConfirm.onclick = () => {
            closeDelModal();
            const delSet = getDeletedLayoutSet();
            delSet.add(tpl.id);
            state.admin.deletedLayoutIds = Array.from(delSet);
            LAYOUTS = LAYOUTS.filter(x => x.id !== tpl.id);
            if (Array.isArray(state.admin.disabledLayoutIds)) {
              state.admin.disabledLayoutIds = state.admin.disabledLayoutIds.filter(id => id !== tpl.id);
            }
            if (state.selectedLayoutId === tpl.id) {
              const fallback = getActiveLayouts()[0];
              if (fallback) state.selectedLayoutId = fallback.id;
            }
            lastLocalLayoutMutationAt = Date.now();
            if (state.selectedLayoutId === tpl.id) {
              const fallback = getActiveLayouts()[0];
              if (fallback) state.selectedLayoutId = fallback.id;
            }
            savePersistentState(true);
            renderAdminTemplateList();
            const kpiEl = document.getElementById("kpiTemplateCount");
            if (kpiEl) kpiEl.textContent = `${getActiveLayouts().length} / ${LAYOUTS.length} Frame`;
            showToast(`Template "${tpl.name}" telah dihapus.`, "info");
          };
          modal.classList.remove("hidden");
          if (window.lucide) lucide.createIcons();
        });


        actions.append(btnEdit, btnToggle, btnDup, btnDel);
        card.append(previewWrap, meta, actions);
        listEl.appendChild(card);
      });
    }

    function captureBuilderSnapshot() {
      return JSON.stringify({
        slots: state.builder.slots,
        decorations: state.builder.decorations || [],
        bgColor: state.builder.bgColor,
        textColor: state.builder.textColor,
        footerText: state.builder.footerText,
        printSecondary: state.builder.printSecondary,
        useThemeBackdrop: state.builder.useThemeBackdrop,
        selectedKind: state.builder.selectedKind,
        selectedIdx: state.builder.selectedIdx,
        selectedDecorIdx: state.builder.selectedDecorIdx
      });
    }

    function updateBuilderUndoRedoBtns() {
      const btnU = document.getElementById("btnBuilderUndo");
      const btnR = document.getElementById("btnBuilderRedo");
      if (btnU) btnU.disabled = state.builder.historyIdx <= 0;
      if (btnR) btnR.disabled = state.builder.historyIdx >= state.builder.history.length - 1;
    }

    function resetBuilderHistory() {
      state.builder.history = [captureBuilderSnapshot()];
      state.builder.historyIdx = 0;
      updateBuilderUndoRedoBtns();
    }

    function pushBuilderHistory() {
      const snap = captureBuilderSnapshot();
      if (state.builder.history[state.builder.historyIdx] === snap) return;
      state.builder.history = state.builder.history.slice(0, state.builder.historyIdx + 1);
      state.builder.history.push(snap);
      if (state.builder.history.length > 40) state.builder.history.shift();
      state.builder.historyIdx = state.builder.history.length - 1;
      updateBuilderUndoRedoBtns();
    }

    function applyBuilderSnapshot(snapStr) {
      if (!snapStr) return;
      const snap = JSON.parse(snapStr);
      state.builder.slots = snap.slots || [];
      state.builder.decorations = snap.decorations || [];
      state.builder.decorations.forEach(d => { if (d.kind === "image" && d.src) ensureDecorImage(d.src, renderBuilderCanvas); });
      state.builder.bgColor = snap.bgColor;
      state.builder.textColor = snap.textColor;
      state.builder.footerText = snap.footerText;
      state.builder.printSecondary = Boolean(snap.printSecondary);
      state.builder.useThemeBackdrop = Boolean(snap.useThemeBackdrop);
      state.builder.selectedKind = snap.selectedKind || "slot";
      state.builder.selectedIdx = Math.min(snap.selectedIdx || 0, Math.max(0, state.builder.slots.length - 1));
      state.builder.selectedDecorIdx = Math.min(snap.selectedDecorIdx ?? -1, state.builder.decorations.length - 1);
      if (state.builder.selectedKind === "decor" && state.builder.selectedDecorIdx < 0) state.builder.selectedKind = "slot";

      document.getElementById("builderBgColor").value = state.builder.bgColor;
      document.getElementById("builderTextColor").value = state.builder.textColor;
      document.getElementById("builderFooterText").value = state.builder.footerText;
      document.getElementById("builderPrintSecondary").checked = state.builder.printSecondary;
      syncBuilderInspector();
      renderBuilderCanvas();
      updateBuilderUndoRedoBtns();
    }

    function builderUndo() {
      if (state.builder.historyIdx <= 0) return;
      state.builder.historyIdx--;
      applyBuilderSnapshot(state.builder.history[state.builder.historyIdx]);
      playTone(420, 0.04);
    }

    function builderRedo() {
      if (state.builder.historyIdx >= state.builder.history.length - 1) return;
      state.builder.historyIdx++;
      applyBuilderSnapshot(state.builder.history[state.builder.historyIdx]);
      playTone(580, 0.04);
    }

    function compressStickerImage(dataUrl, maxDim = 480) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const c = document.createElement("canvas");
          c.width = w; c.height = h;
          const cx = c.getContext("2d");
          cx.clearRect(0, 0, w, h);
          cx.drawImage(img, 0, 0, w, h);
          const outUrl = c.toDataURL("image/png");
          const readyImg = new Image();
          readyImg.onload = () => { decorImgCache[outUrl] = readyImg; resolve(outUrl); };
          readyImg.onerror = () => { decorImgCache[dataUrl] = img; resolve(dataUrl); };
          readyImg.src = outUrl;
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      });
    }

    async function openTemplateInBuilder(tpl = null) {
      if (tpl) {
        state.builder.editingId = tpl.id;
        state.builder.name = tpl.name;
        state.builder.category = tpl.category || "Custom Event";
        state.builder.themeId = tpl.themeId || null;
        state.builder.hasBuiltInFooter = Boolean(tpl.hasBuiltInFooter);
        state.builder.useThemeBackdrop = Boolean(tpl.themeId && !tpl.customBg);
        state.builder.bgColor = tpl.customBg || (tpl.themeId && tpl.themeId.includes("_dark") ? "#12121a" : "#ffffff");
        state.builder.textColor = tpl.customTextCol || (tpl.themeId && tpl.themeId.includes("_dark") ? "#ffffff" : "#12121a");
        state.builder.footerText = tpl.customFooter || state.admin.brandName;
        state.builder.overlayDataUrl = tpl.overlayDataUrl || null;
        state.builder.overlayImg = tpl.overlayDataUrl ? await loadImageObj(tpl.overlayDataUrl) : null;
        state.builder.printSecondary = Boolean(tpl.isTwin);
        state.builder.slots = JSON.parse(JSON.stringify(tpl.slots));
        state.builder.decorations = JSON.parse(JSON.stringify(tpl.decorations || []));
        for (const d of state.builder.decorations) {
          if (d.kind === "image" && d.src && !decorImgCache[d.src]) {
            try { decorImgCache[d.src] = await loadImageObj(d.src); } catch (_) {}
          }
        }
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = 0;
        state.builder.selectedDecorIdx = -1;
        document.getElementById("builderModeHeading").textContent = `Edit Template: ${tpl.name}`;
        document.getElementById("btnSaveBuilderLabel").textContent = "Simpan Perubahan Template";
      } else {
        state.builder.editingId = null;
        state.builder.name = "Custom Frame Baru";
        state.builder.category = "Custom Event";
        state.builder.themeId = null;
        state.builder.hasBuiltInFooter = false;
        state.builder.useThemeBackdrop = false;
        state.builder.bgColor = "#0024c3";
        state.builder.textColor = "#ffffff";
        state.builder.footerText = state.admin.brandName;
        state.builder.overlayDataUrl = null;
        state.builder.overlayImg = null;
        state.builder.printSecondary = false;
        state.builder.slots = [
          { x: 26, y: 44, w: 308, h: 264, shape: "round", r: 12 },
          { x: 26, y: 326, w: 308, h: 264, shape: "round", r: 12 },
          { x: 26, y: 608, w: 308, h: 264, shape: "round", r: 12 }
        ];
        state.builder.decorations = [];
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = 0;
        state.builder.selectedDecorIdx = -1;
        document.getElementById("builderModeHeading").textContent = "Buat Template Baru";
        document.getElementById("btnSaveBuilderLabel").textContent = "Simpan Template Baru";
      }

      document.getElementById("builderTemplateName").value = state.builder.name;
      document.getElementById("builderCategory").value = state.builder.category;
      document.getElementById("builderBgColor").value = state.builder.bgColor;
      document.getElementById("builderTextColor").value = state.builder.textColor;
      document.getElementById("builderFooterText").value = state.builder.footerText;
      document.getElementById("builderPrintSecondary").checked = state.builder.printSecondary;
      document.getElementById("btnClearBuilderOverlay").classList.toggle("hidden", !state.builder.overlayDataUrl);

      setTemplateAdminMode("editor");
      resetBuilderHistory();
      syncBuilderInspector();
      renderBuilderCanvas();
    }

    function renderBuilderCanvas() {
      const canvas = document.getElementById("builderCanvas");
      const ctx = canvas.getContext("2d");
      const pseudoLayout = {
        themeId: state.builder.useThemeBackdrop ? state.builder.themeId : null,
        customBg: state.builder.useThemeBackdrop ? null : state.builder.bgColor,
        customTextCol: state.builder.textColor,
        customFooter: state.builder.footerText,
        hasBuiltInFooter: state.builder.hasBuiltInFooter,
        canvasW: canvas.width,
        canvasH: canvas.height,
        slots: state.builder.slots
      };

      if (state.builder.useThemeBackdrop && state.builder.themeId) {
        drawThemeBackdrop(ctx, pseudoLayout, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = state.builder.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = state.builder.textColor;
        ctx.font = '800 14px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(state.admin.brandName, canvas.width / 2, 30);
      }

      state.builder.slots.forEach((slot, i) => {
        const isSel = state.builder.selectedKind === "slot" && i === state.builder.selectedIdx;
        ctx.save();
        clipSlotShape(ctx, slot, 1, 1);
        ctx.fillStyle = isSel ? "#f97316" : "#2563eb";
        ctx.fill();
        if (isSel) {
          ctx.setLineDash([7, 5]);
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.restore();

        ctx.fillStyle = "#ffffff";
        ctx.font = '800 28px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(i + 1), slot.x + slot.w / 2, slot.y + slot.h / 2);
      });

      if (state.builder.useThemeBackdrop && state.builder.themeId) {
        drawThemeForeground(ctx, pseudoLayout, canvas.width, canvas.height, false);
      }

      if (state.builder.overlayImg) {
        ctx.drawImage(state.builder.overlayImg, 0, 0, canvas.width, canvas.height);
      }

      if (!state.builder.useThemeBackdrop || !state.builder.hasBuiltInFooter) {
        ctx.fillStyle = state.builder.textColor;
        ctx.font = '800 18px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(state.builder.footerText, canvas.width / 2, canvas.height - 28);
      }

      // Draw stickers & custom elements ON TOP of everything so they are always visible & selectable
      drawTemplateDecorations(
        ctx,
        state.builder.decorations,
        1,
        1,
        state.builder.selectedKind === "decor" ? state.builder.selectedDecorIdx : -1
      );

      // Smart center snap guides while dragging
      if (state.builder.dragging && (state.builder.snapV || state.builder.snapH)) {
        ctx.save();
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        if (state.builder.snapV) {
          ctx.beginPath();
          ctx.moveTo(canvas.width / 2, 0);
          ctx.lineTo(canvas.width / 2, canvas.height);
          ctx.stroke();
        }
        if (state.builder.snapH) {
          ctx.beginPath();
          ctx.moveTo(0, canvas.height / 2);
          ctx.lineTo(canvas.width, canvas.height / 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    function syncBuilderInspector() {
      const isDecor = state.builder.selectedKind === "decor" && state.builder.decorations[state.builder.selectedDecorIdx];
      const slot = state.builder.slots[state.builder.selectedIdx];
      const decor = isDecor ? state.builder.decorations[state.builder.selectedDecorIdx] : null;

      if (decor) {
        document.getElementById("bSlotW").value = Math.round(decor.size || 48);
        document.getElementById("bSlotH").value = Math.round(decor.size || 48);
        document.getElementById("bSlotX").value = Math.round(decor.x);
        document.getElementById("bSlotY").value = Math.round(decor.y);
      } else if (slot) {
        document.getElementById("bSlotW").value = Math.round(slot.w);
        document.getElementById("bSlotH").value = Math.round(slot.h);
        document.getElementById("bSlotX").value = Math.round(slot.x);
        document.getElementById("bSlotY").value = Math.round(slot.y);
        document.getElementById("bSlotShape").value = slot.shape || "round";
        document.getElementById("bSlotRadius").value = slot.r !== undefined ? slot.r : 14;
      }

      const decorPanel = document.getElementById("builderDecorControls");
      if (decorPanel) {
        decorPanel.classList.toggle("hidden", !decor);
        if (decor) {
          const textRow = document.getElementById("bDecorTextRow");
          textRow.classList.toggle("hidden", decor.kind === "image");
          document.getElementById("bDecorContent").value = decor.content || "";
          document.getElementById("bDecorColor").value = decor.color || "#ffffff";
          document.getElementById("bDecorColor").classList.toggle("hidden", decor.kind !== "text");
          document.getElementById("bDecorSize").value = Math.round(decor.size || 48);
          document.getElementById("bDecorSizeVal").textContent = `${Math.round(decor.size || 48)}px`;
          document.getElementById("bDecorRot").value = Math.round(decor.rotation || 0);
          document.getElementById("bDecorRotVal").textContent = `${Math.round(decor.rotation || 0)}°`;
        }
      }

      const list = document.getElementById("builderLayerList");
      list.innerHTML = "";

      [...(state.builder.decorations || [])].reverse().forEach((d, revIdx) => {
        const idx = state.builder.decorations.length - 1 - revIdx;
        const active = state.builder.selectedKind === "decor" && idx === state.builder.selectedDecorIdx;
        const btn = document.createElement("button");
        btn.className = `w-full px-3 py-2 rounded-xl text-left text-[11px] font-extrabold transition flex items-center justify-between ${
          active ? "bg-pink-500 text-white shadow" : "bg-violet-600 text-white/95 hover:bg-violet-700"
        }`;
        const label = d.kind === "image" ? "STIKER PNG" : d.kind === "text" ? `TEKS: ${(d.content || "").slice(0, 14)}` : `STIKER ${d.content}`;
        btn.innerHTML = `<span>${label}</span><span>${Math.round(d.size || 48)}px</span>`;
        btn.addEventListener("click", () => {
          state.builder.selectedKind = "decor";
          state.builder.selectedDecorIdx = idx;
          syncBuilderInspector();
          renderBuilderCanvas();
        });
        list.appendChild(btn);
      });

      [...state.builder.slots].reverse().forEach((s, revIdx) => {
        const idx = state.builder.slots.length - 1 - revIdx;
        const active = state.builder.selectedKind === "slot" && idx === state.builder.selectedIdx;
        const btn = document.createElement("button");
        btn.className = `w-full px-3 py-2 rounded-xl text-left text-[11px] font-extrabold transition flex items-center justify-between ${
          active ? "bg-orange-500 text-white shadow" : "bg-blue-700 text-white/95 hover:bg-blue-800"
        }`;
        btn.innerHTML = `<span>PHOTO SLOT #${idx + 1}</span><span>${s.shape} (${Math.round(s.w)}×${Math.round(s.h)})</span>`;
        btn.addEventListener("click", () => {
          state.builder.selectedKind = "slot";
          state.builder.selectedIdx = idx;
          syncBuilderInspector();
          renderBuilderCanvas();
        });
        list.appendChild(btn);
      });
    }

    function bindBuilderCanvasEvents() {
      const canvas = document.getElementById("builderCanvas");
      canvas.addEventListener("pointerdown", (e) => {
        const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, 360, 960);
        // Check decorations first (topmost layer)
        for (let i = (state.builder.decorations || []).length - 1; i >= 0; i--) {
          const d = state.builder.decorations[i];
          const hitR = Math.max(36, (d.size || 48) * 0.78);
          if (Math.abs(x - d.x) <= hitR && Math.abs(y - d.y) <= hitR) {
            state.builder.selectedKind = "decor";
            state.builder.selectedDecorIdx = i;
            state.builder.dragging = true;
            state.builder.dragMoved = false;
            state.builder.dragOffsetX = x - d.x;
            state.builder.dragOffsetY = y - d.y;
            if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
            syncBuilderInspector();
            renderBuilderCanvas();
            return;
          }
        }
        // Check photo slots
        for (let i = state.builder.slots.length - 1; i >= 0; i--) {
          const s = state.builder.slots[i];
          if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
            state.builder.selectedKind = "slot";
            state.builder.selectedIdx = i;
            state.builder.dragging = true;
            state.builder.dragMoved = false;
            state.builder.dragOffsetX = x - s.x;
            state.builder.dragOffsetY = y - s.y;
            if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
            syncBuilderInspector();
            renderBuilderCanvas();
            return;
          }
        }
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!state.builder.dragging) return;
        const { x, y } = getCanvasCoords(canvas, e.clientX, e.clientY, 360, 960);
        state.builder.dragMoved = true;
        if (state.builder.selectedKind === "decor") {
          const d = state.builder.decorations[state.builder.selectedDecorIdx];
          if (d) {
            let nx = Math.max(0, Math.min(360, Math.round(x - state.builder.dragOffsetX)));
            let ny = Math.max(0, Math.min(960, Math.round(y - state.builder.dragOffsetY)));
            state.builder.snapV = Math.abs(nx - 180) <= 7;
            state.builder.snapH = Math.abs(ny - 480) <= 7;
            if (state.builder.snapV) nx = 180;
            if (state.builder.snapH) ny = 480;
            d.x = nx;
            d.y = ny;
            syncBuilderInspector();
            renderBuilderCanvas();
          }
          return;
        }
        const s = state.builder.slots[state.builder.selectedIdx];
        if (s) {
          let nx = Math.max(0, Math.min(360 - s.w, Math.round(x - state.builder.dragOffsetX)));
          let ny = Math.max(0, Math.min(960 - s.h, Math.round(y - state.builder.dragOffsetY)));
          const centerX = Math.round((360 - s.w) / 2);
          const centerY = Math.round((960 - s.h) / 2);
          state.builder.snapV = Math.abs(nx - centerX) <= 7;
          state.builder.snapH = Math.abs(ny - centerY) <= 7;
          if (state.builder.snapV) nx = centerX;
          if (state.builder.snapH) ny = centerY;
          s.x = nx;
          s.y = ny;
          syncBuilderInspector();
          renderBuilderCanvas();
        }
      });

      const stopB = () => {
        if (state.builder.dragging && state.builder.dragMoved) {
          pushBuilderHistory();
        }
        state.builder.dragging = false;
        state.builder.dragMoved = false;
        state.builder.snapV = false;
        state.builder.snapH = false;
        renderBuilderCanvas();
      };
      canvas.addEventListener("pointerup", stopB);
      canvas.addEventListener("pointercancel", stopB);
    }

    /* --- TRANSACTIONS, VOUCHERS, PRICING, GALLERY & SETTINGS --- */
    function renderAdminVouchers() {
      const wrap = document.getElementById("adminVoucherList");
      wrap.innerHTML = "";
      if (!state.admin.vouchers.length) {
        wrap.innerHTML = `<div class="col-span-full text-xs text-zinc-500 py-4 text-center">Belum ada kode voucher aktif.</div>`;
        renderAdminTickets();
        return;
      }
      state.admin.vouchers.forEach((v, idx) => {
        const desc = v.type === "free" ? "Gratis 100%" : v.type === "nominal" ? `Potongan ${formatRp(v.value)}` : `Diskon ${v.value}%`;
        const card = document.createElement("div");
        card.className = "p-3.5 rounded-2xl bg-white/85 border border-zinc-200 flex items-center justify-between gap-2";
        card.innerHTML = `
          <div>
            <div class="font-mono font-extrabold text-sm text-indigo-700">${escapeHtml(v.code)}</div>
            <div class="text-[11px] font-bold text-zinc-500">${escapeHtml(desc)}</div>
          </div>
        `;
        const del = document.createElement("button");
        del.className = "px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold";
        del.textContent = "Hapus";
        del.addEventListener("click", () => {
          state.admin.vouchers.splice(idx, 1);
          savePersistentState();
          renderAdminVouchers();
          showToast(`Voucher ${v.code} dihapus.`, "info");
        });
        card.appendChild(del);
        wrap.appendChild(card);
      });
      renderAdminTickets();
    }

    function getTicketPurposeLabel(t) {
      if (t.purpose === "vip_bundle") return "VIP / Event Pass (Gratis s/d 4 Lbr)";
      if (t.purpose === "discount_nominal") return `Potongan ${formatRp(t.discountVal || 10000)}`;
      if (t.purpose === "reprint_only") return "Kompensasi / Cetak Ulang";
      return "Sesi Gratis (1× Foto + Cetak)";
    }

    function getTicketScopeLabel(scope) {
      if (scope === "booth1") return "Booth 1";
      if (scope === "booth2") return "Booth 2";
      if (scope === "booth3") return "Booth 3";
      return "Semua Booth";
    }

    function renderAdminTickets() {
      const wrap = document.getElementById("adminTicketList");
      const badge = document.getElementById("adminTicketCountBadge");
      if (!wrap) return;
      if (!Array.isArray(state.admin.tickets)) state.admin.tickets = [];
      if (badge) badge.textContent = `${state.admin.tickets.length} Tiket`;
      wrap.innerHTML = "";
      if (!state.admin.tickets.length) {
        wrap.innerHTML = `<div class="col-span-full text-xs text-zinc-500 py-4 text-center rounded-2xl border border-dashed border-zinc-200/80">Belum ada QR Ticket yang digenerate. Klik tombol <strong>QR Ticket</strong> di atas untuk membuat.</div>`;
        return;
      }
      state.admin.tickets.forEach((t, idx) => {
        const isExpired = t.expiresAt && Date.now() > t.expiresAt;
        const isDepleted = t.maxUses > 0 && (t.usedCount || 0) >= t.maxUses;
        const statusTxt = isExpired ? "Kedaluwarsa" : isDepleted ? "Habis Dipakai" : "Aktif";
        const statusCls = isExpired || isDepleted
          ? "bg-rose-50 text-rose-700"
          : "bg-emerald-50 text-emerald-700";
        const usageTxt = t.maxUses > 0 ? `${t.usedCount || 0}/${t.maxUses}×` : `${t.usedCount || 0}/∞`;
        const expTxt = t.expiresAt ? new Date(t.expiresAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "Tanpa Batas";
        const card = document.createElement("div");
        card.className = "p-3.5 rounded-2xl bg-white/90 border border-zinc-200 flex flex-col gap-2 justify-between";
        card.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-mono font-extrabold text-xs text-indigo-700">${escapeHtml(t.code)}</div>
              <div class="text-[11px] font-bold text-zinc-700 mt-0.5">${escapeHtml(getTicketPurposeLabel(t))}</div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${statusCls}">${statusTxt}</span>
          </div>
          <div class="text-[10.5px] text-zinc-500 flex flex-wrap gap-x-2.5 gap-y-0.5">
            <span>📍 ${escapeHtml(getTicketScopeLabel(t.boothScope))}</span>
            <span>🎟️ ${escapeHtml(usageTxt)}</span>
            <span>⏳ ${escapeHtml(expTxt)}</span>
          </div>
          ${t.note ? `<div class="text-[10.5px] text-zinc-600 italic truncate">"${escapeHtml(t.note)}"</div>` : ""}
          <div class="flex items-center justify-end gap-1.5 pt-1 border-t border-zinc-100">
            <button type="button" data-view-ticket="${idx}" class="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10.5px] font-extrabold">Lihat QR</button>
            <button type="button" data-del-ticket="${idx}" class="px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10.5px] font-bold">Hapus</button>
          </div>
        `;
        card.querySelector(`[data-view-ticket="${idx}"]`).addEventListener("click", () => {
          if (typeof window.__snaperaShowTicketInModal === "function") window.__snaperaShowTicketInModal(t);
        });
        card.querySelector(`[data-del-ticket="${idx}"]`).addEventListener("click", () => {
          state.admin.tickets.splice(idx, 1);
          savePersistentState();
          renderAdminTickets();
          showToast(`Tiket QR ${t.code} dihapus.`, "info");
        });
        wrap.appendChild(card);
      });
    }

    let activeTxPeriod = "daily";
    function getTodayIso() {
      const n = new Date();
      return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
    }
    function getTxIsoDate(tx) {
      if (tx && tx.date && /^\d{4}-\d{2}-\d{2}$/.test(tx.date)) return tx.date;
      if (tx && tx.createdAt) {
        const d = new Date(tx.createdAt);
        if (!isNaN(d.getTime())) {
          return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        }
      }
      return getTodayIso();
    }
    function getWeekBoundsFromIso(isoStr) {
      const parts = (isoStr || getTodayIso()).split("-").map(Number);
      const d = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
      const day = d.getDay();
      const diffToMon = day === 0 ? -6 : 1 - day;
      const mon = new Date(d); mon.setDate(d.getDate() + diffToMon);
      const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
      const fmt = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      const label = `${mon.toLocaleDateString("id-ID", { day: "numeric", month: "short" })} – ${sun.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;
      return { startIso: fmt(mon), endIso: fmt(sun), label };
    }
    function getFilteredTransactions() {
      const dateInput = document.getElementById("txDatePicker");
      const monthInput = document.getElementById("txMonthPicker");
      const boothSel = document.getElementById("txBoothFilter");
      const methodSel = document.getElementById("txMethodFilter");
      const searchEl = document.getElementById("txSearchInput");

      const todayIso = getTodayIso();
      if (dateInput && !dateInput.value) dateInput.value = todayIso;
      if (monthInput && !monthInput.value) monthInput.value = todayIso.slice(0, 7);

      const pickedDate = dateInput ? dateInput.value : todayIso;
      const pickedMonth = monthInput ? monthInput.value : todayIso.slice(0, 7);
      const weekBounds = getWeekBoundsFromIso(pickedDate);
      const boothVal = boothSel ? boothSel.value : "ALL";
      const method = methodSel ? methodSel.value : "ALL";
      const q = (searchEl ? searchEl.value : "").toLowerCase();

      return state.admin.transactions.filter(tx => {
        const txDate = getTxIsoDate(tx);
        const txBooth = tx.booth || state.admin.boothName || "Booth 1";
        let matchPeriod = true;
        if (activeTxPeriod === "daily") matchPeriod = txDate === pickedDate;
        else if (activeTxPeriod === "weekly") matchPeriod = txDate >= weekBounds.startIso && txDate <= weekBounds.endIso;
        else if (activeTxPeriod === "monthly") matchPeriod = txDate.startsWith(pickedMonth);

        const matchBooth = boothVal === "ALL" || txBooth === boothVal;
        const matchM = method === "ALL" || (tx.method || "").toLowerCase().includes(method.toLowerCase());
        const matchQ = !q || (tx.id || "").toLowerCase().includes(q) || (tx.method || "").toLowerCase().includes(q) || txBooth.toLowerCase().includes(q);
        return matchPeriod && matchBooth && matchM && matchQ;
      });
    }

    function renderAdminTransactions() {
      const dateInput = document.getElementById("txDatePicker");
      const monthInput = document.getElementById("txMonthPicker");
      const weekBadge = document.getElementById("txWeekRangeBadge");
      const boothSel = document.getElementById("txBoothFilter");
      const summaryEl = document.getElementById("txFilterSummary");
      const tbody = document.getElementById("adminTxTableBody");

      const todayIso = getTodayIso();
      if (dateInput && !dateInput.value) dateInput.value = todayIso;
      if (monthInput && !monthInput.value) monthInput.value = todayIso.slice(0, 7);

      if (dateInput) dateInput.classList.toggle("hidden", activeTxPeriod !== "daily" && activeTxPeriod !== "weekly");
      if (monthInput) monthInput.classList.toggle("hidden", activeTxPeriod !== "monthly");
      if (weekBadge) {
        const showW = activeTxPeriod === "weekly";
        weekBadge.classList.toggle("hidden", !showW);
        if (showW) weekBadge.textContent = "Minggu: " + getWeekBoundsFromIso(dateInput.value).label;
      }
      document.querySelectorAll(".tx-period-btn").forEach(btn => {
        const act = btn.dataset.txPeriod === activeTxPeriod;
        btn.className = act
          ? "tx-period-btn px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#12121a] text-white transition"
          : "tx-period-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 transition";
      });

      if (boothSel) {
        const prevBooth = boothSel.value || "ALL";
        const booths = [...new Set([
          state.admin.boothName || "Booth 1",
          ...state.admin.transactions.map(t => t.booth || state.admin.boothName || "Booth 1")
        ].filter(Boolean))];
        boothSel.innerHTML = `<option value="ALL">Semua Booth (${booths.length})</option>` +
          booths.map(b => `<option value="${b.replace(/"/g, "&quot;")}">${b}</option>`).join("");
        boothSel.value = booths.includes(prevBooth) ? prevBooth : "ALL";
      }

      const rows = getFilteredTransactions();
      const totalNominal = rows.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
      if (summaryEl) {
        const periodLabels = { daily: "Per Tanggal", weekly: "Mingguan", monthly: "Bulanan", all: "Semua Periode" };
        const boothTag = (boothSel && boothSel.value !== "ALL") ? boothSel.value : "Semua Booth";
        summaryEl.textContent = `${periodLabels[activeTxPeriod]} • ${boothTag} • ${rows.length} transaksi • Total ${formatRp(totalNominal)}`;
      }

      tbody.innerHTML = "";
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-zinc-400">Tidak ada transaksi pada periode / booth ini.</td></tr>`;
        return;
      }

      rows.forEach(tx => {
        const iso = getTxIsoDate(tx);
        const parts = iso.split("-").map(Number);
        const prettyDate = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
        const boothName = tx.booth || state.admin.boothName || "Booth 1";
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td class="py-3 px-3 font-mono font-bold text-indigo-700">${escapeHtml(tx.id)}</td>
          <td class="py-3 px-3 text-zinc-600">${escapeHtml(prettyDate)} <span class="text-zinc-400">• ${escapeHtml(tx.time)}</span></td>
          <td class="py-3 px-3"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700">${escapeHtml(boothName)}</span></td>
          <td class="py-3 px-3">${escapeHtml(tx.method)}</td>
          <td class="py-3 px-3">${escapeHtml(tx.qty)} lbr</td>
          <td class="py-3 px-3 font-bold">${escapeHtml(formatRp(tx.amount))}</td>
          <td class="py-3 px-3"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700">${escapeHtml(tx.status)}</span></td>
        `;
        tbody.appendChild(tr);
      });
    }

    function exportTransactionsCSV() {
      const rows = getFilteredTransactions();
      const header = ["ID Sesi", "Tanggal", "Waktu", "Booth", "Metode", "Lembar", "Nominal (Rp)", "Status"];
      const lines = [header.join(",")].concat(
        rows.map(t => [
          csvSafeCell(t.id),
          csvSafeCell(getTxIsoDate(t)),
          csvSafeCell(t.time),
          csvSafeCell(t.booth || state.admin.boothName || "Booth 1"),
          csvSafeCell(t.method),
          csvSafeCell(t.qty),
          csvSafeCell(t.amount),
          csvSafeCell(t.status)
        ].join(","))
      );
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      triggerRealDownload(blob, `snapera-transaksi-${activeTxPeriod}-${Date.now()}.csv`);
      showToast(`Laporan ${rows.length} transaksi (.csv) berhasil diunduh!`, "success");
    }

    function renderPricingPreview() {
      const base = Math.max(0, parseInt(document.getElementById("bundleBasePrice").value, 10) || 0);
      const extra = Math.max(0, parseInt(document.getElementById("bundleExtraPrice").value, 10) || 0);
      const wrap = document.getElementById("pricingPreviewCards");
      wrap.innerHTML = [1, 2, 3, 4].map(qty => `
        <div class="p-3 rounded-2xl bg-white/80 border border-zinc-200 flex items-center justify-between">
          <span class="font-bold text-zinc-700">Paket ${qty} Lembar Cetak</span>
          <span class="font-mono font-extrabold text-sm text-[#12121a]">${formatRp(base + (qty - 1) * extra)}</span>
        </div>
      `).join("");
    }

    let activeAdminGalleryBooth = "ALL";
    function renderAdminGallery() {
      const grid = document.getElementById("adminGalleryGrid");
      const filterBar = document.getElementById("adminGalleryBoothFilterBar");
      grid.innerHTML = "";

      const getBoothName = (item) => (item.booth || state.admin.boothName || "Booth 1").trim();
      const baseBooths = ["Booth 1", "Booth 2", "Booth 3", "Akun Admin"];
      const extraBooths = [...new Set(state.admin.gallery.map(getBoothName))].filter(b => !baseBooths.includes(b));
      const allBoothCats = [...baseBooths, ...extraBooths];

      if (filterBar) {
        filterBar.innerHTML = "";
        const pills = [{ id: "ALL", label: `Semua Booth (${state.admin.gallery.length})` }].concat(
          allBoothCats.map(b => ({
            id: b,
            label: `${b} (${state.admin.gallery.filter(item => getBoothName(item) === b).length})`
          }))
        );
        pills.forEach(p => {
          const active = activeAdminGalleryBooth === p.id;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
            active
              ? "bg-[#4c35f5] text-white shadow-sm"
              : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
          }`;
          btn.textContent = p.label;
          btn.addEventListener("click", () => {
            activeAdminGalleryBooth = p.id;
            renderAdminGallery();
          });
          filterBar.appendChild(btn);
        });
      }

      const filtered = activeAdminGalleryBooth === "ALL"
        ? state.admin.gallery
        : state.admin.gallery.filter(item => getBoothName(item) === activeAdminGalleryBooth);

      if (!filtered.length) {
        grid.innerHTML = state.admin.gallery.length === 0
          ? `<div class="col-span-full text-center py-10 text-xs text-zinc-500">Belum ada sesi foto baru. Selesaikan 1 sesi di Kiosk untuk melihat arsip IMG &amp; GIF di sini.</div>`
          : `<div class="col-span-full text-center py-10 text-xs text-zinc-500">Belum ada foto dari <strong>${activeAdminGalleryBooth}</strong>.</div>`;
        return;
      }

      const isTrueGifSrc = (src) => {
        if (!src || typeof src !== "string") return false;
        return src.startsWith("data:image/gif") || src.startsWith("blob:") || /\.gif(\?|$)/i.test(src);
      };

      const openGalLightbox = (src, caption) => {
        const lb = document.getElementById("modalGalLightbox");
        const img = document.getElementById("galLightboxImg");
        const cap = document.getElementById("galLightboxCaption");
        if (!lb || !img || !src) return;
        img.src = src;
        if (cap) cap.textContent = caption || "Preview";
        lb.classList.remove("hidden");
      };

      const openGalleryPreview = (item) => {
        const modal = document.getElementById("modalAdminGalleryPreview");
        if (!modal) return;
        const reqToken = (window.__snaperaGalPrevToken = (window.__snaperaGalPrevToken || 0) + 1);
        const fmtDate = item.date || (item.createdAt ? new Date(item.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "");
        const boothLabel = getBoothName(item);
        const pngImg = document.getElementById("galPrevPngImg");
        const gifImg = document.getElementById("galPrevGifImg");
        const gifStatus = document.getElementById("galPrevGifStatus");
        const gifSpinner = document.getElementById("galPrevGifSpinner");
        const btnDlPng = document.getElementById("btnGalPrevDlPng");
        const btnDlGif = document.getElementById("btnGalPrevDlGif");

        document.getElementById("galPrevTitle").textContent = item.label || "Snapera Strip";
        document.getElementById("galPrevMeta").textContent = [fmtDate, item.time, boothLabel === "Akun Admin" ? "Dari Akun Admin (Uji Coba)" : boothLabel, item.device].filter(Boolean).join(" • ");

        pngImg.src = item.pngUrl || "";
        pngImg.onclick = () => openGalLightbox(pngImg.src, `${item.label || "Snapera"} — Photostrip HD`);

        let resolvedGifUrl = isTrueGifSrc(item.gifUrl) ? item.gifUrl : "";
        let gifLoadPromise = null;

        const updateGifUI = (url, stateLabel, isReady) => {
          if (window.__snaperaGalPrevToken !== reqToken) return;
          if (gifSpinner) gifSpinner.classList.add("hidden");
          if (isReady && url) {
            gifImg.src = url;
            gifImg.onclick = () => openGalLightbox(url, `${item.label || "Snapera"} — Live GIF`);
            if (gifStatus) gifStatus.textContent = stateLabel || "● Live GIF Aktif";
            if (btnDlGif) {
              btnDlGif.disabled = false;
              btnDlGif.classList.remove("opacity-50", "cursor-not-allowed");
              btnDlGif.innerHTML = `<i data-lucide="film" class="w-4 h-4"></i><span>Unduh Live GIF</span>`;
              if (window.lucide) lucide.createIcons();
            }
          } else {
            gifImg.src = item.pngUrl || "";
            gifImg.onclick = () => openGalLightbox(gifImg.src, `${item.label || "Snapera"} — Preview`);
            if (gifStatus) gifStatus.textContent = stateLabel || "GIF tidak tersedia";
            if (btnDlGif) {
              btnDlGif.disabled = true;
              btnDlGif.classList.add("opacity-50", "cursor-not-allowed");
              btnDlGif.innerHTML = `<i data-lucide="film" class="w-4 h-4"></i><span>Live GIF Tidak Tersedia</span>`;
              if (window.lucide) lucide.createIcons();
            }
          }
        };

        if (resolvedGifUrl) {
          updateGifUI(resolvedGifUrl, "● Live GIF Aktif", true);
        } else if (window.SnaperaCloud && window.SnaperaCloud.getSessionFromCloud && item.id) {
          gifImg.src = item.pngUrl || "";
          if (gifStatus) gifStatus.textContent = "Memuat dari Cloud...";
          if (gifSpinner) gifSpinner.classList.remove("hidden");
          if (btnDlGif) {
            btnDlGif.disabled = false;
            btnDlGif.classList.remove("opacity-50", "cursor-not-allowed");
            btnDlGif.innerHTML = `<i data-lucide="film" class="w-4 h-4"></i><span>Unduh Live GIF</span>`;
          }
          gifLoadPromise = window.SnaperaCloud.getSessionFromCloud(item.id)
            .then((full) => {
              const cloudGif = full && full.gifUrl && isTrueGifSrc(full.gifUrl) ? full.gifUrl : "";
              if (cloudGif) {
                item.gifUrl = cloudGif;
                resolvedGifUrl = cloudGif;
                updateGifUI(cloudGif, "● Live GIF Aktif", true);
              } else {
                updateGifUI("", "GIF tidak tersedia di sesi ini", false);
              }
              return resolvedGifUrl;
            })
            .catch(() => {
              updateGifUI("", "Gagal memuat GIF", false);
              return "";
            });
        } else {
          updateGifUI("", "GIF tidak tersedia", false);
        }

        btnDlPng.onclick = async () => {
          if (!item.pngUrl) {
            showToast("File Foto HD tidak tersedia.", "warn");
            return;
          }
          const fname = resolveDownloadFilename(item.pngUrl, `snapera-${item.id}`, "jpg");
          const ok = await triggerRealDownload(item.pngUrl, fname);
          if (ok) showToast("Foto HD berhasil diunduh!", "success");
          else showToast("Gagal mengunduh Foto HD.", "error");
        };

        btnDlGif.onclick = async () => {
          let gifSrc = resolvedGifUrl || (isTrueGifSrc(item.gifUrl) ? item.gifUrl : "");
          if (!gifSrc && gifLoadPromise) {
            btnDlGif.innerHTML = `<span>Menyiapkan GIF...</span>`;
            gifSrc = await gifLoadPromise;
          }
          if (!gifSrc) {
            showToast("Live GIF tidak tersedia untuk sesi ini.", "warn");
            return;
          }
          const fname = resolveDownloadFilename(gifSrc, `snapera-${item.id}-live`, "gif");
          const ok = await triggerRealDownload(gifSrc, fname);
          if (ok) showToast("Live GIF berhasil diunduh!", "success");
          else showToast("Gagal mengunduh Live GIF.", "error");
        };

        modal.classList.remove("hidden");
        if (window.lucide) lucide.createIcons();
      };

      filtered.forEach((item, idx) => {
        const fmtDate = item.date || (item.createdAt ? new Date(item.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "");
        const boothLabel = getBoothName(item);
        const card = document.createElement("div");
        card.className = "rounded-2xl overflow-hidden bg-white shadow-md p-2.5 flex flex-col gap-2";
        card.innerHTML = `
          <button type="button" data-gal-prev="${idx}" class="w-full rounded-xl overflow-hidden focus:outline-none group relative">
            <img src="${item.pngUrl}" alt="${item.label}" class="w-full rounded-xl transition group-hover:scale-[1.02]" />
            <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/65 text-white text-[9px] font-bold">Preview</span>
          </button>
          <div class="flex items-start justify-between gap-1">
            <div class="min-w-0">
              <div class="text-xs font-extrabold truncate">${item.label}</div>
              <div class="text-[10px] text-zinc-500 font-semibold">${fmtDate ? fmtDate + " • " : ""}${item.time || ""}</div>
              ${
                boothLabel === "Akun Admin"
                  ? `<div class="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-100 text-[#4c35f5] border border-indigo-200 text-[9.5px] font-extrabold">🛡️ Dari Akun Admin (Uji Coba)</div>`
                  : `<div class="text-[10px] text-indigo-600 font-bold">${boothLabel}${item.device ? " (" + item.device + ")" : ""}</div>`
              }
            </div>
            ${item.cloudSaved ? '<span class="shrink-0 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">☁️ Cloud</span>' : ''}
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <button data-gal-prev-btn="${idx}" class="py-1.5 rounded-lg bg-[#12121a] text-white text-[10px] font-bold transition active:scale-95">Preview</button>
            <button data-gal-dl-btn="${idx}" class="py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-[10px] font-bold transition active:scale-95">Unduh</button>
            <button data-gal-del="${idx}" class="py-1.5 rounded-lg bg-rose-50 text-rose-700 text-[10px] font-bold transition active:scale-95">Hapus</button>
          </div>
        `;
        card.querySelector(`[data-gal-prev="${idx}"]`).addEventListener("click", () => openGalleryPreview(item));
        card.querySelector(`[data-gal-prev-btn="${idx}"]`).addEventListener("click", () => openGalleryPreview(item));
        card.querySelector(`[data-gal-dl-btn="${idx}"]`).addEventListener("click", async () => {
          if (!item.pngUrl) { showToast("Foto tidak tersedia.", "warn"); return; }
          const fname = resolveDownloadFilename(item.pngUrl, `snapera-${item.id}`, "jpg");
          const ok = await triggerRealDownload(item.pngUrl, fname);
          if (ok) showToast("Foto HD berhasil diunduh!", "success");
        });
        card.querySelector(`[data-gal-del="${idx}"]`).addEventListener("click", () => {
          const realIdx = state.admin.gallery.indexOf(item);
          const removed = realIdx !== -1 ? state.admin.gallery.splice(realIdx, 1)[0] : null;
          renderAdminGallery();
          if (removed && removed.id && window.SnaperaCloud) {
            window.SnaperaCloud.deleteSessionFromCloud(removed.id).catch(() => {});
          }
        });
        grid.appendChild(card);
      });
    }

    let pendingStartBtnPos = "bottom-center";
    function highlightBrandingPosBtn(pos) {
      pendingStartBtnPos = pos;
      document.querySelectorAll(".sd-pos-btn").forEach(btn => {
        const active = btn.dataset.btnPos === pos;
        btn.className = active
          ? "sd-pos-btn py-2.5 px-2 rounded-xl border-2 border-amber-400 bg-amber-50 text-xs font-extrabold text-amber-900 shadow-sm transition"
          : "sd-pos-btn py-2.5 px-2 rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition";
      });
    }

    function setSettingDeviceTab(tabId) {
      if (tabId === "general" || tabId === "paper") tabId = "timer";
      if (window.__snaperaAuthSession?.role === "booth" && (tabId === "branding" || tabId === "theme" || tabId === "email" || tabId === "security")) {
        tabId = "timer";
      }
      let activeBtn = null;
      document.querySelectorAll(".sd-tab").forEach(t => {
        const active = t.dataset.sdTab === tabId;
        t.classList.toggle("is-active", active);
        if (active) activeBtn = t;
      });
      document.querySelectorAll(".sd-pane").forEach(p => p.classList.add("hidden"));
      const pane = document.getElementById(`sd-pane-${tabId}`);
      if (pane) pane.classList.remove("hidden");
      const strip = document.getElementById("settingsTabStrip");
      if (strip && activeBtn) {
        strip.scrollLeft = Math.max(0, activeBtn.offsetLeft - (strip.clientWidth - activeBtn.offsetWidth) / 2);
      }
    }

    function syncEmailProviderFields() {
      const val = document.getElementById("sdEmailProvider").value;
      document.getElementById("sdEmailWebhookBox").classList.toggle("hidden", val !== "webhook");
      document.getElementById("sdEmailJsBox").classList.toggle("hidden", val !== "emailjs");
    }

    function populateSettingsForm() {
      document.getElementById("sdFlowMode").value = state.admin.flowMode;
      document.getElementById("sdFacingMode").value = state.admin.facingModeDefault || "user";
      document.getElementById("sdMirrorDefault").checked = state.admin.mirrorDefault;
      document.getElementById("sdAnimatedLogo").checked = state.admin.animatedLogo;

      document.getElementById("sdStandbyTime").value = state.admin.standbyTime;
      document.getElementById("sdPaymentTime").value = state.admin.paymentTime;
      document.getElementById("sdFrameTime").value = state.admin.frameTime;
      document.getElementById("sdPhotoTime").value = state.admin.photoTimer;
      document.getElementById("sdInitialCountdown").value = state.admin.initialCountdown;
      document.getElementById("sdEditorTime").value = state.admin.editorTimer;
      document.getElementById("sdEndScreenTime").value = state.admin.endScreenTime;

      document.getElementById("sdPaperStock").value = (window.__snaperaGetActiveBoothPaper ? window.__snaperaGetActiveBoothPaper() : state.admin.paperStock);
      document.getElementById("sdPaperThreshold").value = state.admin.paperThreshold;

      if (typeof window.__snaperaRenderAdminBoothThemeGrid === "function") window.__snaperaRenderAdminBoothThemeGrid();
      if (typeof window.__snaperaRenderAdminBoothPrinterGrid === "function") window.__snaperaRenderAdminBoothPrinterGrid();

      document.getElementById("sdEmailProvider").value = state.admin.emailConfig.provider || "share";
      document.getElementById("sdWebhookUrl").value = state.admin.emailConfig.webhookUrl || "";
      document.getElementById("sdEmailJsService").value = state.admin.emailConfig.emailjsService || "";
      document.getElementById("sdEmailJsTemplate").value = state.admin.emailConfig.emailjsTemplate || "";
      document.getElementById("sdEmailJsKey").value = state.admin.emailConfig.emailjsPublicKey || "";
      syncEmailProviderFields();
    }

    /* ================================================================
       14. VIRTUAL KEYBOARD
       ================================================================ */
    const KB_LAYOUT = [
      ["1","2","3","4","5","6","7","8","9","0"],
      ["Q","W","E","R","T","Y","U","I","O","P"],
      ["A","S","D","F","G","H","J","K","L","@"],
      ["Z","X","C","V","B","N","M",".","_","⌫"],
      ["SPASI", ".com", "HAPUS"]
    ];

    function buildVirtualKeyboard() {
      const container = document.getElementById("kbRows");
      container.innerHTML = "";
      KB_LAYOUT.forEach(row => {
        const rowEl = document.createElement("div");
        rowEl.className = "flex gap-1.5 justify-center";
        row.forEach(key => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `kb-key text-xs sm:text-sm ${key === "SPASI" ? "flex-[3]" : "flex-1"}`;
          btn.textContent = key;
          btn.addEventListener("click", () => {
            playTone(420, 0.03, "sine", 0.05);
            const inp = state.kbTargetInput;
            if (!inp) return;
            if (key === "⌫") inp.value = inp.value.slice(0, -1);
            else if (key === "HAPUS") inp.value = "";
            else if (key === "SPASI") inp.value += " ";
            else inp.value += inp.type === "email" ? key.toLowerCase() : key;
            inp.dispatchEvent(new Event("input"));
          });
          rowEl.appendChild(btn);
        });
        container.appendChild(rowEl);
      });
    }

    function openVirtualKeyboard(inputEl, label) {
      state.kbTargetInput = inputEl;
      document.getElementById("kbTargetLabel").textContent = label;
      document.getElementById("virtualKeyboard").classList.remove("hidden");
    }
    function closeVirtualKeyboard() {
      document.getElementById("virtualKeyboard").classList.add("hidden");
      state.kbTargetInput = null;
    }

    /* ================================================================
       15. EVENT BINDING & BOOTSTRAP
       ================================================================ */

    /* ========================================================= */
    /* SECURITY UTILITIES: XSS, CSV, CSPRNG, URL, SHA-256, AUTH  */
    /* ========================================================= */
    const SNAPERA_AUTH_SALT = "snapera_v2_salt";
    const SNAPERA_SESS_PEPPER = "sp_sess_integrity_9f4c2a1e";

    function escapeHtml(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function csvSafeCell(val) {
      let s = String(val == null ? "" : val).replace(/"/g, '""');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return `"${s}"`;
    }

    function isSafeWebhookUrl(raw) {
      if (!raw) return false;
      try {
        const u = new URL(raw);
        return u.protocol === "https:";
      } catch (_) { return false; }
    }

    function isSafeBridgeUrl(raw) {
      if (!raw) return false;
      try {
        const u = new URL(raw);
        if (u.protocol === "https:") return true;
        if (u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1")) return true;
        return false;
      } catch (_) { return false; }
    }

    function generateSecureTicketCode() {
      const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      const bytes = new Uint8Array(8);
      if (window.crypto && window.crypto.getRandomValues) {
        window.crypto.getRandomValues(bytes);
      } else {
        for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
      }
      let out = "";
      for (let i = 0; i < bytes.length; i++) out += alphabet[bytes[i] % alphabet.length];
      return "TKT-" + out;
    }

    function timingSafeEqualStr(a, b) {
      const sa = String(a || ""), sb = String(b || "");
      let diff = sa.length ^ sb.length;
      const len = Math.max(sa.length, sb.length);
      for (let i = 0; i < len; i++) {
        diff |= (sa.charCodeAt(i) || 0) ^ (sb.charCodeAt(i) || 0);
      }
      return diff === 0;
    }

    // Pure-JS SHA-256 (works reliably on https://, localhost, and offline file://)
    function sha256Sync(ascii) {
      function rightRotate(v, amt) { return (v >>> amt) | (v << (32 - amt)); }
      const maxWord = Math.pow(2, 32);
      let result = "";
      const words = [];
      const asciiBitLength = ascii.length * 8;
      let hash = sha256Sync.h || [];
      const k = sha256Sync.k || [];
      let primeCounter = k.length;
      const isComposite = {};
      for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
          for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
          hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
          k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
        }
      }
      sha256Sync.h = hash.slice(0, 8);
      sha256Sync.k = k;
      hash = sha256Sync.h.slice(0, 8);
      const utf8 = unescape(encodeURIComponent(ascii));
      const msgLen = utf8.length;
      let str = utf8 + "\x80";
      while ((str.length % 64) - 56) str += "\x00";
      for (let i = 0; i < str.length; i++) {
        const j = str.charCodeAt(i);
        words[i >> 2] |= j << (((3 - i) % 4) * 8);
      }
      words[words.length] = ((msgLen * 8) / maxWord) | 0;
      words[words.length] = (msgLen * 8);
      for (let j = 0; j < words.length;) {
        const w = words.slice(j, (j += 16));
        const oldHash = hash.slice(0);
        for (let i = 0; i < 64; i++) {
          const w15 = w[i - 15], w2 = w[i - 2];
          const a = hash[0], e = hash[4];
          const temp1 = hash[7]
            + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
            + ((e & hash[5]) ^ ((~e) & hash[6]))
            + k[i]
            + (w[i] = i < 16 ? w[i] : (
                w[i - 16]
                + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                + w[i - 7]
                + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
              ) | 0);
          const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
            + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
          hash = [(temp1 + temp2) | 0].concat(hash);
          hash[4] = (hash[4] + temp1) | 0;
          hash.pop();
        }
        for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
      }
      for (let i = 0; i < 8; i++) {
        for (let j = 3; j + 1; j--) {
          const b = (hash[i] >> (j * 8)) & 255;
          result += (b < 16 ? "0" : "") + b.toString(16);
        }
      }
      return result;
    }

    function snaperaHashCredential(key, secret) {
      return sha256Sync(`${SNAPERA_AUTH_SALT}::${key}::${secret}`);
    }

    function signAuthSession(sess) {
      const payload = `${sess.username}|${sess.role}|${sess.boothId || ""}|${sess.issuedAt}|${sess.expiresAt}|${SNAPERA_SESS_PEPPER}`;
      return sha256Sync(payload);
    }

    function verifyAuthSession(sess) {
      if (!sess || typeof sess !== "object") return false;
      if (sess.role !== "admin" && sess.role !== "booth") return false;
      if (!sess.expiresAt || Date.now() > Number(sess.expiresAt)) return false;
      const expected = signAuthSession(sess);
      return timingSafeEqualStr(sess.sig || "", expected);
    }

    async function bootApp() {

      loadPersistentState();
      // Preload any custom template overlays saved in localStorage
      for (const tpl of LAYOUTS) {
        if (tpl.overlayDataUrl) overlayImgCache[tpl.id] = await loadImageObj(tpl.overlayDataUrl);
        if (tpl.decorations && tpl.decorations.length) {
          tpl.decorations.forEach(d => { if (d.kind === "image" && d.src) ensureDecorImage(d.src); });
        }
      }

      lucide.createIcons();
      buildVirtualKeyboard();
      bindEditorCanvasEvents();
      bindBuilderCanvasEvents();

      // Unlock Web Audio on first gesture
      window.addEventListener("pointerdown", () => { getAudioCtx(); }, { once: true, passive: true });

      // Global Kiosk controls
      document.getElementById("btnToggleSound").addEventListener("click", () => {
        state.soundOn = !state.soundOn;
        document.getElementById("iconSound").setAttribute("data-lucide", state.soundOn ? "volume-2" : "volume-x");
        lucide.createIcons();
        if (state.soundOn) playTone(520, 0.06);
      });

      document.getElementById("btnGlobalBack").addEventListener("click", () => {
        playTone(380, 0.05);
        if (state.screen === "paywall") setScreen("welcome", { postSession: false });
        else if (state.screen === "layout") setScreen("paywall");
        else if (state.screen === "editor") setScreen("capture");
      });

      const ADMIN_PASSWORD_HASH = "000f042acab920a3cc614229bfd2509ee69ac574e712233a1a63156d146cc802";
      let adminPinFailCount = 0;
      let adminPinLockUntil = 0;
      const syncBoothNameUI = () => {
        const bName = state.admin.boothName || "Booth 1";
        const topBoothEl = document.getElementById("adminTopBoothText");
        if (topBoothEl) topBoothEl.textContent = bName;
      };
      syncBoothNameUI();

      const openAdminLoginModal = () => {
        const modal = document.getElementById("modalAdminLogin");
        const boothInp = document.getElementById("inputAdminBoothName");
        const inp = document.getElementById("inputAdminPassword");
        const err = document.getElementById("adminLoginError");
        if (boothInp) boothInp.value = state.admin.boothName || "Booth 1";
        if (inp) inp.value = "";
        if (err) err.classList.add("hidden");
        if (modal) modal.classList.remove("hidden");
        setTimeout(() => { if (inp) inp.focus(); }, 60);
      };
      const closeAdminLoginModal = () => {
        const modal = document.getElementById("modalAdminLogin");
        if (modal) modal.classList.add("hidden");
      };
      const submitAdminLogin = () => {
        const boothInp = document.getElementById("inputAdminBoothName");
        const inp = document.getElementById("inputAdminPassword");
        const err = document.getElementById("adminLoginError");
        const val = (inp ? inp.value : "").trim();
        if (Date.now() < adminPinLockUntil) {
          const waitSec = Math.ceil((adminPinLockUntil - Date.now()) / 1000);
          showToast(`Terlalu banyak percobaan PIN. Coba lagi dalam ${waitSec} dtk.`, "warn");
          return;
        }
        let activePinHash = ADMIN_PASSWORD_HASH;
        let maxPinAttempts = 5;
        try {
          const customHash = localStorage.getItem("snapera_custom_admin_pin_hash_v1");
          if (customHash && /^[a-f0-9]{64}$/i.test(customHash)) activePinHash = customHash;
          const v3Cfg = JSON.parse(localStorage.getItem("snapera_v3_settings") || "null");
          if (v3Cfg && Number(v3Cfg.maxLoginAttempts) >= 3) maxPinAttempts = Number(v3Cfg.maxLoginAttempts);
        } catch (_) {}
        if (timingSafeEqualStr(snaperaHashCredential("admin_pin", val), activePinHash)) {
          adminPinFailCount = 0;
          adminPinLockUntil = 0;
          const enteredBooth = (boothInp ? boothInp.value : "").trim();
          if (enteredBooth) {
            state.admin.boothName = enteredBooth;
            savePersistentState();
          }
          syncBoothNameUI();
          playSuccessChime();
          closeAdminLoginModal();
          switchAppMode("admin");
        } else {
          adminPinFailCount += 1;
          if (adminPinFailCount >= maxPinAttempts) {
            adminPinLockUntil = Date.now() + 30000;
            adminPinFailCount = 0;
            showToast(`PIN salah ${maxPinAttempts}x. Akses PIN dikunci 30 detik.`, "warn");
          }
          playTone(220, 0.12, "sawtooth", 0.08);
          if (err) err.classList.remove("hidden");
          if (inp) { inp.value = ""; inp.focus(); }
        }
      };

      document.getElementById("btnAdminLock").addEventListener("click", () => {
        const role = window.__snaperaAuthSession?.role;
        if (role === "booth") {
          if (window.__snaperaBoothLocked) return;
          playTone(540, 0.06);
          switchAppMode("admin");
          showToast("Mode Pengaturan Perangkat Booth (akses terbatas).", "info");
          return;
        }
        playTone(540, 0.06);
        if (role === "admin") {
          switchAppMode("admin");
          if (window.__snaperaRefreshBoothControl) window.__snaperaRefreshBoothControl();
        } else {
          openAdminLoginModal();
        }
      });
      document.getElementById("btnCancelAdminLogin").addEventListener("click", closeAdminLoginModal);
      document.getElementById("btnSubmitAdminLogin").addEventListener("click", submitAdminLogin);
      document.getElementById("inputAdminPassword").addEventListener("keydown", (e) => {
        if (e.key === "Enter") submitAdminLogin();
        else if (e.key === "Escape") closeAdminLoginModal();
      });
      document.querySelectorAll(".admin-pin-key").forEach(btn => {
        btn.addEventListener("click", () => {
          const inp = document.getElementById("inputAdminPassword");
          const err = document.getElementById("adminLoginError");
          if (err) err.classList.add("hidden");
          if (inp && inp.value.length < 12) {
            playTone(520, 0.03);
            inp.value += btn.dataset.pinKey;
          }
        });
      });
      document.getElementById("btnAdminPinClear").addEventListener("click", () => {
        const inp = document.getElementById("inputAdminPassword");
        if (inp) inp.value = "";
      });
      document.getElementById("btnAdminPinBack").addEventListener("click", () => {
        const inp = document.getElementById("inputAdminPassword");
        if (inp) inp.value = inp.value.slice(0, -1);
      });

      const btnStartKorean = document.getElementById("btnStartSessionKorean");
    if (btnStartKorean) {
      btnStartKorean.addEventListener("click", () => {
        document.getElementById("btnStartSession")?.click();
      });
    }
    const btnStartCobalt = document.getElementById("btnStartSessionCobalt");
    if (btnStartCobalt) {
      btnStartCobalt.addEventListener("click", () => {
        document.getElementById("btnStartSession")?.click();
      });
    }
    const btnStartChrome = document.getElementById("btnStartSessionChrome");
    if (btnStartChrome) {
      btnStartChrome.addEventListener("click", () => {
        document.getElementById("btnStartSession")?.click();
      });
    }
    document.getElementById("btnStartSession").addEventListener("click", () => {
        playTone(540, 0.07);
        setScreen("paywall");
      });

      // Paywall
      document.getElementById("btnPrintMinus").addEventListener("click", () => {
        if (state.payment.printQty > 1) { playTone(420, 0.05); state.payment.printQty--; updatePaywallSummary(); }
      });
      document.getElementById("btnPrintPlus").addEventListener("click", () => {
        if (state.payment.printQty < 6) { playTone(520, 0.05); state.payment.printQty++; updatePaywallSummary(); }
      });
      document.getElementById("btnMethodQris").addEventListener("click", () => {
        playTone(480, 0.05);
        if (calcTotalPrice() === 0) completePayment("Voucher 100% gratis aktif!", "Voucher (FREE)");
        else showPaywallSub("qris");
      });
      document.getElementById("btnMethodTicket").addEventListener("click", () => { playTone(480, 0.05); showPaywallSub("ticket"); });
      document.getElementById("btnMethodVoucher").addEventListener("click", () => {
        playTone(480, 0.05);
        const inp = document.getElementById("inputVoucherCode");
        inp.value = "";
        document.getElementById("voucherHintModal").textContent =
          "Kode tersedia: " + (state.admin.vouchers.map(v => v.code).join(", ") || "(belum ada)");
        openModal("modalVoucher");
        openVirtualKeyboard(inp, "Ketik Kode Voucher");
      });
      document.getElementById("btnCloseVoucher").addEventListener("click", () => { closeModal("modalVoucher"); closeVirtualKeyboard(); });
      document.getElementById("btnClaimVoucher").addEventListener("click", () => {
        const code = document.getElementById("inputVoucherCode").value.trim().toUpperCase();
        const found = state.admin.vouchers.find(v => v.code === code);
        if (!found) { showToast("Kode voucher tidak valid.", "error"); return; }
        const base = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
        state.payment.voucherCode = found.code;
        if (found.type === "free") state.payment.discountAmount = base;
        else if (found.type === "nominal") state.payment.discountAmount = found.value;
        else state.payment.discountAmount = Math.round((base * found.value) / 100);
        closeModal("modalVoucher");
        closeVirtualKeyboard();
        updatePaywallSummary();
        if (calcTotalPrice() === 0) completePayment(`Voucher ${found.code} berhasil! 100% gratis.`, `Voucher (${found.code})`);
        else { showToast(`Voucher ${found.code} diterapkan!`, "success"); showPaywallSub("qris"); }
      });

      document.getElementById("btnBackToMethodsFromQris").addEventListener("click", () => showPaywallSub("method"));
      document.getElementById("btnBackToMethodsFromTicket").addEventListener("click", () => showPaywallSub("method"));
      document.getElementById("btnSimulateQrisPaid").addEventListener("click", () => {
        const isAdm = window.__snaperaAuthSession?.role === "admin";
        completePayment(
          isAdm ? "Simulasi pembayaran QRIS (Akun Admin) berhasil!" : "Pembayaran QRIS terverifikasi otomatis!",
          isAdm ? "Simulasi QRIS (Admin)" : "QRIS",
          { isAdminTest: isAdm }
        );
      });
      const btnAdminSimRealPay = document.getElementById("btnAdminSimRealPay");
      if (btnAdminSimRealPay) {
        btnAdminSimRealPay.addEventListener("click", () => {
          if (window.__snaperaAuthSession?.role !== "admin") return;
          const origHtml = btnAdminSimRealPay.innerHTML;
          btnAdminSimRealPay.disabled = true;
          btnAdminSimRealPay.innerHTML = `<span class="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin"></span><span>Memverifikasi Pembayaran...</span>`;
          setTimeout(() => {
            btnAdminSimRealPay.disabled = false;
            btnAdminSimRealPay.innerHTML = origHtml;
            if (window.lucide) lucide.createIcons();
            completePayment("Simulasi pembayaran asli (Uji Coba Admin) berhasil! Lanjut pilih frame.", "Simulasi Pembayaran Asli (Admin)", { isAdminTest: true });
          }, 1100);
        });
      }
      document.getElementById("btnSimulateTicketValid").addEventListener("click", () => {
        state.payment.discountAmount = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
        completePayment("Tiket QR valid! Sesi dimulai.", "Scan Ticket");
      });
      document.getElementById("btnVerifyTicketCode")?.addEventListener("click", () => {
        const raw = (document.getElementById("inputTicketCode")?.value || "").trim().toUpperCase();
        if (!raw) { showToast("Masukkan kode tiket QR terlebih dahulu.", "warn"); return; }
        const tickets = Array.isArray(state.admin.tickets) ? state.admin.tickets : [];
        const t = tickets.find(item => String(item.code).toUpperCase() === raw);
        if (!t) { showToast("Kode tiket QR tidak ditemukan.", "warn"); return; }
        if (t.expiresAt && Date.now() > t.expiresAt) { showToast("Tiket QR sudah kedaluwarsa.", "warn"); return; }
        if (t.maxUses > 0 && (t.usedCount || 0) >= t.maxUses) { showToast("Kuota pemakaian tiket QR sudah habis.", "warn"); return; }
        const activeBooth = window.__snaperaAuthSession?.boothId || "booth1";
        if (t.boothScope && t.boothScope !== "all" && window.__snaperaAuthSession?.role === "booth" && t.boothScope !== activeBooth) {
          showToast(`Tiket ini hanya berlaku di ${getTicketScopeLabel(t.boothScope)}.`, "warn");
          return;
        }
        t.usedCount = (t.usedCount || 0) + 1;
        savePersistentState();
        renderAdminTickets();
        const total = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
        if (t.purpose === "discount_nominal") {
          state.payment.discountAmount = Math.min(total, t.discountVal || 10000);
          const rem = Math.max(0, total - state.payment.discountAmount);
          if (rem === 0) {
            completePayment(`Tiket potongan ${formatRp(t.discountVal)} valid! Sesi dimulai.`, `QR Ticket (${t.code})`);
          } else {
            updatePaywallPrice();
            showToast(`Potongan ${formatRp(t.discountVal)} diterapkan! Sisa bayar ${formatRp(rem)}.`, "success");
            showPaywallSub("qris");
          }
        } else {
          if (t.purpose === "vip_bundle" && state.payment.printQty < 4) {
            state.payment.printQty = Math.min(4, Math.max(state.payment.printQty, 2));
          }
          state.payment.discountAmount = state.payment.basePrice + (state.payment.printQty - 1) * state.payment.extraPrintPrice;
          completePayment(`Tiket ${getTicketPurposeLabel(t)} valid! Sesi dimulai.`, `QR Ticket (${t.code})`);
        }
      });

      // Layout & Single-Camera Capture + Retake
      document.getElementById("btnConfirmLayout").addEventListener("click", () => {
        playTone(540, 0.06);
        state.capturedPhotos = [];
        setScreen("capture");
      });
      document.getElementById("btnToggleMirror").addEventListener("click", () => {
        state.camera.mirror = !state.camera.mirror;
        updateCameraUI();
      });
      document.getElementById("btnFlipCameraFacing").addEventListener("click", () => {
        state.camera.facingMode = state.camera.facingMode === "user" ? "environment" : "user";
        startWebcam();
      });
      document.getElementById("btnRetryWebcam").addEventListener("click", startWebcam);
      document.getElementById("inputManualUploadShot").addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          const imgObj = await loadImageObj(reader.result);
          const nextIdx = state.capturedPhotos.findIndex(p => !p);
          const targetIdx = nextIdx !== -1 ? nextIdx : state.capturedPhotos.length - 1;
          state.capturedPhotos[targetIdx] = { src: reader.result, img: imgObj };
          renderCapturePreview();
          updateCameraUI();
          showToast(`Foto #${targetIdx + 1} berhasil diunggah!`, "success");
        };
        reader.readAsDataURL(file);
        e.target.value = "";
      });
      document.getElementById("btnCancelCountdown").addEventListener("click", () => {
        cancelCaptureCountdown();
        updateCameraUI();
        renderCapturePreview();
        showToast("Hitungan mundur dibatalkan.", "info");
      });
      document.getElementById("btnSingleShot").addEventListener("click", runSingleNextShot);
      document.getElementById("btnTriggerShutter").addEventListener("click", runAutoCaptureSequence);
      document.getElementById("btnRetakeAll").addEventListener("click", () => {
        if (state.camera.isCapturing) return;
        state.capturedPhotos = new Array(getRequiredShotCount()).fill(null);
        state.camera.selectedRetakeSlot = -1;
        updateCameraUI();
        renderCapturePreview();
        showToast("Semua slot dikosongkan. Siap foto ulang!", "info");
      });
      // Click a slot on capturePreviewCanvas to SELECT it for retake (then press the Retake button)
      document.getElementById("capturePreviewCanvas").addEventListener("click", (e) => {
        if (state.camera.isCapturing) return;
        const layout = getCurrentLayout();
        const { x, y } = getCanvasCoords(e.currentTarget, e.clientX, e.clientY, layout.canvasW, layout.canvasH);
        const slotIdx = hitTestSlot(x, y);
        if (slotIdx !== -1) {
          const photoIdx = layout.isTwin ? layout.slots[slotIdx].sourceIdx : slotIdx;
          if (state.capturedPhotos[photoIdx]) {
            state.camera.selectedRetakeSlot = (state.camera.selectedRetakeSlot === photoIdx) ? -1 : photoIdx;
            playTone(520, 0.04);
            updateCameraUI();
            renderCapturePreview();
          } else {
            showToast(`Slot #${photoIdx + 1} belum terisi foto.`, "info");
          }
        }
      });
      document.getElementById("btnGoToEditor").addEventListener("click", () => { playTone(560, 0.06); prepareDefaultEditorStateAndGo("editor"); });
      document.getElementById("btnExpressSkip").addEventListener("click", () => { playTone(560, 0.06); prepareDefaultEditorStateAndGo("review"); });

      // Editor Controls
      document.getElementById("sliderZoom").addEventListener("input", (e) => {
        const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
        if (!tf) return;
        tf.scale = parseFloat(e.target.value);
        document.getElementById("valZoom").textContent = `${tf.scale.toFixed(2)}x`;
        renderEditorCanvas();
      });
      document.getElementById("sliderRotate").addEventListener("input", (e) => {
        const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
        if (!tf) return;
        tf.rotate = parseInt(e.target.value, 10);
        document.getElementById("valRotate").textContent = `${tf.rotate}°`;
        renderEditorCanvas();
      });
      document.getElementById("btnFlipPhoto").addEventListener("click", () => {
        const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
        if (tf) { tf.flipX = !tf.flipX; renderEditorCanvas(); }
      });
      document.getElementById("btnCenterPhoto").addEventListener("click", () => {
        state.editor.slotTransforms[state.editor.selectedSlotIdx] = { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };
        syncLeftControls();
        renderEditorCanvas();
      });
      document.getElementById("btnResetNudge").addEventListener("click", () => {
        const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
        if (tf) { tf.offsetX = 0; tf.offsetY = 0; renderEditorCanvas(); }
      });
      const resetPhotoBtn = document.getElementById("btnResetPhotoEdit");
      if (resetPhotoBtn) {
        resetPhotoBtn.addEventListener("click", () => {
          const idx = state.editor.selectedSlotIdx;
          state.editor.slotTransforms[idx] = { scale: 1, rotate: 0, flipX: false, offsetX: 0, offsetY: 0 };
          playTone(460, 0.06);
          syncLeftControls();
          renderEditorCanvas();
          showToast(`Edit Foto (Slot ${idx + 1}) dikembalikan ke posisi semula.`, "info");
        });
      }
      const resetOvBtn = document.getElementById("btnResetOverlayEdit");
      if (resetOvBtn) {
        resetOvBtn.addEventListener("click", () => {
          const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
          if (!ov) return;
          const layout = getCurrentLayout();
          ov.x = Math.round((layout.canvasW || 360) / 2);
          ov.y = Math.round((layout.canvasH || 960) / 2);
          ov.rot = 0;
          ov.size = ov.type === "text" ? 28 : 88;
          playTone(460, 0.06);
          syncLeftControls();
          renderEditorCanvas();
          showToast("Posisi & ukuran objek dikembalikan ke semula.", "info");
        });
      }
      document.querySelectorAll(".nudge-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const [dx, dy] = btn.dataset.nudge.split(",").map(Number);
          const tf = state.editor.slotTransforms[state.editor.selectedSlotIdx];
          if (tf) { tf.offsetX += dx; tf.offsetY += dy; renderEditorCanvas(); }
        });
      });
      document.getElementById("sliderOverlaySize").addEventListener("input", (e) => {
        const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
        if (ov) { ov.size = parseInt(e.target.value, 10); document.getElementById("valOverlaySize").textContent = `${ov.size}px`; renderEditorCanvas(); }
      });
      document.getElementById("sliderOverlayRot").addEventListener("input", (e) => {
        const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
        if (ov) { ov.rot = parseInt(e.target.value, 10); document.getElementById("valOverlayRot").textContent = `${ov.rot}°`; renderEditorCanvas(); }
      });
      document.querySelectorAll("[data-ov-align]").forEach(btn => {
        btn.addEventListener("click", () => {
          const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
          if (!ov) return;
          const layout = getCurrentLayout();
          const pad = Math.max(28, Math.round(ov.size * 0.55));
          const mode = btn.dataset.ovAlign;
          if (mode === "left") ov.x = pad;
          else if (mode === "center") ov.x = Math.round(layout.canvasW / 2);
          else if (mode === "right") ov.x = Math.max(pad, layout.canvasW - pad);
          playTone(540, 0.04);
          renderEditorCanvas();
        });
      });
      document.getElementById("btnDuplicateOverlay").addEventListener("click", () => {
        const ov = state.editor.overlays.find(o => o.id === state.editor.selectedOverlayId);
        if (!ov) return;
        const layout = getCurrentLayout();
        const id = "ov_" + Date.now() + "_" + Math.floor(Math.random() * 999);
        const copy = { ...ov, id, x: Math.min(layout.canvasW - 24, ov.x + 24), y: Math.min(layout.canvasH - 24, ov.y + 24) };
        state.editor.overlays.push(copy);
        state.editor.selectedType = "overlay";
        state.editor.selectedOverlayId = id;
        playTone(620, 0.05);
        syncLeftControls();
        renderEditorCanvas();
      });
      document.getElementById("btnDeleteOverlay").addEventListener("click", () => {
        state.editor.overlays = state.editor.overlays.filter(o => o.id !== state.editor.selectedOverlayId);
        state.editor.selectedOverlayId = null;
        state.editor.selectedType = "slot";
        syncLeftControls();
        renderEditorCanvas();
      });

      const wizOrder = ["photos", "filter", "bg", "decor"];
      document.querySelectorAll(".wiz-tab").forEach(b => b.addEventListener("click", () => { playTone(480, 0.04); setWizardTab(b.dataset.wizTab); }));
      document.getElementById("btnWizPrev").addEventListener("click", () => { const i = wizOrder.indexOf(state.editor.activeWizTab); if (i > 0) setWizardTab(wizOrder[i - 1]); });
      const goNextWiz = () => { const i = wizOrder.indexOf(state.editor.activeWizTab); if (i < wizOrder.length - 1) setWizardTab(wizOrder[i + 1]); else setScreen("review"); };
      document.getElementById("btnWizNext").addEventListener("click", goNextWiz);
      document.getElementById("btnWizSkip").addEventListener("click", goNextWiz);
      document.getElementById("btnAddTextOverlay").addEventListener("click", () => {
        const inp = document.getElementById("inputCustomText");
        if (!inp.value.trim()) { showToast("Ketik teks terlebih dahulu.", "warn"); return; }
        addOverlay("text", inp.value.trim());
        inp.value = "";
        closeVirtualKeyboard();
      });
      document.getElementById("btnOpenTextKeyboard").addEventListener("click", () => openVirtualKeyboard(document.getElementById("inputCustomText"), "Ketik Caption Teks"));

      // Review Screen Downloads & Email
      document.querySelectorAll(".review-tab").forEach(b => b.addEventListener("click", () => { playTone(500, 0.04); setReviewTab(b.dataset.reviewTab); }));
      const _btnDlPng = document.getElementById("btnDownloadPng"); if (_btnDlPng) _btnDlPng.addEventListener("click", exportHighResPNG);
      const _btnDlGif = document.getElementById("btnDownloadGif"); if (_btnDlGif) _btnDlGif.addEventListener("click", exportRealGIF);
      function renderMicrositeGalleryThumbs() {
        const thumbRow = document.getElementById("micrositeThumbRow");
        const mainImg = document.getElementById("micrositeMainImg");
        if (!thumbRow || !mainImg) return;
        thumbRow.innerHTML = "";

        const currentItems = [
          state.review.pngDataUrl,
          state.review.gifObjectUrl,
          ...state.capturedPhotos.filter(Boolean).map(p => p.src)
        ].filter(Boolean);
        const cloudItems = state.admin.gallery.flatMap(g => [g.pngUrl, g.gifUrl]).filter(Boolean);
        const allUrls = Array.from(new Set([...currentItems, ...cloudItems])).slice(0, 50);

        if (!mainImg.src && allUrls.length) mainImg.src = allUrls[0];
        allUrls.forEach(u => {
          const im = document.createElement("img");
          im.src = u;
          im.className = "w-11 h-11 rounded-lg object-cover border-2 border-zinc-700 hover:border-pink-400 cursor-pointer shrink-0";
          im.addEventListener("click", () => { mainImg.src = u; });
          thumbRow.appendChild(im);
        });
      }

      const _btnOpenMic = document.getElementById("btnOpenMicrositeModal"); if (_btnOpenMic) _btnOpenMic.addEventListener("click", async () => {
        document.getElementById("micrositeMainImg").src = state.review.pngDataUrl || (state.admin.gallery[0] ? state.admin.gallery[0].pngUrl : "");
        renderMicrositeGalleryThumbs();
        openModal("modalMicrosite");
        if (window.SnaperaCloud && window.SnaperaCloud.fetchAllSessions) {
          const fresh = await window.SnaperaCloud.fetchAllSessions().catch(() => null);
          if (Array.isArray(fresh) && fresh.length) {
            state.admin.gallery = fresh;
            renderMicrositeGalleryThumbs();
          }
        }
      });
      document.getElementById("btnCloseMicrosite").addEventListener("click", () => closeModal("modalMicrosite"));
      document.getElementById("btnMicrositeDownload").addEventListener("click", exportHighResPNG);
      const btnMicroGif = document.getElementById("btnMicrositeDownloadGif");
      if (btnMicroGif) btnMicroGif.addEventListener("click", exportRealGIF);
      document.getElementById("btnOpenEmailKeyboard").addEventListener("click", () => openVirtualKeyboard(document.getElementById("inputReviewEmail"), "Masukkan Email"));
      document.getElementById("btnSendEmail").addEventListener("click", sendSoftfileToEmail);
      const reviewEmailInput = document.getElementById("inputReviewEmail");
      if (reviewEmailInput) {
        reviewEmailInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const sendBtn = document.getElementById("btnSendEmail");
            if (sendBtn && !sendBtn.disabled) sendBtn.click();
          }
        });
      }

      const GAS_EMAIL_TEMPLATE = `function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var attachments = [];
  var stripData = data.jpgBase64 || data.pngBase64 || "";
  if (stripData) {
    var sRaw = stripData.replace(/^data:image\\/\\w+;base64,/, "");
    attachments.push(Utilities.newBlob(
      Utilities.base64Decode(sRaw),
      "image/jpeg",
      "snapera-photostrip-HD.jpg"
    ));
  }
  if (data.gifBase64) {
    var gRaw = data.gifBase64.replace(/^data:image\\/\\w+;base64,/, "");
    attachments.push(Utilities.newBlob(
      Utilities.base64Decode(gRaw),
      "image/gif",
      "snapera-live.gif"
    ));
  }
  MailApp.sendEmail({
    to: data.to,
    subject: data.subject || "Hasil Foto HD — snapera",
    htmlBody: "<p>Halo! Hasil Photostrip HD (JPG) &amp; Live GIF kamu dari <b>" + (data.brandName && data.brandName !== "snapera" ? data.brandName : "Snapera") + "</b> sudah terlampir di email ini.</p>",
    attachments: attachments
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, count: attachments.length })).setMimeType(ContentService.MimeType.JSON);
}`;

      const copyGasBtn = document.getElementById("btnCopyGasScript");
      if (copyGasBtn) {
        copyGasBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(GAS_EMAIL_TEMPLATE);
          } catch (_) {
            const ta = document.createElement("textarea");
            ta.value = GAS_EMAIL_TEMPLATE;
            document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
          }
          showToast("Kode Google Apps Script berhasil disalin!", "success");
        });
      }

      const testWhBtn = document.getElementById("btnTestWebhookEmail");
      if (testWhBtn) {
        testWhBtn.addEventListener("click", async () => {
          const url = (document.getElementById("sdWebhookUrl")?.value || "").trim();
          if (!url) { showToast("Tempel URL Apps Script (/exec) terlebih dahulu!", "error"); return; }
          const target = prompt("Masukkan alamat email tujuan untuk tes kirim:");
          if (!target || !target.includes("@")) return;
          try {
            await fetch(url, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({
                to: target.trim(),
                subject: "Tes Email Otomatis — " + (state.admin.brandName && state.admin.brandName !== "snapera" ? state.admin.brandName : "Snapera"),
                brandName: state.admin.brandName || "snapera",
                downloadLink: window.location.origin + window.location.pathname
              })
            });
            showToast(`Email tes dikirim ke ${target.trim()}! Cek inbox / spam.`, "success");
          } catch (err) {
            showToast("Gagal mengirim tes email: " + err.message, "error");
          }
        });
      }
      document.getElementById("btnFinishSession").addEventListener("click", () => {
        showToast("Sesi selesai! Standby bersih aktif dalam " + state.admin.standbyTime + " detik.", "success");
        resetAndGoWelcome(true);
      });
      document.getElementById("btnCloseKeyboard").addEventListener("click", closeVirtualKeyboard);

      // ================================================================
      // ADMIN NAVIGATION & ACTIONS (CLEAN, ZERO DUPLICATES)
      // ================================================================
      document.querySelectorAll(".admin-nav-btn").forEach(btn => {
        btn.addEventListener("click", () => setAdminPage(btn.dataset.adminPage));
      });
      document.getElementById("btnAdminLogout").addEventListener("click", () => {
        if (typeof window.__snaperaCloseAdminMobileDrawer === "function") window.__snaperaCloseAdminMobileDrawer();
        switchAppMode("kiosk");
      });
      const btnAdminExitMobileEl = document.getElementById("btnAdminExitMobile");
      if (btnAdminExitMobileEl) btnAdminExitMobileEl.addEventListener("click", () => switchAppMode("kiosk"));





      const openCreateVoucherModal = () => {
        document.getElementById("newVoucherCode").value = "";
        openModal("modalAdminVoucher");
      };
      let currentModalTicket = null;
      const syncTicketMetaPreview = (ticketObj) => {
        const purpose = ticketObj ? ticketObj.purpose : (document.getElementById("ticketPurpose")?.value || "free_session");
        const discountVal = ticketObj ? (ticketObj.discountVal || 10000) : (parseInt(document.getElementById("ticketDiscountVal")?.value, 10) || 10000);
        const boothScope = ticketObj ? ticketObj.boothScope : (document.getElementById("ticketBoothScope")?.value || "all");
        const maxUses = ticketObj ? ticketObj.maxUses : parseInt(document.getElementById("ticketMaxUses")?.value || "1", 10);
        const expiryDays = ticketObj ? ticketObj.expiryDays : parseInt(document.getElementById("ticketExpiryDays")?.value || "7", 10);
        const note = ticketObj ? (ticketObj.note || "") : (document.getElementById("ticketNote")?.value.trim() || "");
        const discWrap = document.getElementById("ticketDiscountWrap");
        if (discWrap) discWrap.classList.toggle("hidden", purpose !== "discount_nominal");
        const badge = document.getElementById("adminTicketMetaBadge");
        if (badge) {
          const pLabel = getTicketPurposeLabel({ purpose, discountVal });
          const bLabel = getTicketScopeLabel(boothScope);
          const uLabel = maxUses > 0 ? `${maxUses}× Pakai` : "Unlimited";
          const eLabel = expiryDays > 0 ? `${expiryDays} Hari` : "Tanpa Batas";
          badge.textContent = `${pLabel} • ${bLabel} • ${uLabel} • ${eLabel}${note ? " • " + note : ""}`;
        }
      };

      const renderTicketInModal = (ticketObj) => {
        currentModalTicket = ticketObj;
        document.getElementById("adminTicketCodeText").textContent = ticketObj.code;
        drawProceduralQR("adminTicketQrCanvas", ticketObj.code);
        if (document.getElementById("ticketPurpose")) document.getElementById("ticketPurpose").value = ticketObj.purpose || "free_session";
        if (document.getElementById("ticketDiscountVal")) document.getElementById("ticketDiscountVal").value = ticketObj.discountVal || 10000;
        if (document.getElementById("ticketBoothScope")) document.getElementById("ticketBoothScope").value = ticketObj.boothScope || "all";
        if (document.getElementById("ticketMaxUses")) document.getElementById("ticketMaxUses").value = String(ticketObj.maxUses ?? 1);
        if (document.getElementById("ticketExpiryDays")) document.getElementById("ticketExpiryDays").value = String(ticketObj.expiryDays ?? 7);
        if (document.getElementById("ticketNote")) document.getElementById("ticketNote").value = ticketObj.note || "";
        syncTicketMetaPreview(ticketObj);
        openModal("modalAdminTicket");
        if (window.lucide) lucide.createIcons();
      };
      window.__snaperaShowTicketInModal = renderTicketInModal;

      const openCreateTicketModal = () => {
        const previewCode = generateSecureTicketCode();
        currentModalTicket = {
          code: previewCode,
          purpose: document.getElementById("ticketPurpose")?.value || "free_session",
          discountVal: parseInt(document.getElementById("ticketDiscountVal")?.value, 10) || 10000,
          boothScope: document.getElementById("ticketBoothScope")?.value || "all",
          maxUses: parseInt(document.getElementById("ticketMaxUses")?.value || "1", 10),
          expiryDays: parseInt(document.getElementById("ticketExpiryDays")?.value || "7", 10),
          note: ""
        };
        if (document.getElementById("ticketNote")) document.getElementById("ticketNote").value = "";
        document.getElementById("adminTicketCodeText").textContent = previewCode;
        drawProceduralQR("adminTicketQrCanvas", previewCode);
        syncTicketMetaPreview(null);
        openModal("modalAdminTicket");
        if (window.lucide) lucide.createIcons();
      };

      ["ticketPurpose", "ticketDiscountVal", "ticketBoothScope", "ticketMaxUses", "ticketExpiryDays", "ticketNote"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", () => syncTicketMetaPreview(null));
      });

      document.getElementById("btnGenerateSaveTicket")?.addEventListener("click", () => {
        if (!Array.isArray(state.admin.tickets)) state.admin.tickets = [];
        const code = generateSecureTicketCode();
        const purpose = document.getElementById("ticketPurpose")?.value || "free_session";
        const discountVal = Math.max(1000, parseInt(document.getElementById("ticketDiscountVal")?.value, 10) || 10000);
        const boothScope = document.getElementById("ticketBoothScope")?.value || "all";
        const maxUses = parseInt(document.getElementById("ticketMaxUses")?.value || "1", 10);
        const expiryDays = parseInt(document.getElementById("ticketExpiryDays")?.value || "7", 10);
        const note = (document.getElementById("ticketNote")?.value || "").trim().slice(0, 40);
        const now = Date.now();
        const ticket = {
          code,
          purpose,
          discountVal,
          boothScope,
          maxUses,
          usedCount: 0,
          expiryDays,
          expiresAt: expiryDays > 0 ? now + expiryDays * 86400000 : 0,
          note,
          createdAt: now
        };
        state.admin.tickets.unshift(ticket);
        savePersistentState();
        renderTicketInModal(ticket);
        renderAdminTickets();
        playSuccessChime();
        showToast(`Tiket QR ${code} berhasil dibuat & disimpan!`, "success");
      });

      document.getElementById("btnCopyAdminTicket")?.addEventListener("click", async () => {
        const code = document.getElementById("adminTicketCodeText")?.textContent?.trim() || "";
        if (!code) return;
        try {
          await navigator.clipboard.writeText(code);
          showToast(`Kode ${code} disalin ke clipboard.`, "success");
        } catch {
          showToast(`Kode tiket: ${code}`, "info");
        }
      });

      document.getElementById("btnDownloadAdminTicket")?.addEventListener("click", () => {
        const qrCanvas = document.getElementById("adminTicketQrCanvas");
        const code = document.getElementById("adminTicketCodeText")?.textContent?.trim() || "TKT-SNAPERA";
        const meta = document.getElementById("adminTicketMetaBadge")?.textContent?.trim() || "";
        if (!qrCanvas) return;
        const out = document.createElement("canvas");
        out.width = 480;
        out.height = 580;
        const ctx = out.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.fillStyle = "#7c6ae8";
        ctx.fillRect(0, 0, out.width, 76);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("SNAPERA QR TICKET", out.width / 2, 48);
        ctx.drawImage(qrCanvas, 100, 104, 280, 280);
        ctx.fillStyle = "#18181b";
        ctx.font = "800 24px monospace";
        ctx.fillText(code, out.width / 2, 434);
        ctx.fillStyle = "#52525b";
        ctx.font = "600 14px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(meta.slice(0, 56), out.width / 2, 474);
        if (meta.length > 56) ctx.fillText(meta.slice(56, 112), out.width / 2, 498);
        ctx.fillStyle = "#a1a1aa";
        ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText("Pindai di menu Scan Ticket Kiosk Snapera", out.width / 2, 544);
        const a = document.createElement("a");
        a.href = out.toDataURL("image/png");
        a.download = `Snapera-${code}.png`;
        a.click();
        showToast(`QR ${code} berhasil diunduh (PNG).`, "success");
      });

      document.getElementById("btnCloseAdminTicketX")?.addEventListener("click", () => closeModal("modalAdminTicket"));
      document.getElementById("btnTileCreateVoucher").addEventListener("click", openCreateVoucherModal);
      document.getElementById("btnTxCreateVoucher").addEventListener("click", openCreateVoucherModal);
      document.getElementById("btnTileCreateTicket").addEventListener("click", openCreateTicketModal);
      document.getElementById("btnTxCreateTicket").addEventListener("click", openCreateTicketModal);
      document.getElementById("btnTileExportCsv").addEventListener("click", exportTransactionsCSV);
      document.getElementById("btnExportTxCsv").addEventListener("click", exportTransactionsCSV);

      document.getElementById("btnCloseAdminVoucher").addEventListener("click", () => closeModal("modalAdminVoucher"));
      document.getElementById("btnSaveAdminVoucher").addEventListener("click", () => {
        const code = document.getElementById("newVoucherCode").value.trim().toUpperCase();
        if (!code) { showToast("Masukkan kode voucher.", "warn"); return; }
        const type = document.getElementById("newVoucherType").value;
        const val = parseInt(document.getElementById("newVoucherVal").value, 10) || 0;
        state.admin.vouchers.push({ code, type, value: val });
        savePersistentState();
        closeModal("modalAdminVoucher");
        renderAdminVouchers();
        refreshAdminDashboard();
        document.getElementById("successModalMsg").textContent = `Voucher "${code}" berhasil dibuat!`;
        openModal("modalSettingSuccess");
        playSuccessChime();
      });
      document.getElementById("btnCloseAdminTicket").addEventListener("click", () => closeModal("modalAdminTicket"));
      document.getElementById("btnCloseSettingSuccess").addEventListener("click", () => closeModal("modalSettingSuccess"));

      // Transactions filter
      document.getElementById("txSearchInput").addEventListener("input", renderAdminTransactions);
      document.getElementById("txMethodFilter").addEventListener("change", renderAdminTransactions);

      // Pricing
      document.getElementById("bundleBasePrice").addEventListener("input", renderPricingPreview);
      document.getElementById("bundleExtraPrice").addEventListener("input", renderPricingPreview);
      document.getElementById("btnSaveBundlePricing").addEventListener("click", () => {
        state.payment.basePrice = Math.max(0, parseInt(document.getElementById("bundleBasePrice").value, 10) || 25000);
        state.payment.extraPrintPrice = Math.max(0, parseInt(document.getElementById("bundleExtraPrice").value, 10) || 10000);
        savePersistentState();
        document.getElementById("successModalMsg").textContent = "Harga Bundle berhasil diperbarui!";
        openModal("modalSettingSuccess");
      });

      // Gallery
      const updateGalleryCloudStatus = (text, tone = "ok") => {
        const el = document.getElementById("adminGalleryCloudStatus");
        if (!el) return;
        el.textContent = text;
        el.className = tone === "ok"
          ? "px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold"
          : tone === "err"
            ? "px-3 py-1.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-extrabold"
            : "px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold";
      };

      const galPrevModalEl = document.getElementById("modalAdminGalleryPreview");
      const closeGalPrevBtn = document.getElementById("btnCloseGalPreview");
      const closeGalPreview = () => {
        if (galPrevModalEl) galPrevModalEl.classList.add("hidden");
      };
      if (closeGalPrevBtn) closeGalPrevBtn.addEventListener("click", closeGalPreview);
      if (galPrevModalEl) {
        galPrevModalEl.addEventListener("click", (e) => {
          if (e.target === galPrevModalEl) closeGalPreview();
        });
      }
      const galLbModal = document.getElementById("modalGalLightbox");
      const closeGalLbBtn = document.getElementById("btnCloseGalLightbox");
      const closeGalLightbox = () => { if (galLbModal) galLbModal.classList.add("hidden"); };
      if (closeGalLbBtn) closeGalLbBtn.addEventListener("click", closeGalLightbox);
      if (galLbModal) {
        galLbModal.addEventListener("click", (e) => {
          if (e.target === galLbModal || e.target.id === "galLightboxImg") closeGalLightbox();
        });
      }
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (galLbModal && !galLbModal.classList.contains("hidden")) closeGalLightbox();
          else if (galPrevModalEl && !galPrevModalEl.classList.contains("hidden")) closeGalPreview();
        }
      });

      document.getElementById("btnClearAdminGallery").addEventListener("click", () => {
        const toDelete = [...state.admin.gallery];
        state.admin.gallery = [];
        renderAdminGallery();
        if (window.SnaperaCloud && window.SnaperaCloud.deleteSessionFromCloud) {
          toDelete.forEach(item => {
            if (item && item.id) window.SnaperaCloud.deleteSessionFromCloud(item.id).catch(() => {});
          });
        }
        showToast("Galeri arsip dikosongkan.", "info");
      });

      // Template Manager & Builder
      document.getElementById("btnTplModeList").addEventListener("click", () => {
        setTemplateAdminMode("list");
        renderAdminTemplateList();
      });
      document.getElementById("btnTplModeCreate").addEventListener("click", () => openTemplateInBuilder(null));
      document.getElementById("btnBuilderBackToList").addEventListener("click", () => {
        setTemplateAdminMode("list");
        renderAdminTemplateList();
      });
      document.querySelectorAll(".tx-period-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          activeTxPeriod = btn.dataset.txPeriod || "daily";
          renderAdminTransactions();
        });
      });
      const txDateEl = document.getElementById("txDatePicker");
      if (txDateEl) txDateEl.addEventListener("change", renderAdminTransactions);
      const txMonthEl = document.getElementById("txMonthPicker");
      if (txMonthEl) txMonthEl.addEventListener("change", renderAdminTransactions);
      const txBoothEl = document.getElementById("txBoothFilter");
      if (txBoothEl) txBoothEl.addEventListener("change", renderAdminTransactions);

      document.querySelectorAll(".tpl-preset-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const base = DEFAULT_LAYOUTS.find(l => l.id === btn.dataset.preset);
          if (!base) return;
          state.builder.slots = JSON.parse(JSON.stringify(base.slots));
          state.builder.printSecondary = Boolean(base.isTwin);
          document.getElementById("builderPrintSecondary").checked = state.builder.printSecondary;
          state.builder.selectedKind = "slot";
          state.builder.selectedIdx = 0;
          pushBuilderHistory();
          syncBuilderInspector();
          renderBuilderCanvas();
        });
      });

      const updateSlotFromInputs = () => {
        if (state.builder.selectedKind === "decor") {
          const d = state.builder.decorations[state.builder.selectedDecorIdx];
          if (!d) return;
          d.size = Math.max(16, Math.min(240, parseInt(document.getElementById("bSlotW").value, 10) || d.size || 48));
          d.x = Math.max(0, Math.min(360, parseInt(document.getElementById("bSlotX").value, 10) || 0));
          d.y = Math.max(0, Math.min(960, parseInt(document.getElementById("bSlotY").value, 10) || 0));
          syncBuilderInspector();
          renderBuilderCanvas();
          return;
        }
        const s = state.builder.slots[state.builder.selectedIdx];
        if (!s) return;
        s.w = Math.max(40, parseInt(document.getElementById("bSlotW").value, 10) || 160);
        s.h = Math.max(40, parseInt(document.getElementById("bSlotH").value, 10) || 160);
        s.x = Math.max(0, parseInt(document.getElementById("bSlotX").value, 10) || 0);
        s.y = Math.max(0, parseInt(document.getElementById("bSlotY").value, 10) || 0);
        s.shape = document.getElementById("bSlotShape").value;
        s.r = Math.max(0, parseInt(document.getElementById("bSlotRadius").value, 10) || 0);
        syncBuilderInspector();
        renderBuilderCanvas();
      };
      ["bSlotW", "bSlotH", "bSlotX", "bSlotY", "bSlotShape", "bSlotRadius"].forEach(id => {
        document.getElementById(id).addEventListener("input", updateSlotFromInputs);
      });

      document.getElementById("btnBuilderUndo").addEventListener("click", builderUndo);
      document.getElementById("btnBuilderRedo").addEventListener("click", builderRedo);
      document.addEventListener("keydown", (e) => {
        if (state.mode !== "admin" || state.builder.mode !== "editor") return;
        const tag = (document.activeElement && document.activeElement.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
          e.preventDefault();
          if (e.shiftKey) builderRedo();
          else builderUndo();
        } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
          e.preventDefault();
          builderRedo();
        }
      });

      ["bSlotW", "bSlotH", "bSlotX", "bSlotY", "bSlotShape", "bSlotRadius"].forEach(id => {
        document.getElementById(id).addEventListener("change", () => pushBuilderHistory());
      });

      // Template Builder: Cancel editing/creating template
      const cancelBuilderBtn = document.getElementById("btnCancelBuilderTemplate");
      if (cancelBuilderBtn) {
        cancelBuilderBtn.addEventListener("click", () => {
          state.builder.editingId = null;
          setTemplateAdminMode("list");
          renderAdminTemplateList();
          showToast("Pembuatan / edit template dibatalkan.", "info");
        });
      }

      // Template Builder: Sync Vector SVG Stickers (identical to Photo Session Editor)
      let activeBuilderStickerCat = "all";
      function renderBuilderStickerPalette() {
        const catsEl = document.getElementById("builderStickerCats");
        const gridEl = document.getElementById("builderStickerPalette");
        if (!catsEl || !gridEl) return;

        catsEl.innerHTML = "";
        STICKER_CATEGORIES.forEach(cat => {
          const btn = document.createElement("button");
          btn.type = "button";
          const isAct = activeBuilderStickerCat === cat.id;
          btn.className = isAct
            ? "px-2.5 py-1 rounded-full bg-[#12121a] text-white text-[10px] font-extrabold transition"
            : "px-2.5 py-1 rounded-full bg-white/85 hover:bg-white border border-zinc-200 text-zinc-600 text-[10px] font-bold transition";
          btn.textContent = cat.label;
          btn.addEventListener("click", () => {
            activeBuilderStickerCat = cat.id;
            renderBuilderStickerPalette();
          });
          catsEl.appendChild(btn);
        });

        gridEl.innerHTML = "";
        const filtered = activeBuilderStickerCat === "all"
          ? STICKERS
          : STICKERS.filter(s => s.cat === activeBuilderStickerCat);

        filtered.forEach(st => {
          const src = svgToDataUrl(st.svg);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.title = st.label;
          btn.className = "aspect-square p-1 rounded-xl bg-white hover:bg-indigo-50 border border-zinc-200 flex items-center justify-center transition active:scale-90 shadow-sm";
          btn.innerHTML = `<img src="${src}" alt="${st.label}" class="w-full h-full object-contain pointer-events-none" />`;
          btn.addEventListener("click", () => {
            if (!Array.isArray(state.builder.decorations)) state.builder.decorations = [];
            ensureDecorImage(src, () => renderBuilderCanvas());
            state.builder.decorations.push({
              id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
              kind: "image",
              label: st.label,
              src: src,
              x: 180,
              y: 160 + (state.builder.decorations.length % 5) * 90,
              size: 76,
              rotation: 0
            });
            state.builder.selectedKind = "decor";
            state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
            playTone(620, 0.05);
            pushBuilderHistory();
            syncBuilderInspector();
            renderBuilderCanvas();
            showToast(`Stiker "${st.label}" ditambahkan ke strip!`, "success");
          });
          gridEl.appendChild(btn);
        });
      }
      renderBuilderStickerPalette();

      document.getElementById("btnBuilderAddText").addEventListener("click", () => {
        if (!Array.isArray(state.builder.decorations)) state.builder.decorations = [];
        state.builder.decorations.push({
          id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          kind: "text",
          content: "MEMORIES",
          color: state.builder.textColor || "#ffffff",
          x: 180,
          y: 120 + (state.builder.decorations.length % 4) * 110,
          size: 26,
          rotation: 0
        });
        state.builder.selectedKind = "decor";
        state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
        playTone(640, 0.05);
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
        showToast("Elemen teks ditambahkan ke strip!", "success");
      });

      document.getElementById("builderAddImageSticker").addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = async () => {
          const compressedUrl = await compressStickerImage(r.result, 480);
          if (!Array.isArray(state.builder.decorations)) state.builder.decorations = [];
          state.builder.decorations.push({
            id: "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
            kind: "image",
            src: compressedUrl,
            x: 180,
            y: 220 + (state.builder.decorations.length % 4) * 80,
            size: 96,
            rotation: 0
          });
          state.builder.selectedKind = "decor";
          state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
          e.target.value = "";
          playTone(680, 0.05);
          pushBuilderHistory();
          syncBuilderInspector();
          renderBuilderCanvas();
          showToast("Stiker PNG berhasil ditambahkan!", "success");
        };
        r.readAsDataURL(f);
      });

      const syncSelectedDecorFromPanel = () => {
        const d = state.builder.decorations[state.builder.selectedDecorIdx];
        if (!d) return;
        d.content = document.getElementById("bDecorContent").value;
        d.color = document.getElementById("bDecorColor").value;
        d.size = parseInt(document.getElementById("bDecorSize").value, 10) || 48;
        d.rotation = parseInt(document.getElementById("bDecorRot").value, 10) || 0;
        document.getElementById("bDecorSizeVal").textContent = `${d.size}px`;
        document.getElementById("bDecorRotVal").textContent = `${d.rotation}°`;
        renderBuilderCanvas();
      };
      ["bDecorContent", "bDecorColor", "bDecorSize", "bDecorRot"].forEach(id => {
        document.getElementById(id).addEventListener("input", syncSelectedDecorFromPanel);
        document.getElementById(id).addEventListener("change", () => pushBuilderHistory());
      });
      document.getElementById("btnBuilderDupDecor").addEventListener("click", () => {
        const d = state.builder.decorations[state.builder.selectedDecorIdx];
        if (!d) return;
        const copy = JSON.parse(JSON.stringify(d));
        copy.id = "dec_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        copy.x = Math.min(340, copy.x + 24);
        copy.y = Math.min(930, copy.y + 24);
        state.builder.decorations.push(copy);
        state.builder.selectedKind = "decor";
        state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
      });
      document.getElementById("btnBuilderDelDecor").addEventListener("click", () => {
        if (state.builder.selectedDecorIdx < 0) return;
        state.builder.decorations.splice(state.builder.selectedDecorIdx, 1);
        state.builder.selectedDecorIdx = state.builder.decorations.length - 1;
        if (state.builder.selectedDecorIdx < 0) state.builder.selectedKind = "slot";
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
      });

      document.querySelectorAll("[data-align-slot]").forEach(btn => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.alignSlot;
          const W = 360, H = 960;
          playTone(540, 0.04);

          if (state.builder.selectedKind === "decor" && mode !== "distribute-v" && mode !== "fit-width") {
            const d = state.builder.decorations[state.builder.selectedDecorIdx];
            if (!d) return;
            const half = Math.round((d.size || 48) / 2);
            if (mode === "left") d.x = Math.max(16, half);
            else if (mode === "center-x") d.x = Math.round(W / 2);
            else if (mode === "right") d.x = Math.min(W - 16, W - half);
            else if (mode === "top") d.y = Math.max(20, half);
            else if (mode === "center-y") d.y = Math.round(H / 2);
            else if (mode === "bottom") d.y = Math.min(H - 20, H - half);
            else if (mode === "center-both") { d.x = Math.round(W / 2); d.y = Math.round(H / 2); }
            pushBuilderHistory();
            syncBuilderInspector();
            renderBuilderCanvas();
            return;
          }

          const slots = state.builder.slots;
          const s = slots[state.builder.selectedIdx];
          if (!s) return;

          if (mode === "left") {
            s.x = 0;
          } else if (mode === "center-x") {
            s.x = Math.round((W - s.w) / 2);
          } else if (mode === "right") {
            s.x = Math.max(0, Math.round(W - s.w));
          } else if (mode === "top") {
            s.y = 0;
          } else if (mode === "center-y") {
            s.y = Math.round((H - s.h) / 2);
          } else if (mode === "bottom") {
            s.y = Math.max(0, Math.round(H - s.h));
          } else if (mode === "center-both") {
            s.x = Math.round((W - s.w) / 2);
            s.y = Math.round((H - s.h) / 2);
          } else if (mode === "fit-width") {
            const margin = 18;
            s.w = W - margin * 2;
            s.x = margin;
          } else if (mode === "distribute-v") {
            const topPad = 56;
            const bottomPad = 68;
            const usableH = H - topPad - bottomPad;
            const totalSlotsH = slots.reduce((sum, item) => sum + item.h, 0);
            const gap = slots.length > 1 ? Math.max(10, Math.floor((usableH - totalSlotsH) / (slots.length - 1))) : 0;
            let cursorY = slots.length === 1
              ? Math.round((H - slots[0].h) / 2)
              : Math.max(topPad, Math.round(topPad + Math.max(0, (usableH - (totalSlotsH + gap * (slots.length - 1))) / 2)));
            slots.forEach(item => {
              item.x = Math.round((W - item.w) / 2);
              item.y = Math.max(0, Math.min(H - item.h, Math.round(cursorY)));
              cursorY += item.h + gap;
            });
            showToast("Semua slot diratakan ke tengah & jaraknya disejajarkan.", "success");
          }

          pushBuilderHistory();
          syncBuilderInspector();
          renderBuilderCanvas();
        });
      });
      document.getElementById("builderBgColor").addEventListener("input", (e) => { state.builder.bgColor = e.target.value; state.builder.useThemeBackdrop = false; renderBuilderCanvas(); });
      document.getElementById("builderBgColor").addEventListener("change", () => pushBuilderHistory());
      document.getElementById("builderTextColor").addEventListener("input", (e) => { state.builder.textColor = e.target.value; renderBuilderCanvas(); });
      document.getElementById("builderTextColor").addEventListener("change", () => pushBuilderHistory());
      document.getElementById("builderFooterText").addEventListener("input", (e) => { state.builder.footerText = e.target.value; renderBuilderCanvas(); });
      document.getElementById("builderFooterText").addEventListener("change", () => pushBuilderHistory());
      document.getElementById("builderOverlayUpload").addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = async () => {
          state.builder.overlayDataUrl = r.result;
          state.builder.overlayImg = await loadImageObj(r.result);
          document.getElementById("btnClearBuilderOverlay").classList.remove("hidden");
          renderBuilderCanvas();
        };
        r.readAsDataURL(f);
      });
      document.getElementById("btnClearBuilderOverlay").addEventListener("click", () => {
        state.builder.overlayDataUrl = null;
        state.builder.overlayImg = null;
        document.getElementById("btnClearBuilderOverlay").classList.add("hidden");
        renderBuilderCanvas();
      });
      document.getElementById("btnBuilderAddSlot").addEventListener("click", () => {
        state.builder.slots.push({ x: 90, y: 220, w: 180, h: 180, shape: "round", r: 14 });
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = state.builder.slots.length - 1;
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
      });
      document.getElementById("btnBuilderDupSlot").addEventListener("click", () => {
        const cur = state.builder.slots[state.builder.selectedIdx];
        if (!cur) return;
        state.builder.slots.push({ ...cur, x: Math.min(360 - cur.w, cur.x + 20), y: Math.min(960 - cur.h, cur.y + 20) });
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = state.builder.slots.length - 1;
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
      });
      document.getElementById("btnBuilderDelSlot").addEventListener("click", () => {
        if (state.builder.slots.length <= 1) { showToast("Minimal harus ada 1 slot foto.", "warn"); return; }
        state.builder.slots.splice(state.builder.selectedIdx, 1);
        state.builder.selectedKind = "slot";
        state.builder.selectedIdx = Math.max(0, state.builder.selectedIdx - 1);
        pushBuilderHistory();
        syncBuilderInspector();
        renderBuilderCanvas();
      });
      document.getElementById("btnSaveBuilderTemplate").addEventListener("click", () => {
        const name = document.getElementById("builderTemplateName").value.trim() || "Custom Template";
        const category = document.getElementById("builderCategory").value || "Custom Event";
        const isTwin = document.getElementById("builderPrintSecondary").checked;
        const slotsCopy = state.builder.slots.map((s, idx) => ({
          x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h),
          shape: s.shape || "round", r: s.r !== undefined ? s.r : 14,
          ...(isTwin ? { sourceIdx: idx % 3 } : {})
        }));

        if (state.builder.editingId) {
          const target = LAYOUTS.find(l => l.id === state.builder.editingId);
          if (target) {
            target.name = name;
            target.category = category;
            target.desc = `${slotsCopy.length} slot foto • ${isTwin ? "Print 2×6 Cut" : "Rasio 4R"}`;
            target.isTwin = isTwin;
            target.customBg = state.builder.useThemeBackdrop ? null : state.builder.bgColor;
            target.customTextCol = state.builder.textColor;
            target.customFooter = state.builder.footerText;
            target.overlayDataUrl = state.builder.overlayDataUrl;
            target.decorations = JSON.parse(JSON.stringify(state.builder.decorations || []));
            target.slots = slotsCopy;
            if (state.builder.overlayImg) overlayImgCache[target.id] = state.builder.overlayImg;
          }
          document.getElementById("successModalMsg").textContent = `Template "${name}" berhasil diperbarui!`;
        } else {
          const newId = "custom_" + Date.now();
          const newTpl = {
            id: newId,
            category,
            name,
            desc: `${slotsCopy.length} slot foto • ${isTwin ? "Print 2×6 Cut" : "Custom Frame"}`,
            priceDelta: 0,
            canvasW: 360,
            canvasH: 960,
            isTwin,
            enabled: true,
            builtIn: false,
            customBg: state.builder.bgColor,
            customTextCol: state.builder.textColor,
            customFooter: state.builder.footerText,
            overlayDataUrl: state.builder.overlayDataUrl,
            decorations: JSON.parse(JSON.stringify(state.builder.decorations || [])),
            slots: slotsCopy
          };
          LAYOUTS.push(newTpl);
          if (state.builder.overlayImg) overlayImgCache[newId] = state.builder.overlayImg;
          document.getElementById("successModalMsg").textContent = `Template baru "${name}" berhasil ditambahkan ke Kiosk!`;
        }
        savePersistentState();
        setTemplateAdminMode("list");
        renderAdminTemplateList();
        openModal("modalSettingSuccess");
        playSuccessChime();
      });

      // Settings Page 5-Tab Controls
      document.querySelectorAll(".sd-tab").forEach(t => t.addEventListener("click", () => setSettingDeviceTab(t.dataset.sdTab)));
      document.getElementById("sdEmailProvider").addEventListener("change", syncEmailProviderFields);

      document.getElementById("btnSaveSettingDevice").addEventListener("click", () => {
        state.admin.flowMode = document.getElementById("sdFlowMode").value;
        state.admin.facingModeDefault = document.getElementById("sdFacingMode").value;
        state.admin.mirrorDefault = document.getElementById("sdMirrorDefault").checked;
        state.admin.animatedLogo = document.getElementById("sdAnimatedLogo").checked;

        state.admin.standbyTime = Math.max(3, parseInt(document.getElementById("sdStandbyTime").value, 10) || 10);
        state.admin.paymentTime = Math.max(15, parseInt(document.getElementById("sdPaymentTime").value, 10) || 90);
        state.admin.frameTime = Math.max(15, parseInt(document.getElementById("sdFrameTime").value, 10) || 180);
        state.admin.photoTimer = Math.max(60, parseInt(document.getElementById("sdPhotoTime").value, 10) || 300);
        state.admin.initialCountdown = Math.max(1, parseInt(document.getElementById("sdInitialCountdown").value, 10) || 3);
        state.admin.editorTimer = Math.max(30, parseInt(document.getElementById("sdEditorTime").value, 10) || 240);
        state.admin.endScreenTime = Math.max(30, parseInt(document.getElementById("sdEndScreenTime").value, 10) || 180);

        const newPaperVal = Math.max(0, parseInt(document.getElementById("sdPaperStock").value, 10) || 0);
        state.admin.paperStock = newPaperVal;
        state.admin.paperThreshold = Math.max(1, parseInt(document.getElementById("sdPaperThreshold").value, 10) || 10);
        if (window.__snaperaUpdateActiveBoothPaper) {
          window.__snaperaUpdateActiveBoothPaper(newPaperVal, true);
        }

        if (window.__snaperaAuthSession?.role !== "booth") {
          state.admin.emailConfig = {
            provider: document.getElementById("sdEmailProvider").value,
            webhookUrl: document.getElementById("sdWebhookUrl").value.trim(),
            emailjsService: document.getElementById("sdEmailJsService").value.trim(),
            emailjsTemplate: document.getElementById("sdEmailJsTemplate").value.trim(),
            emailjsPublicKey: document.getElementById("sdEmailJsKey").value.trim()
          };
        }

        savePersistentState(true);
        applyBrandingToUI();
        refreshAdminDashboard();
        document.getElementById("successModalMsg").textContent = "Semua pengaturan device berhasil disimpan!";
        openModal("modalSettingSuccess");
        playSuccessChime();
      });

      document.getElementById("btnResetAllSettings").addEventListener("click", () => {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        LAYOUTS = JSON.parse(JSON.stringify(DEFAULT_LAYOUTS));
        state.admin.deletedLayoutIds = [];
        state.admin.disabledLayoutIds = [];
        state.admin.brandName = "Snapera";
        state.admin.animatedLogo = true;
        state.admin.customLogoUrl = null;
        state.admin.customBgUrl = null;
        state.admin.startBtnPos = "bottom-center";
        state.admin.primaryColor = "#12121a";
        state.admin.buttonColor = "#12121a";
        applyBrandingToUI();
        populateSettingsForm();
        showToast("Pengaturan dikembalikan ke default snapera.", "info");
      });

      const retryCloudBtn = document.getElementById("btnRetryCloudUpload");
      if (retryCloudBtn) {
        retryCloudBtn.addEventListener("click", () => {
          if (typeof state.review.runCloudUpload === "function") state.review.runCloudUpload();
        });
      }

      // Copy Firebase Cloud share link button
      const copyCloudBtn = document.getElementById("btnCopyCloudLink");
      if (copyCloudBtn) {
        copyCloudBtn.addEventListener("click", () => {
          const link = state.review.shareUrl;
          if (!link) { showToast("Link Cloud sedang disiapkan...", "info"); return; }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(() => showToast("Link unduh Firebase disalin!", "success")).catch(() => {
              const ta = document.createElement("textarea");
              ta.value = link; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
              showToast("Link unduh Firebase disalin!", "success");
            });
          } else {
            const ta = document.createElement("textarea");
            ta.value = link; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
            showToast("Link unduh Firebase disalin!", "success");
          }
        });
      }

      const closePubBtn = document.getElementById("btnClosePublicSession");
      if (closePubBtn) {
        closePubBtn.addEventListener("click", () => {
          const params = new URLSearchParams(window.location.search);
          if (params.get("session")) {
            try { window.close(); } catch (_) {}
            try { window.open("", "_self"); window.close(); } catch (_) {}
            try { window.location.replace("about:blank"); } catch (_) {}
            const bodyEl = document.getElementById("pubSessionBody");
            const metaEl = document.getElementById("pubSessionMeta");
            if (metaEl) metaEl.textContent = "Selesai";
            if (bodyEl) {
              bodyEl.innerHTML = `
                <div class="py-6 flex flex-col items-center gap-3 text-center">
                  <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-black">✓</div>
                  <div class="font-display font-extrabold text-base text-zinc-900">Selesai!</div>
                  <p class="text-xs text-zinc-500 max-w-xs leading-relaxed">Kamu sudah keluar dari halaman unduhan. Silakan tutup tab ini.</p>
                </div>`;
            }
            return;
          }
          document.getElementById("modalPublicSession").classList.add("hidden");
        });
      }

      // Connect real-time Firebase Cloud listeners (Firestore + Storage)
      const connectFirebaseRealtime = () => {
        if (!window.SnaperaCloud) return;
        window.SnaperaCloud.subscribeState((remote) => {
          if (!remote) return;
          isApplyingRemoteCloudState = true;
          try {
            const protectLocalLayouts = (Date.now() - lastLocalLayoutMutationAt) < 3500;
            if (remote.admin) {
              const keepGal = state.admin.gallery;
              const keepDisabled = state.admin.disabledLayoutIds;
              Object.assign(state.admin, remote.admin);
              state.admin.gallery = keepGal;
              if (protectLocalLayouts) {
                state.admin.disabledLayoutIds = keepDisabled;
              } else if (Array.isArray(remote.admin.disabledLayoutIds)) {
                state.admin.disabledLayoutIds = remote.admin.disabledLayoutIds.filter(id => !REMOVED_DUPLICATE_FRAME_IDS.has(id));
              }
              if (remote.admin.emailConfig) Object.assign(state.admin.emailConfig, remote.admin.emailConfig);
              if (remote.admin.statsResetV1 !== true) {
                state.admin.totalRevenue = 0;
                state.admin.totalTx = 0;
                state.admin.transactions = [];
                state.admin.statsResetV1 = true;
                setTimeout(() => savePersistentState(true), 250);
              }
            }
            if (remote.payment) {
              if (typeof remote.payment.basePrice === "number") state.payment.basePrice = remote.payment.basePrice;
              if (typeof remote.payment.extraPrintPrice === "number") state.payment.extraPrintPrice = remote.payment.extraPrintPrice;
            }
            if (!protectLocalLayouts) {
              if (Array.isArray(remote.layouts) && remote.layouts.length > 0) {
                const deletedRemoteSet = new Set(Array.isArray(state.admin.deletedLayoutIds) ? state.admin.deletedLayoutIds : []);
                const cleaned = remote.layouts.filter(l => l && !REMOVED_DUPLICATE_FRAME_IDS.has(l.id) && !deletedRemoteSet.has(l.id));
                const cIds = new Set(cleaned.map(l => l.id));
                const missingD = DEFAULT_LAYOUTS.filter(d => !cIds.has(d.id) && !deletedRemoteSet.has(d.id));
                const merged = [...cleaned, ...JSON.parse(JSON.stringify(missingD))];
                LAYOUTS = merged.length > 0 ? merged : JSON.parse(JSON.stringify(DEFAULT_LAYOUTS.filter(d => !deletedRemoteSet.has(d.id))));
              }
              syncDisabledFlagsToLayouts();
            }
            applyBrandingToUI();
            if (state.mode === "admin") refreshAdminDashboard();
          } finally {
            isApplyingRemoteCloudState = false;
          }
        });

        window.SnaperaCloud.subscribeSessions((cloudSessions) => {
          if (!Array.isArray(cloudSessions)) return;
          const byId = new Map();
          cloudSessions.forEach(item => byId.set(item.id, { ...item, cloudSaved: true }));
          state.admin.gallery.forEach(localItem => {
            if (!localItem.cloudSaved && !byId.has(localItem.id)) byId.set(localItem.id, localItem);
          });
          state.admin.gallery = Array.from(byId.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 100);
          updateGalleryCloudStatus(`🟢 Realtime Aktif (${cloudSessions.length} sesi)`, "ok");
          if (state.mode === "admin") renderAdminGallery();
          const microModal = document.getElementById("modalMicrosite");
          if (microModal && !microModal.classList.contains("hidden")) renderMicrositeGalleryThumbs();
        }, (err) => {
          const code = err?.code || err?.message || "permission-denied";
          updateGalleryCloudStatus(`🔴 Firestore Error: ${code}`, "err");
        });

        // If opened via QR Code (?session=GAL-...), load and show customer's real cloud softfile!
        try {
          const params = new URLSearchParams(window.location.search);
          const sid = params.get("session");
          if (sid) {
            const modal = document.getElementById("modalPublicSession");
            const metaEl = document.getElementById("pubSessionMeta");
            const bodyEl = document.getElementById("pubSessionBody");
            const kioskWrap = document.getElementById("kioskAppWrapper");
            if (kioskWrap) kioskWrap.classList.add("hidden");
            modal.classList.remove("hidden");
            const dataUrlToBlob = (dataUrl, fallbackMime = "application/octet-stream") => {
              const parts = String(dataUrl || "").split(",");
              if (parts.length < 2) return null;
              const mimeMatch = parts[0].match(/data:([^;]+);/i);
              const mime = mimeMatch ? mimeMatch[1] : fallbackMime;
              const bin = atob(parts[1]);
              const bytes = new Uint8Array(bin.length);
              for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
              return new Blob([bytes], { type: mime });
            };

            const urlToBlob = async (fileUrl, fallbackMime) => {
              if (!fileUrl) return null;
              if (fileUrl.startsWith("data:")) {
                try { return dataUrlToBlob(fileUrl, fallbackMime); } catch (_) {}
              }
              try {
                const res = await fetch(fileUrl, { mode: "cors" });
                if (res.ok) return await res.blob();
              } catch (_) {}
              return null;
            };

            const triggerBlobDownload = (blobUrl, filename) => {
              if (!blobUrl) return;
              const a = document.createElement("a");
              a.href = blobUrl;
              a.download = filename;
              a.style.display = "none";
              document.body.appendChild(a);
              a.click();
              a.remove();
            };

            const ensureJpgDataUrl = async (url) => {
              if (!url) return "";
              if (url.startsWith("data:image/jpeg")) return url;
              try {
                const img = new Image();
                img.crossOrigin = "anonymous";
                await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
                const c = document.createElement("canvas");
                c.width = img.naturalWidth || 900;
                c.height = img.naturalHeight || 2400;
                const ctx = c.getContext("2d");
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, c.width, c.height);
                ctx.drawImage(img, 0, 0);
                return c.toDataURL("image/jpeg", 0.92);
              } catch (_) {
                return url;
              }
            };

            const loadPublicSessionWithRetry = async (attempt = 0) => {
              try {
                const doc = await window.SnaperaCloud.getSessionFromCloud(sid);
                if (!doc) {
                  if (attempt < 6) {
                    metaEl.textContent = "Menyiapkan file HD...";
                    setTimeout(() => loadPublicSessionWithRetry(attempt + 1), 1500);
                    return;
                  }
                  metaEl.textContent = "Sesi tidak ditemukan";
                  bodyEl.innerHTML = `<div class="py-8 text-xs text-zinc-500">File sesi <b>${sid}</b> tidak ditemukan atau sudah dihapus dari Firebase Cloud.</div>`;
                  return;
                }
                const totalFileCount = (doc.pngUrl ? 1 : 0) + (doc.gifUrl ? 1 : 0);
                metaEl.textContent = `${doc.label || "Snapera Strip"} • ${doc.time || ""}`;

                // Pre-prepare Blobs & Object URLs immediately on load (fixes iOS Safari data: bug & gesture expiry)
                const preparedStripDataUrl = doc.pngUrl ? await ensureJpgDataUrl(doc.pngUrl) : "";
                const jpgBlob = preparedStripDataUrl ? await urlToBlob(preparedStripDataUrl, "image/jpeg") : null;
                const gifBlob = doc.gifUrl ? await urlToBlob(doc.gifUrl, "image/gif") : null;
                const jpgBlobUrl = jpgBlob ? URL.createObjectURL(jpgBlob) : "";
                const gifBlobUrl = gifBlob ? URL.createObjectURL(gifBlob) : "";
                const jpgFileName = `snapera-${sid}-strip.jpg`;
                const gifFileName = `snapera-${sid}-live.gif`;

                const downloadAllSessionFiles = async () => {
                  const statusBanner = document.getElementById("pubAutoDlStatus");
                  const btn = document.getElementById("btnPubDlAllEverything");
                  if (btn) btn.disabled = true;
                  if (statusBanner) statusBanner.textContent = "Mengunduh Photostrip JPG & Live GIF...";

                  try {
                    // On iOS Safari, use native Share Sheet ("Simpan 2 Gambar") when available so BOTH JPG + GIF save cleanly in 1 tap!
                    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
                    if (isIOS && navigator.share && navigator.canShare) {
                      const filesToShare = [];
                      if (jpgBlob) filesToShare.push(new File([jpgBlob], jpgFileName, { type: "image/jpeg" }));
                      if (gifBlob) filesToShare.push(new File([gifBlob], gifFileName, { type: "image/gif" }));
                      if (filesToShare.length && navigator.canShare({ files: filesToShare })) {
                        try {
                          await navigator.share({ files: filesToShare, title: "Hasil Foto — snapera" });
                          if (statusBanner) statusBanner.textContent = "✓ Photostrip JPG & Live GIF berhasil disimpan! Tekan ✕ di kanan atas untuk keluar.";
                          if (btn) btn.disabled = false;
                          return;
                        } catch (shareErr) {
                          if (shareErr && shareErr.name === "AbortError") {
                            if (statusBanner) statusBanner.textContent = "Unduhan dibatalkan. Ketuk tombol di bawah untuk mengunduh lagi.";
                            if (btn) btn.disabled = false;
                            return;
                          }
                          // Fall through to direct Blob download if share failed for non-cancel reasons
                        }
                      }
                    }

                    // Direct Blob downloads (Desktop, Android, or iOS fallback) — zero data: navigation bug
                    if (jpgBlobUrl) {
                      triggerBlobDownload(jpgBlobUrl, jpgFileName);
                    }
                    if (gifBlobUrl) {
                      await new Promise(r => setTimeout(r, 900));
                      triggerBlobDownload(gifBlobUrl, gifFileName);
                    }
                    if (statusBanner) statusBanner.textContent = "✓ File JPG & Live GIF selesai diunduh! Tekan ✕ di kanan atas untuk keluar.";
                  } finally {
                    if (btn) btn.disabled = false;
                  }
                };

                bodyEl.innerHTML = `
                  <div id="pubAutoDlStatus" class="w-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                    Siap diunduh (${totalFileCount} file: JPG &amp; Live GIF). Ketuk tombol di bawah untuk mengunduh.
                  </div>
                  <div class="w-full grid grid-cols-2 gap-2.5 bg-zinc-50 p-3 rounded-2xl">
                    <div class="flex flex-col items-center gap-1.5">
                      <span class="text-[10px] font-extrabold uppercase text-zinc-500">Photostrip JPG</span>
                      <img src="${doc.pngUrl || ""}" alt="Foto JPG" class="max-h-60 w-auto rounded-none shadow ring-1 ring-black/10" />
                    </div>
                    <div class="flex flex-col items-center gap-1.5">
                      <span class="text-[10px] font-extrabold uppercase text-pink-600">Live GIF</span>
                      <img src="${doc.gifUrl || doc.pngUrl || ""}" alt="Live GIF" class="max-h-60 w-auto rounded-none shadow ring-1 ring-black/10" />
                    </div>
                  </div>
                  <button type="button" id="btnPubDlAllEverything" class="w-full py-3.5 rounded-full bg-[#12121a] hover:bg-zinc-800 text-white text-xs font-extrabold shadow-md active:scale-95 transition">
                    ↓ Unduh Foto (JPG + Live GIF)
                  </button>
                `;

                const dlAllEverythingBtn = document.getElementById("btnPubDlAllEverything");
                if (dlAllEverythingBtn) dlAllEverythingBtn.addEventListener("click", downloadAllSessionFiles);

                // Manual download only: do not auto-download until user taps a button
              } catch (_) {
                if (attempt < 4) {
                  setTimeout(() => loadPublicSessionWithRetry(attempt + 1), 1500);
                  return;
                }
                metaEl.textContent = "Gagal memuat dari Cloud";
                bodyEl.innerHTML = `<div class="py-8 text-xs text-rose-600">Tidak dapat terhubung ke Firebase Cloud saat ini.</div>`;
              }
            };
            loadPublicSessionWithRetry(0);
          }
        } catch (_) {}
      };

      if (window.SnaperaCloud && window.SnaperaCloud.ready) {
        connectFirebaseRealtime();
      } else {
        window.addEventListener("snapera-firebase-ready", connectFirebaseRealtime, { once: true });
      }

      // Initial Boot
      applyBrandingToUI();
      setScreen("welcome", { postSession: false });

      /* ========================================================= */
      /* REAL DEVICE AUTHENTICATION & CLOUD REALTIME BOOTH LOCK    */
      /* ========================================================= */
      (() => {
        const AUTH_ACCOUNTS = [
          { username: "admin",  passHash: "bccb98cbf1246c9f4135ccacb0de1bda72993eae66e90836981d873285f728d1",  role: "admin", boothId: null,     label: "Admin" },
          { username: "booth1", passHash: "4384bbb0d08004e827ecda30772d36cc17442fd5f6b0f9b2f78228d842618ab5", role: "booth", boothId: "booth1", label: "Booth 1" },
          { username: "booth2", passHash: "17d4d8471378778bd17934c9689ff9e1372525aa74d0e909f0187877d1e6caf3", role: "booth", boothId: "booth2", label: "Booth 2" },
          { username: "booth3", passHash: "3b5859dfe2d930218a55de0d22fcc90f7eb901b7d175dc47673e7f6eae6ebaa8", role: "booth", boothId: "booth3", label: "Booth 3" }
        ];
        let loginFailCount = 0;
        let loginLockUntil = 0;
        const BOOTH_IDS = ["booth1", "booth2", "booth3"];
        const BOOTH_LABELS = { booth1: "Booth 1", booth2: "Booth 2", booth3: "Booth 3" };
        const AUTH_SESSION_KEY = "snapera_real_auth_session_v1";
        const BOOTH_STORAGE_PREFIX = "snapera_real_device_v1_";
        const FIREBASE_PROJECT = "snapera-b25e3";
        const FIREBASE_API_KEY = "AIzaSyCFk6S_WsZbfXoSjNfN1nP1DYs-vYotquI";
        const restUrlFor = (bid) =>
          `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents/snapera_state/device_${bid}?key=${encodeURIComponent(FIREBASE_API_KEY)}`;

        const sdkSnapshotActive = { booth1: false, booth2: false, booth3: false };
        const lastLocalWriteAt = { booth1: 0, booth2: 0, booth3: 0 };
        const boothStates = {};

        BOOTH_IDS.forEach((bid) => {
          boothStates[bid] = {
            id: bid,
            name: BOOTH_LABELS[bid],
            username: bid,
            locked: true,
            online: false,
            paperStock: 50,
            welcomeTheme: "cobalt",
            printerMode: "browser",
            printerName: "Printer Default OS",
            paperSize: "4R",
            bridgeUrl: "http://localhost:9100/print",
            autoPrint: true,
            updatedAt: 0,
            updatedBy: "system"
          };
          try {
            const saved = JSON.parse(localStorage.getItem(BOOTH_STORAGE_PREFIX + bid) || "null");
            if (saved && typeof saved.locked === "boolean") {
              boothStates[bid] = { ...boothStates[bid], ...saved };
            }
          } catch (_) {}
        });

        const getActiveBoothState = () => {
          const bid = window.__snaperaAuthSession?.boothId;
          return (bid && boothStates[bid]) ? boothStates[bid] : null;
        };

        const isBoothLockedNow = () => {
          const sess = window.__snaperaAuthSession;
          if (!sess || sess.role !== "booth") return false;
          const b = getActiveBoothState();
          return b ? b.locked === true : true;
        };

        // Native Popup Blocker while Booth is Locked
        const __nativeAlert = window.alert.bind(window);
        const __nativeConfirm = window.confirm.bind(window);
        const __nativePrompt = window.prompt.bind(window);
        const __nativeOpen = window.open.bind(window);
        window.alert = (m) => { if (isBoothLockedNow()) return; return __nativeAlert(m); };
        window.confirm = (m) => { if (isBoothLockedNow()) return false; return __nativeConfirm(m); };
        window.prompt = (m, d) => { if (isBoothLockedNow()) return null; return __nativePrompt(m, d); };
        window.open = (...args) => { if (isBoothLockedNow()) return null; return __nativeOpen(...args); };

        const setAuthCloudPill = (mode) => {
          const pill = document.getElementById("authCloudStatusPill");
          if (!pill) return;
          if (mode === "realtime") {
            pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> <span class="text-emerald-600">Cloud Realtime Aktif</span>`;
          } else if (mode === "rest") {
            pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> <span class="text-emerald-600">Cloud Sync Aktif</span>`;
          } else {
            pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> <span class="text-amber-600">Menghubungkan Cloud...</span>`;
          }
        };

        const parseRestBoothDoc = (bid, json) => {
          const f = json?.fields || {};
          return {
            id: f.id?.stringValue || bid,
            name: f.name?.stringValue || BOOTH_LABELS[bid] || bid,
            username: f.username?.stringValue || bid,
            locked: typeof f.locked?.booleanValue === "boolean" ? f.locked.booleanValue : true,
            online: typeof f.online?.booleanValue === "boolean" ? f.online.booleanValue : false,
            paperStock: f.paperStock ? Number(f.paperStock.integerValue ?? f.paperStock.doubleValue ?? 50) : 50,
            welcomeTheme: ["cobalt", "korean", "chrome"].includes(f.welcomeTheme?.stringValue) ? f.welcomeTheme.stringValue : "cobalt",
            printerMode: ["browser", "bridge", "simulate"].includes(f.printerMode?.stringValue) ? f.printerMode.stringValue : "browser",
            printerName: f.printerName?.stringValue || "Printer Default OS",
            paperSize: ["4R", "2x6", "A6"].includes(f.paperSize?.stringValue) ? f.paperSize.stringValue : "4R",
            bridgeUrl: f.bridgeUrl?.stringValue || "http://localhost:9100/print",
            autoPrint: typeof f.autoPrint?.booleanValue === "boolean" ? f.autoPrint.booleanValue : true,
            updatedAt: Number(f.updatedAt?.integerValue || f.updatedAt?.doubleValue || 0),
            updatedBy: f.updatedBy?.stringValue || "cloud"
          };
        };

        const requestBoothFullscreen = () => {
          try {
            const el = document.documentElement;
            const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
            if (req && !document.fullscreenElement && !document.webkitFullscreenElement) {
              const res = req.call(el, { navigationUI: "hide" });
              if (res && typeof res.catch === "function") res.catch(() => {});
            }
            if (navigator.keyboard && typeof navigator.keyboard.lock === "function") {
              navigator.keyboard.lock(["Escape", "F11", "Tab", "MetaLeft", "MetaRight"]).catch(() => {});
            }
          } catch (_) {}
        };

        const releaseBoothFullscreen = () => {
          try {
            if (navigator.keyboard && typeof navigator.keyboard.unlock === "function") {
              navigator.keyboard.unlock();
            }
            if (document.fullscreenElement || document.webkitFullscreenElement) {
              const ex = document.exitFullscreen || document.webkitExitFullscreen;
              if (ex) ex.call(document).catch?.(() => {});
            }
          } catch (_) {}
        };

        const syncFullscreenGuard = () => {
          const guard = document.getElementById("boothFullscreenGuard");
          if (!guard) return;
          const inFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
          if (isBoothLockedNow() && !inFs) {
            guard.classList.remove("hidden");
            guard.classList.add("flex");
            if (window.lucide) lucide.createIcons();
          } else {
            guard.classList.add("hidden");
            guard.classList.remove("flex");
          }
        };

        const applyAuthBodyClasses = () => {
          const sess = window.__snaperaAuthSession;
          const b = document.body;
          const lockedNow = isBoothLockedNow();
          window.__snaperaBoothLocked = lockedNow;
          b.classList.remove("auth-unauthenticated", "auth-authenticated", "role-admin", "role-booth", "booth-locked", "booth-unlocked");
          if (!sess) {
            b.classList.add("auth-unauthenticated");
            syncFullscreenGuard();
            return;
          }
          b.classList.add("auth-authenticated");
          if (sess.role === "admin") {
            b.classList.add("role-admin");
            syncFullscreenGuard();
          } else {
            b.classList.add("role-booth", lockedNow ? "booth-locked" : "booth-unlocked");
            if (!lockedNow) {
              try { if (navigator.keyboard?.unlock) navigator.keyboard.unlock(); } catch (_) {}
            }
            syncFullscreenGuard();
          }
        };

        const persistBoothCloud = async (bid, patch) => {
          if (!boothStates[bid]) return;
          const now = Date.now();
          lastLocalWriteAt[bid] = now;
          boothStates[bid] = {
            ...boothStates[bid],
            ...patch,
            updatedAt: now,
            updatedBy: window.__snaperaAuthSession?.username || "system"
          };
          const st = boothStates[bid];
          try { localStorage.setItem(BOOTH_STORAGE_PREFIX + bid, JSON.stringify(st)); } catch (_) {}

          const restBody = {
            fields: {
              id: { stringValue: String(st.id) },
              name: { stringValue: String(st.name) },
              username: { stringValue: String(st.username) },
              locked: { booleanValue: Boolean(st.locked) },
              online: { booleanValue: Boolean(st.online) },
              paperStock: { integerValue: String(Math.max(0, Number.isFinite(Number(st.paperStock)) ? Math.round(Number(st.paperStock)) : 50)) },
              welcomeTheme: { stringValue: String(["cobalt", "korean", "chrome"].includes(st.welcomeTheme) ? st.welcomeTheme : "cobalt") },
              printerMode: { stringValue: String(["browser", "bridge", "simulate"].includes(st.printerMode) ? st.printerMode : "browser") },
              printerName: { stringValue: String(st.printerName || "Printer Default OS") },
              paperSize: { stringValue: String(["4R", "2x6", "A6"].includes(st.paperSize) ? st.paperSize : "4R") },
              bridgeUrl: { stringValue: String(st.bridgeUrl || "http://localhost:9100/print") },
              autoPrint: { booleanValue: st.autoPrint !== false },
              updatedAt: { integerValue: String(st.updatedAt) },
              updatedBy: { stringValue: String(st.updatedBy) }
            }
          };

          const tasks = [
            fetch(restUrlFor(bid), {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(restBody)
            }).then((r) => {
              if (r.ok && !Object.values(sdkSnapshotActive).some(Boolean)) setAuthCloudPill("rest");
              return r.ok;
            }).catch(() => false)
          ];

          if (window.SnaperaCloud && typeof window.SnaperaCloud.saveDeviceState === "function") {
            tasks.push(window.SnaperaCloud.saveDeviceState(`device_${bid}`, st).catch(() => false));
          }
          await Promise.allSettled(tasks);
        };

        const renderAdminNotifications = () => {
          const listEl = document.getElementById("adminNotificationList");
          const badgeEl = document.getElementById("adminNotifCountBadge");
          if (!listEl) return;

          const threshold = Number(state?.admin?.paperThreshold) || 10;
          const activeBooths = BOOTH_IDS.map((bid) => ({ bid, ...boothStates[bid] })).filter((b) => b.online);
          const notifs = [];

          // 1. Peringatan kertas menipis per booth yang aktif
          const lowPaperBooths = activeBooths.filter((b) => (Number.isFinite(Number(b.paperStock)) ? Number(b.paperStock) : 50) <= threshold);
          if (lowPaperBooths.length > 0) {
            lowPaperBooths.forEach((b) => {
              const rem = Number.isFinite(Number(b.paperStock)) ? Number(b.paperStock) : 50;
              notifs.push({
                tone: "danger",
                icon: "alert-triangle",
                text: `Peringatan Kertas (${b.name}): sisa ${rem} lembar (batas minimal ${threshold} lbr). Segera isi ulang kertas!`
              });
            });
          } else if (activeBooths.length > 0) {
            notifs.push({
              tone: "success",
              icon: "printer",
              text: `Stok kertas ${activeBooths.length} booth aktif dalam kondisi aman (di atas batas minimal ${threshold} lbr).`
            });
          } else if (Number(state?.admin?.paperStock) <= threshold) {
            notifs.push({
              tone: "danger",
              icon: "alert-triangle",
              text: `Peringatan Kertas: sisa ${state.admin.paperStock} lembar mencapai batas minimal (${threshold} lbr).`
            });
          }

          // 2. Peringatan keamanan jika ada booth online yang sedang terbuka (unlocked)
          const unlockedOnline = activeBooths.filter((b) => !b.locked);
          if (unlockedOnline.length > 0) {
            const names = unlockedOnline.map((b) => b.name).join(", ");
            notifs.push({
              tone: "warn",
              icon: "unlock",
              text: `${names} sedang TERBUKA (Unlocked). Jangan lupa kunci kembali setelah selesai pengaturan.`
            });
          }

          // 3. Status perangkat booth online
          if (activeBooths.length === 0) {
            notifs.push({
              tone: "neutral",
              icon: "monitor-off",
              text: "Belum ada perangkat booth yang online. Kartu kendali kunci muncul otomatis saat booth login."
            });
          } else {
            notifs.push({
              tone: "info",
              icon: "radio",
              text: `${activeBooths.length} perangkat aktif terhubung realtime: ${activeBooths.map((b) => b.name).join(", ")}.`
            });
          }

          // 4. Status integrasi email relay
          const cfg = state?.admin?.emailConfig || {};
          const emailReady = (cfg.provider === "webhook" && cfg.webhookUrl) || (cfg.provider === "emailjs" && cfg.emailjsService);
          notifs.push(
            emailReady
              ? { tone: "success", icon: "mail-check", text: "Email Relay otomatis aktif untuk pengiriman foto & GIF dari seluruh booth." }
              : { tone: "warn", icon: "mail-warning", text: "Email Relay otomatis belum dikonfigurasi. Atur Webhook / EmailJS di Pengaturan Device." }
          );

          // 5. Status transaksi & voucher aktif
          const txCount = Number(state?.admin?.totalTx) || 0;
          const vCount = (state?.admin?.vouchers || []).length;
          notifs.push({
            tone: "info",
            icon: "sparkles",
            text: txCount > 0
              ? `Tercatat ${txCount.toLocaleString("id-ID")} transaksi (${formatRp(state.admin.totalRevenue)}) • ${vCount} kode voucher aktif.`
              : `Belum ada transaksi tercatat (Rp 0) • ${vCount} kode voucher siap digunakan.`
          });

          const toneCls = {
            danger: "bg-rose-50 border-rose-200 text-rose-800",
            warn: "bg-amber-50 border-amber-200 text-amber-900",
            success: "bg-emerald-50 border-emerald-200 text-emerald-800",
            info: "bg-indigo-50/80 border-indigo-200/80 text-indigo-900",
            neutral: "bg-zinc-50 border-zinc-200 text-zinc-600"
          };

          listEl.innerHTML = notifs.map((n) => `
            <div class="px-3 py-2 rounded-xl border text-[11.5px] font-semibold flex items-start gap-2 ${toneCls[n.tone] || toneCls.neutral}">
              <i data-lucide="${n.icon}" class="w-3.5 h-3.5 shrink-0 mt-0.5"></i>
              <span class="leading-snug">${n.text}</span>
            </div>
          `).join("");

          if (badgeEl) {
            const warnCount = notifs.filter((n) => n.tone === "danger" || n.tone === "warn").length;
            badgeEl.textContent = warnCount > 0 ? `${warnCount} Peringatan` : `${notifs.length} Pemberitahuan`;
            badgeEl.className = `px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
              warnCount > 0 ? "bg-rose-100 text-rose-700" : "bg-indigo-50 text-[#4c35f5]"
            }`;
          }
          if (window.lucide) lucide.createIcons();
        };
        window.__snaperaRenderAdminNotifications = renderAdminNotifications;

        const WELCOME_THEMES = [
          {
            id: "cobalt",
            name: "Cobalt",
            desc: "Default — kertas zine off-white, tinta biru kobalt & doodle tangan",
            swatch: "linear-gradient(135deg, #f1f0ea 0%, #e4e8ff 52%, #1238d6 100%)",
            dot: "#1238d6"
          },
          {
            id: "korean",
            name: "Korean Style",
            desc: "Palet ungu & pink dreamy, orbit 4-titik modern, stiker & ticker",
            swatch: "linear-gradient(135deg, #fff9fd 0%, #d8b4fe 48%, #ff8ac8 100%)",
            dot: "#7c3aed"
          },
          {
            id: "chrome",
            name: "Dark Chrome",
            desc: "Obsidian dark gallery, glass star berkilau & liquid chrome",
            swatch: "linear-gradient(135deg, #05060b 0%, #152b69 52%, #dbeafe 100%)",
            dot: "#60a5fa"
          }
        ];
        const normalizeThemeId = (v) => (v === "korean" ? "korean" : (v === "chrome" ? "chrome" : "cobalt"));
        const themeDisplayName = (v) => (v === "korean" ? "Korean Style" : (v === "chrome" ? "Dark Chrome" : "Cobalt"));
        const ADMIN_PREVIEW_THEME_KEY = "snapera_admin_preview_theme_v1";
        const LOGIN_THEME_KEY = "snapera_login_theme_v1";
        const restLoginThemeUrl = () =>
          `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents/snapera_state/login_theme?key=${encodeURIComponent(FIREBASE_API_KEY)}`;

        const getAdminPreviewTheme = () => {
          try {
            const v = localStorage.getItem(ADMIN_PREVIEW_THEME_KEY);
            return normalizeThemeId(v);
          } catch (_) {
            return "cobalt";
          }
        };

        const setAdminPreviewTheme = (themeId) => {
          const safe = normalizeThemeId(themeId);
          try { localStorage.setItem(ADMIN_PREVIEW_THEME_KEY, safe); } catch (_) {}
          renderAdminPreviewThemeButtons();
          applyActiveWelcomeTheme();
        };

        const getLoginTheme = () => {
          try {
            const v = localStorage.getItem(LOGIN_THEME_KEY);
            return normalizeThemeId(v);
          } catch (_) {
            return "cobalt";
          }
        };

        const persistLoginThemeCloud = async (themeId) => {
          const safe = normalizeThemeId(themeId);
          const now = Date.now();
          try { localStorage.setItem(LOGIN_THEME_KEY, safe); } catch (_) {}
          const restBody = {
            fields: {
              loginTheme: { stringValue: safe },
              updatedAt: { integerValue: String(now) },
              updatedBy: { stringValue: String(window.__snaperaAuthSession?.username || "admin") }
            }
          };
          const tasks = [
            fetch(restLoginThemeUrl(), {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(restBody)
            }).catch(() => false)
          ];
          if (window.SnaperaCloud && typeof window.SnaperaCloud.saveDeviceState === "function") {
            tasks.push(window.SnaperaCloud.saveDeviceState("login_theme", { loginTheme: safe, updatedAt: now }).catch(() => false));
          }
          await Promise.allSettled(tasks);
        };

        const pullLoginThemeRest = async () => {
          try {
            const resp = await fetch(restLoginThemeUrl(), { cache: "no-store" });
            if (!resp.ok) return;
            const json = await resp.json();
            const remoteTheme = normalizeThemeId(json?.fields?.loginTheme?.stringValue);
            const prevTheme = getLoginTheme();
            if (remoteTheme !== prevTheme) {
              try { localStorage.setItem(LOGIN_THEME_KEY, remoteTheme); } catch (_) {}
              renderLoginThemeButtons();
              applyActiveWelcomeTheme();
            }
          } catch (_) {}
        };

        const setLoginTheme = async (themeId) => {
          const safe = normalizeThemeId(themeId);
          try { localStorage.setItem(LOGIN_THEME_KEY, safe); } catch (_) {}
          renderLoginThemeButtons();
          applyActiveWelcomeTheme();
          await persistLoginThemeCloud(safe);
        };

        const updateKoreanStudioClock = () => {
          const tStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          const el = document.getElementById("koreanStudioClock");
          if (el) el.textContent = tStr;
          const elC = document.getElementById("cobaltStudioClock");
          if (elC) elC.textContent = tStr;
          const elCh = document.getElementById("chromeStudioClock");
          if (elCh) elCh.textContent = tStr;
        };
        updateKoreanStudioClock();
        setInterval(updateKoreanStudioClock, 15000);

        const getActiveWelcomeTheme = () => {
          const sess = window.__snaperaAuthSession;
          if (!sess) {
            return getLoginTheme();
          }
          if (sess?.role === "booth" && sess.boothId && boothStates[sess.boothId]) {
            return normalizeThemeId(boothStates[sess.boothId].welcomeTheme);
          }
          if (sess?.role === "admin") {
            return getAdminPreviewTheme();
          }
          return "cobalt";
        };
        window.__snaperaGetActiveWelcomeTheme = getActiveWelcomeTheme;

        const applyActiveWelcomeTheme = () => {
          const activeTheme = getActiveWelcomeTheme();
          const isKoreanTheme = activeTheme === "korean";
          const isCobaltTheme = activeTheme === "cobalt";
          const isChromeTheme = activeTheme === "chrome";
          const isWelcome = state?.mode === "kiosk" && state?.screen === "welcome";
          const shouldKoreanWelcome = isWelcome && isKoreanTheme;
          const shouldCobaltWelcome = isWelcome && isCobaltTheme;
          const shouldChromeWelcome = isWelcome && isChromeTheme;
          document.body.classList.toggle("theme-korean", isKoreanTheme);
          document.body.classList.toggle("is-welcome-korean", shouldKoreanWelcome);
          document.body.classList.toggle("theme-cobalt", isCobaltTheme);
          document.body.classList.toggle("is-welcome-cobalt", shouldCobaltWelcome);
          document.body.classList.toggle("theme-chrome", isChromeTheme);
          document.body.classList.toggle("is-welcome-chrome", shouldChromeWelcome);
          if (shouldKoreanWelcome || shouldCobaltWelcome || shouldChromeWelcome) {
            updateKoreanStudioClock();
            const svgWrapEl = document.getElementById("standbyAnimatedSvgWrap");
            if (svgWrapEl) svgWrapEl.classList.remove("hidden");
            if (typeof startStandbySvgAnim === "function" && !standbySvgAnim.rafId) {
              startStandbySvgAnim();
            }
            const lbl = (state?.admin?.startBtnText || "MULAI").toUpperCase();
            const kStartTxt = document.getElementById("btnStartTextKorean");
            if (kStartTxt) kStartTxt.textContent = lbl;
            const cStartTxt = document.getElementById("btnStartTextCobalt");
            if (cStartTxt) cStartTxt.textContent = lbl;
            const chStartTxt = document.getElementById("btnStartTextChrome");
            if (chStartTxt) chStartTxt.textContent = lbl;
            if (window.lucide) lucide.createIcons();
            requestAnimationFrame(() => {
              if (typeof syncStandbySvgBounds === "function") syncStandbySvgBounds();
            });
          } else if (isWelcome) {
            requestAnimationFrame(() => {
              if (typeof syncStandbySvgBounds === "function") syncStandbySvgBounds();
            });
          }
        };
        window.__snaperaApplyWelcomeTheme = applyActiveWelcomeTheme;

        const renderLoginThemeButtons = () => {
          const curr = getLoginTheme();
          document.querySelectorAll("[data-login-theme]").forEach((btn) => {
            const active = btn.dataset.loginTheme === curr;
            btn.className = active
              ? "px-3 py-1.5 rounded-xl text-[11px] font-extrabold bg-[#4c35f5] text-white shadow-sm transition"
              : "px-3 py-1.5 rounded-xl text-[11px] font-extrabold text-zinc-600 hover:bg-zinc-100 transition";
          });
        };

        document.querySelectorAll("[data-login-theme]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const nextTheme = btn.dataset.loginTheme;
            await setLoginTheme(nextTheme);
            showToast(`Tema halaman Login diubah ke ${themeDisplayName(nextTheme)} (tersinkron Cloud).`, "success");
          });
        });
        renderLoginThemeButtons();

        const renderAdminPreviewThemeButtons = () => {
          const curr = getAdminPreviewTheme();
          document.querySelectorAll("[data-admin-preview-theme]").forEach((btn) => {
            const active = btn.dataset.adminPreviewTheme === curr;
            btn.className = active
              ? "px-3 py-1.5 rounded-xl text-[11px] font-extrabold bg-[#4c35f5] text-white shadow-sm transition"
              : "px-3 py-1.5 rounded-xl text-[11px] font-extrabold text-zinc-600 hover:bg-zinc-100 transition";
          });
        };

        document.querySelectorAll("[data-admin-preview-theme]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const nextTheme = btn.dataset.adminPreviewTheme;
            setAdminPreviewTheme(nextTheme);
            showToast(`Tema halaman Admin & sesi uji coba diubah ke ${themeDisplayName(nextTheme)}.`, "success");
          });
        });
        renderAdminPreviewThemeButtons();

        const renderAdminBoothThemeGrid = () => {
          const container = document.getElementById("adminBoothThemeGrid");
          if (!container) return;
          container.innerHTML = "";

          BOOTH_IDS.forEach((bid) => {
            const st = boothStates[bid];
            const currentTheme = normalizeThemeId(st?.welcomeTheme);
            const card = document.createElement("div");
            card.className = "p-3.5 rounded-2xl bg-white border border-zinc-200/90 shadow-sm flex flex-col gap-3";
            card.innerHTML = `
              <div class="flex items-center justify-between gap-2">
                <div>
                  <div class="font-display font-extrabold text-sm text-[#12121a]">${st.name}</div>
                  <div class="text-[10px] font-semibold text-zinc-500">Akun: <code class="font-mono font-bold text-zinc-700">${bid}</code></div>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${st.online ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-500"}">
                  ${st.online ? "● Online" : "○ Offline"}
                </span>
              </div>
              <div class="flex flex-col gap-1.5">
                ${WELCOME_THEMES.map((t) => {
                  const isSel = currentTheme === t.id;
                  return `
                    <button type="button" data-booth-theme-bid="${bid}" data-booth-theme-id="${t.id}" class="w-full p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                      isSel
                        ? "border-[#4c35f5] bg-indigo-50/70 ring-2 ring-[#4c35f5]/20"
                        : "border-zinc-200 bg-zinc-50/60 hover:bg-white hover:border-zinc-300"
                    }">
                      <span class="w-8 h-8 rounded-lg shrink-0 border border-black/15 flex items-center justify-center" style="background:${t.swatch}">
                        <span class="w-2.5 h-2.5 rounded-full" style="background:${t.dot}"></span>
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block text-xs font-extrabold text-[#12121a] leading-tight">${t.name}</span>
                        <span class="block text-[10px] text-zinc-500 truncate mt-0.5">${t.desc}</span>
                      </span>
                      ${isSel ? `<span class="px-1.5 py-0.5 rounded-md bg-[#4c35f5] text-white text-[9px] font-extrabold shrink-0">Aktif</span>` : ""}
                    </button>
                  `;
                }).join("")}
              </div>
            `;

            card.querySelectorAll("[data-booth-theme-bid]").forEach((btn) => {
              btn.addEventListener("click", async () => {
                const targetBid = btn.dataset.boothThemeBid;
                const targetTheme = btn.dataset.boothThemeId;
                if (boothStates[targetBid]?.welcomeTheme === targetTheme) return;
                btn.disabled = true;
                await persistBoothCloud(targetBid, { welcomeTheme: targetTheme });
                renderAdminBoothThemeGrid();
                renderAdminBoothCards();
                applyActiveWelcomeTheme();
                const themeName = themeDisplayName(targetTheme);
                showToast(`Tema ${boothStates[targetBid].name} diubah ke ${themeName} (tersinkron Cloud).`, "success");
              });
            });

            container.appendChild(card);
          });
        };
        window.__snaperaRenderAdminBoothThemeGrid = renderAdminBoothThemeGrid;

        const getActivePrinterConfig = () => {
          const sess = window.__snaperaAuthSession;
          const bid = (sess?.role === "booth" && sess.boothId && boothStates[sess.boothId]) ? sess.boothId : "booth1";
          const st = boothStates[bid] || {};
          return {
            boothId: bid,
            mode: ["browser", "bridge", "simulate"].includes(st.printerMode) ? st.printerMode : "browser",
            printerName: st.printerName || "Printer Default OS",
            paperSize: ["4R", "2x6", "A6"].includes(st.paperSize) ? st.paperSize : "4R",
            bridgeUrl: st.bridgeUrl || "http://localhost:9100/print",
            autoPrint: st.autoPrint !== false
          };
        };
        window.__snaperaGetActivePrinterConfig = getActivePrinterConfig;

        const buildTestPrintImage = (boothName, printerName, paperSize) => {
          const c = document.createElement("canvas");
          c.width = 900;
          c.height = 1350;
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#fffdf6";
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.strokeStyle = "#18114d";
          ctx.lineWidth = 18;
          ctx.strokeRect(36, 36, c.width - 72, c.height - 72);
          ctx.fillStyle = "#4c35f5";
          ctx.font = "800 84px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("snapera", c.width / 2, 220);
          ctx.fillStyle = "#18114d";
          ctx.font = "800 44px sans-serif";
          ctx.fillText("TEST PRINT BERHASIL", c.width / 2, 330);
          ctx.font = "700 32px sans-serif";
          ctx.fillStyle = "#3f3f46";
          ctx.fillText(`Perangkat: ${boothName}`, c.width / 2, 470);
          ctx.fillText(`Printer: ${printerName}`, c.width / 2, 540);
          ctx.fillText(`Ukuran Kertas: ${paperSize}`, c.width / 2, 610);
          ctx.fillText(`Waktu: ${new Date().toLocaleString("id-ID")}`, c.width / 2, 680);
          const cols = ["#4c35f5", "#ff5ca8", "#ffe57a", "#91e0ff", "#10b981", "#18114d"];
          cols.forEach((col, idx) => {
            ctx.fillStyle = col;
            ctx.fillRect(100 + idx * 116, 820, 96, 180);
          });
          ctx.fillStyle = "#71717a";
          ctx.font = "600 24px sans-serif";
          ctx.fillText("Borderless Calibration Check • Snapera Photobooth", c.width / 2, 1140);
          return c.toDataURL("image/png");
        };

        const renderAdminBoothPrinterGrid = () => {
          const container = document.getElementById("adminBoothPrinterGrid");
          if (!container) return;
          container.innerHTML = "";
          const sess = window.__snaperaAuthSession;
          const targetIds = (sess?.role === "booth" && sess.boothId && boothStates[sess.boothId])
            ? [sess.boothId]
            : BOOTH_IDS;

          container.className = targetIds.length === 1
            ? "grid grid-cols-1 max-w-md gap-3.5"
            : "grid grid-cols-1 lg:grid-cols-3 gap-3.5";

          targetIds.forEach((bid) => {
            const st = boothStates[bid];
            const pMode = ["browser", "bridge", "simulate"].includes(st.printerMode) ? st.printerMode : "browser";
            const pName = st.printerName || "Printer Default OS";
            const pSize = ["4R", "2x6", "A6"].includes(st.paperSize) ? st.paperSize : "4R";
            const pBridge = st.bridgeUrl || "http://localhost:9100/print";
            const pAuto = st.autoPrint !== false;
            const pStock = Number.isFinite(Number(st.paperStock)) ? Number(st.paperStock) : 50;

            const card = document.createElement("div");
            card.className = "p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-sm flex flex-col gap-3";
            card.innerHTML = `
              <div class="flex items-center justify-between gap-2">
                <div>
                  <div class="font-display font-extrabold text-sm text-[#12121a]">${st.name}</div>
                  <div class="text-[10px] font-semibold text-zinc-500">Akun: <code class="font-mono font-bold text-zinc-700">${bid}</code></div>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${st.online ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-500"}">
                  ${st.online ? "● Online" : "○ Offline"}
                </span>
              </div>

              <div class="space-y-2.5 text-xs">
                <div>
                  <label class="text-[11px] font-bold text-zinc-600 block mb-1">Mode Integrasi Printer</label>
                  <select data-pr-mode="${bid}" class="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold">
                    <option value="browser" ${pMode === "browser" ? "selected" : ""}>Driver Printer OS (Nyata / Kiosk Print)</option>
                    <option value="bridge" ${pMode === "bridge" ? "selected" : ""}>Local Print Bridge (HTTP Silent)</option>
                    <option value="simulate" ${pMode === "simulate" ? "selected" : ""}>Simulasi (Tanpa Printer Fisik)</option>
                  </select>
                </div>

                <div>
                  <label class="text-[11px] font-bold text-zinc-600 block mb-1">Nama Printer Booth</label>
                  <input data-pr-name="${bid}" type="text" value="${pName.replace(/"/g, "&quot;")}" placeholder="mis. DNP DS-RX1HS / Canon SELPHY" class="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-semibold" />
                </div>

                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="text-[11px] font-bold text-zinc-600 block mb-1">Ukuran Kertas</label>
                    <select data-pr-size="${bid}" class="w-full px-2.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold">
                      <option value="4R" ${pSize === "4R" ? "selected" : ""}>4R (4×6 in)</option>
                      <option value="2x6" ${pSize === "2x6" ? "selected" : ""}>Strip (2×6 in)</option>
                      <option value="A6" ${pSize === "A6" ? "selected" : ""}>A6 (105×148mm)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[11px] font-bold text-zinc-600 block mb-1">Stok Kertas</label>
                    <input data-pr-stock="${bid}" type="number" min="0" value="${pStock}" class="w-full px-2.5 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                </div>

                <div data-pr-bridge-wrap="${bid}" class="${pMode === "bridge" ? "" : "hidden"}">
                  <label class="text-[11px] font-bold text-zinc-600 block mb-1">URL Local Print Server</label>
                  <input data-pr-bridge="${bid}" type="url" value="${pBridge.replace(/"/g, "&quot;")}" placeholder="http://localhost:9100/print" class="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-[11px] font-mono" />
                </div>

                <label class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200/80 cursor-pointer">
                  <span class="text-[11px] font-bold text-zinc-700">Cetak Otomatis saat Selesai</span>
                  <input data-pr-auto="${bid}" type="checkbox" ${pAuto ? "checked" : ""} class="w-4 h-4 accent-[#4c35f5]" />
                </label>
              </div>

              <div class="grid grid-cols-2 gap-2 pt-1">
                <button type="button" data-pr-save="${bid}" class="py-2 px-3 rounded-xl bg-[#4c35f5] hover:bg-[#3f29e0] text-white text-[11px] font-extrabold transition active:scale-95">
                  Simpan Cloud
                </button>
                <button type="button" data-pr-test="${bid}" class="py-2 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-[11px] font-extrabold transition active:scale-95">
                  🖨️ Tes Cetak
                </button>
              </div>
            `;

            const modeSel = card.querySelector(`[data-pr-mode="${bid}"]`);
            const bridgeWrap = card.querySelector(`[data-pr-bridge-wrap="${bid}"]`);
            modeSel.addEventListener("change", () => {
              bridgeWrap.classList.toggle("hidden", modeSel.value !== "bridge");
            });

            card.querySelector(`[data-pr-save="${bid}"]`).addEventListener("click", async (ev) => {
              const btn = ev.currentTarget;
              btn.disabled = true;
              btn.textContent = "Menyimpan...";
              const nextPatch = {
                printerMode: modeSel.value,
                printerName: card.querySelector(`[data-pr-name="${bid}"]`).value.trim() || "Printer Default OS",
                paperSize: card.querySelector(`[data-pr-size="${bid}"]`).value,
                paperStock: Math.max(0, Number(card.querySelector(`[data-pr-stock="${bid}"]`).value) || 0),
                bridgeUrl: card.querySelector(`[data-pr-bridge="${bid}"]`).value.trim() || "http://localhost:9100/print",
                autoPrint: card.querySelector(`[data-pr-auto="${bid}"]`).checked
              };
              await persistBoothCloud(bid, nextPatch);
              renderAdminBoothCards();
              renderAdminBoothPrinterGrid();
              showToast(`Pengaturan printer ${st.name} disimpan ke Cloud!`, "success");
            });

            card.querySelector(`[data-pr-test="${bid}"]`).addEventListener("click", async () => {
              const mode = modeSel.value;
              const pNm = card.querySelector(`[data-pr-name="${bid}"]`).value.trim() || "Printer Default OS";
              const pSz = card.querySelector(`[data-pr-size="${bid}"]`).value;
              const pBr = card.querySelector(`[data-pr-bridge="${bid}"]`).value.trim() || "http://localhost:9100/print";
              const testImg = buildTestPrintImage(st.name, pNm, pSz);
              if (mode === "simulate") {
                showToast(`Tes cetak simulasi ${st.name} (${pNm} • ${pSz}) berhasil!`, "success");
                return;
              }
              if (mode === "bridge") {
                try {
                  const r = await fetch(pBr, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ boothId: bid, boothName: st.name, printerName: pNm, paperSize: pSz, copies: 1, imageDataUrl: testImg, isTest: true, timestamp: Date.now() })
                  });
                  if (r.ok) {
                    showToast(`Tes cetak berhasil dikirim ke Bridge ${pNm}!`, "success");
                    return;
                  }
                } catch (_) {}
                showToast(`Bridge tidak terjangkau — membuka dialog cetak OS (${pNm})...`, "warn");
              }
              triggerBrowserRealPrint(testImg, 1, pSz);
            });

            container.appendChild(card);
          });
        };
        window.__snaperaRenderAdminBoothPrinterGrid = renderAdminBoothPrinterGrid;

        const renderAdminBoothCards = () => {
          const grid = document.getElementById("adminBoothControlGrid");
          if (!grid) return;
          grid.innerHTML = "";
          const threshold = Number(state?.admin?.paperThreshold) || 10;
          grid.className = "grid grid-cols-1 md:grid-cols-3 gap-3";
          BOOTH_IDS.forEach((bid) => {
            const st = boothStates[bid];
            const remPaper = Number.isFinite(Number(st.paperStock)) ? Number(st.paperStock) : 50;
            const isLowPaper = remPaper <= threshold;
            const pModeLabel = st.printerMode === "bridge" ? "Bridge HTTP" : st.printerMode === "simulate" ? "Simulasi" : "Driver OS";
            const lastStr = st.updatedAt
              ? new Date(st.updatedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
              : "Siap diatur";
            const card = document.createElement("div");
            card.className = `p-4 rounded-2xl border flex flex-col justify-between gap-3 shadow-sm transition ${
              st.online ? "bg-white/95 border-zinc-200/80" : "bg-zinc-50/90 border-zinc-200/70"
            }`;
            card.innerHTML = `
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-xl ${st.locked ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"} flex items-center justify-center shrink-0">
                    <i data-lucide="${st.locked ? "lock" : "unlock"}" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <div class="font-display font-extrabold text-sm text-[#12121a] leading-tight">${st.name}</div>
                    <div class="text-[10px] text-zinc-500 font-semibold mt-0.5">Akun: <code class="font-mono font-bold text-zinc-700">${bid}</code> • ${lastStr}</div>
                  </div>
                </div>
                <div class="flex flex-col items-end gap-1">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${st.online ? "bg-emerald-100 text-emerald-700" : "bg-zinc-200/80 text-zinc-600"}">
                    ${st.online ? "● Online" : "○ Offline"}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${st.locked ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"}">
                    ${st.locked ? "Terkunci" : "Terbuka"}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    st.welcomeTheme === "korean"
                      ? "bg-fuchsia-100 text-[#4c1d95] border border-fuchsia-300/60"
                      : st.welcomeTheme === "chrome"
                        ? "bg-[#0a1026] text-blue-200 border border-blue-400/40"
                        : "bg-[#1238d6] text-[#faf9f5]"
                  }">
                    ${themeDisplayName(st.welcomeTheme)}
                  </span>
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl ${
                  isLowPaper
                    ? "bg-rose-50 border border-rose-200 text-rose-700"
                    : "bg-white border border-zinc-200/80 text-zinc-700"
                }">
                  <span class="flex items-center gap-1.5 text-[11px] font-bold">
                    <i data-lucide="${isLowPaper ? "alert-triangle" : "printer"}" class="w-3.5 h-3.5 shrink-0"></i>
                    <span>Kertas: <strong class="font-extrabold">${remPaper} lbr</strong></span>
                  </span>
                  <span class="text-[10px] font-bold ${isLowPaper ? "text-rose-600" : "text-indigo-600"} truncate max-w-[115px]">${pModeLabel} (${st.paperSize || "4R"})</span>
                </div>
                ${!st.online ? `<div class="text-[10px] text-zinc-500 font-medium px-1">Bisa diatur saat offline — otomatis aktif begitu ${st.name} login.</div>` : ""}
              </div>
              <button type="button" data-toggle-booth-lock="${bid}" class="w-full py-2.5 px-3 rounded-xl text-xs font-extrabold text-white shadow-sm transition active:scale-95 ${
                st.locked ? "bg-emerald-600 hover:bg-emerald-700" : "bg-[#4c35f5] hover:bg-[#3f29e0]"
              }">
                ${st.locked ? `🔓 Buka Kunci ${st.name}` : `🔒 Kunci Kembali ${st.name}`}
              </button>
            `;
            const btn = card.querySelector(`[data-toggle-booth-lock="${bid}"]`);
            btn.addEventListener("click", async () => {
              btn.disabled = true;
              btn.textContent = "Menyinkronkan Cloud...";
              const nextLocked = !boothStates[bid].locked;
              await persistBoothCloud(bid, { locked: nextLocked });
              renderAdminBoothCards();
              showToast(nextLocked ? `${st.name} berhasil DIKUNCI via Cloud.` : `Kunci ${st.name} berhasil DIBUKA via Cloud!`, "success");
            });
            grid.appendChild(card);
          });
          renderAdminNotifications();

          const activeBooths = BOOTH_IDS.map((bid) => ({ bid, ...boothStates[bid] })).filter((b) => b.online);


          const topBarEl = document.getElementById("adminTopActiveBooths");
          if (topBarEl) {
            if (activeBooths.length === 0) {
              topBarEl.innerHTML = `<span class="px-3 py-1 rounded-full bg-zinc-100 text-zinc-500 text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-zinc-400"></span> Belum ada booth aktif</span>`;
            } else {
              topBarEl.innerHTML = activeBooths.map((b) =>
                `<span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> ${b.name} Online</span>`
              ).join("");
            }
          }

          window.__snaperaBoothStatesRef = boothStates;
          window.__snaperaWriteBoothState = async (bid, patch) => {
            await persistBoothCloud(bid, patch);
            renderAdminBoothCards();
            renderAdminBoothThemeGrid();
            renderAdminBoothPrinterGrid();
            applyActiveWelcomeTheme();
          };
          if (typeof window.__snaperaSyncBoothBadgesV3 === "function") {
            window.__snaperaSyncBoothBadgesV3(boothStates);
          }

          const dashCountBadge = document.getElementById("dashActiveBoothCountBadge");
          if (dashCountBadge) {
            dashCountBadge.textContent = `${activeBooths.length} Booth Online`;
            dashCountBadge.className = `px-3 py-1 rounded-full text-xs font-extrabold shrink-0 ${
              activeBooths.length > 0 ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-600"
            }`;
          }

          const dashListEl = document.getElementById("dashActiveBoothsList");
          if (dashListEl) {
            if (activeBooths.length === 0) {
              dashListEl.innerHTML = `<div class="w-full px-3.5 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 text-xs text-zinc-500 font-medium">Belum ada perangkat booth yang online saat ini. Login di perangkat booth untuk tampil di sini secara realtime.</div>`;
            } else {
              dashListEl.innerHTML = activeBooths.map((b) => {
                const t = b.updatedAt ? new Date(b.updatedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "-";
                return `<div class="flex-1 min-w-[140px] px-3 py-2 rounded-2xl bg-emerald-50/90 border border-emerald-200/80 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-emerald-950 truncate">${b.name}</div>
                      <div class="text-[10px] font-semibold text-emerald-700/80 truncate">${b.bid} • ${Number.isFinite(Number(b.paperStock)) ? b.paperStock : 50} lbr • ${t}</div>
                    </div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${b.locked ? "bg-rose-100 text-rose-700" : "bg-indigo-100 text-indigo-700"}">${b.locked ? "Terkunci" : "Terbuka"}</span>
                </div>`;
              }).join("");
            }
          }

          if (window.lucide) lucide.createIcons();
        };

        const handleIncomingBoothState = (bid, incoming) => {
          if (!boothStates[bid] || !incoming || typeof incoming.locked !== "boolean") return;
          if (incoming.updatedAt && incoming.updatedAt < lastLocalWriteAt[bid]) return;

          const prevLocked = boothStates[bid].locked;
          const prevOnline = boothStates[bid].online;
          const prevTheme = normalizeThemeId(boothStates[bid].welcomeTheme);
          boothStates[bid] = { ...boothStates[bid], ...incoming };
          boothStates[bid].welcomeTheme = normalizeThemeId(boothStates[bid].welcomeTheme);
          try { localStorage.setItem(BOOTH_STORAGE_PREFIX + bid, JSON.stringify(boothStates[bid])); } catch (_) {}

          applyAuthBodyClasses();
          renderAdminBoothCards();
          renderAdminBoothThemeGrid();
          renderAdminBoothPrinterGrid();
          applyActiveWelcomeTheme();

          const currTheme = normalizeThemeId(boothStates[bid].welcomeTheme);
          if (window.__snaperaAuthSession?.role === "booth" && window.__snaperaAuthSession.boothId === bid && prevTheme !== currTheme) {
            showToast(`✨ Tema layar diubah ke ${themeDisplayName(currTheme)} oleh Admin.`, "info");
          }

          const sess = window.__snaperaAuthSession;
          if (sess?.role === "booth" && sess.boothId === bid && prevLocked !== boothStates[bid].locked) {
            if (!boothStates[bid].locked) {
              showToast(`🔓 Kunci ${boothStates[bid].name} dibuka oleh Admin! Tombol Keluar kini aktif.`, "success");
            }
          } else if (sess?.role === "admin" && prevOnline !== boothStates[bid].online) {
            showToast(boothStates[bid].online ? `● ${boothStates[bid].name} baru saja Online.` : `○ ${boothStates[bid].name} keluar (Offline).`, "info");
          }
        };

        const pullBoothRest = async (bid) => {
          try {
            const resp = await fetch(restUrlFor(bid), { cache: "no-store" });
            if (resp.status === 404) {
              const isSelf = window.__snaperaAuthSession?.boothId === bid;
              await persistBoothCloud(bid, { locked: true, online: isSelf });
              if (!Object.values(sdkSnapshotActive).some(Boolean)) setAuthCloudPill("rest");
              return;
            }
            if (!resp.ok) return;
            const json = await resp.json();
            if (!Object.values(sdkSnapshotActive).some(Boolean)) setAuthCloudPill("rest");
            handleIncomingBoothState(bid, parseRestBoothDoc(bid, json));
          } catch (_) {}
        };

        const pullAllBoothsRest = () => Promise.allSettled([...BOOTH_IDS.map((bid) => pullBoothRest(bid)), pullLoginThemeRest()]);

        const performSignOut = async () => {
          const sess = window.__snaperaAuthSession;
          if (sess?.role === "booth") {
            if (isBoothLockedNow()) return;
            await persistBoothCloud(sess.boothId, { online: false });
          }
          window.__snaperaAuthSession = null;
          window.__snaperaBoothLocked = false;
          try { localStorage.removeItem(AUTH_SESSION_KEY); } catch (_) {}
          releaseBoothFullscreen();
          document.body.classList.remove("is-welcome-korean", "is-welcome-cobalt", "is-welcome-chrome");
          if (typeof applyActiveWelcomeTheme === "function") applyActiveWelcomeTheme();
          switchAppMode("kiosk");
          applyAuthBodyClasses();
          showToast("Berhasil keluar ke halaman login.", "info");
        };

        const authForm = document.getElementById("authLoginForm");
        const passToggle = document.getElementById("btnAuthTogglePass");
        if (passToggle) {
          passToggle.addEventListener("click", () => {
            const inp = document.getElementById("authInputPassword");
            const show = inp.type === "password";
            inp.type = show ? "text" : "password";
            passToggle.innerHTML = `<i data-lucide="${show ? "eye-off" : "eye"}" class="w-4 h-4"></i>`;
            if (window.lucide) lucide.createIcons();
          });
        }

        if (authForm) {
          authForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const u = document.getElementById("authInputUsername").value.trim().toLowerCase();
            const p = document.getElementById("authInputPassword").value.trim();
            const errBox = document.getElementById("authLoginErrorBox");
            const errTxt = document.getElementById("authLoginErrorText");
            if (Date.now() < loginLockUntil) {
              const waitSec = Math.ceil((loginLockUntil - Date.now()) / 1000);
              if (errTxt) errTxt.textContent = `Terlalu banyak percobaan gagal. Coba lagi dalam ${waitSec} detik.`;
              if (errBox) errBox.classList.remove("hidden");
              return;
            }
            const candidateHash = snaperaHashCredential(u, p);
            const acc = AUTH_ACCOUNTS.find(a => a.username === u && timingSafeEqualStr(a.passHash, candidateHash));
            if (!acc) {
              loginFailCount += 1;
              if (loginFailCount >= 5) {
                loginLockUntil = Date.now() + 30000;
                loginFailCount = 0;
                if (errTxt) errTxt.textContent = "Login salah 5x. Form dikunci selama 30 detik demi keamanan.";
              } else {
                if (errTxt) errTxt.textContent = `Username atau kata sandi salah (${5 - loginFailCount} percobaan tersisa).`;
              }
              if (errBox) errBox.classList.remove("hidden");
              const card = document.getElementById("authLoginCard");
              if (card) { card.classList.remove("auth-shake"); void card.offsetWidth; card.classList.add("auth-shake"); }
              return;
            }
            loginFailCount = 0;
            loginLockUntil = 0;
            if (errBox) errBox.classList.add("hidden");
            const nowMs = Date.now();
            const ttlMs = acc.role === "admin" ? (12 * 60 * 60 * 1000) : (7 * 24 * 60 * 60 * 1000);
            const signedSess = { username: acc.username, role: acc.role, boothId: acc.boothId, label: acc.label, issuedAt: nowMs, expiresAt: nowMs + ttlMs };
            signedSess.sig = signAuthSession(signedSess);
            window.__snaperaAuthSession = signedSess;
            try { localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(window.__snaperaAuthSession)); } catch (_) {}

            document.getElementById("authInputUsername").value = "";
            document.getElementById("authInputPassword").value = "";

            if (acc.role === "booth") {
              await pullBoothRest(acc.boothId);
              const cloudLocked = typeof boothStates[acc.boothId]?.locked === "boolean" ? boothStates[acc.boothId].locked : true;
              window.__snaperaBoothLocked = cloudLocked;
              if (cloudLocked) requestBoothFullscreen();
              if (state?.admin) state.admin.activeBoothName = acc.label;
              const topBooth = document.getElementById("adminTopBoothText");
              if (topBooth) topBooth.textContent = acc.label;
              switchAppMode("kiosk");
              setScreen("welcome");
              applyAuthBodyClasses();
              await persistBoothCloud(acc.boothId, { locked: cloudLocked, online: true });
              renderAdminBoothPrinterGrid();
              applyActiveWelcomeTheme();
              syncFullscreenGuard();
            } else {
              await pullAllBoothsRest();
              switchAppMode("kiosk");
              setScreen("welcome");
              applyAuthBodyClasses();
              renderAdminBoothCards();
              renderAdminBoothThemeGrid();
              renderAdminBoothPrinterGrid();
              applyActiveWelcomeTheme();
              showToast("Masuk sebagai Admin — Mulai dari layar depan dengan akses penuh.", "success");
            }
          });
        }

        const kioskLogoutBtn = document.getElementById("btnKioskLogout");
        if (kioskLogoutBtn) kioskLogoutBtn.addEventListener("click", performSignOut);
        const adminSignOutBtn = document.getElementById("btnAdminSignOut");
        if (adminSignOutBtn) adminSignOutBtn.addEventListener("click", performSignOut);
        const adminSignOutMobileBtn = document.getElementById("btnAdminSignOutMobile");
        if (adminSignOutMobileBtn) adminSignOutMobileBtn.addEventListener("click", performSignOut);

        // Per-booth paper helpers exposed to print & settings handlers
        window.__snaperaGetActiveBoothPaper = () => {
          const b = getActiveBoothState();
          return b ? (Number.isFinite(Number(b.paperStock)) ? b.paperStock : 50) : state.admin.paperStock;
        };
        window.__snaperaUpdateActiveBoothPaper = (val, isAbsolute = false) => {
          const bid = window.__snaperaAuthSession?.boothId;
          if (!bid || !boothStates[bid]) return;
          const cur = Number.isFinite(Number(boothStates[bid].paperStock)) ? Number(boothStates[bid].paperStock) : 50;
          const next = Math.max(0, isAbsolute ? Math.round(Number(val) || 0) : cur + Math.round(Number(val) || 0));
          persistBoothCloud(bid, { paperStock: next }).then(() => {
            renderAdminBoothCards();
            const topPaper = document.getElementById("adminTopPaperPill");
            if (topPaper && window.__snaperaAuthSession?.role === "booth") {
              topPaper.textContent = `Kertas: ${next} lbr`;
            }
          });
        };

        // Unified Sidebar Toggle: Desktop Collapse/Expand + Mobile PC-Identical Slide-Over Drawer
        const adminSidebarEl = document.getElementById("adminSidebar");
        const adminSidebarBackdrop = document.getElementById("adminSidebarBackdrop");
        const btnToggleSidebar = document.getElementById("btnToggleAdminSidebar");
        const btnOpenSidebarMobile = document.getElementById("btnOpenAdminSidebarMobile");

        const openAdminMobileDrawer = () => {
          if (!adminSidebarEl) return;
          adminSidebarEl.classList.remove("-translate-x-full");
          if (window.innerWidth < 1024) {
            adminSidebarEl.classList.add("translate-x-0");
            if (adminSidebarBackdrop) adminSidebarBackdrop.classList.remove("hidden");
          }
        };
        const closeAdminMobileDrawer = () => {
          if (!adminSidebarEl) return;
          // Desktop uses floating capsule sidebar (never slide off-screen); mobile uses bottom capsule nav
          adminSidebarEl.classList.remove("-translate-x-full", "translate-x-0");
          if (adminSidebarBackdrop) adminSidebarBackdrop.classList.add("hidden");
        };
        window.__snaperaCloseAdminMobileDrawer = closeAdminMobileDrawer;

        if (btnOpenSidebarMobile) btnOpenSidebarMobile.addEventListener("click", openAdminMobileDrawer);
        if (adminSidebarBackdrop) adminSidebarBackdrop.addEventListener("click", closeAdminMobileDrawer);

        const applySidebarCollapseState = (collapsed) => {
          if (!adminSidebarEl) return;
          adminSidebarEl.classList.toggle("sidebar-collapsed", collapsed);
          if (btnToggleSidebar) {
            btnToggleSidebar.innerHTML = `<i data-lucide="${collapsed ? "panel-left-open" : "panel-left-close"}" class="w-4 h-4"></i>`;
            if (window.lucide) lucide.createIcons();
          }
          try { localStorage.setItem("snapera_admin_sidebar_collapsed", collapsed ? "1" : "0"); } catch (_) {}
        };
        if (btnToggleSidebar) {
          try {
            if (localStorage.getItem("snapera_admin_sidebar_collapsed") === "1") applySidebarCollapseState(true);
          } catch (_) {}
          btnToggleSidebar.addEventListener("click", () => {
            if (window.innerWidth < 1024) {
              closeAdminMobileDrawer();
            } else {
              applySidebarCollapseState(!adminSidebarEl.classList.contains("sidebar-collapsed"));
            }
          });
        }

        // Sticky template category bar now sits cleanly at top: 0 on both PC and HP
        const syncMobileHeaderHeight = () => {
          document.documentElement.style.setProperty("--admin-mobile-header-h", "0px");
        };
        window.__snaperaSyncMobileHeaderHeight = syncMobileHeaderHeight;
        if (adminSidebarEl && typeof ResizeObserver !== "undefined") {
          new ResizeObserver(syncMobileHeaderHeight).observe(adminSidebarEl);
        }
        window.addEventListener("resize", syncMobileHeaderHeight);
        syncMobileHeaderHeight();

        window.addEventListener("contextmenu", (e) => {
          if (isBoothLockedNow()) e.preventDefault();
        });
        window.addEventListener("dragstart", (e) => {
          if (isBoothLockedNow()) e.preventDefault();
        });
        window.addEventListener("keydown", (e) => {
          if (!isBoothLockedNow()) return;
          const k = (e.key || "").toLowerCase();
          const blockedKey =
            k === "escape" || k === "f11" || k === "f12" || k === "f5" ||
            (e.altKey && (k === "arrowleft" || k === "arrowright" || k === "f4")) ||
            ((e.ctrlKey || e.metaKey) && ["r", "p", "s", "f", "u", "w", "t", "n", "l", "k"].includes(k)) ||
            ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].includes(k));
          if (blockedKey) {
            e.preventDefault();
            e.stopPropagation();
          }
        }, true);

        document.addEventListener("fullscreenchange", syncFullscreenGuard);
        document.addEventListener("webkitfullscreenchange", syncFullscreenGuard);

        const fsGuardEl = document.getElementById("boothFullscreenGuard");
        if (fsGuardEl) {
          fsGuardEl.addEventListener("click", () => {
            requestBoothFullscreen();
            setTimeout(syncFullscreenGuard, 150);
          });
        }

        window.addEventListener("storage", (e) => {
          BOOTH_IDS.forEach((bid) => {
            if (e.key === BOOTH_STORAGE_PREFIX + bid && e.newValue) {
              try { handleIncomingBoothState(bid, JSON.parse(e.newValue)); } catch (_) {}
            }
          });
        });

        const attachCloudRealtime = () => {
          if (window.SnaperaCloud && typeof window.SnaperaCloud.subscribeDeviceState === "function") {
            BOOTH_IDS.forEach((bid) => {
              window.SnaperaCloud.subscribeDeviceState(`device_${bid}`, (data) => {
                sdkSnapshotActive[bid] = true;
                setAuthCloudPill("realtime");
                handleIncomingBoothState(bid, data);
              });
            });
          }
        };
        if (window.SnaperaCloud?.ready) attachCloudRealtime();
        else window.addEventListener("snapera-firebase-ready", attachCloudRealtime, { once: true });

        window.__snaperaRefreshBoothControl = () => {
          pullAllBoothsRest().then(renderAdminBoothCards);
          renderAdminBoothCards();
        };

        const isQrMode = new URLSearchParams(window.location.search).has("session");
        if (!isQrMode) {
          try {
            const savedSess = JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || "null");
            if (verifyAuthSession(savedSess)) {
              window.__snaperaAuthSession = savedSess;
              if (savedSess.role === "booth" && state?.admin) {
                state.admin.activeBoothName = savedSess.label || BOOTH_LABELS[savedSess.boothId] || "Booth 1";
              }
            } else if (savedSess) {
              localStorage.removeItem(AUTH_SESSION_KEY);
            }
          } catch (_) {}
          applyAuthBodyClasses();
          renderAdminBoothCards();
        renderAdminBoothThemeGrid();
        renderAdminBoothPrinterGrid();
        applyActiveWelcomeTheme();
        }

        pullAllBoothsRest();
        setInterval(() => {
          BOOTH_IDS.forEach((bid) => {
            if (!sdkSnapshotActive[bid]) pullBoothRest(bid);
          });
        }, 2500);
      })();

      /* ======================================================================
         SNAPERA V3: ADMIN FLOATING CAPSULE NAVBAR, KELOLA BOOTH 5-TAB,
         UNIFIED KEUANGAN 3-TAB, SETTINGS V3 & DASHBOARD TOP TEMPLATES
         ====================================================================== */
      (function initSnaperaAdminV3() {
        const BOOTH_PROFILES_KEY = "snapera_booth_profiles_v3";
        const V3_SETTINGS_KEY = "snapera_v3_settings";
        const DEFAULT_PROFILES = {
          booth1: { code: "B1", label: "Mall Central", maintenance: false, maintenanceMsg: "Sedang isi ulang kertas, mohon tunggu 2 menit.", openTime: "10:00", closeTime: "22:00", lang: "id", volume: 85, freeEvent: false, priceOverride: "", qrisMerchant: "SNAPERA STUDIO - B1", frameCat: "ALL", camOrient: "landscape", camMirror: true, camExposure: 0, camZoom: 1, screenFlash: true, bridgeUrl: "http://localhost:9100/print", marginX: 0, marginY: 0, autoCut: true },
          booth2: { code: "B2", label: "Kafe Senja", maintenance: false, maintenanceMsg: "Sedang kalibrasi printer, mohon tunggu sebentar.", openTime: "11:00", closeTime: "23:00", lang: "id", volume: 80, freeEvent: false, priceOverride: "", qrisMerchant: "SNAPERA STUDIO - B2", frameCat: "ALL", camOrient: "landscape", camMirror: true, camExposure: 0, camZoom: 1, screenFlash: true, bridgeUrl: "http://localhost:9100/print", marginX: 0, marginY: 0, autoCut: true },
          booth3: { code: "B3", label: "Event Wedding", maintenance: false, maintenanceMsg: "Sesi privat sedang berlangsung.", openTime: "09:00", closeTime: "21:00", lang: "id", volume: 90, freeEvent: true, priceOverride: "0", qrisMerchant: "SNAPERA EVENT - B3", frameCat: "ALL", camOrient: "landscape", camMirror: true, camExposure: 0, camZoom: 1, screenFlash: true, bridgeUrl: "http://localhost:9100/print", marginX: 0, marginY: 0, autoCut: true }
        };

        let boothProfiles = {};
        try {
          const raw = JSON.parse(localStorage.getItem(BOOTH_PROFILES_KEY) || "null");
          boothProfiles = {
            booth1: { ...DEFAULT_PROFILES.booth1, ...(raw?.booth1 || {}) },
            booth2: { ...DEFAULT_PROFILES.booth2, ...(raw?.booth2 || {}) },
            booth3: { ...DEFAULT_PROFILES.booth3, ...(raw?.booth3 || {}) }
          };
        } catch (_) {
          boothProfiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES));
        }
        const saveProfiles = () => {
          try { localStorage.setItem(BOOTH_PROFILES_KEY, JSON.stringify(boothProfiles)); } catch (_) {}
        };

        let selectedBoothId = "booth1";
        let selectedBoothTab = "ops";

        document.querySelectorAll(".hp-nav-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (btn.dataset.adminPage) setAdminPage(btn.dataset.adminPage);
          });
        });

        const btnLogoutMob = document.getElementById("btnAdminLogoutMobile");
        if (btnLogoutMob) {
          btnLogoutMob.addEventListener("click", () => {
            const pcKioskBtn = document.getElementById("btnAdminLogout");
            if (pcKioskBtn) pcKioskBtn.click();
          });
        }

        const btnBrandToggle = document.getElementById("btnAdminBrandToggle");
        if (btnBrandToggle) {
          btnBrandToggle.addEventListener("click", () => {
            const sb = document.getElementById("adminSidebar");
            if (sb && sb.classList.contains("sidebar-collapsed")) {
              sb.classList.remove("sidebar-collapsed");
              try { localStorage.setItem("snapera_admin_sidebar_collapsed", "0"); } catch (_) {}
              const toggleBtn = document.getElementById("btnToggleAdminSidebar");
              if (toggleBtn) {
                toggleBtn.innerHTML = `<i data-lucide="panel-left-close" class="w-4 h-4"></i>`;
                if (window.lucide) lucide.createIcons();
              }
            }
          });
        }

        const SEARCH_INDEX = [
          { label: "Dashboard & Statistik", sub: "KPI, grafik pendapatan, template terpopuler", page: "dashboard" },
          { label: "Kelola Booth 1 — Operasional & Jadwal", sub: "Nama booth, maintenance, jam buka/tutup", page: "booths", booth: "booth1", tab: "ops" },
          { label: "Kelola Booth 2 — Harga & QRIS", sub: "Mode event gratis, override harga cabang", page: "booths", booth: "booth2", tab: "price" },
          { label: "Kelola Booth — Tema & Frame", sub: "Cobalt, Korean Pastel, Dark Chrome per booth", page: "booths", booth: "booth1", tab: "theme" },
          { label: "Kelola Booth — Kamera & Flash", sub: "Mirror, exposure, zoom, screen flash", page: "booths", booth: "booth1", tab: "camera" },
          { label: "Kelola Booth — Printer & Margin", sub: "Stok kertas +50, bridge URL, margin X/Y", page: "booths", booth: "booth1", tab: "printer" },
          { label: "Template Frame (68+)", sub: "Daftar template & template builder", page: "template" },
          { label: "Keuangan — Riwayat Transaksi", sub: "Filter tanggal, booth, export CSV", page: "transactions", finTab: "history" },
          { label: "Keuangan — Harga Global", sub: "Harga dasar & tambahan cetak", page: "transactions", finTab: "pricing" },
          { label: "Keuangan — Voucher & QR Ticket", sub: "Kode diskon & tiket sekali pakai", page: "transactions", finTab: "promo" },
          { label: "Galeri Sesi", sub: "Arsip HD PNG & Live GIF", page: "gallery" },
          { label: "Pengaturan — Keamanan & Akun", sub: "SHA-256, brute-force, ubah PIN admin", page: "settings", sdTab: "security" },
          { label: "Pengaturan — Umum & Timer", sub: "Preset timer, durasi sesi foto bebas retake", page: "settings", sdTab: "timer" },
          { label: "Pengaturan — Tema & Tampilan", sub: "Tema halaman login, admin, dan animasi logo", page: "settings", sdTab: "theme" },
          { label: "Pengaturan — Branding & Arsip", sub: "Footer photostrip, kualitas ekspor, QR unduh", page: "settings", sdTab: "branding" },
          { label: "Pengaturan — Email Relay", sub: "Apps Script webhook & EmailJS", page: "settings", sdTab: "email" }
        ];

        const runSearchItem = (item) => {
          if (item.booth) selectedBoothId = item.booth;
          if (item.tab) selectedBoothTab = item.tab;
          setAdminPage(item.page);
          if (item.finTab && typeof window.__snaperaSetFinanceTab === "function") window.__snaperaSetFinanceTab(item.finTab);
          if (item.sdTab) setSettingDeviceTab(item.sdTab);
          const pop = document.getElementById("hpAdminSearchPopover");
          if (pop) pop.classList.add("hidden");
        };

        const renderHpSearch = (q) => {
          const box = document.getElementById("hpAdminSearchResults");
          if (!box) return;
          const term = String(q || "").trim().toLowerCase();
          const hits = SEARCH_INDEX.filter(i => !term || i.label.toLowerCase().includes(term) || i.sub.toLowerCase().includes(term)).slice(0, 6);
          box.innerHTML = hits.length
            ? hits.map((h, idx) => `<button type="button" data-search-idx="${idx}" class="w-full text-left px-3 py-2 rounded-xl hover:bg-black/10 transition flex flex-col"><span class="text-xs font-extrabold">${escapeHtml(h.label)}</span><span class="text-[10.5px] opacity-70">${escapeHtml(h.sub)}</span></button>`).join("")
            : `<div class="px-3 py-2 text-xs opacity-70">Tidak ada hasil untuk "${escapeHtml(term)}"</div>`;
          box.querySelectorAll("[data-search-idx]").forEach((btn) => {
            btn.addEventListener("click", () => runSearchItem(hits[Number(btn.dataset.searchIdx)]));
          });
        };

        const btnHpSearch = document.getElementById("btnHpAdminSearch");
        const hpPop = document.getElementById("hpAdminSearchPopover");
        const hpInput = document.getElementById("hpAdminSearchInput");
        const btnCloseHp = document.getElementById("btnCloseHpSearch");
        if (btnHpSearch && hpPop) {
          btnHpSearch.addEventListener("click", () => {
            hpPop.classList.toggle("hidden");
            if (!hpPop.classList.contains("hidden")) {
              renderHpSearch(hpInput?.value || "");
              if (hpInput) hpInput.focus();
            }
          });
        }
        if (btnCloseHp && hpPop) btnCloseHp.addEventListener("click", () => hpPop.classList.add("hidden"));
        if (hpInput) hpInput.addEventListener("input", () => renderHpSearch(hpInput.value));

        const pcSearch = document.getElementById("adminSidebarSearch");
        if (pcSearch) {
          pcSearch.addEventListener("input", () => {
            const q = pcSearch.value.trim().toLowerCase();
            document.querySelectorAll("#adminSidebar .admin-nav-btn").forEach((btn) => {
              const txt = (btn.textContent || "").toLowerCase();
              btn.style.display = !q || txt.includes(q) ? "" : "none";
            });
          });
          pcSearch.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              const q = pcSearch.value.trim().toLowerCase();
              const hit = SEARCH_INDEX.find(i => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q));
              if (hit) runSearchItem(hit);
            }
          });
        }

        const setFinanceTab = (tab) => {
          let activeBtn = null;
          document.querySelectorAll("#financeTabStrip .ws-tab-btn").forEach((b) => {
            const isAct = b.dataset.finTab === tab;
            b.classList.toggle("is-active", isAct);
            if (isAct) activeBtn = b;
          });
          document.querySelectorAll(".fin-pane").forEach((p) => p.classList.add("hidden"));
          const target = document.getElementById(`fin-pane-${tab}`);
          if (target) target.classList.remove("hidden");
          const strip = document.getElementById("financeTabStrip");
          if (strip && activeBtn) {
            strip.scrollLeft = Math.max(0, activeBtn.offsetLeft - (strip.clientWidth - activeBtn.offsetWidth) / 2);
          }
          if (tab === "pricing") {
            const bp = document.getElementById("bundleBasePrice");
            const ep = document.getElementById("bundleExtraPrice");
            if (bp) bp.value = state.payment.basePrice;
            if (ep) ep.value = state.payment.extraPrintPrice;
            renderPricingPreview();
          }
        };
        window.__snaperaSetFinanceTab = setFinanceTab;
        document.querySelectorAll("#financeTabStrip .ws-tab-btn").forEach((b) => {
          b.addEventListener("click", () => setFinanceTab(b.dataset.finTab));
        });

        window.__snaperaSyncBoothBadgesV3 = (boothStates) => {
          const ids = ["booth1", "booth2", "booth3"];
          const hpBox = document.getElementById("hpAdminActiveBooths");
          if (hpBox) {
            const online = ids.filter((id) => boothStates[id]?.online);
            hpBox.innerHTML = online.map((id) => {
              const p = boothProfiles[id] || DEFAULT_PROFILES[id];
              return `<button type="button" data-jump-booth="${id}" title="${escapeHtml(p.code + ' — ' + p.label + ' Online')}" class="sb-booth-avatar relative" style="width:32px;height:32px;font-size:10px;">
                ${escapeHtml(p.code)}
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white absolute -bottom-0.5 -right-0.5"></span>
              </button>`;
            }).join("");
            hpBox.querySelectorAll("[data-jump-booth]").forEach((btn) => {
              btn.addEventListener("click", () => {
                selectedBoothId = btn.dataset.jumpBooth;
                setAdminPage("booths");
              });
            });
          }

          const pcRow = document.getElementById("pcSidebarBoothRow");
          if (pcRow) {
            pcRow.innerHTML = ids.map((id) => {
              const p = boothProfiles[id] || DEFAULT_PROFILES[id];
              const isOnline = !!boothStates[id]?.online;
              return `<button type="button" data-jump-booth="${id}" title="${escapeHtml(p.code + ' — ' + p.label + (isOnline ? ' (Online)' : ' (Offline)'))}" class="sb-booth-avatar relative">
                ${escapeHtml(p.code)}
                <span class="w-2.5 h-2.5 rounded-full ${isOnline ? "bg-emerald-400" : "bg-zinc-400"} border-2 border-white absolute -bottom-0.5 -right-0.5"></span>
              </button>`;
            }).join("");
            pcRow.querySelectorAll("[data-jump-booth]").forEach((btn) => {
              btn.addEventListener("click", () => {
                selectedBoothId = btn.dataset.jumpBooth;
                setAdminPage("booths");
              });
            });
          }
        };

        window.__snaperaRenderTopTemplates = () => {
          const el = document.getElementById("adminTopTemplatesList");
          if (!el || typeof LAYOUTS === "undefined") return;
          const active = getActiveLayouts().slice(0, 3);
          const pills = ["korean-pill-pink", "korean-pill-sky", "korean-pill-mint"];
          el.innerHTML = active.map((l, i) => `
            <button type="button" onclick="window.__snaperaSwitchAdminPage && window.__snaperaSwitchAdminPage('template')" class="text-left p-3 rounded-2xl bg-zinc-50/90 border border-zinc-200/80 hover:border-indigo-300 transition flex flex-col gap-1">
              <div class="flex items-center justify-between gap-1">
                <span class="px-2 py-0.5 rounded-full text-[9.5px] font-extrabold ${pills[i % 3]} bg-indigo-50 text-indigo-700">#${i + 1} Populer</span>
                <span class="text-[10px] font-mono font-bold text-zinc-400">${escapeHtml(l.category || "Strip")}</span>
              </div>
              <div class="font-extrabold text-[#12121a] truncate mt-0.5">${escapeHtml(l.name)}</div>
              <div class="text-[10.5px] text-zinc-500">${l.slots ? l.slots.length : 4} Slot Foto • Aktif</div>
            </button>
          `).join("");
        };

        const renderBoothDetail = () => {
          const selectorRow = document.getElementById("boothDetailSelectorRow");
          const pane = document.getElementById("boothDetailPane");
          if (!selectorRow || !pane) return;

          const bsAll = window.__snaperaBoothStatesRef || {};
          const ids = ["booth1", "booth2", "booth3"];

          selectorRow.innerHTML = ids.map((id) => {
            const p = boothProfiles[id] || DEFAULT_PROFILES[id];
            const st = bsAll[id] || { online: false, locked: true, paperStock: 50, welcomeTheme: "cobalt" };
            const isSel = id === selectedBoothId;
            return `<button type="button" data-select-booth="${id}" class="px-3.5 py-2.5 rounded-2xl text-left border transition active:scale-95 ${
              isSel ? "btn-primary border-transparent" : "bg-white border-zinc-200/80 text-zinc-800 hover:border-indigo-300"
            }">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold">${escapeHtml(p.code)}</span>
                <span class="w-2 h-2 rounded-full ${st.online ? "bg-emerald-400" : "bg-zinc-400"}"></span>
              </div>
              <div class="text-[11px] font-semibold opacity-85 truncate mt-0.5">${escapeHtml(p.label)}</div>
            </button>`;
          }).join("");

          selectorRow.querySelectorAll("[data-select-booth]").forEach((btn) => {
            btn.addEventListener("click", () => {
              selectedBoothId = btn.dataset.selectBooth;
              renderBoothDetail();
            });
          });

          let activeTabBtn = null;
          document.querySelectorAll("#boothDetailTabStrip .ws-tab-btn").forEach((b) => {
            const isAct = b.dataset.boothTab === selectedBoothTab;
            b.classList.toggle("is-active", isAct);
            if (isAct) activeTabBtn = b;
          });
          const strip = document.getElementById("boothDetailTabStrip");
          if (strip && activeTabBtn) {
            strip.scrollLeft = Math.max(0, activeTabBtn.offsetLeft - (strip.clientWidth - activeTabBtn.offsetWidth) / 2);
          }

          const p = boothProfiles[selectedBoothId] || DEFAULT_PROFILES[selectedBoothId];
          const st = bsAll[selectedBoothId] || { online: false, locked: true, paperStock: 50, welcomeTheme: "cobalt" };
          const paperVal = Number.isFinite(Number(st.paperStock)) ? Number(st.paperStock) : 50;
          const curTheme = st.welcomeTheme || "cobalt";

          const headerHtml = `
            <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-zinc-200/70">
              <div>
                <h3 class="font-display font-extrabold text-base sm:text-lg text-[#12121a]">${escapeHtml(p.code.replace("B", "Booth "))} — ${escapeHtml(p.label)}</h3>
                <div class="text-xs text-zinc-500 font-semibold mt-0.5">${st.online ? "🟢 Online Realtime" : "⚪ Offline"} • ${st.locked ? "Terkunci" : "Terbuka (Siap Foto)"} • Kertas ${paperVal} lbr</div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btnBdToggleLock" class="btn-primary px-4 py-2 rounded-full text-xs font-extrabold">
                  ${st.locked ? "🔓 Buka Kunci" : "🔒 Kunci Booth"}
                </button>
              </div>
            </div>`;

          let bodyHtml = "";
          if (selectedBoothTab === "ops") {
            bodyHtml = `
              <div class="space-y-4">
                <div>
                  <label class="text-xs font-bold text-zinc-600 block mb-1">Nama / Lokasi Booth</label>
                  <input id="bdLabel" type="text" value="${escapeHtml(p.label)}" placeholder="Misal: Mall Central" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold" />
                </div>
                <div class="p-3.5 rounded-2xl bg-zinc-50/90 border border-zinc-200/80 flex items-center justify-between gap-3">
                  <div>
                    <div class="text-xs font-extrabold">Mode Maintenance (Layar Tutup Sementara)</div>
                    <div class="text-[11px] text-zinc-500">Menampilkan pesan pengumuman ke pelanggan tanpa mematikan perangkat</div>
                  </div>
                  <button type="button" id="bdMaintSwitch" class="sp-switch ${p.maintenance ? "is-on" : ""}" aria-label="Toggle Maintenance"></button>
                </div>
                <div>
                  <label class="text-xs font-bold text-zinc-600 block mb-1">Pesan Layar Maintenance</label>
                  <input id="bdMaintMsg" type="text" value="${escapeHtml(p.maintenanceMsg)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-semibold" />
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-4 gap-3">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Jam Buka Otomatis</label>
                    <input id="bdOpenTime" type="time" value="${escapeHtml(p.openTime)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Jam Tutup (Layar Standby)</label>
                    <input id="bdCloseTime" type="time" value="${escapeHtml(p.closeTime)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Bahasa Kiosk</label>
                    <select id="bdLang" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold">
                      <option value="id" ${p.lang === "id" ? "selected" : ""}>Indonesia</option>
                      <option value="en" ${p.lang === "en" ? "selected" : ""}>English</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Volume Audio (<span id="bdVolVal">${p.volume}</span>%)</label>
                    <input id="bdVolume" type="range" min="0" max="100" value="${p.volume}" class="w-full mt-2 accent-indigo-600" />
                  </div>
                </div>
              </div>`;
          } else if (selectedBoothTab === "price") {
            bodyHtml = `
              <div class="space-y-4">
                <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 korean-pill-mint flex items-center justify-between gap-3">
                  <div>
                    <div class="text-xs font-extrabold">Mode Event Gratis (Bypass Pembayaran)</div>
                    <div class="text-[11px] opacity-80">Cocok untuk acara Wedding, Corporate, atau Promo Grand Opening</div>
                  </div>
                  <button type="button" id="bdFreeSwitch" class="sp-switch ${p.freeEvent ? "is-on" : ""}" aria-label="Toggle Free Event"></button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Override Harga Cabang (Rp — Kosongkan = Ikut Global)</label>
                    <input id="bdPriceOverride" type="number" value="${escapeHtml(p.priceOverride)}" placeholder="Ikuti Harga Global (${state.payment.basePrice})" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Nama Merchant QRIS Booth</label>
                    <input id="bdQrisMerchant" type="text" value="${escapeHtml(p.qrisMerchant)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold" />
                  </div>
                </div>
              </div>`;
          } else if (selectedBoothTab === "theme") {
            bodyHtml = `
              <div class="space-y-4">
                <div>
                  <label class="text-xs font-bold text-zinc-600 block mb-2">Tema Layar Depan &amp; Sesi ${escapeHtml(p.code)} (Cloud Realtime)</label>
                  <div class="grid grid-cols-3 gap-2.5">
                    ${[
                      { id: "cobalt", name: "Cobalt", desc: "Default Indie Zine" },
                      { id: "korean", name: "Korean Pastel", desc: "Ungu Pastel Solid" },
                      { id: "chrome", name: "Dark Chrome", desc: "Obsidian Neon" }
                    ].map(t => `
                      <button type="button" data-bd-theme="${t.id}" class="p-3.5 rounded-2xl border text-left transition active:scale-95 ${
                        curTheme === t.id ? "btn-primary border-transparent" : "bg-white border-zinc-200 hover:border-indigo-300"
                      }">
                        <div class="text-xs font-extrabold">${t.name}</div>
                        <div class="text-[10.5px] opacity-80 mt-0.5">${t.desc}</div>
                      </button>
                    `).join("")}
                  </div>
                </div>
                <div>
                  <label class="text-xs font-bold text-zinc-600 block mb-1">Filter Kategori Template untuk Booth Ini</label>
                  <select id="bdFrameCat" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold">
                    <option value="ALL" ${p.frameCat === "ALL" ? "selected" : ""}>Tampilkan Semua Kategori (68+ Frame)</option>
                    <option value="Y2K" ${p.frameCat === "Y2K" ? "selected" : ""}>Khusus Y2K &amp; Trendy</option>
                    <option value="Minimalist" ${p.frameCat === "Minimalist" ? "selected" : ""}>Khusus Minimalist &amp; Korean</option>
                    <option value="Event" ${p.frameCat === "Event" ? "selected" : ""}>Khusus Wedding &amp; Event</option>
                  </select>
                </div>
              </div>`;
          } else if (selectedBoothTab === "camera") {
            bodyHtml = `
              <div class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Orientasi Kamera</label>
                    <select id="bdCamOrient" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold">
                      <option value="landscape" ${p.camOrient === "landscape" ? "selected" : ""}>Landscape (16:9 Standar Booth)</option>
                      <option value="portrait" ${p.camOrient === "portrait" ? "selected" : ""}>Portrait (9:16 Vertikal)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Zoom Digital (<span id="bdZoomVal">${p.camZoom}</span>×)</label>
                    <input id="bdCamZoom" type="range" min="1" max="2" step="0.1" value="${p.camZoom}" class="w-full mt-2 accent-indigo-600" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div class="p-3.5 rounded-2xl bg-zinc-50/90 border border-zinc-200/80 flex items-center justify-between">
                    <span class="text-xs font-extrabold">Mirror Preview Kamera</span>
                    <button type="button" id="bdCamMirror" class="sp-switch ${p.camMirror ? "is-on" : ""}"></button>
                  </div>
                  <div class="p-3.5 rounded-2xl bg-zinc-50/90 border border-zinc-200/80 flex items-center justify-between">
                    <span class="text-xs font-extrabold">Screen Flash Ringlight</span>
                    <button type="button" id="bdScreenFlash" class="sp-switch ${p.screenFlash ? "is-on" : ""}"></button>
                  </div>
                </div>
              </div>`;
          } else {
            const curMode = st.printerMode || p.printerMode || "browser";
            const curPaper = st.paperSize || p.paperSize || "4R";
            const curPrName = st.printerName || p.printerName || "Printer Default OS";
            const curBridge = st.bridgeUrl || p.bridgeUrl || "http://localhost:9100/print";
            bodyHtml = `
              <div class="space-y-4">
                <div class="p-4 rounded-2xl bg-zinc-50/90 border border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div class="text-xs font-extrabold">Stok Kertas ${escapeHtml(p.code)}: <span class="${paperVal <= 10 ? "text-amber-600" : "text-emerald-600"}">${paperVal} lembar</span></div>
                    <div class="text-[11px] text-zinc-500">Alert otomatis jika stok ≤ 10 lembar</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" id="btnBdAddPaper50" class="btn-primary px-4 py-2 rounded-full text-xs font-extrabold">+50 Lbr</button>
                    <button type="button" id="btnBdTestPrint" class="btn-glass px-4 py-2 rounded-full text-xs font-extrabold">Test Print</button>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Mode Printer</label>
                    <select id="bdPrinterMode" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold">
                      <option value="browser" ${curMode === "browser" ? "selected" : ""}>Driver OS (Browser / --kiosk-printing)</option>
                      <option value="bridge" ${curMode === "bridge" ? "selected" : ""}>Local Print Bridge (Silent Server)</option>
                      <option value="simulate" ${curMode === "simulate" ? "selected" : ""}>Simulasi Saja (Tanpa Cetak Fisik)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Ukuran Kertas</label>
                    <select id="bdPaperSize" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold">
                      <option value="4R" ${curPaper === "4R" ? "selected" : ""}>4R (4×6 inch — Standar Studio)</option>
                      <option value="2R" ${curPaper === "2R" ? "selected" : ""}>2R (2×6 inch — Photostrip)</option>
                      <option value="A6" ${curPaper === "A6" ? "selected" : ""}>A6 (105×148 mm)</option>
                    </select>
                  </div>
                </div>

                <div id="bdKioskPrintHint" class="${curMode === "browser" ? "" : "hidden"} p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 text-[11px] text-emerald-900">
                  <strong>Mode Driver OS aktif:</strong> Buka Chrome Booth dengan <code class="font-mono font-bold">--kiosk --kiosk-printing</code> dan jadikan printer booth sebagai <em>Default Printer</em> Windows agar cetak berjalan otomatis tanpa pop-up.
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Nama Printer di Windows / OS</label>
                    <input id="bdPrinterName" type="text" value="${escapeHtml(curPrName)}" placeholder="Misal: Canon SELPHY CP1500" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-bold" />
                  </div>
                  <div id="bdBridgeUrlWrap" class="${curMode === "bridge" ? "" : "opacity-60"}">
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Bridge URL (Khusus Mode Bridge)</label>
                    <input id="bdBridgeUrl" type="url" value="${escapeHtml(curBridge)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Margin X (mm)</label>
                    <input id="bdMarginX" type="number" value="${p.marginX}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                  <div>
                    <label class="text-xs font-bold text-zinc-600 block mb-1">Margin Y (mm)</label>
                    <input id="bdMarginY" type="number" value="${p.marginY}" class="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-zinc-200 text-xs font-mono font-bold" />
                  </div>
                </div>
              </div>`;
          }

          const footerHtml = `
            <div class="pt-4 mt-5 border-t border-zinc-200/70 flex justify-end">
              <button type="button" id="btnBdSaveConfig" class="btn-primary px-6 py-2.5 rounded-full text-xs font-extrabold">Simpan Konfigurasi ${escapeHtml(p.code)}</button>
            </div>`;

          pane.innerHTML = headerHtml + bodyHtml + footerHtml;

          const btnLock = document.getElementById("btnBdToggleLock");
          if (btnLock && typeof window.__snaperaWriteBoothState === "function") {
            btnLock.addEventListener("click", () => {
              window.__snaperaWriteBoothState(selectedBoothId, { locked: !st.locked });
              setTimeout(renderBoothDetail, 120);
            });
          }
          const vol = document.getElementById("bdVolume");
          if (vol) vol.addEventListener("input", () => { const v = document.getElementById("bdVolVal"); if (v) v.textContent = vol.value; });
          const zm = document.getElementById("bdCamZoom");
          if (zm) zm.addEventListener("input", () => { const v = document.getElementById("bdZoomVal"); if (v) v.textContent = zm.value; });
          ["bdMaintSwitch", "bdFreeSwitch", "bdCamMirror", "bdScreenFlash"].forEach((sid) => {
            const sw = document.getElementById(sid);
            if (sw) sw.addEventListener("click", () => sw.classList.toggle("is-on"));
          });
          pane.querySelectorAll("[data-bd-theme]").forEach((tbtn) => {
            tbtn.addEventListener("click", () => {
              const nextTheme = tbtn.dataset.bdTheme;
              if (typeof window.__snaperaWriteBoothState === "function") {
                window.__snaperaWriteBoothState(selectedBoothId, { welcomeTheme: nextTheme });
              }
              showToast(`Tema ${p.code} diubah ke ${nextTheme.toUpperCase()}`, "success");
              setTimeout(renderBoothDetail, 120);
            });
          });
          const btnAdd50 = document.getElementById("btnBdAddPaper50");
          if (btnAdd50 && typeof window.__snaperaWriteBoothState === "function") {
            btnAdd50.addEventListener("click", () => {
              window.__snaperaWriteBoothState(selectedBoothId, { paperStock: paperVal + 50 });
              showToast(`Stok kertas ${p.code} ditambah +50 lbr!`, "success");
              setTimeout(renderBoothDetail, 120);
            });
          }
          const selPrMode = document.getElementById("bdPrinterMode");
          if (selPrMode) {
            selPrMode.addEventListener("change", () => {
              const m = selPrMode.value;
              document.getElementById("bdKioskPrintHint")?.classList.toggle("hidden", m !== "browser");
              document.getElementById("bdBridgeUrlWrap")?.classList.toggle("opacity-60", m !== "bridge");
            });
          }
          const btnTestPr = document.getElementById("btnBdTestPrint");
          if (btnTestPr) {
            btnTestPr.addEventListener("click", async () => {
              if (typeof window.__snaperaDispatchRealPrinterJob === "function") {
                showToast(`Mengirim Test Print ke ${p.code} (${p.label})...`, "info");
                await window.__snaperaDispatchRealPrinterJob({ forceReal: true, copies: 1 });
              } else {
                showToast(`Perintah Test Print dikirim ke ${p.code} (${p.label})`, "info");
              }
            });
          }
          const btnSaveBd = document.getElementById("btnBdSaveConfig");
          if (btnSaveBd) {
            btnSaveBd.addEventListener("click", () => {
              if (selectedBoothTab === "ops") {
                p.label = (document.getElementById("bdLabel")?.value || p.label).trim() || p.label;
                p.maintenance = !!document.getElementById("bdMaintSwitch")?.classList.contains("is-on");
                p.maintenanceMsg = document.getElementById("bdMaintMsg")?.value || p.maintenanceMsg;
                p.openTime = document.getElementById("bdOpenTime")?.value || p.openTime;
                p.closeTime = document.getElementById("bdCloseTime")?.value || p.closeTime;
                p.lang = document.getElementById("bdLang")?.value || p.lang;
                p.volume = Number(document.getElementById("bdVolume")?.value || p.volume);
              } else if (selectedBoothTab === "price") {
                p.freeEvent = !!document.getElementById("bdFreeSwitch")?.classList.contains("is-on");
                p.priceOverride = document.getElementById("bdPriceOverride")?.value || "";
                p.qrisMerchant = document.getElementById("bdQrisMerchant")?.value || p.qrisMerchant;
              } else if (selectedBoothTab === "theme") {
                p.frameCat = document.getElementById("bdFrameCat")?.value || "ALL";
              } else if (selectedBoothTab === "camera") {
                p.camOrient = document.getElementById("bdCamOrient")?.value || "landscape";
                p.camZoom = Number(document.getElementById("bdCamZoom")?.value || 1);
                p.camMirror = !!document.getElementById("bdCamMirror")?.classList.contains("is-on");
                p.screenFlash = !!document.getElementById("bdScreenFlash")?.classList.contains("is-on");
              } else {
                const nextMode = document.getElementById("bdPrinterMode")?.value || "browser";
                const nextPaper = document.getElementById("bdPaperSize")?.value || "4R";
                const nextPrName = (document.getElementById("bdPrinterName")?.value || "").trim() || "Printer Default OS";
                const rawUrl = (document.getElementById("bdBridgeUrl")?.value || "").trim();
                if (nextMode === "bridge" && rawUrl && typeof isSafeBridgeUrl === "function" && !isSafeBridgeUrl(rawUrl)) {
                  showToast("Bridge URL harus menggunakan localhost (http://localhost:...) atau HTTPS yang valid.", "error");
                  return;
                }
                p.printerMode = nextMode;
                p.paperSize = nextPaper;
                p.printerName = nextPrName;
                p.bridgeUrl = rawUrl || p.bridgeUrl;
                p.marginX = Number(document.getElementById("bdMarginX")?.value || 0);
                p.marginY = Number(document.getElementById("bdMarginY")?.value || 0);
                if (typeof window.__snaperaWriteBoothState === "function") {
                  window.__snaperaWriteBoothState(selectedBoothId, {
                    printerMode: nextMode,
                    paperSize: nextPaper,
                    printerName: nextPrName,
                    bridgeUrl: p.bridgeUrl
                  });
                }
              }
              saveProfiles();
              if (typeof window.__snaperaSyncBoothBadgesV3 === "function") {
                window.__snaperaSyncBoothBadgesV3(window.__snaperaBoothStatesRef || {});
              }
              showToast(`Konfigurasi ${p.code} (${p.label}) berhasil disimpan!`, "success");
              renderBoothDetail();
            });
          }
          if (window.lucide) lucide.createIcons();
        };
        window.__snaperaRenderBoothDetail = renderBoothDetail;

        document.querySelectorAll("#boothDetailTabStrip .ws-tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedBoothTab = btn.dataset.boothTab;
            renderBoothDetail();
          });
        });

        const btnReloadBooth = document.getElementById("btnBoothRemoteReload");
        if (btnReloadBooth) {
          btnReloadBooth.addEventListener("click", () => {
            const p = boothProfiles[selectedBoothId] || DEFAULT_PROFILES[selectedBoothId];
            showToast(`Sinyal Remote Reload dikirim ke ${p.code} (${p.label})`, "info");
          });
        }

        const presetSel = document.getElementById("sdTimerPreset");
        if (presetSel) {
          presetSel.addEventListener("change", () => {
            const cdEl = document.getElementById("sdInitialCountdown");
            if (!cdEl) return;
            cdEl.value = presetSel.value === "fast" ? 3 : presetSel.value === "relaxed" ? 7 : 5;
          });
        }
        try {
          const savedV3 = JSON.parse(localStorage.getItem(V3_SETTINGS_KEY) || "null");
          if (savedV3) {
            if (savedV3.footerDefault && document.getElementById("sdFooterDefault")) document.getElementById("sdFooterDefault").value = savedV3.footerDefault;
            if (savedV3.exportQuality && document.getElementById("sdExportQuality")) document.getElementById("sdExportQuality").value = savedV3.exportQuality;
            if (savedV3.galleryRetention && document.getElementById("sdGalleryRetention")) document.getElementById("sdGalleryRetention").value = savedV3.galleryRetention;
            if (typeof savedV3.qrDownload === "boolean" && document.getElementById("sdQrDownloadEnabled")) document.getElementById("sdQrDownloadEnabled").checked = savedV3.qrDownload;
            if (savedV3.maxCopies && document.getElementById("sdMaxCopies")) document.getElementById("sdMaxCopies").value = savedV3.maxCopies;
            if (savedV3.autoLockIdle && document.getElementById("sdAutoLockIdle")) document.getElementById("sdAutoLockIdle").value = savedV3.autoLockIdle;
            if (savedV3.maxLoginAttempts && document.getElementById("sdMaxLoginAttempts")) document.getElementById("sdMaxLoginAttempts").value = savedV3.maxLoginAttempts;
          }
        } catch (_) {}

        // Admin Idle Auto-Lock Watchdog (respects sdAutoLockIdle)
        let lastAdminActivity = Date.now();
        const bumpAdminActivity = () => { lastAdminActivity = Date.now(); };
        ["click", "keydown", "touchstart", "pointerdown"].forEach((ev) => {
          window.addEventListener(ev, bumpAdminActivity, { passive: true });
        });
        setInterval(() => {
          const adminWrap = document.getElementById("adminAppWrapper");
          if (!adminWrap || adminWrap.classList.contains("hidden")) {
            lastAdminActivity = Date.now();
            return;
          }
          let idleMins = 15;
          try {
            const cfg = JSON.parse(localStorage.getItem(V3_SETTINGS_KEY) || "null");
            if (cfg && Number(cfg.autoLockIdle) >= 5) idleMins = Number(cfg.autoLockIdle);
          } catch (_) {}
          if (Date.now() - lastAdminActivity > idleMins * 60 * 1000) {
            lastAdminActivity = Date.now();
            showToast(`Admin idle ${idleMins} menit — kembali ke layar depan otomatis.`, "info");
            const backBtn = document.getElementById("btnAdminLogout");
            if (backBtn) backBtn.click();
          }
        }, 30000);

        const saveBtn = document.getElementById("btnSaveSettingDevice");
        if (saveBtn) {
          saveBtn.addEventListener("click", () => {
            const v3Payload = {
              footerDefault: document.getElementById("sdFooterDefault")?.value || "snapera • capture your vibe",
              exportQuality: document.getElementById("sdExportQuality")?.value || "ultra",
              galleryRetention: document.getElementById("sdGalleryRetention")?.value || "30",
              qrDownload: !!document.getElementById("sdQrDownloadEnabled")?.checked,
              maxCopies: Number(document.getElementById("sdMaxCopies")?.value || 4),
              autoLockIdle: Math.max(5, Math.min(120, Number(document.getElementById("sdAutoLockIdle")?.value || 15))),
              maxLoginAttempts: Math.max(3, Math.min(10, Number(document.getElementById("sdMaxLoginAttempts")?.value || 5)))
            };
            try { localStorage.setItem(V3_SETTINGS_KEY, JSON.stringify(v3Payload)); } catch (_) {}
            const newPinEl = document.getElementById("sdNewAdminPin");
            if (newPinEl && newPinEl.value.trim().length >= 6 && typeof snaperaHashCredential === "function") {
              try {
                localStorage.setItem("snapera_custom_admin_pin_hash_v1", snaperaHashCredential("admin_pin", newPinEl.value.trim()));
                newPinEl.value = "";
                showToast("PIN Admin baru berhasil dienkripsi & diperbarui!", "success");
              } catch (_) {}
            }
          });
        }

        window.__snaperaRenderTopTemplates();
        window.__snaperaSyncBoothBadgesV3(window.__snaperaBoothStatesRef || {});
      })();

    }

    window.addEventListener("DOMContentLoaded", bootApp);

  