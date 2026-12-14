import React, { useState } from 'react';
import { Flat } from '../book/PopUp.jsx';

/** Full-page painted gouache backdrop (flat). Draw in a 140 x 100 box (y down). */
export function Bg({ children }) {
  return (
    <Flat x={0} y={0} w={100} h={100} viewBox="0 0 140 100">
      <g filter="url(#gouache)">{children}</g>
    </Flat>
  );
}

/** Framed screenshot slot with a painted placeholder shown until the PNG exists. */
export function ImageSlot({ src, alt, label, Placeholder }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="absolute"
      style={{ left: '9%', right: '9%', top: '27%', bottom: '9%', transform: 'translateZ(.6px) rotate(-1.2deg)' }}
    >
      <div
        className="absolute inset-0 rounded-[3px]"
        style={{ background: '#fffdf7', padding: '3.2%', boxShadow: '0 2px 3px rgba(60,40,20,.25), 0 8px 18px rgba(60,40,20,.18)' }}
      >
        <div className="relative w-full h-full overflow-hidden rounded-[2px]" style={{ background: '#dcd3c2', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }}>
          {!failed ? (
            <img src={src} alt={alt} draggable={false} onError={() => setFailed(true)} className="w-full h-full object-cover select-none" />
          ) : (
            <>
              <Placeholder />
              <div
                className="absolute left-1/2 bottom-[6%] -translate-x-1/2 whitespace-nowrap rounded-full px-[3%] py-[1%] font-hand"
                style={{ fontSize: 'calc(var(--pw) * 0.021)', background: 'rgba(250,246,238,.85)', color: '#5b4a3d' }}
              >
                {label}
              </div>
            </>
          )}
        </div>
      </div>
      {/* washi tape corners */}
      <div className="absolute" style={{ left: '-3%', top: '-5%', width: '18%', height: '11%', background: 'rgba(240,150,140,.75)', transform: 'rotate(-28deg)' }} />
      <div className="absolute" style={{ right: '-3%', top: '-5%', width: '18%', height: '11%', background: 'rgba(130,190,170,.75)', transform: 'rotate(24deg)' }} />
    </div>
  );
}

/** Jagged "shouting" bolt lines (pop-up art), pointing right. */
export function ShoutBolts({ color = '#e2483a', text = '#@!' }) {
  return (
    <g filter="url(#cut)">
      <path d="M2 30 L22 22 L18 34 L40 26 L34 40 L62 30" stroke={color} strokeWidth="5" fill="none" strokeLinejoin="miter" strokeLinecap="round" />
      <path d="M6 56 L26 50 L22 62 L44 54 L40 66 L66 58" stroke="#f08a2c" strokeWidth="4.2" fill="none" strokeLinejoin="miter" strokeLinecap="round" />
      <path d="M10 80 L28 76 L26 86 L46 80" stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M58 6 l6 10 10 -6 -3 11 11 3 -10 6 6 10 -11 -3 -3 11 -6 -10 -10 6 3 -11 -11 -3 10 -6 Z" fill="#ffd24a" stroke="#e2483a" strokeWidth="1.6" />
      <text x="70" y="30" fontFamily="Fraunces, serif" fontWeight="800" fontSize="10" fill="#c0352a" textAnchor="middle">{text}</text>
    </g>
  );
}

export function Spruce({ snow = false }) {
  return (
    <g filter="url(#cut)">
      <rect x="45" y="150" width="10" height="30" fill="#5a3b22" />
      <path d="M50 4 L74 52 L62 50 L84 96 L68 94 L92 146 L8 146 L32 94 L16 96 L38 50 L26 52 Z" fill="#244f3a" />
      <path d="M50 4 L64 32 L50 28 L36 32 Z" fill="#2f6649" />
      <path d="M50 50 L72 92 L50 86 L28 92 Z" fill="#2f6649" opacity=".8" />
      {snow && <path d="M50 4 L58 20 L50 16 L42 20 Z M16 96 L32 94 L28 102 Z M84 96 L68 94 L72 102 Z" fill="#fff" />}
    </g>
  );
}

export function Sakura() {
  return (
    <g filter="url(#cut)">
      <path d="M46 180 L48 110 Q40 92 26 84 L30 80 Q44 88 50 100 Q58 84 74 78 L76 82 Q60 92 54 110 L56 180 Z" fill="#5e3b2c" />
      <circle cx="50" cy="62" r="36" fill="#f0a6bf" />
      <circle cx="24" cy="78" r="22" fill="#f6bfd2" />
      <circle cx="78" cy="76" r="22" fill="#e993b0" />
      <circle cx="40" cy="38" r="20" fill="#f9cddc" />
      <circle cx="66" cy="42" r="18" fill="#f3b3c8" />
      {[[30, 60], [62, 58], [48, 80], [74, 66], [20, 84], [44, 34]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#fff4f7" />
      ))}
    </g>
  );
}

/** Round painted tree used in several spreads. */
export function RoundTree({ canopy = ['#4f8f43', '#6aac55', '#5d9e4c'], trunk = '#6b4a2b', children }) {
  return (
    <g filter="url(#cut)">
      <path d="M44 180 L46 112 Q34 96 22 92 L26 88 Q40 92 50 104 Q60 90 76 86 L78 90 Q62 98 54 112 L56 180 Z" fill={trunk} />
      <circle cx="50" cy="64" r="36" fill={canopy[0]} />
      <circle cx="24" cy="80" r="20" fill={canopy[1]} />
      <circle cx="78" cy="78" r="20" fill={canopy[2]} />
      <circle cx="50" cy="36" r="22" fill={canopy[1]} />
      {children}
    </g>
  );
}

export function Gift({ ribbon = '#ffd25e', box = '#d8453b' }) {
  return (
    <g filter="url(#cut)">
      <rect x="8" y="40" width="84" height="56" rx="3" fill={box} />
      <rect x="4" y="30" width="92" height="16" rx="3" fill="#e65a4f" />
      <rect x="44" y="30" width="12" height="66" fill={ribbon} />
      <path d="M50 30 Q30 4 22 18 Q18 30 50 30 Z" fill={ribbon} stroke="#d9a930" strokeWidth="1" />
      <path d="M50 30 Q70 4 78 18 Q82 30 50 30 Z" fill={ribbon} stroke="#d9a930" strokeWidth="1" />
      <circle cx="50" cy="29" r="5" fill="#f2b93a" />
      {[[20, 60], [74, 74], [30, 84], [64, 54]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#fbe7c6" opacity=".8" />
      ))}
      <path d="M58 46 L80 50 L78 58 L60 56" fill="#fffaf0" />
      <text x="69" y="55" fontSize="5" textAnchor="middle" fontFamily="Patrick Hand" fill="#7a2a22">for G.</text>
    </g>
  );
}
