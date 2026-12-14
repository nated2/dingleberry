import React from 'react';

/* 7-stage plant progress badge (one stage per interior spread). Isolated round cut-paper badge. */
const STAGES = {
  1: 'Seed in soil', 2: 'Tiny sprout', 3: 'Leafy seedling', 4: 'Budded sapling',
  5: 'Blossoming tree', 6: 'Fruit-bearing tree', 7: 'Glowing festive tree',
};

function Leaf({ x, y, r = 0, s = 1, c = '#5c9a4a' }) {
  return <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 0 Q6 -8 14 -2 Q6 4 0 0 Z" fill={c} />;
}

function Canopy({ c1 = '#4f8f43', c2 = '#6aac55' }) {
  return (
    <g>
      <circle cx="50" cy="42" r="20" fill={c1} />
      <circle cx="36" cy="50" r="13" fill={c2} />
      <circle cx="64" cy="50" r="13" fill={c2} />
      <circle cx="50" cy="32" r="13" fill={c2} />
    </g>
  );
}

export function PlantBadge({ stage }) {
  if (!stage || stage < 1 || stage > 7) return null;
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" role="img" aria-label={`Growth stage ${stage} of 7: ${STAGES[stage]}`}>
      <title>{`Stage ${stage}/7 — ${STAGES[stage]}`}</title>
      <g filter="url(#cut)">
        <circle cx="50" cy="50" r="46" fill={stage === 7 ? '#21324d' : '#f4ead2'} stroke="#c9b48a" strokeWidth="3" />
        {stage === 7 && <circle cx="50" cy="50" r="40" fill="#f9d77e" opacity=".22" filter="url(#softglow)" />}
        {/* soil mound */}
        <path d="M14 78 Q50 62 86 78 Q86 88 50 90 Q14 88 14 78 Z" fill={stage === 7 ? '#eef4fb' : '#7a4e2d'} />
        {stage === 1 && (
          <>
            <path d="M18 80 Q50 70 82 80" stroke="#5e3a20" strokeWidth="2" fill="none" />
            <ellipse cx="50" cy="80" rx="6" ry="4" fill="#c9954b" />
            <path d="M47 79 Q50 76 53 79" stroke="#8a5f2a" strokeWidth="1" fill="none" />
          </>
        )}
        {stage === 2 && (
          <>
            <path d="M50 76 Q49 66 50 60" stroke="#5c9a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
            <Leaf x={50} y={61} r={-30} s={0.8} c="#78b85c" />
            <Leaf x={50} y={61} r={210} s={0.8} c="#78b85c" />
          </>
        )}
        {stage === 3 && (
          <>
            <path d="M50 76 Q48 58 50 40" stroke="#4f8a3f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <Leaf x={50} y={66} r={-20} />
            <Leaf x={50} y={60} r={200} />
            <Leaf x={50} y={52} r={-35} s={1.1} c="#6aac55" />
            <Leaf x={50} y={46} r={215} s={1.1} c="#6aac55" />
            <Leaf x={50} y={41} r={-80} s={0.9} c="#78b85c" />
          </>
        )}
        {stage === 4 && (
          <>
            <path d="M50 77 L50 44 M50 58 L38 46 M50 52 L62 40" stroke="#6b4a2b" strokeWidth="4" fill="none" strokeLinecap="round" />
            <Leaf x={38} y={46} r={200} c="#5c9a4a" />
            <Leaf x={62} y={40} r={-30} c="#5c9a4a" />
            <Leaf x={50} y={44} r={-90} s={1.1} c="#6aac55" />
            {[[37, 44], [63, 38], [50, 32], [44, 52], [57, 50]].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="3" ry="4" fill="#e78fa6" stroke="#b65a74" strokeWidth=".8" />
            ))}
          </>
        )}
        {stage >= 5 && <path d="M46 78 L47 56 L54 56 L55 78 Z" fill="#6b4a2b" />}
        {stage === 5 && (
          <>
            <Canopy c1="#4f8f43" c2="#5d9e4c" />
            {[[40, 38], [58, 34], [50, 48], [34, 52], [66, 50], [46, 28], [62, 46]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="4.2" fill="#f6b8c8" />
                <circle cx={x} cy={y} r="1.5" fill="#f7d87a" />
              </g>
            ))}
          </>
        )}
        {stage === 6 && (
          <>
            <Canopy />
            {[[40, 40], [60, 36], [50, 50], [34, 54], [66, 54], [52, 30]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="4.6" fill="#e0483a" />
                <path d={`M${x} ${y - 4} q1 -3 3 -3`} stroke="#4f3a20" strokeWidth="1" fill="none" />
              </g>
            ))}
          </>
        )}
        {stage === 7 && (
          <>
            <path d="M50 18 L74 72 L26 72 Z" fill="#2f7a4a" />
            <path d="M50 30 L68 62 L32 62 Z" fill="#3c8f58" />
            {[[44, 50, '#ffd25e'], [56, 58, '#ff7a6a'], [50, 40, '#9fe0ff'], [40, 64, '#ffd25e'], [62, 66, '#9fe0ff'], [54, 48, '#ff7a6a']].map(([x, y, c], i) => (
              <circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.25}s` }} cx={x} cy={y} r="2.8" fill={c} />
            ))}
            <path d="M50 10 l3 6 6 .8 -4.5 4.2 1.2 6 -5.7 -3 -5.7 3 1.2 -6 -4.5 -4.2 6 -.8 Z" fill="#ffd25e" className="twinkle" />
          </>
        )}
      </g>
    </svg>
  );
}
