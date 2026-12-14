const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
const siteHeader = document.getElementById('siteHeader');
const scrollTopBtn = document.getElementById('scrollTop');
const scrollProgress = document.getElementById('scrollProgress');
const scrollRingFill = document.getElementById('scrollRingFill');
const cursorGlow = document.getElementById('cursorGlow');
const yearEl = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const contactSubject = document.getElementById('contactSubject');
const formStatus = document.getElementById('formStatus');
const typingText = document.getElementById('typingText');
const profileCard = document.getElementById('profileCard');
const toastEl = document.getElementById('toast');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Accessible toast notification
let toastTimer = null;
const showToast = (message) => {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  requestAnimationFrame(() => toastEl.classList.add('show'));

  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
    setTimeout(() => {
      toastEl.hidden = true;
    }, 260);
  }, 2600);
};

// One-click email copy buttons
const copyEmail = async (email) => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const temp = document.createElement('input');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showToast(`Copied ${email} to clipboard`);
  } catch {
    showToast(`Email: ${email}`);
  }
};

['copyEmailHero', 'copyEmailCard'].forEach((id) => {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener('click', () => copyEmail(btn.dataset.email || 'poovesh890@gmail.com'));
});

// Mobile navigation menu
if (menuBtn && navMenu) {
  const closeMenu = () => {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

// Scroll progress bar, header state, and scroll-to-top ring
const RING_CIRCUMFERENCE = 2 * Math.PI * 21;

const updateScrollUI = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
  }

  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', scrollTop > 24);
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', scrollTop > 300);
  }

  if (scrollRingFill) {
    scrollRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
  }
};

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

// Active navigation link highlighting (scrollspy)
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (trackedSections.length > 0 && 'IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === activeId);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  trackedSections.forEach((section) => navObserver.observe(section));
}

// Typing role switcher in Hero
if (typingText && !prefersReducedMotion) {
  const roles = [
    'Python & Web Developer',
    'Business App Developer',
    'MySQL & Backend Learner',
    'IT & Publishing Specialist'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tickTyping = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingText.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tickTyping, 320);
        return;
      }
      setTimeout(tickTyping, 42);
    } else {
      charIndex += 1;
      typingText.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(tickTyping, 1800);
        return;
      }
      setTimeout(tickTyping, 72);
    }
  };

  setTimeout(tickTyping, 1600);
}

// Scroll reveal animations, stat counters, and skill progress bars
const revealEls = document.querySelectorAll('.reveal');
const counterEls = document.querySelectorAll('.counter');
const meterEls = document.querySelectorAll('.meter-fill');

const animateCounter = (el) => {
  if (el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';

  const target = Number(el.dataset.target || 0);
  const suffix = el.dataset.suffix || '';

  if (prefersReducedMotion || target <= 0) {
    el.textContent = `${target}${suffix}`;
    return;
  }

  const duration = 950;
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = `${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const fillMeter = (meter) => {
  if (!meter || meter.dataset.filled === 'true') return;
  meter.dataset.filled = 'true';
  meter.style.width = meter.dataset.width || '0%';
};

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');

        const counter = entry.target.querySelector('.counter');
        if (counter) animateCounter(counter);

        const meter = entry.target.querySelector('.meter-fill');
        if (meter) fillMeter(meter);

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in-view'));
  counterEls.forEach((el) => animateCounter(el));
  meterEls.forEach((meter) => fillMeter(meter));
}

// Desktop pointer effects: ambient cursor glow, 3D profile card tilt, card spotlight, magnetic CTAs
if (!prefersReducedMotion && hasFinePointer) {
  if (cursorGlow) {
    window.addEventListener(
      'mousemove',
      (event) => {
        document.body.classList.add('pointer-active');
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
      },
      { passive: true }
    );
  }

  if (profileCard) {
    profileCard.addEventListener('mousemove', (event) => {
      const rect = profileCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      profileCard.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
    });

    profileCard.addEventListener('mouseleave', () => {
      profileCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  document.querySelectorAll('.skill-card, .learning-card, .project-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * 0.16;
      const dy = (event.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// Project Category Filter Tabs
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card[data-category]');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter || 'all';

    filterBtns.forEach((item) => {
      const active = item === btn;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.remove('filter-enter');
      card.classList.toggle('is-hidden', !matches);

      if (matches) {
        card.classList.add('in-view');
        if (!prefersReducedMotion) {
          void card.offsetWidth;
          card.classList.add('filter-enter');
        }
      }
    });
  });
});

// Project Details Modal
const PROJECT_DETAILS = {
  employee: {
    type: 'Project 01 • Business Development App (Completed)',
    title: 'Employee Management System',
    desc: 'A complete business development application built to streamline workforce administration, department organization, attendance tracking, and payroll record management.',
    features: [
      'Employee onboarding, profile management, and role/department directory',
      'Attendance logging, shift schedules, and leave status tracking',
      'Structured salary/payroll calculations and business task reporting',
      'Full CRUD workflow powered by Python logic and MySQL-ready relational tables'
    ],
    tags: ['Python', 'MySQL', 'CRUD Operations', 'Business App', 'UI Design']
  },
  blood: {
    type: 'Project 02 • Healthcare Application',
    title: 'Blood Donor & Bank Management App',
    desc: 'A practical healthcare coordination platform built to connect blood donors, hospitals, and patients quickly during urgent medical needs while keeping blood inventory structured.',
    features: [
      'Donor registration with blood group, age eligibility, and contact availability',
      'Instant filtering by blood type (A+, A-, B+, O+, O-, AB+, AB-) and location',
      'Inventory unit tracking for available blood stock and emergency request logs',
      'Structured backend logic powered by Python and relational MySQL table design'
    ],
    tags: ['Python', 'MySQL', 'HTML5', 'CSS3', 'JavaScript']
  },
  bank: {
    type: 'Project 03 • FinTech Application',
    title: 'Digital Bank Management App',
    desc: 'A clean banking management system focused on reliable financial workflow automation, input validation, and accurate account ledger tracking.',
    features: [
      'Customer account creation and secure balance overview dashboard',
      'Deposit, withdrawal, and account-to-account fund transfer validation',
      'Automated transaction history logging with timestamps and reference IDs',
      'Object-oriented Python architecture paired with MySQL-ready schema design'
    ],
    tags: ['Python', 'MySQL', 'OOP', 'Validation', 'UI Design']
  },
  marketing: {
    type: 'Project 04 • Commercial Web Page',
    title: 'Marketing Development Web Page',
    desc: 'A high-converting responsive digital marketing landing page engineered for modern brands to showcase services, campaign impact, and capture client leads.',
    features: [
      'Modern hero layout with clear value proposition and conversion CTAs',
      'Interactive service cards, campaign growth highlights, and trust metrics',
      'Mobile-first responsive CSS grid and smooth scroll reveal animations',
      'Client inquiry and lead-capture form with instant validation feedback'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Lead Capture']
  }
};

const projectModal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalType = document.getElementById('modalType');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalFeatures = document.getElementById('modalFeatures');
const modalTags = document.getElementById('modalTags');
const modalDiscussBtn = document.getElementById('modalDiscussBtn');
let lastTriggerBtn = null;
let currentModalTitle = '';

const openProjectModal = (key, trigger) => {
  const data = PROJECT_DETAILS[key];
  if (!data || !projectModal) return;

  lastTriggerBtn = trigger || null;
  currentModalTitle = data.title;
  modalType.textContent = data.type;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  modalFeatures.innerHTML = '';
  data.features.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    modalFeatures.appendChild(li);
  });

  modalTags.innerHTML = '';
  data.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.textContent = tag;
    modalTags.appendChild(span);
  });

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (modalClose) modalClose.focus();
};

const closeProjectModal = () => {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
  if (lastTriggerBtn) lastTriggerBtn.focus();
};

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openProjectModal(btn.dataset.openModal, btn);
  });
});

if (modalClose) modalClose.addEventListener('click', closeProjectModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

if (modalDiscussBtn) {
  modalDiscussBtn.addEventListener('click', () => {
    const title = currentModalTitle;
    closeProjectModal();
    if (contactSubject && title) {
      contactSubject.value = `Inquiry regarding ${title}`;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    showToast('Pre-filled project subject in contact form');
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeProjectModal();
    if (navMenu && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
  }
});

// Contact form feedback
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();

    if (formStatus) {
      formStatus.textContent = name
        ? `Thanks, ${name}! Your message has been received and drafted successfully.`
        : 'Thanks! Your message has been received and drafted successfully.';
    }

    showToast('Message drafted successfully!');
    contactForm.reset();
  });
}
