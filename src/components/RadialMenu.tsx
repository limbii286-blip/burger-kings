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
  anchor: { leftPct: number; topPct: number };
  actions: RadialAction[];
  onHover: (a: RadialAction | null) => void;
}

export function RadialMenu({ anchor, actions, onHover }: RadialMenuProps) {
  if (actions.length === 0) return null;

  const cx = Math.max(12, Math.min(88, anchor.leftPct));
  const cy = Math.max(16, Math.min(72, anchor.topPct));

  const n = actions.length;
  const radiusEm = n <= 2 ? 4.4 : 5.4;

  return (
    <>
      {actions.map((a, i) => {
        const angle =
          n === 1
            ? -Math.PI / 2
            : n === 2
              ? -Math.PI * 0.72 + i * (Math.PI * 0.44)
              : -Math.PI * 0.92 + (i / (n - 1)) * (Math.PI * 1.04);
        const dx = (Math.cos(angle) * radiusEm).toFixed(2);
        const dy = (Math.sin(angle) * radiusEm).toFixed(2);
        return (
          <button
            key={a.key}
            className={`act radial-btn ${a.active ? 'active' : ''}`}
            style={{
              left: `calc(${cx.toFixed(2)}% + ${dx}em)`,
              top: `calc(${cy.toFixed(2)}% + ${dy}em)`,
              position: 'absolute',
            }}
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
