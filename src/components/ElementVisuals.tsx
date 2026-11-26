import type { ElementData } from '../types/chemistry';

interface VisualProps {
  element: ElementData;
}

const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

export function BohrStructureSVG({ element }: VisualProps) {
  const shells = element.shells;
  const maxShells = shells.length;
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const minR = 28;
  const maxR = 114;
  const step = maxShells > 1 ? (maxR - minR) / (maxShells - 1) : 0;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-56 h-56 select-none"
        role="img"
        aria-label={`Cấu trúc nguyên tử Bohr của ${element.viName}`}
      >
        {/* Subtle radial glow */}
        <defs>
          <radialGradient id={`nucleus-grad-${element.number}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
        </defs>

        {/* Electron shells */}
        {shells.map((count, sIdx) => {
          const r = maxShells === 1 ? 66 : minR + sIdx * step;
          const electrons = Array.from({ length: count }, (_, eIdx) => {
            const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
            return {
              x: cx + r * Math.cos(angle),
              y: cy + r * Math.sin(angle),
            };
          });
          const isOuter = sIdx === shells.length - 1;
          return (
            <g key={sIdx}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={isOuter ? '#0EA5E9' : '#CBD5E1'}
                strokeWidth={isOuter ? 1.6 : 1.1}
                strokeDasharray={isOuter ? undefined : '3 3'}
              />
              {electrons.map((pos, eIdx) => (
                <circle
                  key={eIdx}
                  cx={pos.x}
                  cy={pos.y}
                  r={isOuter ? 4.2 : 3.2}
                  fill={isOuter ? '#F43F5E' : '#0284C7'}
                  stroke="#FFFFFF"
                  strokeWidth={1.2}
                />
              ))}
            </g>
          );
        })}

        {/* Nucleus */}
        <circle
          cx={cx}
          cy={cy}
          r={18}
          fill={`url(#nucleus-grad-${element.number})`}
          stroke="#E0F2FE"
          strokeWidth={2}
        />
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          className="fill-white font-display font-bold text-[11px]"
        >
          +{element.protons}
        </text>
      </svg>

      <div className="mt-2 flex flex-wrap justify-center gap-2 text-xs text-slate-600">
        {shells.map((cnt, idx) => (
          <span key={idx} className="font-mono tabular-nums">
            {SHELL_NAMES[idx]}: <strong className="text-slate-900">{cnt}</strong>
            {idx < shells.length - 1 ? ' ·' : ''}
          </span>
        ))}
      </div>
    </div>
  );
}

interface SubshellBoxes {
  label: string;
  capacity: number;
  orbitals: number;
  electrons: number;
}

function parseValenceOrbitals(valenceConfig: string): SubshellBoxes[] {
  const supers: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  };
  const normalized = valenceConfig.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => supers[c] ?? c);
  const regex = /(\d)([spdf])(\d+)/g;
  const result: SubshellBoxes[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(normalized)) !== null) {
    const sub = match[2];
    const electrons = parseInt(match[3], 10);
    const orbitals = sub === 's' ? 1 : sub === 'p' ? 3 : sub === 'd' ? 5 : 7;
    result.push({
      label: `${match[1]}${sub}`,
      capacity: orbitals * 2,
      orbitals,
      electrons,
    });
  }
  return result;
}

export function OrbitalDiagramSVG({ element }: VisualProps) {
  const subshells = parseValenceOrbitals(element.valenceConfig);
  const block = element.block;

  return (
    <div className="space-y-4">
      {/* Geometric Orbital Shape */}
      <div className="flex items-center justify-center gap-4">
        <svg
          viewBox="0 0 180 110"
          className="w-44 h-28 bg-slate-50/80 rounded-2xl border border-slate-200/80"
          role="img"
          aria-label={`Hình dạng obitan khối ${block} của ${element.symbol}`}
        >
          {/* Coordinate Axes */}
          <line x1="90" y1="8" x2="90" y2="102" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="20" y1="55" x2="160" y2="55" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 2" />

          {block === 's' && (
            <g>
              <circle cx="90" cy="55" r="32" fill="#BAE6FD" fillOpacity="0.6" stroke="#0284C7" strokeWidth="2" />
              <ellipse cx="90" cy="55" rx="32" ry="10" fill="none" stroke="#0369A1" strokeWidth="1" strokeDasharray="3 2" />
              <text x="148" y="22" className="fill-sky-700 font-mono text-[11px] font-bold">AO s</text>
            </g>
          )}

          {block === 'p' && (
            <g>
              <ellipse cx="64" cy="55" rx="25" ry="15" fill="#FECDD3" fillOpacity="0.7" stroke="#E11D48" strokeWidth="1.8" />
              <ellipse cx="116" cy="55" rx="25" ry="15" fill="#BAE6FD" fillOpacity="0.7" stroke="#0284C7" strokeWidth="1.8" />
              <circle cx="90" cy="55" r="3" fill="#1E293B" />
              <text x="144" y="22" className="fill-rose-700 font-mono text-[11px] font-bold">AO p</text>
            </g>
          )}

          {block === 'd' && (
            <g>
              <ellipse cx="70" cy="36" rx="14" ry="22" transform="rotate(-45 70 36)" fill="#FDE68A" fillOpacity="0.75" stroke="#D97706" strokeWidth="1.6" />
              <ellipse cx="110" cy="74" rx="14" ry="22" transform="rotate(-45 110 74)" fill="#FDE68A" fillOpacity="0.75" stroke="#D97706" strokeWidth="1.6" />
              <ellipse cx="110" cy="36" rx="14" ry="22" transform="rotate(45 110 36)" fill="#BAE6FD" fillOpacity="0.75" stroke="#0284C7" strokeWidth="1.6" />
              <ellipse cx="70" cy="74" rx="14" ry="22" transform="rotate(45 70 74)" fill="#BAE6FD" fillOpacity="0.75" stroke="#0284C7" strokeWidth="1.6" />
              <circle cx="90" cy="55" r="3" fill="#1E293B" />
              <text x="144" y="22" className="fill-amber-700 font-mono text-[11px] font-bold">AO d</text>
            </g>
          )}

          {block === 'f' && (
            <g>
              {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                <ellipse
                  key={deg}
                  cx="90"
                  cy="31"
                  rx="8"
                  ry="22"
                  transform={`rotate(${deg} 90 55)`}
                  fill={idx % 2 === 0 ? '#DDD6FE' : '#FDE68A'}
                  fillOpacity="0.65"
                  stroke={idx % 2 === 0 ? '#7C3AED' : '#D97706'}
                  strokeWidth="1.3"
                />
              ))}
              <circle cx="90" cy="55" r="3" fill="#1E293B" />
              <text x="144" y="22" className="fill-violet-700 font-mono text-[11px] font-bold">AO f</text>
            </g>
          )}
        </svg>
      </div>

      {/* Quantum Boxes (Hund's rule) */}
      <div className="space-y-2.5">
        <p className="text-xs font-medium text-slate-500 text-center">
          Ô lượng tử phân lớp hóa trị ({element.valenceConfig})
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {subshells.map((sub) => {
            const boxes = Array.from({ length: sub.orbitals }, (_, idx) => {
              const hasUp = idx < sub.electrons;
              const hasDown = idx + sub.orbitals < sub.electrons;
              return { hasUp, hasDown };
            });
            return (
              <div key={sub.label} className="flex flex-col items-center gap-1">
                <div className="flex">
                  {boxes.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="w-7 h-7 border border-slate-300 bg-white first:rounded-l-lg last:rounded-r-lg -ml-px first:ml-0 flex items-center justify-center font-mono text-xs font-bold"
                    >
                      <span className={b.hasUp ? 'text-sky-600' : 'text-transparent'}>↑</span>
                      <span className={b.hasDown ? 'text-rose-500' : 'text-transparent'}>↓</span>
                    </div>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-600">{sub.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MaterialSpecimenSVG({ element }: VisualProps) {
  const color = element.materialColor || '#60A5FA';
  const theme = element.materialTheme;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 240 160"
        className="w-60 h-40 rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/80 border border-slate-200/80"
        role="img"
        aria-label={element.materialCaption}
      >
        <defs>
          <linearGradient id={`mat-grad-${element.number}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="55%" stopColor={color} stopOpacity="0.65" />
            <stop offset="100%" stopColor="#1E293B" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Soft bench shadow */}
        <ellipse cx="120" cy="136" rx="68" ry="10" fill="#CBD5E1" fillOpacity="0.45" />

        {theme === 'gas-tube' && (
          <g>
            <rect x="44" y="60" width="152" height="36" rx="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
            <rect x="52" y="66" width="136" height="24" rx="12" fill={color} fillOpacity="0.75" />
            <rect x="34" y="66" width="14" height="24" rx="4" fill="#64748B" />
            <rect x="192" y="66" width="14" height="24" rx="4" fill="#64748B" />
            <line x1="65" y1="72" x2="175" y2="72" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.75" />
          </g>
        )}

        {(theme === 'crystal' || theme === 'gem') && (
          <g>
            <polygon points="120,22 158,54 148,124 92,124 82,54" fill={`url(#mat-grad-${element.number})`} stroke="#475569" strokeWidth="1.5" />
            <polygon points="120,22 158,54 120,76 82,54" fill="#FFFFFF" fillOpacity="0.32" />
            <polygon points="120,76 158,54 148,124 120,124" fill="#0F172A" fillOpacity="0.12" />
            <polygon points="82,78 96,92 86,126 68,118" fill={color} fillOpacity="0.7" stroke="#475569" strokeWidth="1.2" />
          </g>
        )}

        {theme === 'metal-ingot' && (
          <g>
            <polygon points="56,96 84,56 174,56 184,96" fill={`url(#mat-grad-${element.number})`} stroke="#475569" strokeWidth="1.6" />
            <polygon points="56,96 184,96 174,122 46,122" fill="#94A3B8" fillOpacity="0.65" stroke="#475569" strokeWidth="1.6" />
            <polygon points="174,56 184,96 174,122 164,84" fill="#475569" fillOpacity="0.35" />
            <text x="115" y="84" textAnchor="middle" className="fill-slate-900 font-display font-extrabold text-lg">
              {element.symbol}
            </text>
          </g>
        )}

        {theme === 'liquid-flask' && (
          <g>
            <path d="M106,24 L134,24 L134,54 L164,116 C167,123 162,130 154,130 L86,130 C78,130 73,123 76,116 L106,54 Z" fill="#FFFFFF" fillOpacity="0.85" stroke="#64748B" strokeWidth="2" />
            <path d="M88,92 L152,92 L162,115 C164,121 160,126 153,126 L87,126 C80,126 76,121 78,115 Z" fill={color} fillOpacity="0.82" />
            <ellipse cx="120" cy="92" rx="32" ry="4" fill={color} />
            <rect x="102" y="20" width="36" height="6" rx="3" fill="#94A3B8" />
          </g>
        )}

        {theme === 'wire-coil' && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                cx={92 + i * 14}
                cy="82"
                rx="22"
                ry="38"
                fill="none"
                stroke={color}
                strokeWidth="6"
              />
            ))}
            <path d="M52,110 Q72,110 82,98" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
            <path d="M168,108 Q182,116 196,112" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {theme === 'semiconductor' && (
          <g>
            <ellipse cx="120" cy="84" rx="58" ry="44" fill={`url(#mat-grad-${element.number})`} stroke="#334155" strokeWidth="2" />
            <g stroke="#E2E8F0" strokeOpacity="0.5" strokeWidth="0.9">
              <line x1="78" y1="62" x2="162" y2="62" />
              <line x1="68" y1="84" x2="172" y2="84" />
              <line x1="78" y1="106" x2="162" y2="106" />
              <line x1="95" y1="46" x2="95" y2="122" />
              <line x1="120" y1="40" x2="120" y2="128" />
              <line x1="145" y1="46" x2="145" y2="122" />
            </g>
          </g>
        )}

        {theme === 'powder' && (
          <g>
            <ellipse cx="120" cy="118" rx="64" ry="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M74,116 Q120,44 166,116 Z" fill={color} stroke="#991B1B" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="105" cy="96" r="2" fill="#FFFFFF" fillOpacity="0.6" />
            <circle cx="126" cy="88" r="1.8" fill="#FFFFFF" fillOpacity="0.6" />
            <circle cx="136" cy="104" r="2.2" fill="#FFFFFF" fillOpacity="0.6" />
          </g>
        )}

        {theme === 'radioactive' && (
          <g>
            <circle cx="120" cy="80" r="44" fill={color} fillOpacity="0.18" />
            <circle cx="120" cy="80" r="30" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="2" />
            <circle cx="120" cy="80" r="8" fill="#1E293B" />
            {[0, 120, 240].map((deg) => (
              <path
                key={deg}
                d="M120,80 L108,54 A28,28 0 0,1 132,54 Z"
                transform={`rotate(${deg} 120 80)`}
                fill="#1E293B"
                fillOpacity="0.82"
              />
            ))}
          </g>
        )}

        {/* Corner element badge inside frame */}
        <text x="14" y="24" className="fill-slate-500 font-mono text-[11px] font-semibold">
          Z={element.number} · {element.symbol}
        </text>
      </svg>
      <p className="mt-2 text-xs text-slate-600 text-center max-w-[15rem] leading-relaxed">
        {element.materialCaption}
      </p>
    </div>
  );
}
