import React from 'react';

/*
 * Original collage characters, drawn in a 100 x 220 box (feet at y=218).
 * Use <Gooby/> / <Goober/> inside an <svg> or <PopUp viewBox="0 0 100 220">.
 * For a waist-up crop use viewBox "0 0 100 120".
 */
const SKIN = '#f1c9a5';
const SKIN_SH = '#e2ad86';
const HAIR = '#1d1716';
const CHEEK = '#f29a8a';

function Face({ cx = 50, cy = 40, dimple = false, eyes = 'open', mouth = 'smile' }) {
  return (
    <g>
      {eyes === 'open' ? (
        <>
          <ellipse cx={cx - 8} cy={cy + 1} rx="2.1" ry="2.6" fill="#2a1f1d" />
          <ellipse cx={cx + 8} cy={cy + 1} rx="2.1" ry="2.6" fill="#2a1f1d" />
          <circle cx={cx - 7.3} cy={cy} r=".7" fill="#fff" />
          <circle cx={cx + 8.7} cy={cy} r=".7" fill="#fff" />
        </>
      ) : eyes === 'angry' ? (
        <>
          <path d={`M${cx - 12} ${cy - 5} l7 2.6`} stroke="#2a1f1d" strokeWidth="1.6" strokeLinecap="round" />
          <path d={`M${cx + 12} ${cy - 5} l-7 2.6`} stroke="#2a1f1d" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx={cx - 8} cy={cy + 1.5} rx="2" ry="2.2" fill="#2a1f1d" />
          <ellipse cx={cx + 8} cy={cy + 1.5} rx="2" ry="2.2" fill="#2a1f1d" />
        </>
      ) : (
        <>
          <path d={`M${cx - 11} ${cy + 1} q3 -3 6 0`} stroke="#2a1f1d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d={`M${cx + 5} ${cy + 1} q3 -3 6 0`} stroke="#2a1f1d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </>
      )}
      <ellipse cx={cx - 12} cy={cy + 8} rx="4" ry="2.4" fill={CHEEK} opacity=".7" />
      <ellipse cx={cx + 12} cy={cy + 8} rx="4" ry="2.4" fill={CHEEK} opacity=".7" />
      {mouth === 'smile' && <path d={`M${cx - 6} ${cy + 10} q6 6 12 0`} stroke="#8a3b30" strokeWidth="1.7" fill="#c55a4d" strokeLinecap="round" />}
      {mouth === 'shout' && <ellipse cx={cx} cy={cy + 12} rx="4.5" ry="4" fill="#7a2a22" />}
      {/* the left dimple (on the character's left = viewer's right) */}
      {dimple && <path d={`M${cx + 9.5} ${cy + 10} q1 1.8 0 3.2`} stroke="#c98a6a" strokeWidth="1.2" fill="none" strokeLinecap="round" />}
    </g>
  );
}

/** Gooby: long straight black middle-parted hair, yellow/white striped halter, wide-leg light denim shorts, gold pendant. */
export function Gooby({ mood = 'smile', arm = 'down' }) {
  const eyes = mood === 'angry' ? 'angry' : mood === 'happy' ? 'happy' : 'open';
  const mouth = mood === 'angry' ? 'shout' : 'smile';
  return (
    <g filter="url(#cut)">
      {/* hair, back layer: long and straight, past the shoulders */}
      <path d="M24 40 Q22 14 50 12 Q78 14 76 40 L79 104 Q66 110 50 108 Q34 110 21 104 Z" fill={HAIR} />
      {/* neck + shoulders */}
      <rect x="44" y="56" width="12" height="14" fill={SKIN_SH} />
      <path d="M30 76 Q32 66 44 66 L56 66 Q68 66 70 76 L72 84 L28 84 Z" fill={SKIN} />
      {/* arms */}
      {arm === 'up' ? (
        <>
          <path d="M30 74 Q16 60 18 42" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M70 76 Q78 100 74 122" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      ) : arm === 'type' ? (
        <>
          <path d="M30 76 Q24 96 36 108" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M70 76 Q76 96 64 108" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M30 76 Q22 100 26 122" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M70 76 Q78 100 74 122" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      )}
      {/* halter top: ties at the neck, yellow & white stripes */}
      <path d="M43 60 L36 80 L32 112 Q50 116 68 112 L64 80 L57 60 L54 62 L50 76 L46 62 Z" fill="url(#stripes-yw)" stroke="#e0ad2a" strokeWidth=".8" />
      {/* gold pendant necklace */}
      <path d="M44 62 Q50 72 56 62" stroke="#d4a62a" strokeWidth=".9" fill="none" />
      <circle cx="50" cy="70" r="2.1" fill="#f0c544" stroke="#a87b12" strokeWidth=".6" />
      {/* wide-leg light denim shorts */}
      <path d="M31 110 L69 110 L76 150 L53 152 L50 132 L47 152 L24 150 Z" fill="url(#denim)" stroke="#7fa6cc" strokeWidth=".8" />
      <path d="M31 114 L69 114" stroke="#7fa6cc" strokeWidth="1" />
      {/* legs */}
      <rect x="31" y="150" width="9" height="56" rx="4" fill={SKIN} />
      <rect x="60" y="150" width="9" height="56" rx="4" fill={SKIN} />
      <ellipse cx="34" cy="210" rx="9" ry="5" fill="#c56b4f" />
      <ellipse cx="66" cy="210" rx="9" ry="5" fill="#c56b4f" />
      {/* face */}
      <ellipse cx="50" cy="40" rx="20" ry="23" fill={SKIN} />
      <Face cx={50} cy={40} eyes={eyes} mouth={mouth} />
      {/* front hair: centre part, straight curtains */}
      <path d="M50 14 Q34 14 30 32 L28 60 L34 62 L36 30 Q42 20 50 17 Z" fill={HAIR} />
      <path d="M50 14 Q66 14 70 32 L72 60 L66 62 L64 30 Q58 20 50 17 Z" fill={HAIR} />
      <path d="M50 13 L50 19" stroke="#3a302c" strokeWidth=".8" />
    </g>
  );
}

/** Goober: straight black hair with a middle-part fringe, friendly smile with a left dimple, navy blazer over a white collared shirt. */
export function Goober({ mood = 'smile', arm = 'down' }) {
  const eyes = mood === 'angry' ? 'angry' : mood === 'happy' ? 'happy' : 'open';
  const mouth = mood === 'angry' ? 'shout' : 'smile';
  return (
    <g filter="url(#cut)">
      <rect x="43" y="56" width="14" height="14" fill={SKIN_SH} />
      {/* trousers + shoes */}
      <path d="M32 122 L68 122 L67 206 L54 206 L50 140 L46 206 L33 206 Z" fill="#2f3b52" />
      <ellipse cx="38" cy="210" rx="10" ry="5" fill="#2a1f1d" />
      <ellipse cx="62" cy="210" rx="10" ry="5" fill="#2a1f1d" />
      {/* white collared shirt */}
      <path d="M36 66 L64 66 L66 126 L34 126 Z" fill="#fbfaf6" />
      {/* navy blazer */}
      <path d="M26 74 Q28 64 42 64 L50 98 L58 64 Q72 64 74 74 L74 132 L54 132 L50 104 L46 132 L26 132 Z" fill="#22305a" />
      {/* lapels */}
      <path d="M42 64 L50 98 L40 82 L44 76 Z" fill="#2c3d70" />
      <path d="M58 64 L50 98 L60 82 L56 76 Z" fill="#2c3d70" />
      {/* shirt collar points */}
      <path d="M43 63 L50 72 L45 74 Z" fill="#fff" stroke="#ddd" strokeWidth=".5" />
      <path d="M57 63 L50 72 L55 74 Z" fill="#fff" stroke="#ddd" strokeWidth=".5" />
      <circle cx="50" cy="112" r="1.3" fill="#c9b27a" />
      {/* arms (blazer sleeves) */}
      {arm === 'up' ? (
        <>
          <path d="M28 76 Q20 104 24 126" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M72 76 Q86 60 84 42" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="84" cy="38" r="4.5" fill={SKIN} />
          <circle cx="24" cy="128" r="4.5" fill={SKIN} />
        </>
      ) : arm === 'type' ? (
        <>
          <path d="M28 76 Q22 98 36 110" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M72 76 Q78 98 64 110" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M28 76 Q20 104 24 126" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M72 76 Q80 104 76 126" stroke="#22305a" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="128" r="4.5" fill={SKIN} />
          <circle cx="76" cy="128" r="4.5" fill={SKIN} />
        </>
      )}
      {/* head */}
      <ellipse cx="50" cy="40" rx="20" ry="22" fill={SKIN} />
      <ellipse cx="30" cy="42" rx="3" ry="5" fill={SKIN_SH} />
      <ellipse cx="70" cy="42" rx="3" ry="5" fill={SKIN_SH} />
      <Face cx={50} cy={41} eyes={eyes} mouth={mouth} dimple={mood !== 'angry'} />
      {/* straight black hair, middle-part fringe */}
      <path d="M29 38 Q26 14 50 12 Q74 14 71 38 L67 30 Q60 24 52 22 L50 18 L48 22 Q40 24 33 30 Z" fill={HAIR} />
      <path d="M50 17 Q42 20 36 34 L41 32 Q45 24 50 21 Z" fill={HAIR} />
      <path d="M50 17 Q58 20 64 34 L59 32 Q55 24 50 21 Z" fill={HAIR} />
    </g>
  );
}

/** Generic family cut-outs (no specific likeness) for the Bridge & Today spreads. */
export function Person({ x = 0, scale = 1, coat = '#b8473b', hair = '#3a2b22', skin = SKIN, kid = false, grey = false }) {
  const h = kid ? 0.72 : 1;
  return (
    <g transform={`translate(${x} ${(1 - h) * 220 * scale}) scale(${scale * h})`} filter="url(#cut)">
      <rect x="36" y="150" width="11" height="58" rx="4" fill="#3b3230" />
      <rect x="53" y="150" width="11" height="58" rx="4" fill="#3b3230" />
      <path d="M26 78 Q28 64 50 64 Q72 64 74 78 L78 156 L22 156 Z" fill={coat} />
      <ellipse cx="50" cy="40" rx="19" ry="21" fill={skin} />
      <path d="M31 38 Q30 16 50 16 Q70 16 69 38 Q62 26 50 26 Q38 26 31 38 Z" fill={grey ? '#c9c3bb' : hair} />
      <path d="M43 42 q2 -2 4 0 M53 42 q2 -2 4 0" stroke="#2a1f1d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M44 50 q6 6 12 0" stroke="#8a3b30" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="38" cy="48" rx="3.5" ry="2" fill={CHEEK} opacity=".6" />
      <ellipse cx="62" cy="48" rx="3.5" ry="2" fill={CHEEK} opacity=".6" />
    </g>
  );
}
