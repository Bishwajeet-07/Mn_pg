/**
 * Reusable HTML5 <canvas> visual layer engine and scroll-reveal controller.
 * - Uses ResizeObserver for crisp DPR scaling.
 * - Uses IntersectionObserver to pause off-screen canvases.
 * - Respects prefers-reduced-motion by drawing a clean static frame.
 */

function createCanvasController(canvas, drawFrame, onResizeExtra) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const host = canvas.parentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isVisible = true;
  let rafId = 0;
  const pointer = { x: 0.5, y: 0.5, active: false };

  const resize = () => {
    const rect = (host || canvas).getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (onResizeExtra) {
      onResizeExtra(host, width, height);
    }

    if (reducedMotion) {
      drawFrame(ctx, width, height, 0, pointer);
    }
  };

  if (host) {
    host.addEventListener('pointermove', (event) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    });

    host.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host || canvas);

  const renderLoop = (timestamp) => {
    if (!isVisible) {
      rafId = 0;
      return;
    }
    drawFrame(ctx, width, height, timestamp * 0.001, pointer);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderLoop);
    }
  };

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          if (reducedMotion) {
            drawFrame(ctx, width, height, 0, pointer);
          } else {
            rafId = window.requestAnimationFrame(renderLoop);
          }
        }
      });
    },
    { threshold: 0.02 }
  );

  visibilityObserver.observe(canvas);
  resize();

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(renderLoop);
  } else {
    drawFrame(ctx, width, height, 0, pointer);
  }

  return {
    refresh: resize,
    destroy: () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    }
  };
}

/**
 * 1. Hero Canvas: Sunlit Hospitality Atmosphere
 *    Warm diagonal morning sunbeams + delicate architectural arch & frame geometry
 *    with subtle pointer-responsive light drift.
 */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const dustMotes = Array.from({ length: 16 }, (_, i) => ({
    x: ((i * 53 + 17) % 100) / 100,
    y: ((i * 37 + 11) % 100) / 100,
    r: 1.5 + (i % 3) * 0.85,
    speed: 0.16 + (i % 4) * 0.05,
    phase: i * 1.1
  }));

  createCanvasController(canvas, (ctx, w, h, t, pointer) => {
    ctx.clearRect(0, 0, w, h);

    const shiftX = pointer.active ? (pointer.x - 0.5) * 32 : Math.sin(t * 0.35) * 14;
    const shiftY = pointer.active ? (pointer.y - 0.5) * 20 : Math.cos(t * 0.28) * 10;

    // 1. Diagonal warm sunlit rays from upper right
    const rays = [
      { x1: w * 0.62, x2: w * 0.92, spread: 190, alpha: 0.16 },
      { x1: w * 0.78, x2: w * 1.08, spread: 240, alpha: 0.12 },
      { x1: w * 0.44, x2: w * 0.72, spread: 140, alpha: 0.09 }
    ];

    rays.forEach((ray, idx) => {
      const sway = Math.sin(t * 0.4 + idx * 1.3) * 18 + shiftX * 0.6;
      const grad = ctx.createLinearGradient(ray.x1 + sway, 0, ray.x2 - w * 0.35, h * 0.85);
      grad.addColorStop(0, `rgba(255, 212, 57, ${ray.alpha})`);
      grad.addColorStop(0.55, `rgba(254, 240, 138, ${(ray.alpha * 0.65).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 253, 248, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(ray.x1 + sway, 0);
      ctx.lineTo(ray.x2 + sway, 0);
      ctx.lineTo(ray.x2 - w * 0.38 + ray.spread + sway * 0.4, h);
      ctx.lineTo(ray.x1 - w * 0.38 - ray.spread * 0.3 + sway * 0.4, h);
      ctx.closePath();
      ctx.fill();
    });

    // 2. Subtle architectural arch & hospitality frame silhouettes
    const archX = w * 0.76 + shiftX * 0.45;
    const archY = h * 0.52 + shiftY * 0.45;
    const archR = Math.min(w, h) * 0.28;

    ctx.save();
    ctx.strokeStyle = 'rgba(217, 155, 18, 0.18)';
    ctx.lineWidth = 1.25;

    // Outer architectural arch
    ctx.beginPath();
    ctx.arc(archX, archY - archR * 0.15, archR, Math.PI, 0);
    ctx.lineTo(archX + archR, archY + archR * 0.72);
    ctx.lineTo(archX - archR, archY + archR * 0.72);
    ctx.closePath();
    ctx.stroke();

    // Inner nested arch
    const innerR = archR * 0.78;
    ctx.strokeStyle = 'rgba(180, 145, 72, 0.14)';
    ctx.beginPath();
    ctx.arc(archX, archY - archR * 0.15, innerR, Math.PI, 0);
    ctx.lineTo(archX + innerR, archY + archR * 0.62);
    ctx.stroke();

    // Minimalist horizon accent curves near left hero column
    ctx.strokeStyle = 'rgba(234, 179, 8, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.82);
    ctx.quadraticCurveTo(w * 0.25, h * 0.73 + shiftY * 0.3, w * 0.52, h * 0.84);
    ctx.stroke();
    ctx.restore();

    // 3. Gentle warm sunlight dust motes
    dustMotes.forEach((mote) => {
      const mx = mote.x * w + Math.sin(t * mote.speed + mote.phase) * 16;
      const my = mote.y * h + Math.cos(t * mote.speed + mote.phase) * 12;
      const alpha = 0.22 + (Math.sin(t * 1.4 + mote.phase) + 1) * 0.14;
      ctx.fillStyle = `rgba(234, 179, 8, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, mote.r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/**
 * 2. 02 / Life & Facilities Canvas:
 *    Soft warm golden silk aurora & subtle ambient light clouds behind
 *    the Dining Spotlight and horizontal Facility cards (zero circuit lines).
 */
function initAmenitiesCanvas() {
  const canvas = document.getElementById('amenities-canvas');
  if (!canvas) return null;

  const clouds = [
    { x: 0.16, y: 0.35, r: 260, speed: 0.22, phase: 0.4, color: 'rgba(255, 212, 57, 0.20)' },
    { x: 0.82, y: 0.62, r: 280, speed: 0.18, phase: 2.3, color: 'rgba(254, 240, 138, 0.28)' },
    { x: 0.48, y: 0.20, r: 210, speed: 0.25, phase: 4.1, color: 'rgba(234, 179, 8, 0.12)' }
  ];

  return createCanvasController(canvas, (ctx, w, h, t, pointer) => {
    ctx.clearRect(0, 0, w, h);

    const px = pointer.active ? (pointer.x - 0.5) * 24 : 0;
    const py = pointer.active ? (pointer.y - 0.5) * 18 : 0;

    clouds.forEach((cloud) => {
      const cx = cloud.x * w + Math.sin(t * cloud.speed + cloud.phase) * 28 + px;
      const cy = cloud.y * h + Math.cos(t * cloud.speed + cloud.phase) * 22 + py;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cloud.r);
      grad.addColorStop(0, cloud.color);
      grad.addColorStop(1, 'rgba(250, 246, 235, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, cloud.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Soft organic golden ribbon wash
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72);
    ctx.bezierCurveTo(
      w * 0.28,
      h * (0.52 + Math.sin(t * 0.35) * 0.06),
      w * 0.68,
      h * (0.86 + Math.cos(t * 0.30) * 0.06),
      w,
      h * 0.64
    );
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();

    const wash = ctx.createLinearGradient(0, h * 0.55, 0, h);
    wash.addColorStop(0, 'rgba(254, 240, 138, 0.18)');
    wash.addColorStop(1, 'rgba(250, 246, 235, 0)');
    ctx.fillStyle = wash;
    ctx.fill();
    ctx.restore();
  });
}

/**
 * 3. Reviews Canvas: Soft golden bokeh particles reinforcing 5.0★ rating warmth.
 */
function initReviewsCanvas() {
  const canvas = document.getElementById('reviews-canvas');
  if (!canvas) return;

  const particles = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 67 + 13) % 100) / 100,
    y: ((i * 43 + 29) % 100) / 100,
    r: 18 + (i % 5) * 14,
    speed: 0.18 + (i % 4) * 0.07,
    phase: i * 0.9
  }));

  createCanvasController(canvas, (ctx, w, h, t) => {
    ctx.clearRect(0, 0, w, h);

    particles.forEach((p, idx) => {
      const cx = p.x * w + Math.sin(t * p.speed + p.phase) * 20;
      const cy = p.y * h + Math.cos(t * p.speed + p.phase) * 16;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, p.r);
      const tint = idx % 2 === 0 ? '255, 212, 57' : '251, 188, 4';
      grad.addColorStop(0, `rgba(${tint}, 0.18)`);
      grad.addColorStop(1, `rgba(${tint}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

/**
 * 4. Contact Banner Canvas: Subtle animated concentric sunlit arcs & glow.
 */
function initContactCanvas() {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;

  createCanvasController(canvas, (ctx, w, h, t, pointer) => {
    ctx.clearRect(0, 0, w, h);

    const originX = (pointer.active ? 0.22 + (pointer.x - 0.5) * 0.08 : 0.22) * w;
    const originY = (pointer.active ? 0.45 + (pointer.y - 0.5) * 0.08 : 0.45) * h;

    for (let i = 1; i <= 4; i += 1) {
      const pulse = Math.sin(t * 0.8 + i * 0.7) * 8;
      const radius = i * 95 + pulse;
      ctx.beginPath();
      ctx.arc(originX, originY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(202, 138, 4, ${(0.22 - i * 0.04).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  });
}

let amenitiesController = null;

export function initAmbientCanvases() {
  initHeroCanvas();
  amenitiesController = initAmenitiesCanvas();
  initReviewsCanvas();
  initContactCanvas();
}

export function refreshAmbientCanvases() {
  amenitiesController?.refresh();
}

export function initScrollReveals() {
  const targets = document.querySelectorAll('.section .section-header, .section .card, .section .gallery-mosaic');
  if (!targets.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      el.classList.add('reveal-ready');
      observer.observe(el);
    }
  });
}
