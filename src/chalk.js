const pigments = { white: '#fffef1', yellow: '#ffe679', pink: '#ffabc2' };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Bake each nib once. The dense centre leaves a broken, powdery edge and
// scattered grains. Seeded variation keeps the marks stable after an undo.
function makeNib(colour) {
  const nib = document.createElement('canvas');
  nib.width = nib.height = 32;
  const g = nib.getContext('2d');
  let seed = 197;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  g.fillStyle = colour;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const r = Math.hypot(x - 15.5, y - 15.5) / 8;
      const tooth = clamp((1.17 - r) * 3.1, 0, 1);
      const dust = r < 1.95 && rand() < .067 ? .22 : 0;
      g.globalAlpha = tooth * (.1 + .66 * rand()) + dust;
      g.fillRect(x, y, 1, 1);
    }
  }
  return nib;
}

export function createChalk(canvas) {
  const ctx = canvas.getContext('2d');
  const nibs = new Map(), strokes = [];
  let tool = null, active = null, pointer = null, edge = 1;
  const changed = () => canvas.dispatchEvent(new CustomEvent('chalkchange', {
    detail: { canUndo: strokes.length > 0 }
  }));

  // Each point is relative to the writing surface, never to the viewport.
  function ink(s, x, y, pressure) {
    const width = edge * s.size * pressure;
    if (s.tool === 'eraser') {
      ctx.beginPath();
      ctx.arc(x, y, width / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const jitter = () => (s.seed = s.seed * 16807 % 2147483647) / 2147483647 - .5;
    const size = width * (2 + .21 * jitter());
    ctx.drawImage(nibs.get(s.tool), x - size / 2 + .16 * width * jitter(),
      y - size / 2 + .16 * width * jitter(), size, size);
  }

  function draw(s, i) {
    const a = s.points;
    const x = a[i] * canvas.width, y = a[i + 1] * canvas.height, p = a[i + 2];
    if (!i) {
      ctx.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over';
      s.seed = 1697;
      s.next = 0;
      // A tap must also make a visible dot.
      ink(s, x, y, p);
      ink(s, x, y, p);
      return;
    }
    const x0 = a[i - 3] * canvas.width, y0 = a[i - 2] * canvas.height, p0 = a[i - 1];
    const length = Math.hypot(x - x0, y - y0);
    const step = Math.max(.6, edge * s.size * .19);
    for (; s.next < length; s.next += step) {
      const t = s.next / length;
      ink(s, x0 + (x - x0) * t, y0 + (y - y0) * t, p0 + (p - p0) * t);
    }
    s.next -= length;
  }

  function repaint() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of strokes) {
      for (let i = 0; i < s.points.length; i += 3) draw(s, i);
    }
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2.5,
      Math.sqrt(3200000 / (w * h)), 4096 / Math.max(w, h));
    const W = Math.max(1, Math.round(w * scale)), H = Math.max(1, Math.round(h * scale));
    edge = Math.min(W, H);
    if (canvas.width === W && canvas.height === H) return;
    canvas.width = W;
    canvas.height = H;
    repaint();
  }

  function sample(e, rect) {
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const a = active.points, i = a.length;
    if (i && Math.hypot((x - a[i - 3]) * canvas.width, (y - a[i - 2]) * canvas.height) < .5) return;
    const p = e.pointerType === 'pen' && tool !== 'eraser'
      ? .61 + .66 * Math.sqrt(clamp(e.pressure, 0, 1)) : 1;
    a.push(x, y, p);
    draw(active, i);
  }

  function finish(e) {
    if (!active || (e && e.pointerId !== pointer)) return;
    if (e?.type === 'pointerup') sample(e, canvas.getBoundingClientRect());
    const id = pointer;
    active = pointer = null;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    if(e?.type==='pointercancel'){
      strokes.pop();repaint();
    }
    changed();
  }

  function setTool(value) {
    finish();
    tool = value === 'eraser' || Object.hasOwn(pigments, value) ? value : null;
    canvas.style.pointerEvents = tool ? 'auto' : 'none';
    canvas.style.touchAction = tool ? 'none' : 'auto';
    canvas.style.cursor = tool ? 'crosshair' : '';
    if (tool && tool !== 'eraser' && !nibs.has(tool)) nibs.set(tool, makeNib(pigments[tool]));
  }

  canvas.addEventListener('pointerdown', e => {
    if (!tool || active || e.button !== 0 || (tool === 'eraser' && !strokes.length)) return;
    e.preventDefault();
    e.stopPropagation();
    resize();
    const span = Math.min(canvas.clientWidth, canvas.clientHeight);
    if (!span) return;
    canvas.setPointerCapture(e.pointerId);
    pointer = e.pointerId;
    const size = tool === 'eraser' ? clamp(span * .08, 26, 50) : clamp(span * .008, 3.3, 5.4);
    active = { tool, points: [], size: size / span };
    strokes.push(active);
    sample(e, canvas.getBoundingClientRect());
  });
  canvas.addEventListener('pointermove', e => {
    if (!active || e.pointerId !== pointer) return;
    const rect = canvas.getBoundingClientRect();
    const batch = e.getCoalescedEvents?.();
    if (batch?.length) for (const point of batch) sample(point, rect);
    sample(e, rect);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(name, finish);
  }
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);
  setTool(null);
  resize();

  return {
    setTool, resize,
    get count() { return strokes.length; },
    get canUndo() { return strokes.length > 0; },
    undo() {
      finish();
      if (!strokes.pop()) return;
      repaint();
      changed();
    },
    clear() {
      finish();
      strokes.length = 0;
      repaint();
      changed();
    }
  };
}
