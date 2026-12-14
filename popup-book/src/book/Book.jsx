import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, memo } from 'react';

/*
 * Rigid board-book page engine.
 *
 * leaves[i] = { front: Face, back: Face }. Leaf i hinges on the spine; its turn
 * progress p goes 0 (lying on the right) -> 1 (lying flat on the left).
 * `turned` = number of leaves lying on the left. Spread s = (back of leaf s-1, front of leaf s).
 *
 * While leaf i turns with progress p:
 *   spread i   (being closed) has openness 1 - p
 *   spread i+1 (being opened) has openness p
 * and that openness drives every pop-up's rotateX on those two spreads.
 */

const TILT = 34; // deg the whole book leans back, like lying on a table
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function useBookSize() {
  const [size, set] = useState({ pw: 500, ph: 357 });
  useLayoutEffect(() => {
    const f = () => {
      const vw = window.innerWidth, vh = window.innerHeight;
      // single page 1.4:1, so the open spread is 2.8:1
      const pw = Math.floor(Math.min((vw * 0.92) / 2, ((vh - 170) / 1.0) * 1.4 * 0.78, 760));
      set({ pw, ph: Math.round(pw / 1.4) });
    };
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return size;
}

const Leaf = memo(function Leaf({ leaf, p, z, renderFace, openFront, openBack }) {
  const showBack = p >= 0.5;
  // light falloff as the board stands up
  const shade = Math.sin(Math.PI * p);
  return (
    <div
      className="absolute top-0 p3d"
      style={{
        left: '50%', width: '50%', height: '100%',
        transformOrigin: '0% 50%',
        transform: `rotateY(${-180 * p}deg) translateZ(${z}px)`,
        willChange: 'transform',
      }}
    >
      {!showBack ? (
        <div className="absolute inset-0 p3d">
          {renderFace(leaf.front, openFront)}
          <Shade side="right" amt={shade * 0.28} />
        </div>
      ) : (
        <div className="absolute inset-0 p3d" style={{ transform: 'rotateY(180deg)' }}>
          {renderFace(leaf.back, openBack)}
          <Shade side="left" amt={shade * 0.22} />
        </div>
      )}
    </div>
  );
});

function Shade({ side, amt }) {
  if (amt < 0.01) return null;
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        transform: 'translateZ(2px)',
        background: `linear-gradient(to ${side === 'right' ? 'left' : 'right'}, rgba(40,25,10,${amt}), rgba(40,25,10,${amt * 0.35}))`,
        borderRadius: side === 'right' ? '0 calc(var(--pw)*.05) calc(var(--pw)*.05) 0' : 'calc(var(--pw)*.05) 0 0 calc(var(--pw)*.05)',
      }}
    />
  );
}

/** Stacked page edges under each half (thickness grows with the leaves lying there). */
function Stack({ side, count }) {
  if (count <= 0) return null;
  const layers = [];
  for (let k = 1; k <= Math.min(count, 9); k++) {
    const c = k % 2 ? '#e8dfcc' : '#f3ecdc';
    layers.push(`0 ${k * 2.2}px 0 ${c}`);
  }
  layers.push(`0 ${Math.min(count, 9) * 2.2 + 6}px 14px rgba(0,0,0,.45)`);
  const r = 'calc(var(--pw) * 0.05)';
  return (
    <div
      className="absolute top-0"
      style={{
        [side === 'left' ? 'left' : 'right']: 0, width: '50%', height: '100%',
        background: '#efe7d6',
        borderRadius: side === 'right' ? `0 ${r} ${r} 0` : `${r} 0 0 ${r}`,
        boxShadow: layers.join(','),
        transform: 'translateZ(-1px)',
      }}
    />
  );
}

export default function Book({ leaves, renderFace, onSpreadChange, controlsRef }) {
  const { pw, ph } = useBookSize();
  const N = leaves.length;
  const [turned, setTurned] = useState(0);
  const [anim, setAnim] = useState(null); // { leaf, p }
  const animRef = useRef(null);
  const drag = useRef(null);
  const spineRef = useRef(null);
  const raf = useRef(0);

  animRef.current = anim;
  useEffect(() => onSpreadChange?.(turned), [turned, onSpreadChange]);

  // ---- spring toward 0 or 1 (snap rule: past 0.5 completes, otherwise springs back) ----
  const springTo = useCallback((leaf, from, v0, target) => {
    cancelAnimationFrame(raf.current);
    let p = from, v = v0, last = performance.now();
    const k = 140, c = 2 * Math.sqrt(k) * 0.9; // just under critical: a soft, settled spring
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); // real-time even on slow frames
      last = now;
      const a = k * (target - p) - c * v;
      v += a * dt;
      p += v * dt;
      if (p > 1) { p = 1; v = -v * 0.15; } // board lands on the stack with a tiny bounce
      if (p < 0) { p = 0; v = -v * 0.15; }
      if (Math.abs(target - p) < 0.004 && Math.abs(v) < 0.06) {
        setAnim(null);
        setTurned(target === 1 ? leaf + 1 : leaf);
        return;
      }
      setAnim({ leaf, p });
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  const turn = useCallback((dir) => {
    if (animRef.current || drag.current) return;
    if (dir > 0 && turned < N) { setAnim({ leaf: turned, p: 0 }); springTo(turned, 0, 1.2, 1); }
    if (dir < 0 && turned > 0) { setAnim({ leaf: turned - 1, p: 1 }); springTo(turned - 1, 1, -1.2, 0); }
  }, [turned, N, springTo]);

  const goTo = useCallback((s) => {
    if (animRef.current || drag.current) return;
    setTurned(clamp(s, 0, N));
  }, [N]);

  useEffect(() => { if (controlsRef) controlsRef.current = { turn, goTo }; }, [turn, goTo, controlsRef]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); turn(1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turn]);

  // ---- drag-to-turn ----
  const progressFromX = (d, clientX) => {
    // The grabbed point sits at radius r from the spine; its projected x is r*cos(PI*p).
    const dx = clientX - d.spineX;
    return Math.acos(clamp(dx / d.r, -1, 1)) / Math.PI;
  };

  const onPointerDown = (e) => {
    if (animRef.current) return;
    const spineX = spineRef.current.getBoundingClientRect().left;
    const pagePx = spineRef.current.getBoundingClientRect().width;
    const dx = e.clientX - spineX;
    let leaf, start;
    if (dx > 0 && turned < N) { leaf = turned; start = 0; }
    else if (dx <= 0 && turned > 0) { leaf = turned - 1; start = 1; }
    else return;
    const r = Math.max(Math.abs(dx), pagePx * 0.25);
    drag.current = { leaf, start, spineX, r, x0: e.clientX, t0: performance.now(), moved: false, lastP: start, lastT: performance.now(), v: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.abs(e.clientX - d.x0) < 5) return;
    d.moved = true;
    const p = progressFromX(d, e.clientX);
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT) / 1000;
    d.v = d.v * 0.6 + ((p - d.lastP) / dt) * 0.4;
    d.lastP = p; d.lastT = now;
    setAnim({ leaf: d.leaf, p });
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (!d.moved) {
      // a tap turns the page
      const target = d.start === 0 ? 1 : 0;
      setAnim({ leaf: d.leaf, p: d.start });
      springTo(d.leaf, d.start, target ? 1.2 : -1.2, target);
      return;
    }
    const p = d.lastP;
    springTo(d.leaf, p, clamp(d.v, -6, 6), p > 0.5 ? 1 : 0);
  };

  // ---- which leaves are on screen ----
  const openOf = (s) => {
    if (anim) return s === anim.leaf ? 1 - anim.p : s === anim.leaf + 1 ? anim.p : 0;
    return s === turned ? 1 : 0;
  };
  const leafL = anim ? anim.leaf - 1 : turned - 1;
  const leafR = anim ? anim.leaf + 1 : turned;
  const leftCount = anim ? anim.leaf : turned;
  const rightCount = anim ? N - anim.leaf - 1 : N - turned;

  // closed book is centred on screen: slide by half a page as the cover / last leaf turns
  const p0 = anim?.leaf === 0 ? anim.p : turned >= 1 ? 1 : 0;
  const pLast = anim?.leaf === N - 1 ? anim.p : turned >= N ? 1 : 0;
  const shift = (-(1 - p0) + pLast) * (pw / 2);

  const face = (f, o) => renderFace(f, o);

  return (
    <div
      className="relative mx-auto touch-none"
      style={{ width: pw * 2, height: ph, perspective: `${pw * 4.2}px`, perspectiveOrigin: '50% 70%', '--pw': `${pw}px` }}
    >
      <div
        className="absolute inset-0 p3d cursor-grab active:cursor-grabbing"
        style={{ transform: `translateX(${shift}px) rotateX(${TILT}deg)`, transformOrigin: '50% 60%' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={spineRef} className="absolute top-0 h-full pointer-events-none" style={{ left: '50%', width: '50%' }} />
        <Stack side="left" count={leftCount} />
        <Stack side="right" count={rightCount} />
        {leafL >= 0 && leafL < N && (
          <Leaf key={`L${leafL}`} leaf={leaves[leafL]} p={1} z={0} renderFace={face} openFront={0} openBack={openOf(leafL + 1)} />
        )}
        {leafR >= 0 && leafR < N && (
          <Leaf key={`R${leafR}`} leaf={leaves[leafR]} p={0} z={0} renderFace={face} openFront={openOf(leafR)} openBack={0} />
        )}
        {anim && (
          <Leaf key={`T${anim.leaf}`} leaf={leaves[anim.leaf]} p={anim.p} z={1.5} renderFace={face} openFront={openOf(anim.leaf)} openBack={openOf(anim.leaf + 1)} />
        )}
        {/* the turning board's shadow falling across the page it is leaving / approaching */}
        {anim && anim.p > 0.02 && anim.p < 0.98 && (
          <div
            className="absolute top-0 h-full pointer-events-none"
            style={{
              left: anim.p < 0.5 ? '50%' : 0, width: '50%',
              transform: 'translateZ(0.8px)',
              background: anim.p < 0.5
                ? `linear-gradient(to right, rgba(30,20,10,${0.32 * Math.sin(Math.PI * anim.p)}), transparent ${30 + 70 * (1 - anim.p * 2)}%)`
                : `linear-gradient(to left, rgba(30,20,10,${0.32 * Math.sin(Math.PI * anim.p)}), transparent ${30 + 70 * ((anim.p - 0.5) * 2)}%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}

export { TILT };
