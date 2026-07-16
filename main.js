/* ═══════════════════════════════════════════════════════════════════
   MAIN.JS — Portfolio Engine
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ────────────────────────────────────────────────────
     1. NEURAL NETWORK CANVAS ANIMATION
     ──────────────────────────────────────────────────── */
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
      // Gradient between accent-1 and accent-2
      this.hue = Math.random() > 0.5 ? 253 : 174; // indigo or cyan
      this.saturation = 70 + Math.random() * 20;
      this.lightness = 55 + Math.random() * 20;
    }

    update() {
      // Mouse repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.015;
        this.vx += dx * force;
        this.vy += dy * force;
      }

      // Friction
      this.vx *= 0.99;
      this.vy *= 0.99;

      this.x += this.vx;
      this.y += this.vy;

      // Wrap around
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    const maxDist = 140;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108, 92, 231, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animationId = requestAnimationFrame(animateCanvas);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resizeCanvas();
  initParticles();
  animateCanvas();

  /* ────────────────────────────────────────────────────
     2. TYPED TEXT ANIMATION
     ──────────────────────────────────────────────────── */
  const phrases = [
    'AI-powered systems',
    'intelligent pipelines',
    'full-stack applications',
    'retrieval engines',
    'voice AI solutions',
    'LLM integrations',
  ];

  const typedEl = document.getElementById('typed-text');
  let phraseIdx = 0, charIdx = 0, isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIdx];

    if (!isDeleting) {
      typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 2200);
        return;
      }
      setTimeout(typeLoop, 70 + Math.random() * 40);
    } else {
      typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeLoop, 500);
        return;
      }
      setTimeout(typeLoop, 35);
    }
  }

  setTimeout(typeLoop, 1200);

  /* ────────────────────────────────────────────────────
     4. NAV SCROLL EFFECTS & ACTIVE LINK
     ──────────────────────────────────────────────────── */
  const nav = document.getElementById('main-nav');
  const sections = document.querySelectorAll('.section, #hero');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateNav() {
    const scrollY = window.scrollY;

    // Add scrolled class
    nav.classList.toggle('scrolled', scrollY > 50);

    // Hide scroll indicator
    const scrollInd = document.getElementById('scroll-indicator');
    if (scrollInd) {
      scrollInd.style.opacity = scrollY > 100 ? '0' : '1';
    }

    // Active section
    let currentSection = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });

  /* ────────────────────────────────────────────────────
     5. MOBILE NAV TOGGLE
     ──────────────────────────────────────────────────── */
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });

  /* ────────────────────────────────────────────────────
     6. SCROLL REVEAL
     ──────────────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ────────────────────────────────────────────────────
     7. STAT COUNTER ANIMATION
     ──────────────────────────────────────────────────── */
  const statNumbers = document.querySelectorAll('.stat-number');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();

        function animateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // ease out expo
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = eased * target;

          el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);

          if (progress < 1) {
            requestAnimationFrame(animateCount);
          } else {
            el.textContent = isDecimal ? target.toFixed(2) : target;
          }
        }

        requestAnimationFrame(animateCount);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  /* ────────────────────────────────────────────────────
     8. SMOOTH SCROLL FOR NAV LINKS
     ──────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ────────────────────────────────────────────────────
     9. PRELOADER — slight delay before reveal
     ──────────────────────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 100);
  });

})();
