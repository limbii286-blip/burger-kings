import type { ReactNode } from 'react';

export interface RadialAction {
  key: string;
  icon: ReactNode;
  label: string;
  desc: string;
  cost?: string;
  run: () => void;
  active?: boolean;
  disabled?: boolean;
}

interface RadialMenuProps {
  anchor: { x: number; y: number };
  actions: RadialAction[];
  onHover: (a: RadialAction | null) => void;
}

export function RadialMenu({ anchor, actions, onHover }: RadialMenuProps) {
  if (actions.length === 0) return null;

  // Convert logical 1000x570 scene coordinates into stage percentages (scene occupies top 89% height)
  const rawLeft = (anchor.x / 1000) * 100;
  const rawTop = (anchor.y / 570) * 89;
  const cx = Math.max(14, Math.min(86, rawLeft));
  const cy = Math.max(16, Math.min(72, rawTop));

  const n = actions.length;
  const radiusX = n <= 2 ? 6.5 : 8.2;
  const radiusY = n <= 2 ? 10.2 : 12.8;

  return (
    <>
      {actions.map((a, i) => {
        const angle =
          n === 1
            ? -Math.PI / 2
            : n === 2
              ? -Math.PI * 0.72 + i * (Math.PI * 0.44)
              : -Math.PI * 0.88 + (i / (n - 1)) * (Math.PI * 0.96);
        const left = cx + Math.cos(angle) * radiusX;
        const top = cy + Math.sin(angle) * radiusY;
        return (
          <button
            key={a.key}
            className={`act radial-btn ${a.active ? 'active' : ''}`}
            style={{ left: `${left}%`, top: `${top}%`, position: 'absolute' }}
            disabled={a.disabled}
            onClick={e => {
              e.stopPropagation();
              a.run();
            }}
            onMouseEnter={() => onHover(a)}
            onMouseLeave={() => onHover(null)}
            title={a.label}
          >
            <span className="i">{a.icon}</span>
            {a.cost && <span className="c">{a.cost}</span>}
            <span className="radial-lbl">{a.label}</span>
          </button>
        );
      })}
    </>
  );
}
