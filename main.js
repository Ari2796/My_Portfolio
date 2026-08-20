/* ═══════════════════════════════════════════════════════════════════
   MAIN.JS — Portfolio Engine
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ────────────────────────────────────────────────────
     1. ADVANCED AI ENGINEER SYNAPSE & FLOATING AI TOKENS
     ──────────────────────────────────────────────────── */
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas.getContext('2d');
  const mouseGlow = document.getElementById('ai-mouse-glow');
  let particles = [];
  let signalPulses = [];
  let aiWords = [];
  let mouse = { x: -1000, y: -1000, active: false };
  let lastPulseTime = 0;
  let animationId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // Floating AI & Machine Learning Words/Terms
  const AI_TERMS = [
    'softmax(z)',
    'YOLOv8',
    'RAG Pipeline',
    'FAISS.Index',
    'CLIP(I, T)',
    'loss.backward()',
    'Attention(Q, K, V)',
    'torch.Tensor',
    'σ(W·x + b)',
    'CosineSim(u, v)',
    'dim: 1536',
    'CrossEntropy',
    'PyTorch',
    'FastAPI',
    'LangChain',
    'Whisper AI',
    'Vector Embeddings',
    'Multi-Agent'
  ];

  class AiWord {
    constructor(isInitial = false) {
      this.reset(isInitial);
    }

    reset(isInitial) {
      this.text = AI_TERMS[Math.floor(Math.random() * AI_TERMS.length)];
      this.x = Math.random() * canvas.width;
      this.y = isInitial ? Math.random() * canvas.height : canvas.height + 40;
      this.vy = -(Math.random() * 0.35 + 0.15); // gentle upward drift
      this.vx = (Math.random() - 0.5) * 0.15;
      this.fontSize = Math.floor(Math.random() * 4 + 12);
      this.opacity = Math.random() * 0.16 + 0.08;
      this.hue = Math.random() > 0.5 ? 174 : 260; // cyan or electric violet
    }

    update() {
      this.y += this.vy;
      this.x += this.vx;

      if (this.y < -50) {
        this.reset(false);
      }
    }

    draw() {
      ctx.font = `600 ${this.fontSize}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = `hsla(${this.hue}, 85%, 72%, ${this.opacity})`;
      ctx.fillText(this.text, this.x, this.y);
    }
  }

  // Synaptic Nodes (Neurons & Attention Hubs)
  class Neuron {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.isHub = Math.random() < 0.18; // Attention Hubs
      this.baseRadius = this.isHub ? (Math.random() * 1.5 + 2.5) : (Math.random() * 1.2 + 0.9);
      this.radius = this.baseRadius;
      this.opacity = this.isHub ? 0.75 : (Math.random() * 0.35 + 0.25);
      this.hue = this.isHub ? (Math.random() > 0.4 ? 174 : 260) : (Math.random() > 0.6 ? 174 : 255);
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.energy = 0;
    }

    update() {
      this.pulsePhase += 0.03;
      if (this.energy > 0) this.energy -= 0.02;

      // Mouse query vector interaction
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 190 && mouse.active) {
        const force = (190 - dist) / 190;
        this.energy = Math.max(this.energy, force * 0.9);
        this.vx += (dx / dist) * force * 0.15;
        this.vy += (dy / dist) * force * 0.15;
      }

      // Physics damping
      this.vx *= 0.985;
      this.vy *= 0.985;

      this.x += this.vx;
      this.y += this.vy;

      // Bounds wrap
      if (this.x < -20) this.x = canvas.width + 20;
      if (this.x > canvas.width + 20) this.x = -20;
      if (this.y < -20) this.y = canvas.height + 20;
      if (this.y > canvas.height + 20) this.y = -20;
    }

    draw() {
      const pulseFactor = Math.sin(this.pulsePhase) * 0.3;
      const currentRadius = this.radius + pulseFactor + (this.energy * 2);
      const currentOpacity = Math.min(1, this.opacity + this.energy * 0.5);

      // Outer Halo for Attention Hubs or Energized Nodes
      if (this.isHub || this.energy > 0.2) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 90%, 65%, ${0.08 + this.energy * 0.15})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius * 1.9, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${this.hue}, 90%, 75%, ${0.25 + this.energy * 0.35})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Center Core
      ctx.beginPath();
      ctx.arc(this.x, this.y, currentRadius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 95%, 70%, ${currentOpacity})`;
      ctx.fill();
    }
  }

  // Synaptic Pulses (Action Potentials across connections)
  class SignalPulse {
    constructor(fromNeuron, toNeuron, colorHue) {
      this.from = fromNeuron;
      this.to = toNeuron;
      this.progress = 0;
      this.speed = Math.random() * 0.02 + 0.012;
      this.hue = colorHue || 174;
    }

    update() {
      this.progress += this.speed;
      if (this.progress >= 1) {
        this.to.energy = Math.min(1, this.to.energy + 0.5);
        return false;
      }
      return true;
    }

    draw() {
      const curX = this.from.x + (this.to.x - this.from.x) * this.progress;
      const curY = this.from.y + (this.to.y - this.from.y) * this.progress;

      ctx.beginPath();
      ctx.arc(curX, curY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 100%, 75%, 0.95)`;
      ctx.shadowColor = `hsla(${this.hue}, 100%, 60%, 0.85)`;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initAtmosphere() {
    particles = [];
    signalPulses = [];
    aiWords = [];

    const nodeCount = Math.min(Math.floor((canvas.width * canvas.height) / 13000), 95);
    for (let i = 0; i < nodeCount; i++) {
      particles.push(new Neuron());
    }

    const wordCount = Math.min(Math.floor(canvas.width / 80), 20);
    for (let i = 0; i < wordCount; i++) {
      aiWords.push(new AiWord(true));
    }
  }

  function drawConnectionsAndSparks(timestamp) {
    const maxDist = 145;
    const connectedPairs = [];

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          connectedPairs.push([particles[i], particles[j]]);
          const alpha = (1 - dist / maxDist) * 0.2;
          const isHighEnergy = (particles[i].energy > 0.3 || particles[j].energy > 0.3);

          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);

          if (isHighEnergy) {
            ctx.strokeStyle = `rgba(0, 206, 201, ${alpha * 2.2})`;
            ctx.lineWidth = 0.9;
          } else {
            ctx.strokeStyle = `rgba(108, 92, 231, ${alpha})`;
            ctx.lineWidth = 0.55;
          }
          ctx.stroke();
        }
      }

      // Connect to Mouse if near (Attention Vectors)
      if (mouse.active) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < 170) {
          const mAlpha = (1 - mdist / 170) * 0.38;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(particles[i].x, particles[i].y);
          ctx.strokeStyle = `rgba(0, 206, 201, ${mAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Periodically spawn traveling synaptic pulses
    if (timestamp - lastPulseTime > 160 && connectedPairs.length > 0 && signalPulses.length < 35) {
      lastPulseTime = timestamp;
      const pair = connectedPairs[Math.floor(Math.random() * connectedPairs.length)];
      const colorHue = Math.random() > 0.4 ? 174 : 265;
      signalPulses.push(new SignalPulse(pair[0], pair[1], colorHue));
    }
  }

  function animateCanvas(timestamp = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw floating AI terms (Matrix flow)
    aiWords.forEach(w => {
      w.update();
      w.draw();
    });

    // 2. Draw neural connections & attention rays
    drawConnectionsAndSparks(timestamp);

    // 3. Update and draw traveling synaptic signal pulses
    signalPulses = signalPulses.filter(pulse => {
      const active = pulse.update();
      if (active) pulse.draw();
      return active;
    });

    // 4. Update and draw neurons
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationId = requestAnimationFrame(animateCanvas);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    initAtmosphere();
  });

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;

    // Position mouse glow spotlight (90% transparency)
    if (mouseGlow) {
      mouseGlow.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      mouseGlow.style.opacity = '0.1';
    }
  });

  document.addEventListener('mouseleave', () => {
    mouse.active = false;
    if (mouseGlow) mouseGlow.style.opacity = '0';
  });

  resizeCanvas();
  initAtmosphere();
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
    if (!typedEl) return;
    const currentPhrase = phrases[phraseIdx];

    if (!isDeleting) {
      typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 2000);
        return;
      }
      setTimeout(typeLoop, 65 + Math.random() * 35);
    } else {
      typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 30);
    }
  }

  setTimeout(typeLoop, 600);

  /* ────────────────────────────────────────────────────
     3. NAV SCROLL EFFECTS & ACTIVE LINK
     ──────────────────────────────────────────────────── */
  const nav = document.getElementById('main-nav');
  const sections = document.querySelectorAll('.section, #hero');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateNav() {
    const scrollY = window.scrollY;

    if (nav) {
      nav.classList.toggle('scrolled', scrollY > 50);
    }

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
  updateNav();

  /* ────────────────────────────────────────────────────
     4. MOBILE NAV TOGGLE
     ──────────────────────────────────────────────────── */
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ────────────────────────────────────────────────────
     5. SCROLL REVEAL
     ──────────────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.01,
    rootMargin: '100px 0px',
  });

  revealElements.forEach(el => {
    el.classList.add('revealed');
    revealObserver.observe(el);
  });

  /* ────────────────────────────────────────────────────
     6. STAT COUNTER ANIMATION
     ──────────────────────────────────────────────────── */
  const statNumbers = document.querySelectorAll('.stat-number');

  function startCountAnimation(el) {
    const target = parseFloat(el.dataset.target);
    if (isNaN(target)) return;
    const isDecimal = target % 1 !== 0;
    const duration = 1600;
    const startTime = performance.now();

    function animateCount(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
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
  }

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCountAnimation(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });

  statNumbers.forEach(el => {
    statObserver.observe(el);
    // Instant initial check
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      startCountAnimation(el);
      statObserver.unobserve(el);
    }
  });

  /* ────────────────────────────────────────────────────
     7. SMOOTH SCROLL FOR NAV LINKS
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

})();
