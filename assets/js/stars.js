/* 一层很轻的星屑：慢速漂移 + 呼吸闪烁。
   尊重“减少动态效果”的系统设置，页面切到后台时自动停。 */

(() => {
  const canvas = document.getElementById("stars");
  if (!canvas) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let raf = null;
  let w = 0;
  let h = 0;
  let dpr = 1;

  function makeStars() {
    const count = Math.min(140, Math.round((w * h) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.1 + 0.3,
      a: Math.random() * 0.45 + 0.15,
      speed: Math.random() * 0.05 + 0.012,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.06,
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeStars();
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const twinkle = reduce.matches
        ? s.a
        : s.a * (0.62 + 0.38 * Math.sin(t * 0.0012 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(214, 226, 255, ${twinkle.toFixed(3)})`;
      ctx.fill();

      if (!reduce.matches) {
        s.y -= s.speed;
        s.x += s.drift;
        if (s.y < -4) s.y = h + 4;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
      }
    }
    if (!reduce.matches) raf = requestAnimationFrame(draw);
  }

  function start() {
    if (raf !== null) return;
    if (reduce.matches) {
      draw(0);
      return;
    }
    raf = requestAnimationFrame(draw);
  }

  function stop() {
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
  }

  resize();
  start();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      stop();
      resize();
      start();
    }, 180);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  reduce.addEventListener?.("change", () => {
    stop();
    start();
  });
})();

/* 滚动时给导航加一层毛玻璃 */
(() => {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
