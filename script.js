(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const verificationModal = document.getElementById('verification-modal');
  const openVerificationBtn = document.getElementById('open-verification-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const copyBtns = document.querySelectorAll('.copy-btn');
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  // Theme initialization
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // Mobile navigation
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Project category filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Verification modal
  function openModal() {
    if (!verificationModal) return;
    verificationModal.hidden = false;
    verificationModal.setAttribute('aria-hidden', 'false');
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!verificationModal) return;
    verificationModal.hidden = true;
    verificationModal.setAttribute('aria-hidden', 'true');
    openVerificationBtn?.focus();
  }

  openVerificationBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);

  verificationModal?.addEventListener('click', (e) => {
    if (e.target === verificationModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && verificationModal && !verificationModal.hidden) {
      closeModal();
    }
  });

  // Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  // Copy to clipboard
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch {
        showToast('Unable to copy automatically');
      }
    });
  });

  // Contact form mailto
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const company = document.getElementById('sender-company').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    const subject = encodeURIComponent(
      company
        ? `Internship Inquiry from ${name} (${company})`
        : `Internship Inquiry from ${name}`
    );
    const body = encodeURIComponent(
      `Hi Min Htaw Shan,\n\n${message}\n\nBest regards,\n${name}${company ? `\n${company}` : ''}`
    );

    window.location.href = `mailto:minhtou4@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening email client...');
  });

  // Highlight active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach((item) => {
            item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
})();
