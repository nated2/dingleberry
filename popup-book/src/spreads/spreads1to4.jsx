import React from 'react';
import { PopUp, Flat } from '../book/PopUp.jsx';
import { Gooby, Goober, Person } from '../art/characters.jsx';
import { Bg, ImageSlot, ShoutBolts, Spruce, Sakura, RoundTree } from './common.jsx';

const BASE = import.meta.env.BASE_URL;

/* Laptop seen from behind (screen back toward the reader). */
function Laptop({ sticker = '#f5c63c' }) {
  return (
    <g filter="url(#cut)">
      <path d="M10 8 L90 8 L94 60 L6 60 Z" fill="#b9bec6" />
      <path d="M14 12 L86 12 L89 56 L11 56 Z" fill="#c9ced6" />
      <circle cx="50" cy="34" r="7" fill={sticker} />
      <rect x="2" y="60" width="96" height="8" rx="3" fill="#8f949c" />
    </g>
  );
}

/* ================= Spread 1 — The Start ================= */
export const S1 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#fbe3cf" />
        <path d="M-5 20 Q40 6 90 18 Q120 26 145 14 V70 H-5 Z" fill="#f6c6a7" opacity=".7" />
        <path d="M0 74 H140 V100 H0 Z" fill="#c98f62" />
        <path d="M0 74 H140 V78 H0 Z" fill="#a8744c" />
        {/* the tiny, unnoticed seed — bottom corner by the spine */}
        <ellipse cx="126" cy="91" rx="2.2" ry="1.4" fill="#e9c27a" />
      </Bg>
      <PopUp x={16} y={18} w={40} h={60} viewBox="0 0 100 130" z={0}>
        <Gooby mood="angry" arm="type" />
      </PopUp>
      <PopUp x={14} y={12} w={44} h={22} viewBox="0 0 100 70" z={2}>
        <Laptop sticker="#f5c63c" />
      </PopUp>
      <PopUp x={58} y={36} w={42} h={36} viewBox="0 0 90 92" z={1} rise={70}>
        <ShoutBolts text="#@!" />
      </PopUp>
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#dfe9f3" />
        <path d="M-5 16 Q50 28 100 12 Q125 6 145 18 V70 H-5 Z" fill="#b8cfe6" opacity=".7" />
        <path d="M0 74 H140 V100 H0 Z" fill="#8a6c55" />
        <path d="M0 74 H140 V78 H0 Z" fill="#6e5442" />
      </Bg>
      <PopUp x={0} y={36} w={42} h={36} viewBox="0 0 90 92" z={1} rise={70} flip>
        <ShoutBolts color="#3d6fd1" text="!!" />
      </PopUp>
      <PopUp x={44} y={28} w={40} h={58} viewBox="0 0 100 130" z={0}>
        <Goober mood="angry" arm="type" />
      </PopUp>
      <PopUp x={42} y={23} w={44} h={20} viewBox="0 0 100 70" z={2}>
        <Laptop sticker="#7fb3e6" />
      </PopUp>
    </>
  ),
};

/* ================= Spread 2 — Valorant (generic tactical-shooter arena) ================= */
function Wall({ fill = '#d8b48a', panel = '#c99d6f', accent = '#3aa7a0', w = 200, h = 90 }) {
  return (
    <g filter="url(#cut)">
      <path d={`M0 ${h} L0 18 L14 4 L${w - 30} 4 L${w - 14} 18 L${w} 18 L${w} ${h} Z`} fill={fill} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={12 + i * ((w - 20) / 4)} y="24" width={(w - 20) / 4 - 8} height={h - 40} fill={panel} />
      ))}
      <rect x="0" y={h - 12} width={w} height="12" fill={accent} />
      <path d={`M${w * 0.55} 4 L${w * 0.62} 18 L${w * 0.7} 4 Z`} fill="#f0e0c4" />
    </g>
  );
}

function Grandma() {
  return (
    <g>
      {/* peeking from behind the wall edge */}
      <g filter="url(#cut)">
        <circle cx="62" cy="22" r="9" fill="#d9d4cc" />
        <ellipse cx="62" cy="48" rx="20" ry="22" fill="#f0c8a4" />
        <path d="M42 44 Q40 22 62 20 Q84 22 82 44 Q74 32 62 32 Q50 32 42 44 Z" fill="#d9d4cc" />
        <circle cx="54" cy="48" r="5.5" fill="none" stroke="#6b4a2b" strokeWidth="1.5" />
        <circle cx="70" cy="48" r="5.5" fill="none" stroke="#6b4a2b" strokeWidth="1.5" />
        <path d="M59.5 48 h5" stroke="#6b4a2b" strokeWidth="1.3" />
        <circle cx="54" cy="48" r="1.6" fill="#2a1f1d" />
        <circle cx="70" cy="48" r="1.6" fill="#2a1f1d" />
        <path d="M56 60 q6 -2 12 0" stroke="#8a3b30" strokeWidth="1.6" fill="none" />
        <path d="M40 74 Q44 66 62 66 Q82 66 86 80 L86 140 L40 140 Z" fill="#8a6fae" />
        <path d="M62 66 L62 140" stroke="#6f5592" strokeWidth="1.2" />
        {/* finger to lips */}
        <path d="M78 86 Q74 70 64 64" stroke="#8a6fae" strokeWidth="9" strokeLinecap="round" fill="none" />
        <rect x="61" y="52" width="3.2" height="12" rx="1.6" fill="#f0c8a4" />
      </g>
      <g filter="url(#cut)">
        <path d="M4 8 Q4 0 14 0 L40 0 Q50 0 50 8 L50 22 Q50 30 40 30 L24 30 L16 38 L18 30 L14 30 Q4 30 4 22 Z" fill="#fffaf0" stroke="#c0352a" strokeWidth="1.4" />
        <text x="27" y="20" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="800" fontSize="11" fill="#c0352a">HUSH!</text>
      </g>
    </g>
  );
}

export const S2 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#f7dcc0" />
        <circle cx="96" cy="34" r="16" fill="#f6b26b" opacity=".8" />
        <path d="M0 58 Q40 50 80 56 Q110 60 140 54 V100 H0 Z" fill="#e2b98c" />
        <path d="M0 80 H140 V100 H0 Z" fill="#cf9f6f" />
        {/* flying insults */}
        <text x="92" y="76" fontSize="6" fontFamily="Patrick Hand" fill="#b04a3a" transform="rotate(-8 92 76)">noob!</text>
        <text x="110" y="88" fontSize="5" fontFamily="Patrick Hand" fill="#b04a3a" transform="rotate(10 110 88)">ugh!!</text>
      </Bg>
      <PopUp x={4} y={34} w={92} h={40} viewBox="0 0 200 90" z={-1} rise={76} fit="none">
        <Wall fill="#d9b994" panel="#cfa77b" accent="#3aa7a0" />
      </PopUp>
      <PopUp x={10} y={14} w={70} h={28} viewBox="0 0 160 70" z={1} fit="none">
        <g filter="url(#cut)">
          <path d="M0 70 L0 16 L10 6 L150 6 L160 16 L160 70 Z" fill="#7a8796" />
          <rect x="8" y="20" width="144" height="10" fill="#e25a4a" />
          <rect x="18" y="36" width="34" height="28" fill="#c2a06e" />
          <path d="M18 36 L52 64 M52 36 L18 64" stroke="#9e7f4f" strokeWidth="2" />
          <rect x="108" y="40" width="30" height="24" fill="#c2a06e" />
          <path d="M108 40 L138 64 M138 40 L108 64" stroke="#9e7f4f" strokeWidth="2" />
        </g>
      </PopUp>
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#f4e2c8" />
        <circle cx="20" cy="26" r="12" fill="#f6b26b" opacity=".5" />
        <path d="M0 56 Q40 60 80 52 Q110 48 140 56 V100 H0 Z" fill="#e6c49a" />
      </Bg>
      <PopUp x={0} y={34} w={56} h={40} viewBox="0 0 140 90" z={-1} rise={76} fit="none">
        <Wall w={140} fill="#cfae86" panel="#c49b6c" accent="#e25a4a" />
      </PopUp>
      <PopUp x={42} y={28} w={44} h={62} viewBox="0 0 120 150" z={0} fit="xMaxYMax meet">
        <g filter="url(#cut)">
          {/* doorway frame the grandma leans out of */}
          <rect x="66" y="0" width="54" height="150" fill="#9d6b45" />
          <rect x="74" y="8" width="38" height="142" fill="#5c3b26" />
        </g>
        <g transform="translate(18 6)"><Grandma /></g>
        <g filter="url(#cut)"><rect x="96" y="0" width="24" height="150" fill="#b47c52" /></g>
      </PopUp>
    </>
  ),
};

/* ================= Spread 3 — Minecraft ================= */
function BlockyPlaceholder() {
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <g filter="url(#gouache)">
        <rect width="160" height="100" fill="#9fd0f0" />
        <rect x="120" y="10" width="16" height="16" fill="#fff6c8" />
        {[[10, 18, 30, 8], [60, 26, 26, 6], [96, 14, 20, 6]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#fff" opacity=".85" />)}
        <path d="M0 60 H20 V52 H40 V44 H60 V36 H80 V44 H100 V52 H130 V48 H160 V100 H0 Z" fill="#6aa84f" />
        <path d="M0 68 H160 V100 H0 Z" fill="#8a6142" />
        <path d="M0 66 H20 V60 H0 Z M40 52 H60 V58 H40 Z M100 58 H130 V62 H100 Z" fill="#5a9440" />
        <rect x="64" y="24" width="12" height="12" fill="#3f6e36" />
        <rect x="68" y="36" width="4" height="8" fill="#6b4a2b" />
      </g>
    </svg>
  );
}

function LHouse() {
  return (
    <g filter="url(#cut)">
      {/* tall wing (stone brick base + spruce upper) */}
      <rect x="10" y="40" width="54" height="80" fill="url(#stonebrick)" />
      <rect x="10" y="10" width="54" height="34" fill="url(#spruceplank)" />
      <path d="M4 14 L37 -10 L70 14 Z" fill="#3e2a1a" />
      <rect x="28" y="22" width="18" height="14" fill="#f9e7a6" stroke="#3e2a1a" strokeWidth="3" />
      <rect x="28" y="62" width="16" height="16" fill="#f9e7a6" stroke="#5a5a55" strokeWidth="3" />
      {/* low wing — the foot of the L */}
      <rect x="64" y="72" width="66" height="48" fill="url(#stonebrick)" />
      <rect x="64" y="56" width="66" height="18" fill="url(#spruceplank)" />
      <path d="M60 60 L97 40 L134 60 Z" fill="#3e2a1a" />
      <rect x="84" y="88" width="14" height="32" fill="#5c3b26" />
      <rect x="106" y="84" width="14" height="12" fill="#f9e7a6" stroke="#5a5a55" strokeWidth="3" />
      {/* lantern */}
      <rect x="72" y="80" width="6" height="8" fill="#ffd25e" />
    </g>
  );
}

export const S3 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#f2efe2" />
        <path d="M-5 70 Q40 60 80 68 Q110 74 145 64 V100 H-5 Z" fill="#cfe2c3" opacity=".8" />
      </Bg>
      <ImageSlot
        src={`${BASE}assets/minecraft.png`}
        alt="Our Minecraft world — the L-shaped house on the peak"
        label="drop minecraft.png into /public/assets"
        Placeholder={BlockyPlaceholder}
      />
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#e5f0f2" />
        <path d="M0 64 Q30 58 70 62 Q110 66 140 60 V100 H0 Z" fill="#cfe2c3" />
        <path d="M0 76 H140 V100 H0 Z" fill="#b9d3a8" opacity=".6" />
        {[[18, 70, '#f6d24a'], [40, 72, '#f08aa8'], [96, 68, '#fff'], [120, 72, '#f6d24a'], [62, 66, '#b58ae6']].map(([x, y, c], i) => (
          <circle key={i} cx={x} cy={y} r="1.4" fill={c} />
        ))}
      </Bg>
      {/* the peak */}
      <PopUp x={14} y={38} w={72} h={56} viewBox="0 0 160 120" z={-2} rise={74}>
        <g filter="url(#cut)">
          <path d="M0 120 L40 60 L56 64 L80 10 L104 58 L120 52 L160 120 Z" fill="#8c938f" />
          <path d="M80 10 L92 36 L84 34 L80 40 L74 32 L68 36 Z" fill="#f4f6f6" />
          <path d="M0 120 L40 60 L56 64 L70 90 L100 88 L120 52 L160 120 Z" fill="#6aa84f" />
          <path d="M20 120 L60 98 L100 104 L140 120 Z" fill="#5a9440" />
        </g>
      </PopUp>
      {/* the L-shaped stone-brick & spruce house, on top of the peak */}
      <PopUp x={33} y={44} w={34} h={34} viewBox="0 -12 140 132" z={-1}>
        <LHouse />
      </PopUp>
      <PopUp x={2} y={26} w={18} h={44} viewBox="0 0 100 180" z={0}><Spruce /></PopUp>
      <PopUp x={15} y={30} w={14} h={34} viewBox="0 0 100 180" z={0}><Spruce /></PopUp>
      <PopUp x={70} y={28} w={22} h={36} viewBox="0 0 100 180" z={0}><Sakura /></PopUp>
      <PopUp x={86} y={36} w={14} h={36} viewBox="0 0 100 180" z={-1}><Spruce /></PopUp>
      <PopUp x={24} y={26} w={18} h={26} viewBox="0 0 100 180" z={1}><Sakura /></PopUp>
    </>
  ),
};

/* ================= Spread 4 — Stardew (seasonal farm) ================= */
const Blossom = ({ pts, c = '#f6b8c8', d = '#f7d87a' }) =>
  pts.map(([x, y], i) => (
    <g key={i}><circle cx={x} cy={y} r="5" fill={c} /><circle cx={x} cy={y} r="1.8" fill={d} /></g>
  ));

function Fence() {
  return (
    <g filter="url(#cut)">
      <rect x="0" y="14" width="200" height="5" fill="#a97c4f" />
      <rect x="0" y="26" width="200" height="5" fill="#a97c4f" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${6 + i * 24} 40 V8 l4 -6 4 6 V40 Z`} fill="#c19463" />)}
    </g>
  );
}

export const S4 = {
  left: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#eaf4dc" />
        <path d="M0 60 Q70 52 140 58 V100 H0 Z" fill="#a8cf86" />
        {[...Array(6)].map((_, i) => <path key={i} d={`M${10 + i * 22} 72 q8 -3 16 0`} stroke="#7a5a3a" strokeWidth="2.2" fill="none" />)}
        {/* Egg Festival egg */}
        <ellipse cx="18" cy="86" rx="4" ry="5.2" fill="#f7cfe0" />
        <path d="M14.4 85 q3.6 -2 7.2 0" stroke="#8fc6e8" strokeWidth="1.2" fill="none" />
        {/* summer sun */}
        <circle cx="110" cy="30" r="9" fill="#f9d45a" opacity=".85" />
      </Bg>
      <PopUp x={6} y={32} w={30} h={58} viewBox="0 0 100 180">
        <RoundTree canopy={['#7cb867', '#94c97c', '#86c06f']}>
          <Blossom pts={[[34, 56], [60, 46], [48, 74], [22, 80], [78, 76], [52, 30], [70, 62], [36, 40]]} />
        </RoundTree>
      </PopUp>
      <PopUp x={44} y={32} w={30} h={58} viewBox="0 0 100 180">
        <RoundTree canopy={['#3f8a3c', '#56a04a', '#4a9443']}>
          {[[34, 58], [62, 48], [50, 76], [24, 82], [76, 78]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="#f08a2c" />)}
        </RoundTree>
      </PopUp>
      <PopUp x={4} y={16} w={96} h={14} viewBox="0 0 200 40" z={1} fit="none"><Fence /></PopUp>
    </>
  ),
  right: () => (
    <>
      <Bg>
        <path d="M0 0 H140 V100 H0 Z" fill="#eef1f4" />
        <path d="M0 0 H50 V100 H0 Z" fill="#f6e6cf" opacity=".7" />
        <path d="M0 58 Q70 54 140 60 V100 H0 Z" fill="#fdfdff" />
        <path d="M0 58 Q30 56 50 58 V100 H0 Z" fill="#d7b37c" />
        <rect width="140" height="100" fill="url(#snowdots)" opacity=".9" />
        {/* Spirit's Eve lantern */}
        <g transform="translate(12 84)">
          <ellipse cx="0" cy="0" rx="6" ry="5" fill="#ef8a2b" />
          <path d="M-3 -1 l1.5 -1.5 1.5 1.5 Z M1 -1 l1.5 -1.5 1.5 1.5 Z M-3 2 q3 2 6 0" fill="#5a2a10" stroke="#5a2a10" strokeWidth=".6" />
          <rect x="-.8" y="-7" width="1.6" height="2.5" fill="#4e7a2f" />
        </g>
        {/* Feast of the Winter Star */}
        <path d="M118 14 l2.4 5 5.4 .6 -4 3.7 1.1 5.3 -4.9 -2.7 -4.9 2.7 1.1 -5.3 -4 -3.7 5.4 -.6 Z" fill="#f9d45a" />
      </Bg>
      <PopUp x={4} y={34} w={30} h={58} viewBox="0 0 100 180">
        <RoundTree canopy={['#d9822b', '#e9a23b', '#c8642a']} trunk="#5e3b2c" />
      </PopUp>
      {/* winter tree: bare & snow-covered, with the first buds */}
      <PopUp x={44} y={32} w={32} h={60} viewBox="0 0 100 180">
        <g filter="url(#cut)">
          <path d="M45 180 L47 100 L30 70 L22 40 L28 38 L36 66 L48 88 L50 30 L56 30 L56 88 L68 64 L78 36 L84 38 L74 70 L58 100 L57 180 Z" fill="#5e3b2c" />
          <path d="M22 40 L28 38 L30 44 Z M50 30 L56 30 L55 36 L51 36 Z M78 36 L84 38 L80 42 Z M30 70 L36 66 L38 72 Z M68 64 L74 70 L66 70 Z" fill="#fff" />
          <path d="M28 40 q4 -3 6 2 M50 32 q3 -3 6 0 M76 38 q4 -3 6 2" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          {[[24, 46], [36, 58], [52, 44], [70, 58], [80, 46], [44, 78], [62, 80]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.6" ry="3.4" fill="#e78fa6" stroke="#b65a74" strokeWidth=".7" />
          ))}
        </g>
      </PopUp>
      <PopUp x={0} y={27} w={80} h={12} viewBox="0 0 200 40" z={1} fit="none">
        <Fence />
        <path d="M0 9 H200 M0 22 H200" stroke="#fff" strokeWidth="3" />
      </PopUp>
    </>
  ),
};

export { Person };
