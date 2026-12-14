import React from 'react';

/**
 * A pop-up cut-out hinged on its bottom edge.
 * Geometry is in % of the page: x/w of page width, y (from page bottom)/h of page height.
 * The parent page face supplies --open (0..1); the CSS in index.css maps it to
 * rotateX(0deg -> -80deg) and stretches the cast shadow on the page beneath.
 */
export function PopUp({ x, y = 8, w, h, z = 0, rise = 80, viewBox, className = '', shadow = 'blob', children, flip = false, fit = 'xMidYMax meet' }) {
  const box = { left: `${x}%`, bottom: `${y}%`, width: `${w}%`, height: `${h}%` };
  return (
    <>
      {shadow && (
        <div
          className="popup-shadow"
          style={{
            ...box,
            '--open': `calc(var(--open, 0) * ${rise / 80})`,
            background: 'radial-gradient(ellipse 50% 60% at 50% 100%, #000 0%, #000 45%, transparent 75%)',
            borderRadius: shadow === 'round' ? '50%' : '40% 40% 8% 8%',
          }}
        />
      )}
      <div className={`popup ${className}`} style={{ ...box, '--z': z, '--rise': rise }}>
        <svg className="art" viewBox={viewBox} preserveAspectRatio={fit} style={flip ? { transform: 'scaleX(-1)' } : undefined}>
          {children}
        </svg>
      </div>
    </>
  );
}

/** Flat painted art that lives in the page plane (no rotation). */
export function Flat({ x = 0, y = 0, w = 100, h = 100, viewBox = '0 0 140 100', children, preserve = 'none', className = '', style }) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      style={{ left: `${x}%`, bottom: `${y}%`, width: `${w}%`, height: `${h}%`, ...style }}
      viewBox={viewBox}
      preserveAspectRatio={preserve}
    >
      {children}
    </svg>
  );
}
