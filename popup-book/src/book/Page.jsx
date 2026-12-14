import React from 'react';
import { STANZAS, DOTS } from '../story.js';
import { PlantBadge } from '../art/plant.jsx';

/** Stanza block. Two lines, the second followed immediately by trailing dots. */
export function Stanza({ lines, align = 'left' }) {
  return (
    <p className={`stanza stanza-label ${align === 'right' ? 'text-right' : 'text-left'}`} style={{ fontSize: 'calc(var(--pw) * 0.027)' }}>
      {lines[0]}
      <br />
      {lines[1]} <span className="dots">{DOTS}</span>
    </p>
  );
}

/**
 * One page face (left or right half of a spread).
 * `open` is the openness of the spread this face belongs to (0 closed, 1 flat open).
 */
export function PageFace({ side, open, spread, children, bg = '#FAF6EE', board = false }) {
  const inner = side === 'right' ? 'left' : 'right';
  const st = STANZAS[spread];
  const r = 'calc(var(--pw) * 0.05)';
  const radius = side === 'right' ? `0 ${r} ${r} 0` : `${r} 0 0 ${r}`;
  return (
    <div
      className="absolute inset-0 p3d select-none"
      style={{ '--open': open, background: bg, borderRadius: radius }}
    >
      {/* painted texture & grain (flat) */}
      <div className="absolute inset-0 paper-grain pointer-events-none" style={{ borderRadius: radius }} />
      {children}
      {st && side === 'left' && (
        <div className="absolute pointer-events-none" style={{ left: '4.5%', top: '5%', transform: 'translateZ(1px)' }}>
          <Stanza lines={st.top} />
        </div>
      )}
      {st && side === 'right' && (
        <>
          <div className="absolute pointer-events-none" style={{ right: '19%', bottom: '5%', transform: 'translateZ(1px)' }}>
            <Stanza lines={st.bottom} align="right" />
          </div>
          <div className="absolute pointer-events-none" style={{ right: '3.5%', bottom: '4.5%', width: '14%', aspectRatio: '1', transform: 'translateZ(1px)' }}>
            <PlantBadge stage={spread} />
          </div>
        </>
      )}
      {/* centre spine shadow (on the inner edge of each page) */}
      <div
        className="absolute inset-y-0 pointer-events-none"
        style={{
          [inner]: 0,
          width: board ? '4%' : '11%',
          background: `linear-gradient(to ${side === 'right' ? 'right' : 'left'}, rgba(60,40,20,.34), rgba(60,40,20,.12) 35%, rgba(60,40,20,0))`,
          transform: 'translateZ(.3px)',
        }}
      />
      {/* soft edge highlight for a thick board feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ borderRadius: radius, boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.55), inset 0 -3px 6px rgba(120,90,50,.12)' }}
      />
    </div>
  );
}
