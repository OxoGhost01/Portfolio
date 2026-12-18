import { useEffect, useRef } from "react";

type Star = { angle: number; dist: number; size: number; alpha: number; phase: number; speed: number; big: boolean };
type Shooter = { x: number; y: number; length: number; duration: number; start: number };

const TURN_MS = 200_000;
const SHOOTERS = 8;
const TRAVEL = 600;

export default function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let radius = 0;
    let frame = 0;

    function resize() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      width = innerWidth;
      height = innerHeight;
      radius = Math.hypot(width, height) / 2;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    // The field is a disc that covers the screen while it turns, so it holds more stars than the screen shows.
    const disc = (Math.PI * radius * radius) / (width * height);
    const bright = Math.round(Math.max(150, (width * height) / 4500) * disc);
    const faint = Math.round(Math.max(220, (width * height) / 2600) * disc);
    const stars: Star[] = Array.from({ length: bright + faint }, (_, i) => {
      const big = i < bright;
      return {
        angle: Math.random() * Math.PI * 2,
        dist: Math.sqrt(Math.random()),
        size: big ? 0.9 + Math.random() * 1.25 : 0.5 + Math.random() * 0.7,
        alpha: big ? 0.6 + Math.random() * 0.4 : 0.25 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: (Math.PI * 2) / (2000 + Math.random() * 3000),
        big,
      };
    });

    const newShooter = (now: number, delay: number): Shooter => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.3,
      length: 50 + Math.random() * 70,
      duration: 6000 + Math.random() * 4000,
      start: now + delay,
    });
    const shooters = Array.from({ length: SHOOTERS }, () => newShooter(performance.now(), Math.random() * 8000));

    function drawShooters(t: number) {
      ctx!.save();
      ctx!.lineWidth = 2;
      ctx!.lineCap = "round";
      ctx!.shadowColor = "rgba(255, 255, 255, 0.85)";
      ctx!.shadowBlur = 9;
      for (let i = 0; i < shooters.length; i++) {
        const s = shooters[i];
        const p = (t - s.start) / s.duration;
        if (p < 0) continue;
        if (p >= 1) {
          shooters[i] = newShooter(t, 0);
          continue;
        }
        const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const fade = p < 0.1 ? p / 0.1 : 1 - (p - 0.1) / 0.9;
        const tailX = s.x + eased * TRAVEL;
        const tailY = s.y + eased * TRAVEL;
        const headX = tailX + s.length * Math.SQRT1_2;
        const headY = tailY + s.length * Math.SQRT1_2;
        const gradient = ctx!.createLinearGradient(tailX, tailY, headX, headY);
        gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
        gradient.addColorStop(1, `rgba(255, 255, 255, ${0.95 * fade})`);
        ctx!.strokeStyle = gradient;
        ctx!.beginPath();
        ctx!.moveTo(tailX, tailY);
        ctx!.lineTo(headX, headY);
        ctx!.stroke();
      }
      ctx!.restore();
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = "#fff";
      const turn = reduce ? 0 : (t / TURN_MS) * Math.PI * 2;
      const cx = width / 2;
      const cy = height / 2;
      for (const s of stars) {
        const x = cx + Math.cos(s.angle + turn) * s.dist * radius;
        const y = cy + Math.sin(s.angle + turn) * s.dist * radius;
        if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;
        ctx!.globalAlpha = s.alpha * (reduce ? 1 : 0.75 + 0.25 * Math.sin(t * s.speed + s.phase));
        if (s.big) {
          ctx!.beginPath();
          ctx!.arc(x, y, s.size, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          ctx!.fillRect(x, y, s.size, s.size);
        }
      }
      ctx!.globalAlpha = 1;
      if (!reduce) drawShooters(t);
    }

    const loop = (t: number) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    if (reduce) draw(0);
    else frame = requestAnimationFrame(loop);

    const onResize = () => {
      resize();
      if (reduce) draw(0);
    };
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <div className="nebula" />
      <i className="blob blob-1" />
      <i className="blob blob-2" />
      <i className="blob blob-3" />
      <canvas ref={ref} />
    </div>
  );
}
