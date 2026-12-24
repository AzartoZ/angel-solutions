/**
 * Dual side Matrix falling code-token canvases using requestAnimationFrame,
 * throttled to ~15 fps, paused when document.hidden or viewport < 980px,
 * and completely disabled under prefers-reduced-motion: reduce.
 */
export function initMatrixCanvases() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const left = document.getElementById('matrix-left');
  const right = document.getElementById('matrix-right');
  if (!left || !right || reducedMotion.matches) return;

  const tokens = ['<', '>', '/', '{', '}', 'const', 'fn', '=>', '0', '1', ';', '()', '[]'];
  const fontSize = 13;

  function createState(canvas) {
    const ctx = canvas.getContext('2d');
    return { canvas, ctx, drops: [], width: 0, height: 0 };
  }

  const states = [createState(left), createState(right)];

  function resizeAll() {
    if (window.innerWidth <= 980) return;
    states.forEach((st) => {
      st.width = st.canvas.offsetWidth || 185;
      st.height = window.innerHeight;
      st.canvas.width = st.width;
      st.canvas.height = st.height;
      const cols = Math.max(2, Math.floor(st.width / 22));
      st.drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -30));
    });
  }

  resizeAll();
  window.addEventListener('resize', resizeAll, { passive: true });

  let lastFrame = 0;
  let rafId = 0;

  function drawFrame(now) {
    if (reducedMotion.matches) return;
    rafId = requestAnimationFrame(drawFrame);

    if (document.hidden || window.innerWidth <= 980) return;
    if (now - lastFrame < 66) return;
    lastFrame = now;

    states.forEach((st) => {
      const { ctx, width, height, drops } = st;
      if (!ctx || !width || !height) return;
      ctx.fillStyle = 'rgba(3, 31, 22, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const token = tokens[Math.floor(Math.random() * tokens.length)];
        const x = i * 22;
        const y = drops[i] * 18;
        const r = Math.random();

        if (r > 0.93) ctx.fillStyle = '#f3e5ab';
        else if (r > 0.80) ctx.fillStyle = '#d4af37';
        else if (r > 0.40) ctx.fillStyle = '#1f9d6b';
        else ctx.fillStyle = '#0f5c3e';

        ctx.fillText(token, x, y);
        if (y > height && Math.random() > 0.95) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    });
  }

  rafId = requestAnimationFrame(drawFrame);

  reducedMotion.addEventListener('change', (e) => {
    if (e.matches && rafId) {
      cancelAnimationFrame(rafId);
    }
  });
}
