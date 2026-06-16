// ========== ANIMATION UTILITIES ==========

const Anim = {
  // Counter animation: animates number from 0 to target
  counter(el, target, duration = 2000, suffix = '') {
    const isFloat = String(target).includes('.');
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = ease * target;
      el.textContent = (isFloat ? current.toFixed(2) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  // Typing effect: cycles through words
  typing(el, words, typeSpeed = 80, deleteSpeed = 40, pauseTime = 1800) {
    let wordIndex = 0, charIndex = 0, isDeleting = false;
    const type = () => {
      const current = words[wordIndex];
      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, deleteSpeed);
      } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(type, pauseTime);
          return;
        }
        setTimeout(type, typeSpeed);
      }
    };
    type();
  },

  // 3D tilt effect for cards
  tilt(elements, maxTilt = 10) {
    elements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;
        el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    });
  },

  // Fade-up entrance animation using IntersectionObserver
  fadeUpOnScroll(selector) {
    const els = document.querySelectorAll(selector);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
  },

  // Stagger children entrance
  staggerIn(parent, delay = 60) {
    const children = parent.children;
    Array.from(children).forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(20px)';
      setTimeout(() => {
        child.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        child.style.opacity = '1';
        child.style.transform = 'translateY(0)';
      }, delay * i);
    });
  },

  // Magnetic button effect
  magnetic(elements) {
    elements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  },

  // Morph transition between sections
  morphTransition(outSection, inSection, duration = 500) {
    return new Promise(resolve => {
      if (outSection) {
        outSection.classList.add('section-leaving');
        outSection.classList.remove('section-active');
      }
      setTimeout(() => {
        if (outSection) {
          outSection.classList.remove('section-leaving');
          outSection.style.display = 'none';
        }
        inSection.style.display = 'flex';
        // Force reflow
        inSection.offsetHeight;
        inSection.classList.add('section-entering');
        setTimeout(() => {
          inSection.classList.remove('section-entering');
          inSection.classList.add('section-active');
          resolve();
        }, 50);
      }, outSection ? duration / 2 : 0);
    });
  }
};
