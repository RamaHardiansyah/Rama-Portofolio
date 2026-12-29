(function () {
  'use strict';

  /**
   * Data fallback inline agar website tetap berjalan normal
   * meskipun dibuka langsung via file:// (tanpa web server) atau fetch lokal diblokir.
   */
  const FALLBACK_PORTFOLIO_DATA = {
    profile: {
      name: 'Rama Hardiansyah',
      brand: 'Rama.dev',
      headline: 'Perakitan Hardware IoT & Pengelolaan Data (Microsoft Excel & Access)',
      typingWords: [
        'Perakitan Hardware IoT',
        'Pengelolaan Data Excel & Access',
        'Teknik Elektronika Industri',
      ],
      location: 'Mundu, Cirebon, Jawa Barat',
      email: 'ramahardiansyah34@gmail.com',
      phone: '083832536208',
      whatsapp: 'https://wa.me/6283832536208',
      linkedin: 'https://www.linkedin.com/in/rama-hardiansyah-39a820448',
      avatar: './assets/images/profile-rama.svg',
      bio: 'Lulusan Teknik Elektronika Industri SMKN 1 Kota Cirebon dengan pengalaman di bidang operasional gerai, logistik & pencatatan gudang, serta Praktik Kerja Lapangan (PKL) sistem persinyalan kereta api. Berfokus pada perakitan hardware IoT dan pengelolaan data terstruktur menggunakan Microsoft Excel serta Microsoft Access.',
    },
    experiences: [
      {
        id: 'exp-biru',
        company: 'PT Biru Semesta Abadi',
        role: 'Staf Operasional Gerai',
        category: 'operasional',
        categoryLabel: 'Operasional & Gerai',
        location: 'Cirebon',
        period: 'Jan 2022 – Jun 2022',
        website: 'https://airminumbiru.com/',
        responsibilities: [
          'Pelayanan & Kasir: Melayani transaksi pembayaran harian pelanggan secara cepat dan ramah, serta mengelola pembukuan kasir dengan akurat.',
          'Operasional Gerai & Kebersihan: Memastikan seluruh peralatan operasional berfungsi baik dan menjaga kebersihan serta kerapian area gerai sesuai standar operasional prosedur (SOP).',
          'Pengelolaan Stok Barang: Melakukan stock opname dan pencatatan keluar-masuk persediaan gerai secara rutin untuk mencegah terjadinya selisih atau kekurangan stok.',
          'Pelaporan & Administrasi: Menyusun rekapitulasi laporan penjualan dan operasional gerai harian untuk dilaporkan kepada pihak manajemen.',
        ],
      },
      {
        id: 'exp-sulung',
        company: 'CV Sulung Bungsu',
        role: 'Staf Operasional, Logistik & Penjualan',
        category: 'operasional',
        categoryLabel: 'Logistik & Penjualan',
        location: 'Cirebon',
        period: 'Dec 2020 – Dec 2021',
        website: '',
        responsibilities: [
          'Pencatatan & Gudang: Mengelola pencatatan alur keluar-masuk barang (gula merah, batu, dan pasir) secara rutin guna memastikan kesesuaian data stok gudang.',
          'Pengiriman & Logistik: Membantu proses pemuatan (loading), pengawalan, hingga pendistribusian barang ke lokasi pelanggan/toko secara aman dan tepat waktu.',
          'Penjualan (Sales): Melakukan penawaran produk serta membangun hubungan baik dengan pelanggan dan toko mitra untuk meningkatkan volume penjualan harian.',
          'Administrasi Transaksi: Memeriksa kesesuaian surat jalan, nota penjualan, dan rekapitulasi pengiriman harian sebelum dilaporkan ke manajemen.',
        ],
      },
      {
        id: 'exp-kai',
        company: 'PT Kereta Api Indonesia (Persero)',
        role: 'Siswa PKL',
        category: 'elektronika',
        categoryLabel: 'Elektronika & PKL',
        location: 'Cirebon, Indonesia',
        period: 'Jan 2019 – Jun 2019',
        website: 'https://www.kai.id/',
        responsibilities: [
          'Pemeriksaan & Pengujian Sinyal: Membantu tim teknis melakukan inspeksi rutin dan pengujian fungsi sistem persinyalan kereta api (sinyal elektrik/mekanik, perlintasan, dan wesel).',
          'Pemeliharaan & Troubleshooting: Berpartisipasi dalam pemeliharaan berkala serta melacak sumber gangguan atau kerusakan pada perangkat persinyalan dan jaringan kabel kontrol.',
          'Penggunaan Alat Ukur: Menggunakan multitester dan alat ukur teknis untuk mengecek tegangan, arus, serta kontinuitas jalur kelistrikan persinyalan di lapangan.',
          'Standar Keselamatan (K3): Menerapkan prosedur Keselamatan dan Kesehatan Kerja (K3) serta regulasi keselamatan perkeretaapian selama bertugas di area jalur kereta api.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-smkn1',
        institution: 'SMKN 1 Kota Cirebon',
        level: 'Sekolah Menengah Kejuruan (SMK)',
        major: 'Teknik Elektronika Industri',
        location: 'Cirebon, Indonesia',
        period: 'Jul 2017 – Jun 2020',
        highlights: [
          'Mempelajari sistem kontrol industri, pemeliharaan peralatan elektronika, dan dasar-dasar otomasi kelistrikan.',
          'Memiliki keterampilan teknis dalam perakitan rangkaian elektronik, penggunaan alat ukur industri, serta troubleshooting perangkat.',
          'Berhasil menyelesaikan Praktik Kerja Lapangan (PKL) dengan predikat baik.',
        ],
      },
    ],
    skills: [
      {
        id: 'skill-iot',
        title: 'Internet of Things (IoT)',
        category: 'hardware',
        categoryLabel: 'Hardware & IoT',
        icon: 'cpu',
        items: ['Perakitan Sistem IoT', 'Sensor & Aktuator', 'Mikrokontroler'],
      },
      {
        id: 'skill-excel',
        title: 'Microsoft Excel',
        category: 'data',
        categoryLabel: 'Pengelolaan Data',
        icon: 'table-2',
        items: [
          'VLOOKUP / XLOOKUP',
          'Fungsi Logika (IF, COUNTIF, SUMIF)',
          'Pivot Table',
          'Manajemen Data & Laporan',
        ],
      },
      {
        id: 'skill-access',
        title: 'Microsoft Access',
        category: 'data',
        categoryLabel: 'Pengelolaan Data',
        icon: 'database',
        items: [
          'Database Management',
          'Table Relationships',
          'SQL / Visual Querying',
          'Form & Report Design',
          'Data Validation & Entry',
        ],
      },
    ],
    projects: [
      {
        id: 'proj-biru',
        title: 'Operasional Gerai — PT Biru Semesta Abadi',
        category: 'operasional',
        categoryLabel: 'Operasional & Gerai',
        period: 'Jan 2022 – Jun 2022',
        location: 'Cirebon',
        image: './assets/images/card-operasional.svg',
        link: 'https://airminumbiru.com/',
        summary:
          'Pengelolaan transaksi kasir harian, pemeliharaan peralatan sesuai SOP, stock opname persediaan, dan laporan operasional gerai.',
        tags: ['Kasir & Pembukuan', 'SOP Gerai', 'Stock Opname', 'Laporan Harian'],
        details: [
          'Melayani transaksi pembayaran harian pelanggan secara cepat dan ramah, serta mengelola pembukuan kasir dengan akurat.',
          'Memastikan seluruh peralatan operasional berfungsi baik dan menjaga kebersihan serta kerapian area gerai sesuai SOP.',
          'Melakukan stock opname dan pencatatan keluar-masuk persediaan gerai secara rutin.',
          'Menyusun rekapitulasi laporan penjualan dan operasional gerai harian untuk manajemen.',
        ],
      },
      {
        id: 'proj-sulung',
        title: 'Logistik & Gudang — CV Sulung Bungsu',
        category: 'operasional',
        categoryLabel: 'Logistik & Penjualan',
        period: 'Dec 2020 – Dec 2021',
        location: 'Cirebon',
        image: './assets/images/card-logistik.svg',
        link: '',
        summary:
          'Pencatatan stok gudang (gula merah, batu, pasir), pengiriman logistik, penjualan ke pelanggan/toko mitra, dan administrasi surat jalan.',
        tags: ['Pencatatan Gudang', 'Logistik', 'Penjualan', 'Surat Jalan & Nota'],
        details: [
          'Mengelola pencatatan alur keluar-masuk barang (gula merah, batu, dan pasir) secara rutin guna memastikan kesesuaian data stok gudang.',
          'Membantu proses pemuatan (loading), pengawalan, hingga pendistribusian barang ke lokasi pelanggan/toko secara aman dan tepat waktu.',
          'Melakukan penawaran produk serta membangun hubungan baik dengan pelanggan dan toko mitra.',
          'Memeriksa kesesuaian surat jalan, nota penjualan, dan rekapitulasi pengiriman harian sebelum dilaporkan ke manajemen.',
        ],
      },
      {
        id: 'proj-kai',
        title: 'PKL Persinyalan — PT Kereta Api Indonesia (Persero)',
        category: 'elektronika',
        categoryLabel: 'Elektronika & PKL',
        period: 'Jan 2019 – Jun 2019',
        location: 'Cirebon, Indonesia',
        image: './assets/images/card-elektronika.svg',
        link: 'https://www.kai.id/',
        summary:
          'Inspeksi dan pengujian sistem persinyalan kereta api, pemeliharaan, penggunaan multitester/alat ukur, serta penerapan standar K3.',
        tags: ['Sistem Persinyalan', 'Multitester', 'Troubleshooting', 'K3 Perkeretaapian'],
        details: [
          'Membantu tim teknis melakukan inspeksi rutin dan pengujian fungsi sistem persinyalan kereta api (sinyal elektrik/mekanik, perlintasan, dan wesel).',
          'Berpartisipasi dalam pemeliharaan berkala serta melacak sumber gangguan atau kerusakan pada perangkat persinyalan dan jaringan kabel kontrol.',
          'Menggunakan multitester dan alat ukur teknis untuk mengecek tegangan, arus, serta kontinuitas jalur kelistrikan persinyalan di lapangan.',
          'Menerapkan prosedur Keselamatan dan Kesehatan Kerja (K3) serta regulasi keselamatan perkeretaapian selama bertugas.',
        ],
      },
    ],
    certificates: [
      {
        id: 'cert-pkl-kai',
        title: 'Praktik Kerja Lapangan (PKL) — PT Kereta Api Indonesia (Persero)',
        category: 'elektronika',
        categoryLabel: 'PKL • Predikat Baik',
        issuer: 'PT Kereta Api Indonesia (Persero)',
        period: 'Jan 2019 – Jun 2019',
        image: './assets/images/cert-pkl-kai.svg',
        summary:
          'Menyelesaikan Praktik Kerja Lapangan (PKL) pada sistem persinyalan kereta api dengan predikat baik.',
      },
      {
        id: 'cert-smkn1',
        title: 'Teknik Elektronika Industri — SMKN 1 Kota Cirebon',
        category: 'pendidikan',
        categoryLabel: 'Pendidikan Kejuruan',
        issuer: 'SMKN 1 Kota Cirebon',
        period: 'Jul 2017 – Jun 2020',
        image: './assets/images/cert-smk-elektronika.svg',
        summary:
          'Lulusan SMK Teknik Elektronika Industri dengan kompetensi sistem kontrol industri, perakitan rangkaian elektronik, alat ukur, dan troubleshooting.',
      },
    ],
  };

  const LOCAL_COMMENTS_KEY = 'rama_static_portfolio_comments_v1';

  const state = {
    data: FALLBACK_PORTFOLIO_DATA,
    aboutTab: 'skills',
    projectFilter: 'all',
    certFilter: 'all',
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 1. Welcome Splash (Opsional, bisa dilewati)
  function initSplash() {
    const splash = document.getElementById('welcome-splash');
    const skipBtn = document.getElementById('skip-splash-btn');
    if (!splash) return;

    function hideSplash() {
      splash.style.opacity = '0';
      setTimeout(() => {
        splash.classList.add('hidden');
      }, 450);
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', hideSplash);
    }

    setTimeout(hideSplash, 2200);
  }

  // 2. Typing Effect
  function initTyping(words) {
    const target = document.getElementById('typing-text');
    if (!target || !words?.length) return;

    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = words[wordIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
        }
      }
      setTimeout(tick, deleting ? 45 : 90);
    }

    tick();
  }

  // 3. Mobile Menu
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('mobile-icon-open');
    const iconClose = document.getElementById('mobile-icon-close');
    if (!btn || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', open);
        iconClose.classList.toggle('hidden', !open);
      }
    }

    btn.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // 4. Scroll Spy
  function initScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-link');
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            links.forEach((l) => {
              l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 5. Copy Email Helper
  function attachCopyEmail(btnId, labelId, email) {
    const btn = document.getElementById(btnId);
    const label = document.getElementById(labelId);
    if (!btn || !label) return;

    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const el = document.createElement('textarea');
          el.value = email;
          el.style.position = 'fixed';
          el.style.opacity = '0';
          document.body.appendChild(el);
          el.select();
          document.execCommand('copy');
          document.body.removeChild(el);
        }
        const orig = label.textContent;
        label.textContent = 'Tersalin!';
        setTimeout(() => {
          label.textContent = orig;
        }, 2000);
      } catch (err) {
        console.error('Gagal menyalin email:', err);
      }
    });
  }

  // 6. Modal Detail
  const modal = document.getElementById('detail-modal');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openModal(html) {
    if (!modal || !modalBody) return;
    modalBody.innerHTML = html;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    refreshIcons();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function initModal() {
    if (!modal) return;
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
  }

  // 7. Render About Tabs (Skills / Experience / Education)
  function renderAboutTab() {
    const container = document.getElementById('about-tab-content');
    if (!container) return;

    if (state.aboutTab === 'skills') {
      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${state.data.skills
            .map(
              (skill) => `
            <div class="panel-crimson rounded-2xl p-6 space-y-4">
              <div class="flex items-center justify-between">
                <div class="p-2.5 rounded-xl bg-red-500/15 text-red-400 border border-red-500/30">
                  <i data-lucide="${escapeHtml(skill.icon || 'cpu')}" class="w-5 h-5"></i>
                </div>
                <span class="text-xs font-semibold text-red-400">${escapeHtml(skill.categoryLabel)}</span>
              </div>
              <h3 class="text-lg font-bold text-[#f4f4f5]">${escapeHtml(skill.title)}</h3>
              <div class="flex flex-wrap gap-2">
                ${skill.items
                  .map(
                    (item) =>
                      `<span class="px-3 py-1 rounded-lg text-xs font-medium bg-[#0a0a0a] text-zinc-200 border border-red-900/40">${escapeHtml(item)}</span>`
                  )
                  .join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>`;
    } else if (state.aboutTab === 'experience') {
      container.innerHTML = `
        <div class="grid grid-cols-1 gap-5">
          ${state.data.experiences
            .map(
              (exp) => `
            <div class="panel-crimson rounded-2xl p-6 space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-md bg-red-500/15 text-red-400 border border-red-500/30 mb-1.5">${escapeHtml(exp.categoryLabel)}</span>
                  <h3 class="text-lg font-bold text-[#f4f4f5]">${escapeHtml(exp.role)}</h3>
                  <p class="text-sm font-semibold text-red-400">${escapeHtml(exp.company)}</p>
                </div>
                <div class="flex flex-wrap sm:flex-col sm:items-end gap-1.5 text-xs text-[#a1a1aa]">
                  <span class="inline-flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(exp.period)}</span>
                  <span class="inline-flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(exp.location)}</span>
                  ${
                    exp.website
                      ? `<a href="${escapeHtml(exp.website)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-red-400 hover:underline"><span>Website</span><i data-lucide="external-link" class="w-3 h-3"></i></a>`
                      : ''
                  }
                </div>
              </div>
              <ul class="space-y-2 text-xs sm:text-sm text-zinc-300">
                ${exp.responsibilities
                  .map(
                    (r) =>
                      `<li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-red-500 shrink-0 mt-0.5"></i><span>${escapeHtml(r)}</span></li>`
                  )
                  .join('')}
              </ul>
            </div>`
            )
            .join('')}
        </div>`;
    } else {
      container.innerHTML = `
        <div class="grid grid-cols-1 gap-5">
          ${state.data.education
            .map(
              (edu) => `
            <div class="panel-crimson rounded-2xl p-6 sm:p-8 space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-start gap-4">
                  <div class="p-3 rounded-xl bg-red-500/15 text-red-400 border border-red-500/30 shrink-0">
                    <i data-lucide="graduation-cap" class="w-6 h-6"></i>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-red-400 uppercase tracking-wider">${escapeHtml(edu.level)}</span>
                    <h3 class="text-xl font-bold text-[#f4f4f5]">${escapeHtml(edu.institution)}</h3>
                    <p class="text-sm font-medium text-red-400">${escapeHtml(edu.major)}</p>
                  </div>
                </div>
                <div class="flex flex-wrap sm:flex-col sm:items-end gap-1.5 text-xs text-[#a1a1aa]">
                  <span class="inline-flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(edu.period)}</span>
                  <span class="inline-flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(edu.location)}</span>
                </div>
              </div>
              <ul class="space-y-2 text-sm text-zinc-300">
                ${edu.highlights
                  .map(
                    (h) =>
                      `<li class="flex items-start gap-2.5"><i data-lucide="check" class="w-4 h-4 text-red-500 shrink-0 mt-0.5"></i><span>${escapeHtml(h)}</span></li>`
                  )
                  .join('')}
              </ul>
            </div>`
            )
            .join('')}
        </div>`;
    }

    refreshIcons();
  }

  // 8. Render Projects Grid
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const items = state.data.projects.filter((p) =>
      state.projectFilter === 'all' ? true : p.category === state.projectFilter
    );

    grid.innerHTML = items
      .map(
        (proj) => `
      <article
        tabindex="0"
        role="button"
        data-project-id="${escapeHtml(proj.id)}"
        class="project-card panel-crimson rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500/50"
      >
        <div class="space-y-3">
          <div class="overflow-hidden rounded-xl border border-red-900/40 bg-[#0a0a0a]">
            <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" class="w-full aspect-[16/9] object-cover" />
          </div>
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-md bg-red-500/15 text-red-400 font-semibold">${escapeHtml(proj.categoryLabel)}</span>
            <span class="text-[#a1a1aa]">${escapeHtml(proj.period)}</span>
          </div>
          <h3 class="text-lg font-bold text-[#f4f4f5] leading-snug">${escapeHtml(proj.title)}</h3>
          <p class="text-xs sm:text-sm text-[#a1a1aa] line-clamp-3">${escapeHtml(proj.summary)}</p>
        </div>

        <div class="pt-3 border-t border-red-900/30 flex items-center justify-between">
          <span class="inline-flex items-center gap-1 text-xs font-semibold text-red-400">
            <span>Lihat Detail</span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </span>
          ${
            proj.link
              ? `<a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-red-400"><span>Website</span><i data-lucide="external-link" class="w-3 h-3"></i></a>`
              : '<span class="text-xs text-zinc-500">Internal</span>'
          }
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => {
        const proj = state.data.projects.find((p) => p.id === card.dataset.projectId);
        if (!proj) return;
        openModal(`
          <div class="space-y-3">
            <span class="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-red-500/15 text-red-400 border border-red-500/30">${escapeHtml(proj.categoryLabel)}</span>
            <h3 id="modal-title" class="text-xl sm:text-2xl font-bold text-[#f4f4f5]">${escapeHtml(proj.title)}</h3>
            <div class="flex flex-wrap gap-4 text-xs text-[#a1a1aa]">
              <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(proj.period)}</span>
              <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-red-500"></i>${escapeHtml(proj.location)}</span>
            </div>
            <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" class="w-full rounded-xl border border-red-900/40" />
            <p class="text-sm text-zinc-300 leading-relaxed">${escapeHtml(proj.summary)}</p>
            <div class="border-t border-red-900/30 pt-4">
              <h4 class="text-xs font-bold uppercase tracking-wider text-red-400 mb-3">Rincian Tanggung Jawab</h4>
              <ul class="space-y-2 text-sm text-zinc-300">
                ${proj.details
                  .map(
                    (d) =>
                      `<li class="flex items-start gap-2.5"><i data-lucide="check-circle-2" class="w-4 h-4 text-red-500 shrink-0 mt-0.5"></i><span>${escapeHtml(d)}</span></li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="flex flex-wrap gap-2 pt-2">
              ${proj.tags
                .map(
                  (t) =>
                    `<span class="px-2.5 py-1 rounded-lg text-xs bg-[#0a0a0a] border border-red-900/40 text-zinc-300">${escapeHtml(t)}</span>`
                )
                .join('')}
            </div>
          </div>
        `);
      };

      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    refreshIcons();
  }

  // 9. Render Certificates Grid
  function renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    if (!grid) return;

    const items = state.data.certificates.filter((c) =>
      state.certFilter === 'all' ? true : c.category === state.certFilter
    );

    grid.innerHTML = items
      .map(
        (cert) => `
      <article
        tabindex="0"
        role="button"
        data-cert-id="${escapeHtml(cert.id)}"
        class="cert-card panel-crimson rounded-2xl p-5 space-y-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500/50"
      >
        <div class="overflow-hidden rounded-xl border border-red-900/40 bg-[#0a0a0a]">
          <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" class="w-full aspect-[16/10] object-cover" />
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="px-2.5 py-0.5 rounded-md bg-red-500/15 text-red-400 font-semibold">${escapeHtml(cert.categoryLabel)}</span>
            <span class="text-[#a1a1aa]">${escapeHtml(cert.period)}</span>
          </div>
          <h3 class="text-base sm:text-lg font-bold text-[#f4f4f5]">${escapeHtml(cert.title)}</h3>
          <p class="text-xs text-[#a1a1aa]">${escapeHtml(cert.issuer)}</p>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.cert-card').forEach((card) => {
      const open = () => {
        const cert = state.data.certificates.find((c) => c.id === card.dataset.certId);
        if (!cert) return;
        openModal(`
          <div class="space-y-4">
            <span class="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-red-500/15 text-red-400 border border-red-500/30">${escapeHtml(cert.categoryLabel)}</span>
            <h3 id="modal-title" class="text-xl font-bold text-[#f4f4f5]">${escapeHtml(cert.title)}</h3>
            <p class="text-xs text-[#a1a1aa]">${escapeHtml(cert.issuer)} • ${escapeHtml(cert.period)}</p>
            <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" class="w-full rounded-xl border border-red-900/40" />
            <p class="text-sm text-zinc-300 leading-relaxed">${escapeHtml(cert.summary)}</p>
          </div>
        `);
      };

      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    refreshIcons();
  }

  // 10. Filter & Tab Event Handlers
  function initFiltersAndTabs() {
    const aboutBtns = document.querySelectorAll('.about-tab-btn');
    aboutBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.aboutTab = btn.dataset.aboutTab || 'skills';
        aboutBtns.forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'about-tab-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#dc2626] to-[#991b1b] text-white transition-all'
            : 'about-tab-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#a1a1aa] hover:text-white transition-all';
        });
        renderAboutTab();
      });
    });

    const projBtns = document.querySelectorAll('.project-filter-btn');
    projBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.projectFilter = btn.dataset.projectFilter || 'all';
        projBtns.forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'project-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#dc2626] to-[#991b1b] text-white transition-all'
            : 'project-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#121216] text-[#a1a1aa] border border-red-900/40 hover:border-red-500/60 hover:text-white transition-all';
        });
        renderProjects();
      });
    });

    const certBtns = document.querySelectorAll('.cert-filter-btn');
    certBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.certFilter = btn.dataset.certFilter || 'all';
        certBtns.forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'cert-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#dc2626] to-[#991b1b] text-white transition-all'
            : 'cert-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#121216] text-[#a1a1aa] border border-red-900/40 hover:border-red-500/60 hover:text-white transition-all';
        });
        renderCertificates();
      });
    });
  }

  // 11. Static Contact Form Validation & Local Notification
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-sender-email')?.value.trim();
      const message = document.getElementById('contact-message')?.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Mohon lengkapi nama, email, dan pesan Anda.';
        feedback.className =
          'text-xs p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300';
        return;
      }

      // Titik integrasi masa depan: ganti blok ini dengan fetch() ke Formspree / backend API
      feedback.textContent = `Terima kasih, ${name}! Pesan Anda tercatat secara lokal (mode statis). Untuk respons cepat, silakan gunakan tombol email atau WhatsApp di atas.`;
      feedback.className =
        'text-xs p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300';
      form.reset();
    });
  }

  // 12. Comments / Notes (localStorage) — siap diintegrasikan ke database di masa depan
  function initComments() {
    const form = document.getElementById('comment-form');
    const listEl = document.getElementById('comments-list');
    const countEl = document.getElementById('comment-count');
    if (!form || !listEl || !countEl) return;

    // Titik integrasi database masa depan: ganti loadComments/saveComment dengan API Supabase/REST
    function loadComments() {
      try {
        const raw = localStorage.getItem(LOCAL_COMMENTS_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    }

    function renderComments() {
      const items = loadComments();
      countEl.textContent = `(${items.length})`;

      if (!items.length) {
        listEl.innerHTML =
          '<p class="text-xs text-[#a1a1aa] text-center py-6">Belum ada catatan. Jadilah yang pertama menulis!</p>';
        return;
      }

      listEl.innerHTML = items
        .map(
          (item) => `
        <div class="p-3.5 rounded-xl bg-[#0a0a0a] border border-red-900/40 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-[#f4f4f5]">${escapeHtml(item.author)}</span>
            <span class="text-[11px] text-[#a1a1aa]">${escapeHtml(item.date)}</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed break-words">${escapeHtml(item.text)}</p>
        </div>`
        )
        .join('');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const authorInput = document.getElementById('comment-author');
      const textInput = document.getElementById('comment-text');
      const author = authorInput?.value.trim();
      const text = textInput?.value.trim();
      if (!author || !text) return;

      const items = loadComments();
      items.unshift({
        author,
        text,
        date: new Intl.DateTimeFormat('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }).format(new Date()),
      });

      localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(items));
      form.reset();
      renderComments();
    });

    renderComments();
  }

  // 13. Hydrate Profile & Bootstrap
  function hydrateProfile() {
    const p = state.data.profile;
    if (!p) return;

    const locEl = document.getElementById('hero-location');
    const bioEl = document.getElementById('hero-bio');
    const avatarEl = document.getElementById('hero-avatar');
    const linkedinEl = document.getElementById('hero-linkedin');
    const contactEmail = document.getElementById('contact-email');
    const contactWa = document.getElementById('contact-wa');
    const contactLinkedin = document.getElementById('contact-linkedin');

    if (locEl) locEl.textContent = p.location;
    if (bioEl) bioEl.textContent = p.bio;
    if (avatarEl && p.avatar) avatarEl.src = p.avatar;
    if (linkedinEl && p.linkedin) linkedinEl.href = p.linkedin;
    if (contactEmail && p.email) {
      contactEmail.textContent = p.email;
      contactEmail.href = `mailto:${p.email}`;
    }
    if (contactWa && p.whatsapp) contactWa.href = p.whatsapp;
    if (contactLinkedin && p.linkedin) contactLinkedin.href = p.linkedin;

    attachCopyEmail('hero-copy-email', 'hero-copy-label', p.email);
    attachCopyEmail('contact-copy-email', 'contact-copy-label', p.email);
    initTyping(p.typingWords);
  }

  async function init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initSplash();
    initMobileMenu();
    initScrollSpy();
    initModal();
    initFiltersAndTabs();
    initContactForm();
    initComments();

    try {
      const response = await fetch('./data/portfolio.json');
      if (response.ok) {
        state.data = await response.json();
      }
    } catch {
      // Tetap gunakan FALLBACK_PORTFOLIO_DATA jika fetch lokal diblokir
    }

    hydrateProfile();
    renderAboutTab();
    renderProjects();
    renderCertificates();
    refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
