(function () {
  const GALLERY_ITEMS = [
    {
      src: './assets/images/gallery-exider-present.jpg',
      badge: { en: 'Industrial Visit', id: 'Kunjungan Industri' },
      title: {
        en: 'Project Demo at Logosi Institute',
        id: 'Demonstrasi Project di Logosi Institute',
      },
      desc: {
        en: 'Demonstrating Edge AI and robotics projects to vocational school students during an industrial visit at Logosi Institute.',
        id: 'Demonstrasi project AI dan robotika kepada siswa-siswi kunjungan industri di Logosi Institute.',
      },
    },
    {
      src: './assets/images/gallery-python-ai.jpg',
      badge: { en: 'AI & Robotics', id: 'AI & Robotika' },
      title: {
        en: 'AI & Robotics Integration for SMK Students',
        id: 'Kombinasi AI & Robotika untuk Siswa SMK',
      },
      desc: {
        en: 'Explaining how artificial intelligence and robotics work together to SMK students during an industrial visit.',
        id: 'Menjelaskan kombinasi kecerdasan buatan (AI) dan robotika kepada siswa SMK dalam kunjungan industri.',
      },
    },
    {
      src: './assets/images/gallery-robot-hand.jpg',
      badge: { en: 'Robotics Demo', id: 'Demo Robotika' },
      title: {
        en: 'Robotic Hand Project Demonstration',
        id: 'Demonstrasi Project Tangan Robot',
      },
      desc: {
        en: 'Live demonstration of the 3D-printed robotic hand and sensor-driven automation project.',
        id: 'Demonstrasi langsung project tangan robotik 3D-printed beserta sistem kendali sensornya.',
      },
    },
    {
      src: './assets/images/gallery-logosi-talk.jpg',
      badge: { en: 'Class & Expo', id: 'Class & Expo' },
      title: {
        en: 'Robotics Class & Expo at Lippo Plaza Kupang',
        id: 'Class & Expo Robotika di Lippo Plaza Kupang',
      },
      desc: {
        en: 'Delivering robotics material and hands-on simple robot practice during Class & Expo at Lippo Plaza Kupang.',
        id: 'Class & Expo di Lippo Plaza Kupang, memberikan materi robotika serta praktik merakit robot sederhana.',
      },
    },
    {
      src: './assets/images/gallery-student-mentoring.jpg',
      badge: { en: 'Industrial Visit', id: 'Kunjungan Industri' },
      title: {
        en: 'Showcasing Class Projects to SMK Students',
        id: 'Presentasi Project Kelas untuk Siswa SMK',
      },
      desc: {
        en: 'Introducing and explaining robotics class projects to vocational high school students during an industrial visit.',
        id: 'Menjelaskan berbagai project kelas robotika kepada siswa-siswi SMK dalam kegiatan kunjungan industri.',
      },
    },
    {
      src: './assets/images/gallery-abmix-lab.jpg',
      badge: { en: 'Final Project', id: 'Tugas Akhir' },
      title: {
        en: 'AB Mix Hydroponic IoT (Final Project)',
        id: 'Sistem Kontrol AB Mix IoT (Tugas Akhir)',
      },
      desc: {
        en: 'My final-year diploma project at Politeknik Negeri Kupang for automated hydroponic AB Mix nutrient control.',
        id: 'Menjadi tugas akhir saya dalam menyelesaikan pendidikan DIII Teknik Komputer dan Jaringan di Politeknik Negeri Kupang.',
      },
    },
    {
      src: './assets/images/gallery-ai-workshop.jpg',
      badge: { en: 'Industrial Visit', id: 'Kunjungan Industri' },
      title: {
        en: 'Industrial Visit AI & Code Session',
        id: 'Sesi AI & Coding Kunjungan Industri',
      },
      desc: {
        en: 'Walking vocational students through applied AI and Python code during an industrial visit session.',
        id: 'Sesi penjelasan kode AI dan sistem cerdas kepada peserta dalam kegiatan kunjungan industri.',
      },
    },
    {
      src: './assets/images/gallery-speaker-smkn3.jpg',
      badge: { en: 'Speaker · SMKN 3', id: 'Pemateri · SMKN 3' },
      title: {
        en: 'The Connected System — SMKN 3 Kota Kupang',
        id: 'Pemateri IoT & Robotik — SMKN 3 Kota Kupang',
      },
      desc: {
        en: 'Speaker at SMK Negeri 3 Kota Kupang (Logosi Institute, Oct 2026) on integrating hardware, networking, and software for IoT & Robotics.',
        id: 'Pemateri di SMK Negeri 3 Kota Kupang (Logosi Institute, Okt 2026) bertema Integrasi Hardware, Jaringan, dan Software untuk IoT & Robotik.',
      },
    },
    {
      src: './assets/images/gallery-speaker-canossa.jpg',
      badge: { en: 'Speaker · Canossa', id: 'Pemateri · Canossa' },
      title: {
        en: 'Robotics & Arduino Training for Teachers — SD Katolik Canossa',
        id: 'Pemateri Pelatihan Robotik & Arduino — SD Katolik Canossa',
      },
      desc: {
        en: 'Trainer for elementary school teachers (Logosi Institute × SD Katolik Canossa, Nov 2026) on Microcontrollers & Arduino programming.',
        id: 'Pemateri pelatihan guru SD (Logosi Institute × SD Katolik Canossa, Nov 2026) bertema Introduction to Robotics & IoT serta pemrograman Arduino.',
      },
    },
  ];

  const I18N = {
    en: {
      navGallery: 'Gallery',
      heroDownloadCv: 'Download CV (PDF)',
      cvKicker: 'BIODATA & CURRICULUM VITAE',
      cvRole: 'R&D Engineer • Robotics, IoT & AI Trainer (Ekskul, Project Mentoring & Private Classes)',
      cvAddress: 'Purang, Golo Lambo, Satar Mese, Manggarai • Based in Kupang, NTT',
      cvDownloadBtn: 'Download CV (PDF)',
      cvEduTitle: 'Education',
      cvEduDegree: 'DIII Computer & Network Engineering',
      cvEduOrg: 'Politeknik Negeri Kupang • GPA: 3.29',
      cvEduFocus: 'Focus: Information Systems Development, Networking & IoT',
      cvExpTitle: 'Work & Teaching Experience',
      cvExp1Role: 'R&D Engineer & Robotics/AI Trainer',
      cvExp1Org: 'Kupang, NTT • Hardware, Edge AI, Web & Training',
      cvExp1Bullets: [
        'Designing IoT & robotics prototypes, Edge AI vision systems, and Docker/Laravel/React web platforms.',
        'Teaching Robotics & AI across school extracurriculars (ekskul), student project mentoring, and private classes.',
        'Mentored an international research project with a Master’s (S2) student from London, developing a Smart Trash Bin AI smart device within 1 month.',
      ],
      cvExp2Role: 'Research Assistant (Asisten Peneliti)',
      cvExp2Org: 'Lab Embedded Politeknik Negeri Kupang',
      cvExp2Bullets: [
        'Developed smart IoT Solar Hybrid devices for dryland agriculture, conducted progress evaluations, and presented at exhibitions.',
      ],
      cvExp3Role: 'Research Assistant (Asisten Peneliti)',
      cvExp3Org: 'Lab Embedded Politeknik Negeri Kupang',
      cvExp3Bullets: [
        'Programmed IoT-based AB Mix nutrient mixing control & monitoring website; presented project results to the Special Staff of the Minister of Agriculture.',
      ],
      cvExp4Role: 'Restaurant Owner Assistant',
      cvExp4Org: 'Rumah Makan Mas Tomas',
      cvExp4Bullets: [
        'Analyzed customer demand & raw material stock, supervised staff performance, and managed daily/monthly finances.',
      ],
      cvCertTitle: 'Certifications & Achievements',
      cvCerts: [
        '2nd Place — Polbangtan Bogor Technology Exhibition (2025)',
        'Junior Network Administrator Basic Certification (2025)',
        'Web Developer Training (2023)',
      ],
      cvOrgTitle: 'Organizations & Languages',
      cvOrgs: [
        'General Treasurer — HMJ Electrical Engineering (2023)',
        'Member — KMPK Kupang (2024)',
        'Indonesian (Fluent) • English (Intermediate / Advanced)',
      ],
      cvSkillTitle: 'Core Capabilities',
      cvSkills: [
        'Robotics & MCU (ESP32, Arduino, RPi)',
        'Edge AI (YOLO, TensorRT, ONNX)',
        'IoT & Real-Time Monitoring',
        'Web & Android (Laravel, React, Vue)',
        'Docker, Firebase & 3D CAD',
        'Data Analysis & UI/UX Design',
        'Public Speaking & Technical Training',
      ],
      galleryIndex: '05 · GALLERY',
      galleryTitle: 'Documentation & Training Gallery',
      gallerySubtitle:
        'Editorial showcase of R&D hardware prototyping, IoT research, AI & robotics workshops, school extracurriculars, and public tech talks.',
      spreadHeading: 'Working Experiences & Live Demos',
      spreadSub: 'Hands-on robotics, Edge AI deployment, and technical coaching in Kupang, NTT.',
    },
    id: {
      navGallery: 'Galeri',
      heroDownloadCv: 'Unduh CV (PDF)',
      cvKicker: 'BIODATA & CURRICULUM VITAE',
      cvRole: 'R&D Engineer • Trainer Robotika, IoT & AI (Ekskul, Bimbingan Project & Kelas Privat)',
      cvAddress: 'Purang, Desa Golo Lambo, Kec. Satar Mese, Kab. Manggarai • Domisili Kupang, NTT',
      cvDownloadBtn: 'Unduh CV (PDF)',
      cvEduTitle: 'Pendidikan',
      cvEduDegree: 'DIII Teknik Komputer dan Jaringan',
      cvEduOrg: 'Politeknik Negeri Kupang • IPK: 3.29',
      cvEduFocus: 'Konsentrasi: Pengembangan Sistem Informasi, Jaringan & IoT',
      cvExpTitle: 'Pengalaman Kerja & Mengajar',
      cvExp1Role: 'R&D Engineer & Trainer Robotika / AI',
      cvExp1Org: 'Kupang, NTT • Hardware, Edge AI, Web & Pelatihan',
      cvExp1Bullets: [
        'Merancang prototipe IoT & robotika, sistem Edge AI, serta platform web berbasis Laravel, React, dan Docker.',
        'Mengajar Robotika & AI mulai dari ekstrakurikuler (ekskul) sekolah, bimbingan project, hingga kelas privat.',
        'Membimbing project penelitian mahasiswa S2 dari London dalam pengembangan perangkat cerdas Smart Trash Bin AI yang diselesaikan dalam waktu 1 bulan.',
      ],
      cvExp2Role: 'Asisten Peneliti',
      cvExp2Org: 'Lab Embedded Politeknik Negeri Kupang',
      cvExp2Bullets: [
        'Programmer pengembangan perangkat cerdas IoT Solar Hybrid untuk pertanian lahan kering, evaluasi progres, serta presentasi hasil dan pameran.',
      ],
      cvExp3Role: 'Asisten Peneliti',
      cvExp3Org: 'Lab Embedded Politeknik Negeri Kupang',
      cvExp3Bullets: [
        'Programmer perangkat kontrol pencampuran nutrisi AB Mix berbasis IoT & web pemantauan; mempresentasikan hasil project di depan Staf Khusus Menteri Pertanian.',
      ],
      cvExp4Role: 'Asisten Owner Rumah Makan',
      cvExp4Org: 'Rumah Makan Mas Tomas',
      cvExp4Bullets: [
        'Menganalisis kebutuhan konsumen & stok bahan baku, mengawasi kinerja karyawan, dan mengelola pendapatan/pengeluaran harian & bulanan.',
      ],
      cvCertTitle: 'Sertifikasi & Prestasi',
      cvCerts: [
        'Juara 2 Lomba Gelar Teknologi Polbangtan Bogor (2025)',
        'Sertifikasi Junior Network Administrator Dasar (2025)',
        'Pelatihan Web Developer (2023)',
      ],
      cvOrgTitle: 'Organisasi & Bahasa',
      cvOrgs: [
        'Bendahara Umum HMJ Teknik Elektro (2023)',
        'Anggota Organisasi KMPK Kupang (2024)',
        'Bahasa Indonesia (Fasih) • Bahasa Inggris (Menengah/Advanced)',
      ],
      cvSkillTitle: 'Keahlian Utama',
      cvSkills: [
        'Robotika & MCU (ESP32, Arduino, RPi)',
        'Edge AI (YOLO, TensorRT, ONNX)',
        'IoT & Sistem Monitoring Real-Time',
        'Web & Android (Laravel, React, Vue)',
        'Docker, Firebase & 3D CAD',
        'Analisis Data & Desain UI/UX',
        'Public Speaking & Trainer Teknis',
      ],
      galleryIndex: '05 · GALERI',
      galleryTitle: 'Galeri Dokumentasi & Pelatihan',
      gallerySubtitle:
        'Tata letak editorial dokumentasi prototipe R&D, riset IoT, workshop AI & robotika, ekstrakurikuler sekolah, dan presentasi teknis.',
      spreadHeading: 'Pengalaman Lapangan & Demo Langsung',
      spreadSub: 'Praktik robotika, implementasi Edge AI, serta bimbingan teknis di Kupang, NTT.',
    },
  };

  let currentLang = 'en';
  let lightboxIndex = 0;

  function renderCV(lang) {
    const t = I18N[lang] || I18N.en;
    const container = document.getElementById('cv-biodata-container');
    if (!container) return;

    container.innerHTML = `
      <div class="clean-card cv-biodata-card">
        <div class="cv-header">
          <div class="cv-identity">
            <div class="cv-photo-wrap">
              <img src="./assets/images/profile-red.jpg" alt="Jefrianus Tanggur" class="cv-photo" />
            </div>
            <div>
              <span class="section-eyebrow">${t.cvKicker}</span>
              <h3 class="cv-name">Jefrianus Tanggur (Jefry)</h3>
              <p class="cv-role-sub">${t.cvRole}</p>
              <div class="cv-meta-list">
                <span class="cv-meta-item">📍 ${t.cvAddress}</span>
                <span class="cv-meta-item">📞 0822-3383-0754</span>
                <span class="cv-meta-item">✉️ tanggurjefry@gmail.com</span>
              </div>
            </div>
          </div>
          <div class="cv-actions">
            <a href="./assets/CV-Jefrianus-Tanggur.pdf" download="CV-Jefrianus-Tanggur.pdf" class="btn-primary">
              <span>⬇ ${t.cvDownloadBtn}</span>
            </a>
          </div>
        </div>

        <div class="cv-grid">
          <div class="cv-col">
            <div class="cv-box">
              <h4 class="cv-box-title">${t.cvExpTitle}</h4>
              <div class="cv-timeline">
                <div>
                  <div class="cv-item-head">
                    <span class="cv-item-title">${t.cvExp1Role}</span>
                    <span class="cv-item-year">2025 – Now</span>
                  </div>
                  <div class="cv-item-org">${t.cvExp1Org}</div>
                  <ul class="cv-bullets">${t.cvExp1Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
                </div>
                <div>
                  <div class="cv-item-head">
                    <span class="cv-item-title">${t.cvExp2Role}</span>
                    <span class="cv-item-year">2025</span>
                  </div>
                  <div class="cv-item-org">${t.cvExp2Org}</div>
                  <ul class="cv-bullets">${t.cvExp2Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
                </div>
                <div>
                  <div class="cv-item-head">
                    <span class="cv-item-title">${t.cvExp3Role}</span>
                    <span class="cv-item-year">2023</span>
                  </div>
                  <div class="cv-item-org">${t.cvExp3Org}</div>
                  <ul class="cv-bullets">${t.cvExp3Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
                </div>
                <div>
                  <div class="cv-item-head">
                    <span class="cv-item-title">${t.cvExp4Role}</span>
                    <span class="cv-item-year">2018 – 2022</span>
                  </div>
                  <div class="cv-item-org">${t.cvExp4Org}</div>
                  <ul class="cv-bullets">${t.cvExp4Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
                </div>
              </div>
            </div>
          </div>

          <div class="cv-col">
            <div class="cv-box">
              <h4 class="cv-box-title">${t.cvEduTitle}</h4>
              <div class="cv-item-head">
                <span class="cv-item-title">${t.cvEduDegree}</span>
                <span class="cv-item-year">2022 – 2025</span>
              </div>
              <div class="cv-item-org">${t.cvEduOrg}</div>
              <p class="cv-card-note" style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary)">${t.cvEduFocus}</p>
            </div>

            <div class="cv-box">
              <h4 class="cv-box-title">${t.cvCertTitle}</h4>
              <ul class="cv-bullets">${t.cvCerts.map((c) => `<li>${c}</li>`).join('')}</ul>
            </div>

            <div class="cv-box">
              <h4 class="cv-box-title">${t.cvOrgTitle}</h4>
              <ul class="cv-bullets">${t.cvOrgs.map((o) => `<li>${o}</li>`).join('')}</ul>
            </div>

            <div class="cv-box">
              <h4 class="cv-box-title">${t.cvSkillTitle}</h4>
              <div class="cv-pill-list">${t.cvSkills.map((s) => `<span class="cv-pill">${s}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGallery(lang) {
    const t = I18N[lang] || I18N.en;
    const eyebrow = document.getElementById('gallery-eyebrow');
    const title = document.getElementById('gallery-title');
    const sub = document.getElementById('gallery-subtitle');
    const grid = document.getElementById('gallery-grid');

    if (eyebrow) eyebrow.textContent = t.galleryIndex;
    if (title) title.textContent = t.galleryTitle;
    if (sub) sub.textContent = t.gallerySubtitle;
    if (!grid) return;

    const feat = GALLERY_ITEMS[0];
    const numItems = [GALLERY_ITEMS[1], GALLERY_ITEMS[2], GALLERY_ITEMS[3]];
    const spot = GALLERY_ITEMS[4];
    const stackItems = [GALLERY_ITEMS[5], GALLERY_ITEMS[6], GALLERY_ITEMS[7], GALLERY_ITEMS[8]];

    grid.className = 'editorial-gallery reveal-on-scroll is-visible';
    grid.innerHTML = `
      <div class="ed-top-spread">
        <div class="ed-geo-ring" aria-hidden="true"></div>
        <div class="ed-row-top">
          <div style="display:flex;flex-direction:column;justify-content:center;">
            <div class="ed-geo-dots" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <h3 class="ed-spread-title">${t.spreadHeading}</h3>
            <p class="ed-spread-sub">${t.spreadSub}</p>
            <div class="ed-accent-bar" aria-hidden="true"></div>
          </div>
          <article class="ed-featured-card" data-gallery-idx="0" tabindex="0" role="button" aria-label="${feat.title[lang]}">
            <img src="${feat.src}" alt="${feat.title[lang]}" class="ed-featured-thumb" loading="lazy" />
            <div class="ed-featured-body">
              <span class="gallery-badge">${feat.badge[lang]}</span>
              <h4 class="ed-card-title">${feat.title[lang]}</h4>
              <p class="ed-card-desc">${feat.desc[lang]}</p>
            </div>
          </article>
        </div>

        <div class="ed-numbered-grid">
          ${numItems
            .map(
              (item, idx) => `
            <article class="ed-num-card" data-gallery-idx="${idx + 1}" tabindex="0" role="button" aria-label="${item.title[lang]}">
              <div class="ed-num-thumb-wrap">
                <img src="${item.src}" alt="${item.title[lang]}" class="ed-num-thumb" loading="lazy" />
              </div>
              <div class="ed-num-meta">
                <span class="ed-num-idx">${idx + 1}</span>
                <div>
                  <span class="gallery-badge">${item.badge[lang]}</span>
                  <h4 class="ed-card-title">${item.title[lang]}</h4>
                  <p class="ed-card-desc">${item.desc[lang]}</p>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="ed-bottom-spread">
        <article class="ed-circle-spotlight" data-gallery-idx="4" tabindex="0" role="button" aria-label="${spot.title[lang]}">
          <div class="ed-circle-frame">
            <img src="${spot.src}" alt="${spot.title[lang]}" class="ed-circle-img" loading="lazy" />
          </div>
          <div>
            <span class="gallery-badge">${spot.badge[lang]}</span>
            <h4 class="ed-card-title" style="font-size:1.05rem;">${spot.title[lang]}</h4>
            <p class="ed-card-desc">${spot.desc[lang]}</p>
          </div>
        </article>

        <div class="ed-stacked-col">
          ${stackItems
            .map(
              (item, idx) => `
            <article class="ed-num-card" data-gallery-idx="${idx + 5}" tabindex="0" role="button" aria-label="${item.title[lang]}">
              <div class="ed-num-thumb-wrap">
                <img src="${item.src}" alt="${item.title[lang]}" class="ed-num-thumb" loading="lazy" />
              </div>
              <div>
                <span class="gallery-badge">${item.badge[lang]}</span>
                <h4 class="ed-card-title">${item.title[lang]}</h4>
                <p class="ed-card-desc">${item.desc[lang]}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    grid.querySelectorAll('[data-gallery-idx]').forEach((card) => {
      const open = () => openLightbox(Number(card.dataset.galleryIdx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function updateStaticLabels(lang) {
    const t = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-extra-i18n="nav.gallery"]').forEach((el) => {
      el.textContent = t.navGallery;
    });
    const heroBtn = document.getElementById('hero-download-cv-label');
    if (heroBtn) heroBtn.textContent = t.heroDownloadCv;
  }

  function openLightbox(idx) {
    lightboxIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const overlay = document.getElementById('gallery-lightbox');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const desc = document.getElementById('lightbox-desc');
    if (!overlay || !img) return;

    const item = GALLERY_ITEMS[lightboxIndex];
    img.src = item.src;
    img.alt = item.title[currentLang];
    if (title) title.textContent = item.title[currentLang];
    if (desc) desc.textContent = item.desc[currentLang];
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    const overlay = document.getElementById('gallery-lightbox');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function applyExtras(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    updateStaticLabels(currentLang);
    renderCV(currentLang);
    renderGallery(currentLang);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const activeBtn = document.querySelector('.lang-btn.is-active');
    applyExtras(activeBtn ? activeBtn.dataset.lang : 'en');

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyExtras(btn.dataset.lang));
    });

    document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
    document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(lightboxIndex + 1));
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('gallery-lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'gallery-lightbox') closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      const overlay = document.getElementById('gallery-lightbox');
      if (!overlay || !overlay.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
    });
  });
})();
