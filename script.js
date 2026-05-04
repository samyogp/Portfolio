/* ==========================================================
   SAMYOG PHUYAL — PORTFOLIO JAVASCRIPT
   Sections:
     1. Theme Toggle (Dark / Light)
     2. Navbar — Scroll effect + Active link
     3. Mobile Menu (Hamburger)
     4. Typing Animation (Hero)
     5. Scroll Reveal (Fade-in)
     6. Skill Bar Animation
     7. Back-to-Top Button
     8. Contact Form Handler
     9. Footer Year
   ========================================================== */

/* ──────────────────────────────────────────
   1. THEME TOGGLE — Dark / Light Mode
   ────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

// Load saved preference from localStorage
(function initTheme() {
  const saved = localStorage.getItem('sp-theme') || 'dark';
  html.setAttribute('data-theme', saved);
})();

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('sp-theme', next);
});

/* ──────────────────────────────────────────
   2. NAVBAR — Scroll Effect + Active Link
   ────────────────────────────────────────── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

// Add background when user scrolls past 60px
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back-to-top visibility
  updateBackToTop();

  // Active nav link highlighting
  highlightActiveLink();
});

// Highlight nav link based on current scroll position
function highlightActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';

  sections.forEach(sec => {
    const top = sec.offsetTop - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) + 20);
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

/* ──────────────────────────────────────────
   3. MOBILE MENU (Hamburger)
   ────────────────────────────────────────── */
const hamburger    = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksMenu.classList.toggle('open');
});

// Close menu when a link is clicked
navLinksMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksMenu.classList.remove('open');
  });
});

/* ──────────────────────────────────────────
   4. TYPING ANIMATION (Hero Section)
   ────────────────────────────────────────── */
const typedText = document.getElementById('typedText');

// Edit these roles to change what gets typed
const roles = [
  'Student 📚',
  'Web Developer 💻',
  'Designer 🎨',
  'Freelancer 🚀',
  'Creator ✨',
];

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
let typingDelay = 120;

function type() {
  const current = roles[roleIndex];

  if (isDeleting) {
    // Remove one character
    typedText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingDelay = 60;
  } else {
    // Add one character
    typedText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingDelay = 120;
  }

  // Finished typing: pause then start deleting
  if (!isDeleting && charIndex === current.length) {
    typingDelay = 2000;
    isDeleting = true;
  }

  // Finished deleting: move to next role
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    typingDelay = 400;
  }

  setTimeout(type, typingDelay);
}

// Start typing after a short delay
setTimeout(type, 800);

/* ──────────────────────────────────────────
   5. SCROLL REVEAL (Fade-in on Scroll)
   ────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Uncomment the line below if you want elements to re-animate on scroll up:
      // revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,  // trigger when 12% of element is visible
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ──────────────────────────────────────────
   6. SKILL BAR ANIMATION
   ────────────────────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.getAttribute('data-width'); // e.g. "85"
      // Small delay so reveal animation runs first
      setTimeout(() => {
        fill.style.width = width + '%';
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ──────────────────────────────────────────
   7. BACK TO TOP BUTTON
   ────────────────────────────────────────── */
const backToTop = document.getElementById('backToTop');

function updateBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ──────────────────────────────────────────
   8. CONTACT FORM HANDLER
   ────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form values
  const name    = contactForm.name.value.trim();
  const email   = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    showStatus('Please fill in all fields.', 'error');
    return;
  }
  if (!isValidEmail(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  // Simulate sending (replace with real EmailJS / Formspree logic)
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled   = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    showStatus('✅ Message sent! I\'ll get back to you soon.', 'success');
    contactForm.reset();
    btn.disabled    = false;
    btn.innerHTML   = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
  }, 1500);

  /* ── HOW TO USE FORMSPREE ──────────────────
     1. Go to https://formspree.io/ and create a free account.
     2. Create a new form and get your endpoint URL.
     3. Replace the setTimeout block above with:

     fetch('https://formspree.io/f/YOUR_FORM_ID', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ name, email, message })
     })
     .then(res => {
       if (res.ok) showStatus('✅ Message sent!', 'success');
       else        showStatus('❌ Something went wrong. Try again.', 'error');
     })
     .catch(() => showStatus('❌ Network error. Try again.', 'error'))
     .finally(() => {
       btn.disabled = false;
       btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
     });
  ──────────────────────────────────────────── */
});

function showStatus(msg, type) {
  formStatus.textContent  = msg;
  formStatus.className    = 'form-status ' + type;
  // Auto-clear after 5 seconds
  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.className   = 'form-status';
  }, 5000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ──────────────────────────────────────────
   9. FOOTER — Dynamic Year
   ────────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ──────────────────────────────────────────
   10. DESIGNS GALLERY — Filter Buttons
   ────────────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const designItems  = document.querySelectorAll('.design-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button style
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    designItems.forEach(item => {
      const category = item.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        item.classList.remove('hidden');
        // Re-trigger reveal animation
        item.classList.remove('visible');
        setTimeout(() => item.classList.add('visible'), 50);
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ──────────────────────────────────────────
   11. LIGHTBOX — Fullscreen Image Preview
   ────────────────────────────────────────── */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxBackdrop= document.getElementById('lightboxBackdrop');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');

// Track which images are currently visible (not filtered out)
let visibleItems = [];
let currentIndex = 0;

// Open lightbox when zoom button is clicked
document.querySelectorAll('.design-zoom').forEach((zoomBtn, i) => {
  zoomBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = zoomBtn.closest('.design-item');
    openLightbox(item);
  });
});

// Also open when clicking the image itself
document.querySelectorAll('.design-item img').forEach(img => {
  img.addEventListener('click', () => {
    const item = img.closest('.design-item');
    openLightbox(item);
  });
});

function openLightbox(clickedItem) {
  // Build list of currently visible items
  visibleItems = [...document.querySelectorAll('.design-item:not(.hidden)')];
  currentIndex = visibleItems.indexOf(clickedItem);

  showLightboxImage(currentIndex);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

function showLightboxImage(index) {
  const item  = visibleItems[index];
  const img   = item.querySelector('img');
  const title = item.querySelector('.design-info h4')?.textContent || '';
  const cat   = item.querySelector('.design-info span')?.textContent || '';

  lightboxImg.src     = img.src;
  lightboxImg.alt     = img.alt;
  lightboxCaption.textContent = title + (cat ? ' — ' + cat : '');

  // Show/hide prev-next arrows
  lightboxPrev.style.display = index === 0 ? 'none' : 'flex';
  lightboxNext.style.display = index === visibleItems.length - 1 ? 'none' : 'flex';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);

lightboxPrev.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    showLightboxImage(currentIndex);
  }
});

lightboxNext.addEventListener('click', () => {
  if (currentIndex < visibleItems.length - 1) {
    currentIndex++;
    showLightboxImage(currentIndex);
  }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft'  && currentIndex > 0)                      { currentIndex--; showLightboxImage(currentIndex); }
  if (e.key === 'ArrowRight' && currentIndex < visibleItems.length - 1){ currentIndex++; showLightboxImage(currentIndex); }
});
