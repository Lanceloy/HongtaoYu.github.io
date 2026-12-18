let scrollCleanup: (() => void) | null = null;
let pointerCleanups: (() => void)[] = [];
let observerInstance: IntersectionObserver | null = null;

export function destroyEditorialMotion() {
  if (scrollCleanup) {
    scrollCleanup();
    scrollCleanup = null;
  }
  pointerCleanups.forEach((fn) => fn());
  pointerCleanups = [];
  if (observerInstance) {
    observerInstance.disconnect();
    observerInstance = null;
  }
}

export function initEditorialMotion() {
  destroyEditorialMotion();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // 1. Reversible, staggered below-the-fold scroll reveals
  const revealNodes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal], [data-curtain], [data-rule-draw], [data-svg-stage]'),
  );

  if (!reducedMotion && revealNodes.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion-ready');

    const viewportH = window.innerHeight || 800;
    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 0.94) {
        el.classList.add('is-visible');
      }
    });

    observerInstance = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            const delay = el.dataset.delay;
            if (delay) el.style.transitionDelay = `${delay}ms`;
            el.classList.add('is-visible');
          } else if (entry.boundingClientRect.top > window.innerHeight) {
            el.style.transitionDelay = '0ms';
            el.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' },
    );

    revealNodes.forEach((el) => observerInstance?.observe(el));
  } else {
    document.documentElement.classList.remove('js-motion-ready');
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  }

  // 2. Native-scroll reversible parallax & reading progress hairline
  const parallaxNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  const progressBar = document.getElementById('reading-progress');
  const readingArticle = document.querySelector<HTMLElement>('article[data-reading-article]');

  if (!reducedMotion && (parallaxNodes.length > 0 || (progressBar && readingArticle))) {
    let ticking = false;

    const updateOnScroll = () => {
      const vh = window.innerHeight || 800;

      if (window.innerWidth >= 768) {
        parallaxNodes.forEach((el) => {
          const speed = Number(el.dataset.parallax || '24');
          const rect = el.getBoundingClientRect();
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          el.style.transform = `translate3d(0, ${(clamped * speed).toFixed(1)}px, 0) scale(1.06)`;
        });
      } else {
        parallaxNodes.forEach((el) => {
          el.style.transform = '';
        });
      }

      if (progressBar && readingArticle) {
        const rect = readingArticle.getBoundingClientRect();
        const total = Math.max(1, readingArticle.scrollHeight - vh);
        const passed = Math.min(total, Math.max(0, -rect.top));
        progressBar.style.transform = `scaleX(${(passed / total).toFixed(4)})`;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateOnScroll();

    scrollCleanup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }

  // 3. Subtle 3D Perspective Tilt on Hero Portrait & Tactile Spotlight on Dark Plates (rAF throttled, desktop only)
  if (!reducedMotion && finePointer) {
    document.querySelectorAll<HTMLElement>('[data-tilt-card]').forEach((card) => {
      let frameId = 0;
      const onMove = (e: MouseEvent) => {
        if (frameId) return;
        frameId = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          const rx = (-py * 7).toFixed(2);
          const ry = (px * 7).toFixed(2);
          card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
          frameId = 0;
        });
      };
      const onLeave = () => {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      };
      card.addEventListener('mousemove', onMove, { passive: true });
      card.addEventListener('mouseleave', onLeave, { passive: true });
      pointerCleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    document.querySelectorAll<HTMLElement>('.spotlight-plate').forEach((plate) => {
      let frameId = 0;
      const onMove = (e: MouseEvent) => {
        if (frameId) return;
        frameId = window.requestAnimationFrame(() => {
          const rect = plate.getBoundingClientRect();
          plate.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
          plate.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
          frameId = 0;
        });
      };
      plate.addEventListener('mousemove', onMove, { passive: true });
      pointerCleanups.push(() => plate.removeEventListener('mousemove', onMove));
    });
  }

  // 4. Interactive Editorial Plates (Barilla, Oddys, dm Pfand 5-step stepper, Thesis 3-mode)
  document.querySelectorAll<HTMLElement>('[data-plate-group]').forEach((group) => {
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-plate-btn]'));
    const panels = Array.from(group.querySelectorAll<HTMLElement>('[data-plate-panel]'));
    const bars = Array.from(group.querySelectorAll<HTMLElement>('[data-bar-scale]'));

    const activate = (targetKey: string) => {
      const darkMode = group.dataset.plateTheme === 'dark';

      buttons.forEach((btn) => {
        const active = btn.dataset.plateBtn === targetKey;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (darkMode) {
          btn.classList.toggle('bg-amber', active);
          btn.classList.toggle('text-obsidian', active);
          btn.classList.toggle('border-amber', active);
          btn.classList.toggle('bg-transparent', !active);
          btn.classList.toggle('text-paper/80', !active);
          btn.classList.toggle('border-obsidianLine', !active);
        } else {
          btn.classList.toggle('bg-forest', active);
          btn.classList.toggle('text-paper', active);
          btn.classList.toggle('border-forest', active);
          btn.classList.toggle('bg-surface', !active);
          btn.classList.toggle('text-ink', !active);
          btn.classList.toggle('border-hairline', !active);
        }
      });

      panels.forEach((panel) => {
        panel.hidden = panel.dataset.platePanel !== targetKey;
      });

      bars.forEach((bar) => {
        const scale = bar.dataset[`scale_${targetKey}`];
        if (scale) {
          bar.style.transform = `scaleX(${scale})`;
        }
      });

      // Re-trigger SVG draw cleanly when switching back to Oddys traffic view
      if (targetKey === 'traffic') {
        group.classList.add('svg-draw-active');
      }
    };

    buttons.forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => activate(btn.dataset.plateBtn || ''));
    });

    const defaultKey = group.dataset.plateDefault || buttons[0]?.dataset.plateBtn || '';
    if (defaultKey) activate(defaultKey);
  });

  // 5. Portfolio View Switcher (Visual Plates vs Compact Index)
  const viewSwitchRoot = document.getElementById('work-view-switcher');
  if (viewSwitchRoot) {
    const viewButtons = Array.from(viewSwitchRoot.querySelectorAll<HTMLButtonElement>('[data-view-mode]'));
    const visualContainer = document.getElementById('work-visual-view');
    const indexContainer = document.getElementById('work-index-view');

    const setMode = (mode: string) => {
      if (visualContainer) visualContainer.hidden = mode !== 'visual';
      if (indexContainer) indexContainer.hidden = mode !== 'index';

      viewButtons.forEach((btn) => {
        const active = btn.dataset.viewMode === mode;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-obsidian', active);
        btn.classList.toggle('text-paper', active);
        btn.classList.toggle('border-obsidian', active);
        btn.classList.toggle('bg-surface', !active);
        btn.classList.toggle('text-ink', !active);
        btn.classList.toggle('border-hairline', !active);
      });
    };

    viewButtons.forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => setMode(btn.dataset.viewMode || 'visual'));
    });
  }
}
