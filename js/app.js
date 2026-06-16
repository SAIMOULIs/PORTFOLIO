// ========== PORTFOLIO OS — CORE APPLICATION ==========

document.addEventListener('DOMContentLoaded', () => {
  const App = {
    currentSection: 'home',
    countersAnimated: false,
    particleSystem: null,

    init() {
      this.runBootSequence();
    },

    // ─── BOOT SEQUENCE ───
    runBootSequence() {
      const bootScreen = document.getElementById('boot-screen');
      const lines = bootScreen.querySelectorAll('.boot-line');
      const progressBar = bootScreen.querySelector('.boot-progress-fill');
      const accessText = bootScreen.querySelector('.boot-access');
      const mainOS = document.getElementById('portfolio-os');

      let delay = 400;
      lines.forEach((line, i) => {
        setTimeout(() => {
          line.classList.add('visible');
          const pct = ((i + 1) / lines.length) * 80;
          progressBar.style.width = pct + '%';
        }, delay);
        delay += 600;
      });

      setTimeout(() => {
        progressBar.style.width = '100%';
        accessText.classList.add('visible');
      }, delay + 300);

      setTimeout(() => {
        bootScreen.classList.add('boot-done');
        setTimeout(() => {
          bootScreen.style.display = 'none';
          mainOS.classList.add('active');
          this.onReady();
        }, 800);
      }, delay + 1200);
    },

    // ─── AFTER BOOT ───
    onReady() {
      this.particleSystem = new ParticleSystem('particle-canvas');
      this.initNavigation();
      this.initClock();
      this.showSection('home', false);
      this.initHeroCounters();
      this.initTypingEffect();
      this.initTiltCards();
      this.initMagneticButtons();
      this.initProjectModals();
      this.initCertModals();
      this.initContactTerminal();
      this.initProfileAnimation();
    },

    // ─── NAVIGATION ───
    initNavigation() {
      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(item => {
        item.addEventListener('click', () => {
          const target = item.dataset.section;
          if (target === this.currentSection) return;
          navItems.forEach(n => n.classList.remove('active'));
          item.classList.add('active');
          this.showSection(target, true);
        });
      });
    },

    showSection(id, animate = true) {
      const outSection = document.querySelector('.os-section.section-active');
      const inSection = document.getElementById('section-' + id);
      if (!inSection) return;

      this.updateInfoPanel(id);
      this.currentSection = id;

      if (animate) {
        Anim.morphTransition(outSection, inSection).then(() => {
          this.onSectionEnter(id);
        });
      } else {
        if (outSection) {
          outSection.classList.remove('section-active');
          outSection.style.display = 'none';
        }
        inSection.style.display = 'flex';
        inSection.classList.add('section-active');
        this.onSectionEnter(id);
      }
    },

    onSectionEnter(id) {
      const section = document.getElementById('section-' + id);
      if (!section) return;

      // Stagger children animation
      const animItems = section.querySelectorAll('.anim-item');
      animItems.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(25px)';
        setTimeout(() => {
          item.style.transition = 'opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)';
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, 80 * i + 100);
      });

      // Section-specific triggers
      if (id === 'home' && !this.countersAnimated) {
        setTimeout(() => this.animateCounters(), 600);
      }
      if (id === 'skills') {
        setTimeout(() => {
          Anim.tilt(section.querySelectorAll('.skill-card'));
        }, 300);
      }
      if (id === 'achievements') {
        setTimeout(() => this.animateAchievementCounters(), 400);
      }
      if (id === 'projects') {
        setTimeout(() => {
          Anim.tilt(section.querySelectorAll('.project-card'));
        }, 300);
      }
    },

    // ─── HERO COUNTERS ───
    initHeroCounters() {},
    animateCounters() {
      if (this.countersAnimated) return;
      this.countersAnimated = true;
      const counters = document.querySelectorAll('.counter-value');
      counters.forEach(el => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        Anim.counter(el, target, 2200, suffix);
      });
    },

    // ─── TYPING EFFECT ───
    initTypingEffect() {
      const el = document.getElementById('typing-text');
      if (el) {
        Anim.typing(el, [
          'Python Developer',
          'Backend Engineer',
          'Problem Solver',
          'Software Engineer',
          'Django Developer'
        ]);
      }
    },

    // ─── 3D TILT CARDS ───
    initTiltCards() {
      const cards = document.querySelectorAll('.tilt-card');
      Anim.tilt(cards);
    },

    // ─── MAGNETIC BUTTONS ───
    initMagneticButtons() {
      Anim.magnetic(document.querySelectorAll('.btn-magnetic'));
    },

    // ─── PROFILE PHOTO ANIMATION ───
    initProfileAnimation() {
      const photo = document.querySelector('.profile-photo-wrapper');
      if (!photo) return;
      photo.addEventListener('mousemove', (e) => {
        const rect = photo.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        photo.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      photo.addEventListener('mouseleave', () => {
        photo.style.transform = 'perspective(600px) rotateY(0) rotateX(0)';
      });
    },

    // ─── ACHIEVEMENT COUNTERS ───
    animateAchievementCounters() {
      const counters = document.querySelectorAll('.achieve-counter');
      counters.forEach(el => {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        Anim.counter(el, target, 2500, suffix);
      });
    },

    // ─── PROJECT MODALS ───
    initProjectModals() {
      document.querySelectorAll('[data-project]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.project;
          const modal = document.getElementById('project-modal-' + id);
          if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            const items = modal.querySelectorAll('.anim-item');
            items.forEach((item, i) => {
              item.style.opacity = '0';
              item.style.transform = 'translateY(20px)';
              setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
              }, 80 * i + 200);
            });
          }
        });
      });
      document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
          btn.closest('.project-modal').classList.remove('active');
        });
      });
      document.querySelectorAll('.project-modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.remove('active');
        });
      });
    },

    // ─── CERTIFICATE MODALS ───
    initCertModals() {
      document.querySelectorAll('.cert-card').forEach(card => {
        card.addEventListener('click', () => {
          const modal = document.getElementById('cert-modal');
          const title = card.dataset.title;
          const issuer = card.dataset.issuer;
          const date = card.dataset.date;
          const file = card.dataset.file;
          modal.querySelector('.cert-modal-title').textContent = title;
          modal.querySelector('.cert-modal-issuer').textContent = issuer;
          modal.querySelector('.cert-modal-date').textContent = date;
          const dlBtn = modal.querySelector('.cert-download-btn');
          const iframe = modal.querySelector('.cert-preview-iframe');
          const previewLink = modal.querySelector('.cert-preview-link');
          if (file) {
            dlBtn.href = file;
            dlBtn.style.display = 'inline-flex';
            iframe.src = file;
            previewLink.href = file;
            previewLink.style.display = 'inline-flex';
          } else {
            dlBtn.style.display = 'none';
            iframe.src = '';
            previewLink.style.display = 'none';
          }
          modal.classList.add('active');
        });
      });
      const certModal = document.getElementById('cert-modal');
      if (certModal) {
        certModal.querySelector('.modal-close').addEventListener('click', () => {
          certModal.classList.remove('active');
          certModal.querySelector('.cert-preview-iframe').src = '';
        });
        certModal.addEventListener('click', (e) => {
          if (e.target === certModal) {
            certModal.classList.remove('active');
            certModal.querySelector('.cert-preview-iframe').src = '';
          }
        });
      }
      // Achieve cert modal close on backdrop click
      const achieveModal = document.getElementById('achieve-cert-modal');
      if (achieveModal) {
        achieveModal.addEventListener('click', (e) => {
          if (e.target === achieveModal) achieveModal.classList.remove('active');
        });
      }
    },

    // ─── CONTACT TERMINAL ───
    initContactTerminal() {
      const terminal = document.getElementById('contact-terminal');
      if (!terminal) return;
      const output = terminal.querySelector('.terminal-output');
      const lines = [
        { text: '> whoami', delay: 0, cls: 'term-cmd' },
        { text: 'Bonu Sai Chandra Mouli', delay: 600, cls: 'term-result' },
        { text: '> contact --info', delay: 1200, cls: 'term-cmd' },
        { text: '📧 saichandhramoulibonu@gmail.com', delay: 1800, cls: 'term-result' },
        { text: '📱 +91 6281458058', delay: 2200, cls: 'term-result' },
        { text: '🔗 linkedin.com/in/bonu-s-5877a9272', delay: 2600, cls: 'term-result' },
        { text: '💻 github.com/SAIMOULIs', delay: 3000, cls: 'term-result' },
        { text: '> status', delay: 3600, cls: 'term-cmd' },
        { text: '✅ Available for hire', delay: 4200, cls: 'term-success' },
      ];
      this._terminalLines = lines;
      this._terminalPlayed = false;
    },

    playTerminal() {
      if (this._terminalPlayed) return;
      this._terminalPlayed = true;
      const output = document.querySelector('.terminal-output');
      if (!output) return;
      output.innerHTML = '';
      this._terminalLines.forEach(line => {
        setTimeout(() => {
          const div = document.createElement('div');
          div.className = 'terminal-line ' + line.cls;
          div.textContent = line.text;
          output.appendChild(div);
          output.scrollTop = output.scrollHeight;
        }, line.delay);
      });
    },

    // ─── INFO PANEL ───
    updateInfoPanel(sectionId) {
      const panels = document.querySelectorAll('.info-content');
      panels.forEach(p => p.style.display = 'none');
      const target = document.getElementById('info-' + sectionId);
      if (target) target.style.display = 'block';

      if (sectionId === 'contact') {
        setTimeout(() => this.playTerminal(), 500);
      }
    },

    // ─── CLOCK ───
    initClock() {
      const clockEl = document.getElementById('status-clock');
      if (!clockEl) return;
      const update = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-US', {
          hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
      };
      update();
      setInterval(update, 1000);
    }
  };

  App.init();
});
