import React, { useEffect, useRef } from 'react';

/**
 * A smooth, flowing "silk ribbon" cursor trail.
 *
 * Adapted from Cursify's Canvas Cursor component
 * (https://cursify.ui-layouts.com/components/canvas-cursor), itself built
 * on a classic spring-physics trailing-line technique. Rewritten in
 * TypeScript for this project and re-themed to the site's orange / amber /
 * rose palette instead of the original's rainbow hue cycle.
 *
 * How it works: several "Line" trails are each a chain of "Node" points.
 * Every frame, the first node eases toward the live cursor position via a
 * spring, and every following node eases toward the node before it — the
 * classic silk-ribbon trailing effect. Lines are drawn as smooth quadratic
 * curves through their nodes and blended with the "lighter" composite mode
 * so overlapping trails brighten each other, giving the glowing look.
 */

interface Point {
  x: number;
  y: number;
}

class Node {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
}

const THEME_COLORS = [
  { r: 249, g: 115, b: 22 }, // orange-500
  { r: 251, g: 191, b: 36 }, // amber-400
  { r: 244, g: 63, b: 94 },  // rose-500
];

const lerpColor = (t: number) => {
  const stops = THEME_COLORS;
  const scaled = t * (stops.length - 1);
  const i = Math.min(Math.floor(scaled), stops.length - 2);
  const localT = scaled - i;
  const a = stops[i];
  const b = stops[i + 1];
  return {
    r: Math.round(a.r + (b.r - a.r) * localT),
    g: Math.round(a.g + (b.g - a.g) * localT),
    b: Math.round(a.b + (b.b - a.b) * localT),
  };
};

const CONFIG = {
  friction: 0.5,
  trails: 20,
  size: 50,
  dampening: 0.25,
  tension: 0.98,
};

class Line {
  spring: number;
  friction: number;
  nodes: Node[] = [];

  constructor(spring: number, pos: Point) {
    this.spring = spring + 0.1 * Math.random() - 0.02;
    this.friction = CONFIG.friction + 0.01 * Math.random() - 0.002;
    for (let i = 0; i < CONFIG.size; i++) {
      const node = new Node();
      node.x = pos.x;
      node.y = pos.y;
      this.nodes.push(node);
    }
  }

  update(pos: Point) {
    let spring = this.spring;
    let node = this.nodes[0];
    node.vx += (pos.x - node.x) * spring;
    node.vy += (pos.y - node.y) * spring;

    for (let i = 0; i < this.nodes.length; i++) {
      node = this.nodes[i];
      if (i > 0) {
        const prev = this.nodes[i - 1];
        node.vx += (prev.x - node.x) * spring;
        node.vy += (prev.y - node.y) * spring;
        node.vx += prev.vx * CONFIG.dampening;
        node.vy += prev.vy * CONFIG.dampening;
      }
      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      spring *= CONFIG.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    let x = this.nodes[0].x;
    let y = this.nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(x, y);

    for (let i = 1; i < this.nodes.length - 2; i++) {
      const a = this.nodes[i];
      const b = this.nodes[i + 1];
      x = 0.5 * (a.x + b.x);
      y = 0.5 * (a.y + b.y);
      ctx.quadraticCurveTo(a.x, a.y, x, y);
    }

    const len = this.nodes.length;
    const a = this.nodes[len - 2];
    const b = this.nodes[len - 1];
    ctx.quadraticCurveTo(a.x, a.y, b.x, b.y);
    ctx.stroke();
    ctx.closePath();
  }
}

const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    // Skip entirely on touch devices or when the user asked for reduced motion.
    if (prefersReducedMotion || !hasFinePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let running = true;
    let lines: Line[] = [];
    const pos: Point = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let hasMoved = false;

    // Slow color oscillator — smoothly drifts back and forth across the
    // theme gradient instead of the original's rainbow hue cycle.
    let phase = Math.random() * Math.PI * 2;
    const frequency = 0.0015;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const initLines = () => {
      lines = [];
      for (let i = 0; i < CONFIG.trails; i++) {
        lines.push(new Line(0.4 + (i / CONFIG.trails) * 0.025, pos));
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        initLines();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId: number;
    const render = () => {
      if (!running) return;

      if (hasMoved) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'lighter';

        phase += frequency;
        const t = 0.5 + 0.5 * Math.sin(phase); // oscillates 0 -> 1 -> 0
        const { r, g, b } = lerpColor(t);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.2)`;
        ctx.lineWidth = 1.2;

        for (const line of lines) {
          line.update(pos);
          line.draw(ctx);
        }
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      running = false;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none mix-blend-screen"
      aria-hidden="true"
    />
  );
};

export default CursorTrail;
