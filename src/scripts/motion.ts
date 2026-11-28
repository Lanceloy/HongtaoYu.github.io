import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let rafCallback: ((time: number) => void) | null = null;
let canvasAnimId: number | null = null;
let cleanupCanvasListeners: (() => void) | null = null;

function initAmbientCanvas() {
  const canvas = document.getElementById('morandi-canvas') as HTMLCanvasElement | null;
  if (!canvas || window.innerWidth < 768) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width * 0.65, y: height * 0.35, tx: width * 0.65, ty: height * 0.35 };
  const orbs = [
    { x: width * 0.2, y: height * 0.25, r: 320, color: 'rgba(95, 118, 135, 0.09)', vx: 0.25, vy: 0.18 },
    { x: width * 0.78, y: height * 0.3, r: 360, color: 'rgba(184, 159, 141, 0.11)', vx: -0.2, vy: 0.22 },
    { x: width * 0.5, y: height * 0.75, r: 300, color: 'rgba(110, 133, 119, 0.08)', vx: 0.18, vy: -0.15 },
  ];

  const onMove = (e: MouseEvent) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
  };
  const onResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  cleanupCanvasListeners = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('resize', onResize);
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;

    orbs.forEach((orb, idx) => {
      orb.x += orb.vx;
      orb.y += orb.vy;
      if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
      if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

      const drawX = idx === 1 ? orb.x * 0.85 + mouse.x * 0.15 : orb.x;
      const drawY = idx === 1 ? orb.y * 0.85 + mouse.y * 0.15 : orb.y;

      const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, orb.r);
      grad.addColorStop(0, orb.color);
      grad.addColorStop(1, 'rgba(246, 244, 239, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(drawX, drawY, orb.r, 0, Math.PI * 2);
      ctx.fill();
    });

    canvasAnimId = requestAnimationFrame(render);
  };

  render();
}

export function destroyMotion() {
  if (canvasAnimId) {
    cancelAnimationFrame(canvasAnimId);
    canvasAnimId = null;
  }
  if (cleanupCanvasListeners) {
    cleanupCanvasListeners();
    cleanupCanvasListeners = null;
  }
  if (rafCallback) {
    gsap.ticker.remove(rafCallback);
    rafCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

export function initMotion() {
  destroyMotion();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  initAmbientCanvas();

  if (window.innerWidth >= 768) {
    lenisInstance = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
    rafCallback = (time: number) => lenisInstance?.raf(time * 1000);
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);
  }

  const heroEls = document.querySelectorAll('[data-reveal="hero"]');
  if (heroEls.length) {
    gsap.from(heroEls, {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal="card"]').forEach((card, i) => {
    gsap.from(card, {
      y: 28,
      opacity: 0,
      duration: 0.65,
      delay: (i % 3) * 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        once: true,
      },
    });
  });

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      gsap.to(btn, { x, y, duration: 0.25, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.45)' });
    });
  });

  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: 'article',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  }
}
