const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = siteNav ? [...siteNav.querySelectorAll('a')] : [];

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => revealObserver.observe(item));

const sections = [...document.querySelectorAll('section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const currentId = entry.target.id;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  });
}, {
  rootMargin: '-35% 0px -45% 0px',
  threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const galleryCards = document.querySelectorAll('[data-lightbox]');

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  if (lightboxImage) {
    lightboxImage.src = '';
    lightboxImage.alt = '';
  }
};

if (galleryCards.length && lightbox && lightboxImage && lightboxCaption) {
  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-lightbox');
      const caption = card.getAttribute('data-caption') || '';
      const image = card.querySelector('img');
      lightboxImage.src = src;
      lightboxImage.alt = image ? image.alt : caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
    });
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

const droneCursor = document.getElementById('droneCursor');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (droneCursor && !prefersReducedMotion && finePointer) {
  let mouseX = window.innerWidth * 0.6;
  let mouseY = 140;
  let currentX = mouseX;
  let currentY = mouseY;
  let prevX = mouseX;
  let initialized = false;

  const moveHandler = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (!initialized) {
      currentX = mouseX;
      currentY = mouseY;
      initialized = true;
      droneCursor.classList.add('visible');
    }
  };

  window.addEventListener('mousemove', moveHandler);

  const animateDrone = () => {
    currentX += (mouseX - currentX) * 0.11;
    currentY += (mouseY - currentY) * 0.11;
    const angle = Math.max(-16, Math.min(16, (currentX - prevX) * 0.75));
    prevX = currentX;
    droneCursor.style.transform = `translate3d(${currentX - 46}px, ${currentY - 46}px, 0) rotate(${angle}deg) scale(0.94)`;
    requestAnimationFrame(animateDrone);
  };

  animateDrone();
}

const autoplayVideos = document.querySelectorAll('video[autoplay]');
autoplayVideos.forEach((video) => {
  video.play().catch(() => {});
});
