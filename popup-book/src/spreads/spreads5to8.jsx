import React from 'react';
import { PopUp, Flat } from '../book/PopUp.jsx';
import { Gooby, Goober, Person } from '../art/characters.jsx';
import { Bg, ImageSlot, Spruce, RoundTree, Gift } from './common.jsx';

const BASE = import.meta.env.BASE_URL;

/* ================= Spread 5 — Core Keeper (generic glowing cavern) ================= */
function CavePlaceholder() {
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <g filter="url(#gouache)">
        <rect width="160" height="100" fill="#2b2338" />
        <circle cx="80" cy="56" r="34" fill="#4a3c6e" />
        <circle cx="80" cy="56" r="16" fill="#8fe6ff" opacity=".7" />
        <path d="M0 0 H160 V18 Q120 30 80 20 Q40 30 0 16 Z" fill="#1d1826" />
        <path d="M0 100 V80 Q40 70 80 78 Q120 86 160 74 V100 Z" fill="#1d1826" />
        <path d="M20 80 l6 -18 6 18 Z M128 76 l5 -14 5 14 Z" fill="#7de0f0" />
      </g>
    </svg>
  );
}

function Crystal({ hue = ['#7de0f0', '#b8f3ff', '#4fb6d8'] }) {
  return (
    <g filter="url(#cut)">
      <path d="M40 100 L30 40 L44 6 L56 40 L52 100 Z" fill={hue[0]} />
      <path d="M44 6 L56 40 L52 100 L46 100 Z" fill={hue[2]} />
      <path d="M22 100 L10 60 L20 38 L32 62 L34 100 Z" fill={hue[1]} />
      <path d="M58 100 L64 54 L78 30 L86 60 L72 100 Z" fill={hue[0]} />
      <path d="M78 30 L86 60 L72 100 L70 100 Z" fill={hue[2]} />
      <path d="M38 40 L44 14 L46 40 Z" fill="#fff" opacity=".7" />
    </g>
  );
}

function CaveBloom({ petals = '#ff8a5c', center = '#ffe066' }) {
  return (
    <g filter="url(#cut)">
      <path d="M48 100 Q46 70 50 50" stroke="#3f7a52" strokeWidth="5" fill="none" />
      <path d="M48 80 Q30 70 26 58 Q40 60 48 72 Z" fill="#4f9a62" />
      <path d="M50 74 Q68 64 74 52 Q60 54 50 66 Z" fill="#4f9a62" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="50" cy="32" rx="9" ry="18" fill={petals} transform={`rotate(${a} 50 44)`} />
      ))}
      <circle cx="50" cy="44" r="9" fill={center} />
    </g>
  );
}

export const S5 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#efeaf2" />
        <path d="M-5 72 Q40 62 80 70 Q110 76 145 66 V100 H-5 Z" fill="#d9d0e6" opacity=".8" />
      </Bg>
      <ImageSlot
        src={`${BASE}assets/corekeeper.png`}
        alt="Our Core Keeper world"
        label="drop corekeeper.png into /public/assets"
        Placeholder={CavePlaceholder}
      />
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#f1ecf3" />
        {/* painted cave mouth */}
        <path d="M6 70 Q4 20 40 8 Q70 0 100 8 Q136 20 134 70 Q100 76 70 74 Q36 76 6 70 Z" fill="#2e2540" />
        <path d="M16 68 Q16 30 44 18 Q70 10 96 18 Q124 30 124 68 Z" fill="#3c3157" />
        <circle cx="70" cy="44" r="20" fill="#8fe6ff" opacity=".45" />
        <circle cx="70" cy="44" r="9" fill="#e9fbff" opacity=".8" />
      </Bg>
      {/* stone relic: carved tablet */}
      <PopUp x={36} y={36} w={28} h={36} viewBox="0 0 100 120" z={-1}>
        <g filter="url(#cut)">
          <path d="M14 120 L14 26 Q14 4 50 4 Q86 4 86 26 L86 120 Z" fill="#8b8479" />
          <path d="M22 116 L22 30 Q22 12 50 12 Q78 12 78 30 L78 116 Z" fill="#a39b8e" />
          <circle cx="50" cy="44" r="14" fill="none" stroke="#5f594f" strokeWidth="3" />
          <circle cx="50" cy="44" r="5" fill="#8fe6ff" />
          <path d="M34 72 H66 M38 82 H62 M34 92 H66 M42 102 H58" stroke="#5f594f" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 60 L30 64 L26 72" stroke="#6f685d" strokeWidth="1.5" fill="none" />
        </g>
      </PopUp>
      <PopUp x={4} y={28} w={26} h={40} viewBox="0 0 100 100" className="cglow"><Crystal /></PopUp>
      <PopUp x={64} y={30} w={24} h={36} viewBox="0 0 100 100" className="cglow"><Crystal hue={['#b99bff', '#e3d6ff', '#8a6ee0']} /></PopUp>
      <PopUp x={22} y={26} w={18} h={30} viewBox="0 0 100 100"><CaveBloom /></PopUp>
      <PopUp x={54} y={26} w={16} h={26} viewBox="0 0 100 100"><CaveBloom petals="#ff6fa8" center="#fff1a8" /></PopUp>
      <PopUp x={84} y={34} w={14} h={22} viewBox="0 0 100 100"><CaveBloom petals="#ffb347" /></PopUp>
    </>
  ),
};

/* ================= Spread 6 — The Bridge ================= */
function CNTower() {
  return (
    <g filter="url(#cut)">
      <path d="M46 300 L49 40 L51 40 L54 300 Z" fill="#d7d2c8" />
      <path d="M40 300 L48 120 L52 120 L60 300 Z" fill="#cfc9bd" />
      <rect x="49.3" y="2" width="1.4" height="40" fill="#bdb6a8" />
      <ellipse cx="50" cy="118" rx="12" ry="5" fill="#a9a294" />
      <rect x="38" y="104" width="24" height="12" rx="5" fill="#c8c1b3" />
      <ellipse cx="50" cy="104" rx="13" ry="4" fill="#e2ddd2" />
      <ellipse cx="50" cy="66" rx="5" ry="3" fill="#bdb6a8" />
      <rect x="40" y="108" width="20" height="3" fill="#6a8fb8" />
    </g>
  );
}

function Skyline() {
  return (
    <g filter="url(#cut)">
      {[[0, 60, 22, '#c3cfe0'], [24, 40, 18, '#aebdd4'], [44, 70, 26, '#c9d3e2'], [74, 30, 16, '#9fb0cb'],
        [92, 54, 22, '#b7c4d9'], [116, 44, 20, '#a6b6cf'], [138, 66, 22, '#c3cfe0']].map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={120 - y} fill={c} />
          {[...Array(Math.floor((120 - y) / 12))].map((_, j) => (
            <rect key={j} x={x + 4} y={y + 6 + j * 12} width={w - 8} height="3" fill="#f6f1e2" opacity=".7" />
          ))}
        </g>
      ))}
    </g>
  );
}

export const S6 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#e8f0f6" />
        <path d="M0 66 Q70 60 140 66 V100 H0 Z" fill="#8fb7d6" />
        <path d="M0 76 Q70 72 140 78 V100 H0 Z" fill="#c9dfc0" />
        <text x="8" y="94" fontFamily="Patrick Hand" fontSize="5" fill="#5b6f84">Toronto</text>
      </Bg>
      <PopUp x={6} y={34} w={64} h={34} viewBox="0 0 160 120" z={-2} rise={74} fit="none"><Skyline /></PopUp>
      <PopUp x={42} y={40} w={16} h={58} viewBox="0 0 100 300" z={-1}><CNTower /></PopUp>
      {/* a family, smiling */}
      <PopUp x={8} y={20} w={30} h={30} viewBox="0 0 300 220" z={1}>
        <Person x={0} coat="#4f7fb0" />
        <Person x={90} coat="#d9824b" hair="#1d1716" />
        <Person x={180} coat="#6aa06a" kid />
      </PopUp>
      <Flat x={62} y={46} w={30} h={14} viewBox="0 0 100 40" preserve="xMidYMid meet">
        <g filter="url(#cut)">
          <path d="M6 6 Q6 0 14 0 H90 Q98 0 98 6 V24 Q98 30 90 30 H30 L18 40 L22 30 H14 Q6 30 6 24 Z" fill="#fffaf0" stroke="#d86b5a" strokeWidth="1.5" />
          <text x="52" y="20" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="800" fontSize="11" fill="#c0352a">OMG, you’re REAL!</text>
        </g>
      </Flat>
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#eef4ea" />
        <path d="M0 64 Q70 58 140 64 V100 H0 Z" fill="#b9d6a0" />
        <ellipse cx="96" cy="70" rx="26" ry="5" fill="#8fb7d6" />
        <text x="84" y="84" fontFamily="Patrick Hand" fontSize="5" fill="#5b6f84">Minnesota</text>
      </Bg>
      {/* paper airplane arching over the centre crease (hinged on the right page, overhangs the spine) */}
      <PopUp x={-34} y={44} w={68} h={50} viewBox="0 0 200 110" z={2} rise={70} shadow="round">
        <path d="M10 106 Q100 -30 190 106" stroke="#d86b5a" strokeWidth="2.4" strokeDasharray="6 6" fill="none" />
        <g transform="translate(92 22) rotate(8)" filter="url(#cut)">
          <path d="M-26 6 L30 -6 L-8 14 Z" fill="#ffffff" />
          <path d="M-8 14 L30 -6 L-2 22 Z" fill="#e6ecf2" />
          <path d="M-26 6 L-8 14 L-14 8 Z" fill="#cfd8e2" />
        </g>
        <path d="M86 30 q-6 -10 2 -16 q8 6 2 16" fill="#f08aa8" />
      </PopUp>
      <PopUp x={8} y={34} w={16} h={40} viewBox="0 0 100 180" z={-1}><Spruce /></PopUp>
      <PopUp x={22} y={38} w={12} h={30} viewBox="0 0 100 180" z={-1}><Spruce /></PopUp>
      <PopUp x={78} y={34} w={18} h={42} viewBox="0 0 100 180" z={-1}><Spruce /></PopUp>
      {/* the tree, now bearing fruit */}
      <PopUp x={62} y={38} w={18} h={30} viewBox="0 0 100 180" z={-1}>
        <RoundTree>
          {[[34, 58], [62, 48], [50, 76], [24, 82], [76, 78], [48, 34]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#e0483a" />)}
        </RoundTree>
      </PopUp>
      <PopUp x={30} y={24} w={32} h={30} viewBox="0 0 300 220" z={1}>
        <Person x={0} coat="#b8473b" grey />
        <Person x={90} coat="#7a62a8" />
        <Person x={180} coat="#e0a63b" hair="#5a3b22" />
      </PopUp>
    </>
  ),
};

/* ================= Spread 7 — Today (finale) ================= */
function FestiveTree() {
  // 200 x 260 box: each page shows one half (V-fold).
  const lights = [[70, 120, '#ffd25e'], [120, 100, '#ff7a6a'], [100, 150, '#9fe0ff'], [60, 180, '#ff7a6a'], [140, 170, '#ffd25e'],
    [86, 70, '#9fe0ff'], [114, 64, '#ffd25e'], [46, 220, '#9fe0ff'], [100, 205, '#ffd25e'], [154, 222, '#ff7a6a'], [80, 200, '#ff7a6a'], [128, 134, '#9fe0ff']];
  return (
    <g>
      <g filter="url(#cut)">
        <rect x="90" y="236" width="20" height="24" fill="#6b4a2b" />
        <path d="M100 20 L150 110 L128 106 L170 180 L146 176 L190 244 L10 244 L54 176 L30 180 L72 106 L50 110 Z" fill="#2f7a4a" />
        <path d="M100 20 L130 76 L100 70 L70 76 Z" fill="#3c8f58" />
        <path d="M100 106 L150 176 L100 168 L50 176 Z" fill="#3c8f58" opacity=".8" />
        <path d="M58 126 Q100 146 142 118 M44 196 Q100 222 160 190" stroke="#f2c14e" strokeWidth="3" fill="none" />
        <path d="M100 20 L110 36 L100 32 L90 36 Z M50 110 L72 106 L66 114 Z M150 110 L128 106 L134 114 Z" fill="#fff" />
      </g>
      {lights.map(([x, y, c], i) => (
        <circle key={i} className="twinkle" style={{ animationDelay: `${(i % 5) * 0.3}s` }} cx={x} cy={y} r="5" fill={c} />
      ))}
      <path className="twinkle" d="M100 0 l6 12 13 1.6 -9.6 9 2.6 13 -12 -6.4 -12 6.4 2.6 -13 -9.6 -9 13 -1.6 Z" fill="#ffd25e" stroke="#e0a63b" strokeWidth="1" />
    </g>
  );
}

const nightBg = (
  <>
    <path d="M0 0 H140 V100 H0 Z" fill="#dfe6f2" />
    <path d="M0 0 H140 V64 Q70 56 0 64 Z" fill="#33466e" opacity=".9" />
    <rect width="140" height="64" fill="url(#snowdots)" opacity=".8" />
    <path d="M0 60 Q70 52 140 60 V100 H0 Z" fill="#fbfdff" />
    <path d="M0 74 Q70 70 140 76" stroke="#dbe5f1" strokeWidth="3" fill="none" />
  </>
);

export const S7 = {
  left: () => (
    <>
      <Bg>
        {nightBg}
        <circle cx="139" cy="50" r="30" fill="#ffe6a0" opacity=".45" />
      </Bg>
      {/* left half of the centre V-fold tree */}
      <PopUp x={60} y={30} w={40} h={68} viewBox="0 0 100 260" z={-1} className="glowpulse" shadow={null} fit="xMaxYMax meet">
        <FestiveTree />
      </PopUp>
      <PopUp x={2} y={24} w={42} h={36} viewBox="0 0 380 220" z={0}>
        <Person x={0} coat="#7a62a8" grey />
        <Person x={90} coat="#b8473b" />
        <Person x={180} coat="#4f7fb0" hair="#1d1716" />
        <Person x={270} coat="#e0a63b" kid />
      </PopUp>
      <PopUp x={42} y={20} w={18} h={48} viewBox="0 0 100 220" z={1}>
        <Gooby mood="happy" arm="up" />
      </PopUp>
    </>
  ),
  right: () => (
    <>
      <Bg>
        {nightBg}
        <circle cx="1" cy="50" r="30" fill="#ffe6a0" opacity=".45" />
      </Bg>
      {/* right half of the centre V-fold tree */}
      <PopUp x={0} y={30} w={40} h={68} viewBox="100 0 100 260" z={-1} className="glowpulse" shadow={null} fit="xMinYMax meet">
        <FestiveTree />
      </PopUp>
      <PopUp x={34} y={24} w={18} h={48} viewBox="0 0 100 220" z={1}>
        <Goober mood="happy" />
      </PopUp>
      <PopUp x={52} y={24} w={16} h={18} viewBox="0 0 100 100" z={2}>
        <Gift />
      </PopUp>
      <PopUp x={76} y={34} w={18} h={40} viewBox="0 0 100 180" z={-1}><Spruce snow /></PopUp>
    </>
  ),
};

/* ================= Cover & back cover (flat) ================= */
export function Cover() {
  return (
    <div className="absolute inset-0" style={{ borderRadius: '0 calc(var(--pw)*.05) calc(var(--pw)*.05) 0' }}>
      <Flat x={0} y={0} w={100} h={100} viewBox="0 0 140 100">
        <g filter="url(#gouache)">
          <rect width="140" height="100" fill="#2f5d62" />
          <path d="M0 0 H140 V40 Q100 56 70 44 Q36 30 0 46 Z" fill="#f2c14e" />
          <path d="M0 46 Q36 30 70 44 Q100 56 140 40 V48 Q100 62 70 52 Q36 38 0 54 Z" fill="#e2483a" opacity=".85" />
          <path d="M0 100 V78 Q40 66 70 74 Q104 84 140 72 V100 Z" fill="#244a4e" />
          <circle cx="118" cy="16" r="8" fill="#fbe9b7" />
        </g>
      </Flat>
      {/* collage figures facing each other with a heart between */}
      <Flat x={12} y={3} w={76} h={56} viewBox="0 0 300 220" preserve="xMidYMax meet">
        <g transform="translate(20 0)"><Gooby mood="smile" /></g>
        <g transform="translate(180 0)"><Goober mood="smile" /></g>
        <g filter="url(#cut)">
          <path d="M150 104 C150 92 134 86 128 98 C122 110 140 122 150 130 C160 122 178 110 172 98 C166 86 150 92 150 104 Z" fill="#e2483a" />
        </g>
        <path d="M126 70 l8 6 M174 70 l-8 6 M150 66 v10" stroke="#f2c14e" strokeWidth="3" strokeLinecap="round" />
      </Flat>
      <div className="absolute inset-x-0 text-center" style={{ top: '5%' }}>
        <h1 className="font-title font-extrabold leading-none" style={{ fontSize: 'calc(var(--pw) * 0.095)', color: '#2b2522', textShadow: '1px 2px 0 rgba(255,255,255,.35)' }}>
          Gooby and Goober
        </h1>
        <p className="font-title font-semibold italic mt-[1.5%]" style={{ fontSize: 'calc(var(--pw) * 0.04)', color: '#3b2f2a' }}>
          — a story of enemies to lovers —
        </p>
      </div>
      <div className="absolute inset-0 paper-grain pointer-events-none" style={{ borderRadius: 'inherit', opacity: 0.4 }} />
      <div className="absolute inset-y-0 left-0 w-[5%] pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(0,0,0,.35), rgba(0,0,0,0))' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ borderRadius: 'inherit', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.25), inset 0 0 18px rgba(0,0,0,.25)' }} />
    </div>
  );
}

export function BackCover() {
  return (
    <div className="absolute inset-0" style={{ borderRadius: 'calc(var(--pw)*.05) 0 0 calc(var(--pw)*.05)' }}>
      <Flat x={0} y={0} w={100} h={100} viewBox="0 0 140 100">
        <g filter="url(#gouache)">
          <rect width="140" height="100" fill="#2f5d62" />
          <path d="M0 100 V70 Q40 60 70 68 Q104 78 140 66 V100 Z" fill="#244a4e" />
        </g>
      </Flat>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3%]">
        <p className="font-title font-extrabold" style={{ fontSize: 'calc(var(--pw) * 0.08)', color: '#f2c14e' }}>The End</p>
        <p className="font-hand" style={{ fontSize: 'calc(var(--pw) * 0.034)', color: '#fbe9b7' }}>…or really, just the beginning.</p>
      </div>
      <div className="absolute inset-0 paper-grain pointer-events-none" style={{ borderRadius: 'inherit', opacity: 0.4 }} />
      <div className="absolute inset-y-0 right-0 w-[5%] pointer-events-none" style={{ background: 'linear-gradient(to left, rgba(0,0,0,.35), rgba(0,0,0,0))' }} />
    </div>
  );
}
