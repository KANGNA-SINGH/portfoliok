/* ============================================
   KANGNA SINGH — PORTFOLIO SCRIPTS
   script.js
   ============================================ */

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1700);
});

/* ── DARK / LIGHT THEME TOGGLE ── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
let isDark = true;

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '☀' : '☾';
});

/* ── NAV: SHRINK ON SCROLL + BACK TO TOP ── */
const nav = document.getElementById('nav');
const backTop = document.getElementById('back-top');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  backTop.classList.toggle('show', window.scrollY > 400);
});

/* ── HAMBURGER MENU (MOBILE) ── */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => navLinks.classList.toggle('open'));

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('trail');
let tx = 0, ty = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  cx = e.clientX;
  cy = e.clientY;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
});

function animateTrail() {
  tx += (cx - tx) * 0.12;
  ty += (cy - ty) * 0.12;
  trail.style.left = tx + 'px';
  trail.style.top  = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Cursor grows on interactive elements
document.querySelectorAll('a, button, .project-card, .skill-category, .timeline-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    trail.style.width   = '50px';
    trail.style.height  = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '12px';
    cursor.style.height = '12px';
    trail.style.width   = '36px';
    trail.style.height  = '36px';
  });
});

/* ── TYPING EFFECT ── */
const phrases = [
  'AI & ML Enthusiast',
  'Python Developer',
  'MCA @ GBU',
  'Building the Future with Code'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById('typing');

function type() {
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(type, isDeleting ? 50 : 90);
}

setTimeout(type, 2000);

/* ── SCROLL REVEAL + SKILL BARS ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill progress bars when card scrolls into view
      const bars = entry.target.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── PROJECT CARD — MOUSE SPOTLIGHT EFFECT ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});

/* ── PHOTO RING — PAUSE SPIN ON HOVER ── */
const photoRing = document.getElementById('photoRing');
if (photoRing) {
  photoRing.addEventListener('mouseenter', () => {
    photoRing.style.animationPlayState = 'paused';
  });
  photoRing.addEventListener('mouseleave', () => {
    photoRing.style.animationPlayState = 'running';
  });
}

/* ── CONTACT FORM ── */
function submitForm() {
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg   = document.getElementById('fmsg').value.trim();
  const msgEl = document.getElementById('formMsg');

  // Validation
  if (!name || !email || !msg) {
    msgEl.style.display    = 'block';
    msgEl.style.background = 'rgba(251,146,60,0.1)';
    msgEl.style.color      = 'var(--accent-warm)';
    msgEl.style.border     = '1px solid rgba(251,146,60,0.2)';
    msgEl.textContent      = 'Please fill in all fields.';
    return;
  }

  // Open default email client
  window.location.href =
    `mailto:kangnasingh4321@gmail.com` +
    `?subject=Opportunity for Kangna Singh` +
    `&body=Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(msg)}`;

  // Success message
  msgEl.style.display    = 'block';
  msgEl.style.background = 'rgba(45,212,191,0.1)';
  msgEl.style.color      = 'var(--accent-teal)';
  msgEl.style.border     = '1px solid rgba(45,212,191,0.2)';
  msgEl.textContent      = 'Opening your email client... ✓';

  // Clear fields
  document.getElementById('fname').value  = '';
  document.getElementById('femail').value = '';
  document.getElementById('fmsg').value   = '';
}
// ===== PHOTO 3D EFFECT =====
const card = document.getElementById("photoCard");
const frame = card.querySelector(".photo-frame");

card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = -(y - centerY) / 20;
  const rotateY = (x - centerX) / 20;

  frame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  frame.style.setProperty("--x", `${x}px`);
  frame.style.setProperty("--y", `${y}px`);
});

card.addEventListener("mouseleave", () => {
  frame.style.transform = "rotateX(0) rotateY(0)";
});