type Point = { x: number; y: number };

const turn = 2 * Math.PI;
const random = (min: number, max: number) => min + Math.random() * (max - min);

// Separate the scroll-relative stars from the drifting constellation layer.
export function createStarField(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight || 1;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  const theme = getComputedStyle(document.documentElement);
  const ink = theme.getPropertyValue("--foreground");
  const accent = theme.getPropertyValue("--primary");
  const transparent = "hsl(" + theme.getPropertyValue("--b44-primary") + " / 0)";
  const count = (area: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Math.round(width * height / area)));
  const position = () => ({ x: random(0, width), y: random(0, height) });
  const nodes = Array.from({ length: count(30000, 18, 64) }, () => ({
    ...position(), vx: random(-.14, .14), vy: random(-.14, .14), radius: random(.6, 1.9),
  }));
  const stars = Array.from({ length: count(11000, 45, 170) }, () => ({
    ...position(), radius: random(.35, 1.45), phase: random(0, turn),
    frequency: random(.4, 1.9), depth: random(.25, 1.2),
  }));

  function launch() {
    const right = Math.random() > .35;
    const angle = Math.PI / 5.2;
    const speed = random(7, 12);
    return {
      x: random(0, width * .55) + (right ? 0 : width * .45),
      y: random(0, height / 2),
      vx: (right ? 1 : -1) * speed * Math.cos(angle),
      vy: speed * Math.sin(angle),
      length: random(3.6, 6),
      life: 1,
    };
  }

  let elapsed = 0;
  let countdown = 160;
  // Each meteor expires in 91 frames, well before the next launch.
  let meteor: ReturnType<typeof launch> | undefined;

  function dot(x: number, y: number, radius: number, alpha: number, color = ink) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, turn);
    ctx.fill();
  }

  function link(a: Point, b: Point, range: number, alpha: number, color: string) {
    const weight = 1 - ((a.x - b.x) ** 2 + (a.y - b.y) ** 2) / (range * range);
    if (weight <= 0) return;
    ctx.globalAlpha = weight * alpha;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  return (step: number, scroll: number, pointer: Point | null) => {
    elapsed += step;
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      const y = (star.y - scroll * .06 * star.depth) % height;
      const light = .27 + .17 * Math.sin(elapsed * .02 * star.frequency + star.phase);
      dot(star.x, y < 0 ? y + height : y, star.radius, light);
    }
    for (const node of nodes) {
      node.x += step * node.vx;
      node.y += step * node.vy;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) link(node, nodes[j], 124, .22, ink);
      if (pointer) link(node, pointer, 190, .55, accent);
      dot(node.x, node.y, node.radius, .3);
    }

    countdown -= step;
    if (countdown <= 0) {
      meteor = launch();
      countdown = random(200, 460);
    }
    if (!meteor) return;
    const m = meteor;
    m.x += m.vx * step;
    m.y += m.vy * step;
    m.life -= .011 * step;
    if (m.life <= 0 || m.x < -180 || m.x > width + 180 || m.y > height + 180) {
      meteor = undefined;
      return;
    }
    const tx = m.x - m.vx * m.length;
    const ty = m.y - m.vy * m.length;
    const trail = ctx.createLinearGradient(m.x, m.y, tx, ty);
    trail.addColorStop(0, accent);
    trail.addColorStop(1, transparent);
    ctx.globalAlpha = .8 * m.life;
    ctx.strokeStyle = trail;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    dot(m.x, m.y, 1.7, .85 * m.life, accent);
  };
}
