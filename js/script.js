(function () {
  'use strict';

  const state = {
    data: null,
    expFilter: 'all',
    skillFilter: 'all',
  };

  // Helper: refresh Lucide icons safely
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Helper: escape HTML to prevent XSS when rendering JSON strings
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 1. Theme Toggle (Dark / Light Mode)
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      localStorage.setItem('portfolio_theme', isDark ? 'dark' : 'light');
      refreshIcons();
    });
  }

  // 2. Mobile Menu
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');
    if (!btn || !menu) return;

    function setMenuOpen(open) {
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', open);
        iconClose.classList.toggle('hidden', !open);
      }
    }

    btn.addEventListener('click', () => {
      const isCurrentlyHidden = menu.classList.contains('hidden');
      setMenuOpen(isCurrentlyHidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // 3. Copy Email Button
  function initCopyEmail(email) {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyText = document.getElementById('copy-email-text');
    if (!copyBtn || !copyText) return;

    copyBtn.addEventListener('click', async () => {
      const targetEmail = email || document.getElementById('contact-email-link')?.textContent?.trim() || '';
      if (!targetEmail) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(targetEmail);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = targetEmail;
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        const original = copyText.textContent;
        copyText.textContent = 'Tersalin!';
        setTimeout(() => {
          copyText.textContent = original;
        }, 2000);
      } catch (err) {
        console.error('Gagal menyalin email:', err);
      }
    });
  }

  // 4. Footer Year
  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // 5. Scroll Spy for Active Navigation
  function initScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 6. Modal Detail Controller
  const modal = document.getElementById('detail-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openModal(html) {
    if (!modal || !modalContent) return;
    modalContent.innerHTML = html;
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

  function initModalEvents() {
    if (!modal) return;
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  function showExperienceModal(exp) {
    const responsibilitiesHtml = exp.responsibilities
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5"></i>
          <span><strong class="text-slate-900 dark:text-white">${escapeHtml(item.title)}:</strong> ${escapeHtml(item.detail)}</span>
        </li>`
      )
      .join('');

    const websiteHtml = exp.website
      ? `<a href="${escapeHtml(exp.website)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline">
           <i data-lucide="globe" class="w-3.5 h-3.5"></i>
           <span>${escapeHtml(exp.website)}</span>
           <i data-lucide="external-link" class="w-3 h-3"></i>
         </a>`
      : '';

    openModal(`
      <div class="space-y-2">
        <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/70">
          ${escapeHtml(exp.categoryLabel)}
        </span>
        <h3 id="modal-title" class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          ${escapeHtml(exp.role)}
        </h3>
        <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">${escapeHtml(exp.company)}</p>
        <div class="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${escapeHtml(exp.period)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${escapeHtml(exp.location)}</span>
        </div>
        ${websiteHtml ? `<div class="pt-1">${websiteHtml}</div>` : ''}
      </div>
      <div class="border-t border-slate-200 dark:border-slate-800 pt-4">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Tanggung Jawab &amp; Pencapaian</h4>
        <ul class="space-y-2.5">${responsibilitiesHtml}</ul>
      </div>
    `);
  }

  function showEducationModal(edu) {
    const highlightsHtml = edu.highlights
      .map(
        (point) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5"></i>
          <span>${escapeHtml(point)}</span>
        </li>`
      )
      .join('');

    openModal(`
      <div class="space-y-2">
        <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/70">
          ${escapeHtml(edu.level)}
        </span>
        <h3 id="modal-title" class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          ${escapeHtml(edu.institution)}
        </h3>
        <p class="text-sm font-semibold text-sky-600 dark:text-sky-400">${escapeHtml(edu.major)}</p>
        <div class="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${escapeHtml(edu.period)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${escapeHtml(edu.location)}</span>
        </div>
      </div>
      <div class="border-t border-slate-200 dark:border-slate-800 pt-4">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Ringkasan Pembelajaran</h4>
        <ul class="space-y-2.5">${highlightsHtml}</ul>
      </div>
    `);
  }

  // 7. Render Functions
  function hydrateProfile(profile) {
    if (!profile) return;
    const heroName = document.getElementById('hero-name');
    const heroHeadline = document.getElementById('hero-headline');
    const heroLocation = document.getElementById('hero-location');
    const heroAvatar = document.getElementById('hero-avatar');
    const heroLinkedin = document.getElementById('hero-linkedin');

    const contactEmail = document.getElementById('contact-email-link');
    const contactPhone = document.getElementById('contact-phone-link');
    const contactLocation = document.getElementById('contact-location');
    const contactLinkedin = document.getElementById('contact-linkedin-link');
    const contactForm = document.getElementById('contact-form');

    if (heroName) heroName.textContent = profile.name;
    if (heroHeadline) heroHeadline.textContent = profile.headline;
    if (heroLocation) heroLocation.textContent = profile.location;
    if (heroAvatar && profile.avatar) heroAvatar.src = profile.avatar;
    if (heroLinkedin && profile.linkedin) heroLinkedin.href = profile.linkedin;

    if (contactEmail && profile.email) {
      contactEmail.textContent = profile.email;
      contactEmail.href = `mailto:${profile.email}`;
    }
    if (contactPhone && profile.phone) {
      contactPhone.textContent = profile.phone;
      contactPhone.href = `tel:${profile.phone}`;
    }
    if (contactLocation && profile.location) {
      contactLocation.textContent = profile.location;
    }
    if (contactLinkedin && profile.linkedin) {
      contactLinkedin.href = profile.linkedin;
    }
    if (contactForm && profile.formspreeAction) {
      contactForm.action = profile.formspreeAction;
    }
  }

  function renderExperiences() {
    const container = document.getElementById('experience-list');
    if (!container || !state.data) return;

    const items = state.data.experiences.filter((exp) =>
      state.expFilter === 'all' ? true : exp.category === state.expFilter
    );

    if (!items.length) {
      container.innerHTML =
        '<p class="col-span-full text-sm text-slate-500 dark:text-slate-400">Tidak ada pengalaman untuk kategori ini.</p>';
      return;
    }

    container.innerHTML = items
      .map((exp, idx) => {
        const previewPoints = exp.responsibilities
          .slice(0, 3)
          .map(
            (r) =>
              `<li class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0"></span>
                <span><strong class="text-slate-800 dark:text-slate-100">${escapeHtml(r.title)}:</strong> ${escapeHtml(r.detail)}</span>
              </li>`
          )
          .join('');

        const linkBadge = exp.website
          ? `<a href="${escapeHtml(exp.website)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline">
               <span>Website</span>
               <i data-lucide="external-link" class="w-3 h-3"></i>
             </a>`
          : '';

        return `
          <article
            tabindex="0"
            role="button"
            data-exp-id="${escapeHtml(exp.id)}"
            style="animation-delay: ${idx * 60}ms"
            class="exp-card card-interactive animate-fade-in-up cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md flex flex-col justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300">
                  ${escapeHtml(exp.categoryLabel)}
                </span>
                <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${escapeHtml(exp.period)}</span>
              </div>

              <div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(exp.role)}</h3>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">${escapeHtml(exp.company)}</p>
                <p class="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                  <span>${escapeHtml(exp.location)}</span>
                </p>
              </div>

              <ul class="space-y-2 pt-1">${previewPoints}</ul>
            </div>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span class="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                <span>Lihat Detail</span>
                <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
              </span>
              ${linkBadge}
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('.exp-card').forEach((card) => {
      const handler = () => {
        const exp = state.data.experiences.find((item) => item.id === card.dataset.expId);
        if (exp) showExperienceModal(exp);
      };
      card.addEventListener('click', handler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    refreshIcons();
  }

  function renderEducation() {
    const container = document.getElementById('education-list');
    if (!container || !state.data) return;

    container.innerHTML = state.data.education
      .map((edu) => {
        const highlights = edu.highlights
          .map(
            (h) => `
            <li class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <i data-lucide="check" class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5"></i>
              <span>${escapeHtml(h)}</span>
            </li>`
          )
          .join('');

        return `
          <article
            tabindex="0"
            role="button"
            data-edu-id="${escapeHtml(edu.id)}"
            class="edu-card card-interactive cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500/40"
          >
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
              <div class="flex items-start gap-4">
                <div class="h-12 w-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <i data-lucide="graduation-cap" class="w-6 h-6"></i>
                </div>
                <div>
                  <span class="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                    ${escapeHtml(edu.level)}
                  </span>
                  <h3 class="text-xl font-bold text-slate-900 dark:text-white mt-0.5">${escapeHtml(edu.institution)}</h3>
                  <p class="text-sm font-medium text-slate-700 dark:text-slate-300">${escapeHtml(edu.major)}</p>
                </div>
              </div>
              <div class="flex flex-wrap md:flex-col md:items-end gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                  <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                  ${escapeHtml(edu.period)}
                </span>
                <span class="inline-flex items-center gap-1">
                  <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                  ${escapeHtml(edu.location)}
                </span>
              </div>
            </div>

            <ul class="space-y-2.5 mb-4">${highlights}</ul>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end">
              <span class="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                <span>Klik untuk Detail</span>
                <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
              </span>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('.edu-card').forEach((card) => {
      const handler = () => {
        const edu = state.data.education.find((item) => item.id === card.dataset.eduId);
        if (edu) showEducationModal(edu);
      };
      card.addEventListener('click', handler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    refreshIcons();
  }

  function renderSkills() {
    const container = document.getElementById('skills-list');
    if (!container || !state.data) return;

    const items = state.data.skills.filter((skill) =>
      state.skillFilter === 'all' ? true : skill.category === state.skillFilter
    );

    container.innerHTML = items
      .map((skill, idx) => {
        const tags = skill.items
          .map(
            (item) => `
            <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70">
              ${escapeHtml(item)}
            </span>`
          )
          .join('');

        return `
          <article
            style="animation-delay: ${idx * 60}ms"
            class="card-interactive animate-fade-in-up rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:border-sky-400 dark:hover:border-sky-500 flex flex-col gap-4"
          >
            <div class="flex items-center justify-between gap-3">
              <div class="h-11 w-11 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <i data-lucide="${escapeHtml(skill.icon || 'cpu')}" class="w-5 h-5"></i>
              </div>
              <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${escapeHtml(skill.categoryLabel)}</span>
            </div>

            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(skill.title)}</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtml(skill.description)}</p>
            </div>

            <div class="flex flex-wrap gap-2 pt-1">${tags}</div>
          </article>
        `;
      })
      .join('');

    refreshIcons();
  }

  // 8. Filter Button Handlers
  function initFilters() {
    const expButtons = document.querySelectorAll('.exp-filter-btn');
    expButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.expFilter = btn.dataset.filter || 'all';
        expButtons.forEach((b) => {
          const isActive = b === btn;
          b.className = isActive
            ? 'exp-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors bg-sky-600 text-white'
            : 'exp-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400';
        });
        renderExperiences();
      });
    });

    const skillButtons = document.querySelectorAll('.skill-filter-btn');
    skillButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.skillFilter = btn.dataset.filter || 'all';
        skillButtons.forEach((b) => {
          const isActive = b === btn;
          b.className = isActive
            ? 'skill-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors bg-sky-600 text-white'
            : 'skill-filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400';
        });
        renderSkills();
      });
    });
  }

  // 9. Bootstrap Application
  async function init() {
    initThemeToggle();
    initMobileMenu();
    initFooterYear();
    initScrollSpy();
    initModalEvents();
    initFilters();
    refreshIcons();

    try {
      const response = await fetch('./data/portfolio.json');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      state.data = await response.json();
      hydrateProfile(state.data.profile);
      initCopyEmail(state.data.profile?.email);
      renderExperiences();
      renderEducation();
      renderSkills();
    } catch (error) {
      console.error('Gagal memuat data/portfolio.json:', error);
      initCopyEmail('ramahardiansyah34@gmail.com');
      const expList = document.getElementById('experience-list');
      if (expList) {
        expList.innerHTML =
          '<div class="col-span-full rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-800 p-4 text-sm text-amber-800 dark:text-amber-200">Data portofolio gagal dimuat. Pastikan website dijalankan melalui web server lokal (misal Laragon / Live Server) atau hosting statis agar <code>data/portfolio.json</code> dapat diakses.</div>';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
