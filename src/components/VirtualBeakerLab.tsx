import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type LabExperiment = 'water' | 'cuso4' | 'sodium' | 'precipitate';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  kind: 'liquid' | 'bubble' | 'precipitate' | 'sodium';
  color: string;
}

const EXPERIMENTS: Array<{
  id: LabExperiment;
  label: string;
  formula: string;
  description: string;
  liquidColor: string;
}> = [
  {
    id: 'water',
    label: 'Nước tinh khiết',
    formula: 'H₂O (l)',
    description: 'Quan sát chuyển động chất lỏng và áp suất thành bình khi nghiêng cốc thủy tinh.',
    liquidColor: '#38BDF8',
  },
  {
    id: 'cuso4',
    label: 'Dung dịch CuSO₄',
    formula: 'Cu²⁺ + SO₄²⁻',
    description: 'Dung dịch muối đồng(II) sunfat màu xanh lam đặc trưng do phức [Cu(H₂O)₆]²⁺.',
    liquidColor: '#0284C7',
  },
  {
    id: 'sodium',
    label: 'Natri + Nước',
    formula: '2Na + 2H₂O → 2NaOH + H₂↑',
    description: 'Mẩu natri nổi trên mặt nước, chạy tròn và giải phóng bọt khí H₂ nổi lên.',
    liquidColor: '#7DD3FC',
  },
  {
    id: 'precipitate',
    label: 'Kết tủa BaSO₄',
    formula: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl',
    description: 'Các tinh thể kết tủa trắng BaSO₄ lắng dần xuống đáy cốc khi nghiêng hoặc lắc.',
    liquidColor: '#BAE6FD',
  },
];

export function VirtualBeakerLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [experiment, setExperiment] = useState<LabExperiment>('water');
  const [tiltDeg, setTiltDeg] = useState(0);
  const [temperatureC, setTemperatureC] = useState(25);
  const [resetTick, setResetTick] = useState(0);

  const tiltRef = useRef(tiltDeg);
  const tempRef = useRef(temperatureC);
  const expRef = useRef(experiment);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartTiltRef = useRef(0);

  useEffect(() => {
    tiltRef.current = tiltDeg;
  }, [tiltDeg]);

  useEffect(() => {
    tempRef.current = temperatureC;
  }, [temperatureC]);

  useEffect(() => {
    expRef.current = experiment;
  }, [experiment]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const beakerCx = width / 2;
    const beakerCy = height / 2 + 12;
    const beakerW = 200;
    const beakerH = 240;

    const currentExp = EXPERIMENTS.find((e) => e.id === experiment)!;

    // Seed particles in local beaker coordinates (centered at 0,0)
    const particles: Particle[] = [];
    for (let i = 0; i < 115; i++) {
      particles.push({
        x: (Math.random() - 0.5) * (beakerW - 26),
        y: 10 + Math.random() * (beakerH / 2 - 22),
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: 6 + Math.random() * 2.5,
        kind: 'liquid',
        color: currentExp.liquidColor,
      });
    }

    if (experiment === 'sodium') {
      particles.push({
        x: 0,
        y: -15,
        vx: 1.4,
        vy: 0,
        radius: 10,
        kind: 'sodium',
        color: '#E2E8F0',
      });
    } else if (experiment === 'precipitate') {
      for (let i = 0; i < 28; i++) {
        particles.push({
          x: (Math.random() - 0.5) * (beakerW - 30),
          y: -15 + Math.random() * 80,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.4,
          radius: 4.5,
          kind: 'precipitate',
          color: '#FFFFFF',
        });
      }
    }

    let rafId = 0;
    let frame = 0;

    const step = () => {
      frame++;
      const angleRad = (tiltRef.current * Math.PI) / 180;
      const gMag = 0.24;
      // Gravity vector projected into beaker's local rotated frame
      const gx = Math.sin(angleRad) * gMag;
      const gy = Math.cos(angleRad) * gMag;
      const thermalJitter = 0.04 + (tempRef.current / 100) * 0.35;

      // Spawn reaction bubbles for sodium experiment
      if (expRef.current === 'sodium' && frame % 8 === 0) {
        const na = particles.find((p) => p.kind === 'sodium');
        if (na && particles.length < 185) {
          particles.push({
            x: na.x + (Math.random() - 0.5) * 14,
            y: na.y,
            vx: (Math.random() - 0.5) * 0.8,
            vy: -1.6 - Math.random() * 1.1,
            radius: 2.5 + Math.random() * 2,
            kind: 'bubble',
            color: '#F8FAFC',
          });
        }
      }

      // Physics update
      const halfW = beakerW / 2 - 8;
      const halfH = beakerH / 2 - 8;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.kind === 'bubble') {
          p.vx -= gx * 1.6;
          p.vy -= gy * 1.8;
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -halfH + 10) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          const gravityScale = p.kind === 'precipitate' ? 1.35 : p.kind === 'sodium' ? 0.45 : 1;
          p.vx += gx * gravityScale + (Math.random() - 0.5) * thermalJitter;
          p.vy += gy * gravityScale + (Math.random() - 0.5) * thermalJitter;

          if (p.kind === 'sodium') {
            p.vx += Math.sin(frame * 0.09) * 0.14;
          }

          p.vx *= 0.96;
          p.vy *= 0.96;
          p.x += p.vx;
          p.y += p.vy;
        }

        // Beaker inner wall constraints
        if (p.x < -halfW + p.radius) {
          p.x = -halfW + p.radius;
          p.vx *= -0.45;
        } else if (p.x > halfW - p.radius) {
          p.x = halfW - p.radius;
          p.vx *= -0.45;
        }
        if (p.y > halfH - p.radius) {
          p.y = halfH - p.radius;
          p.vy *= -0.35;
        } else if (p.y < -halfH + p.radius) {
          p.y = -halfH + p.radius;
          p.vy *= -0.35;
        }
      }

      // Simple pairwise repulsion for liquid/precipitate cohesion & non-overlap
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.kind === 'bubble') continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (b.kind === 'bubble') continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.radius + b.radius + 1.5;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.0001 && distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq);
            const overlap = (minDist - dist) * 0.38;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            a.vx -= nx * overlap * 0.15;
            a.vy -= ny * overlap * 0.15;
            b.vx += nx * overlap * 0.15;
            b.vy += ny * overlap * 0.15;
          }
        }
      }

      // --- Render Lab Scene ---
      ctx.clearRect(0, 0, width, height);

      // Soft lab backdrop & wooden/slate lab bench
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#F8FBFF');
      bgGrad.addColorStop(1, '#EEF4FA');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Lab bench surface
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(0, height - 42, width, 42);
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(0, height - 42);
      ctx.lineTo(width, height - 42);
      ctx.stroke();

      // Rotate canvas around beaker center
      ctx.save();
      ctx.translate(beakerCx, beakerCy);
      ctx.rotate(angleRad);

      // Glass beaker interior fill
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.roundRect(-beakerW / 2, -beakerH / 2, beakerW, beakerH, [4, 4, 22, 22]);
      ctx.fill();

      // Draw particles inside clipped beaker
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-beakerW / 2 + 4, -beakerH / 2 + 4, beakerW - 8, beakerH - 8, [2, 2, 18, 18]);
      ctx.clip();

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.kind === 'liquid') {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.72;
          ctx.fill();
          ctx.globalAlpha = 1;
        } else if (p.kind === 'precipitate') {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1;
          ctx.fill();
          ctx.stroke();
        } else if (p.kind === 'sodium') {
          ctx.fillStyle = '#E2E8F0';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.5;
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.font = 'bold 9px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Na', p.x, p.y + 3);
        } else {
          ctx.strokeStyle = '#FFFFFF';
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.lineWidth = 1;
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();

      // Beaker graduation marks (ml)
      ctx.strokeStyle = '#64748B';
      ctx.fillStyle = '#475569';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      [
        { y: 65, label: '100 ml' },
        { y: 15, label: '200 ml' },
        { y: -35, label: '300 ml' },
        { y: -85, label: '400 ml' },
      ].forEach((m) => {
        ctx.beginPath();
        ctx.moveTo(-beakerW / 2 + 12, m.y);
        ctx.lineTo(-beakerW / 2 + 28, m.y);
        ctx.stroke();
        ctx.fillText(m.label, -beakerW / 2 + 32, m.y + 3);
      });

      // Beaker outline & rim
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-beakerW / 2, -beakerH / 2, beakerW, beakerH, [4, 4, 22, 22]);
      ctx.stroke();

      // Top glass rim highlight
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-beakerW / 2 - 8, -beakerH / 2);
      ctx.lineTo(beakerW / 2 + 8, -beakerH / 2);
      ctx.stroke();

      ctx.restore();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [experiment, resetTick]);

  const activeInfo = EXPERIMENTS.find((e) => e.id === experiment)!;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive Canvas */}
      <div className="lg:col-span-7 bg-[#FAFBFD] rounded-3xl border border-slate-200/80 p-4 flex flex-col items-center justify-center">
        <canvas
          ref={canvasRef}
          width={560}
          height={360}
          data-testid="virtual-lab-canvas"
          onPointerDown={(e) => {
            draggingRef.current = true;
            dragStartXRef.current = e.clientX;
            dragStartTiltRef.current = tiltDeg;
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            const delta = (e.clientX - dragStartXRef.current) * 0.25;
            const next = Math.max(-45, Math.min(45, Math.round(dragStartTiltRef.current + delta)));
            setTiltDeg(next);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerLeave={() => {
            draggingRef.current = false;
          }}
          className="w-full max-w-[560px] h-auto rounded-2xl border border-slate-200 cursor-grab active:cursor-grabbing touch-none"
        />
        <p className="text-xs text-slate-500 mt-2.5 text-center">
          Kéo ngang trực tiếp trên khung thí nghiệm hoặc dùng thanh trượt bên phải để nghiêng cốc thủy tinh.
        </p>
      </div>

      {/* Right: Controls */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-5 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-900">
              Chọn mẫu thí nghiệm trong cốc
            </h3>
            <div className="grid grid-cols-2 gap-2 mt-2.5">
              {EXPERIMENTS.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setExperiment(exp.id)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    experiment === exp.id
                      ? 'bg-sky-50 border-sky-300 text-sky-950 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-display font-bold text-xs">{exp.label}</div>
                  <div className="font-mono text-[11px] text-slate-500 mt-0.5 truncate">
                    {exp.formula}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-sky-50/60 border border-sky-200/70 p-3.5 text-xs text-slate-700 leading-relaxed">
            <strong className="text-sky-900 font-mono block mb-1">{activeInfo.formula}</strong>
            {activeInfo.description}
          </div>

          {/* Tilt Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="beaker-tilt">Góc nghiêng cốc thủy tinh</label>
              <span className="font-mono tabular-nums text-sky-700">{tiltDeg}°</span>
            </div>
            <input
              id="beaker-tilt"
              type="range"
              min={-45}
              max={45}
              step={1}
              value={tiltDeg}
              onChange={(e) => setTiltDeg(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="beaker-temp">Nhiệt độ dung dịch (dao động nhiệt)</label>
              <span className="font-mono tabular-nums text-rose-600">{temperatureC} °C</span>
            </div>
            <input
              id="beaker-temp"
              type="range"
              min={5}
              max={95}
              step={1}
              value={temperatureC}
              onChange={(e) => setTemperatureC(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setTiltDeg(0);
            setTemperatureC(25);
            setResetTick((t) => t + 1);
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Đặt lại cốc thí nghiệm</span>
        </button>
      </div>
    </div>
  );
}
