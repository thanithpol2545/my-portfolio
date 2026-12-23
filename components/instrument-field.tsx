"use client";

import { useEffect, useRef } from "react";
import { createStarField } from "./star-field";

const pad = (value: number, size = 3) => String(Math.round(value)).padStart(size, "0");

export function InstrumentField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const axes = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    const hud = marker.current;
    const ruler = axes.current;
    const path = trail.current;
    if (!el || !ctx || !hud || !ruler || !path) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 1024px) and (pointer: fine)");
    const [coordinates, velocity, progress] = hud.querySelectorAll("p");
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    let x = mouse.x, y = mouse.y;
    let inside = false;
    let frame = 0;
    let render = createStarField(el, ctx);
    const positions: string[] = [];

    const updateScroll = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      progress.textContent = "SCROLL " + pad(range > 0 ? 100 * scrollY / range : 0) + "%";
    };

    const move = (event: MouseEvent) => {
      if (motion.matches) return;
      inside = true;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!desktop.matches) return;
      ruler.style.transform = "translate3d(" + mouse.x + "px," + mouse.y + "px,0)";
      coordinates.textContent = "X " + pad(mouse.x, 4) + " / Y " + pad(mouse.y, 4);
    };
    const leave = () => { inside = false; };

    const track = () => {
      const ease = .2;
      const dx = (mouse.x - x) * ease;
      const dy = (mouse.y - y) * ease;
      const speed = Math.hypot(dx, dy);
      if (speed < .001 && !positions.length) return;
      x += dx;
      y += dy;
      hud.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      if (speed > .001) positions.push(x.toFixed(1) + "," + y.toFixed(1));
      if (positions.length > 30 || speed <= .001) positions.shift();
      path.setAttribute("points", positions.join(" "));
      const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      velocity.textContent = "VEL " + pad(Math.min(999, speed * 12)) + " · θ " + pad(angle) + "°";
    };

    const draw = () => {
      // The reference advances one simulation step per display frame.
      render(1, scrollY, inside ? mouse : null);
      if (desktop.matches) track();
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      if (motion.matches) render(0, scrollY, null);
      else frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      render = createStarField(el, ctx);
      updateScroll();
      sync();
    };
    const themeObserver = new MutationObserver(resize);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    updateScroll();
    sync();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", updateScroll);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", resize);
    };
  }, []);

  return <>
    <canvas className="instrument" ref={canvas} aria-hidden="true" />
    <div className="kinetic-cursor" aria-hidden="true">
      <svg width="100%" height="100%" fill="none">
        <polyline ref={trail} stroke="var(--primary)" strokeOpacity=".45" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div className="axes" ref={axes}>
        <i className="ruler-x" /><i className="ruler-y" />
      </div>
      <div className="locator" ref={marker}>
        <div className="orbit-slow" /><div className="orbit-slower" />
        <svg width="44" height="44" fill="none" stroke="currentColor" strokeOpacity=".7">
          <path d="M.5 10V.5H10M34 .5H43.5V10M43.5 34V43.5H34M10 43.5H.5V34" />
          <circle cx="22" cy="22" r="16" strokeOpacity=".5" />
          <circle cx="22" cy="22" r="2" fill="currentColor" stroke="none" />
        </svg>
        <div className="readout">
          <b>HUD / LOCK <i className="animate-blink" /></b>
          <p>X 0000 / Y 0000</p>
          <p>VEL 000 · θ 000°</p>
          <p>SCROLL 000%</p>
        </div>
      </div>
    </div>
  </>;
}
