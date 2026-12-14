import React, { memo, useCallback, useRef, useState } from 'react';
import Book from './book/Book.jsx';
import { PageFace } from './book/Page.jsx';
import { ArtDefs } from './art/defs.jsx';
import { S1, S2, S3, S4 } from './spreads/spreads1to4.jsx';
import { S5, S6, S7, Cover, BackCover } from './spreads/spreads5to8.jsx';
import { SPREAD_TITLES } from './story.js';

const SPREADS = { 1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7 };

// Page art never depends on the turn progress (that flows in through the --open CSS
// variable), so each page's content is rendered once and memoised.
const Content = memo(function Content({ spread, side }) {
  const C = SPREADS[spread]?.[side];
  return C ? <C /> : null;
});

/* leaves[i].front = right page of spread i, leaves[i].back = left page of spread i+1 */
const LEAVES = [
  { front: { spread: 0, side: 'cover' }, back: { spread: 1, side: 'left' } },
  ...[1, 2, 3, 4, 5, 6].map((s) => ({ front: { spread: s, side: 'right' }, back: { spread: s + 1, side: 'left' } })),
  { front: { spread: 7, side: 'right' }, back: { spread: 8, side: 'backcover' } },
];

function renderFace(f, open) {
  if (f.side === 'cover') return <Cover />;
  if (f.side === 'backcover') return <BackCover />;
  return (
    <PageFace side={f.side} spread={f.spread} open={open}>
      <Content spread={f.spread} side={f.side} />
    </PageFace>
  );
}

export default function App() {
  const [spread, setSpread] = useState(0);
  const controls = useRef(null);
  const onSpreadChange = useCallback((s) => setSpread(s), []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4 overflow-hidden">
      <ArtDefs />
      <header className="text-center text-[#f3e6cf]">
        <p className="font-hand text-lg opacity-80">
          {spread === 0 ? 'Drag the right edge of the cover to open the book' : spread === 8 ? 'Drag the left page to read it again' : `Spread ${spread} of 7 · ${SPREAD_TITLES[spread]}`}
        </p>
      </header>

      <div className="w-full" style={{ paddingTop: '10vh' }}>
        <Book leaves={LEAVES} renderFace={renderFace} onSpreadChange={onSpreadChange} controlsRef={controls} />
      </div>

      <nav className="flex items-center gap-3 mt-[4vh] text-[#f3e6cf] font-hand text-lg select-none" aria-label="Book navigation">
        <button
          className="rounded-full px-4 py-1 bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 disabled:opacity-30"
          onClick={() => controls.current?.turn(-1)}
          disabled={spread === 0}
          aria-label="Previous page"
        >
          ‹ back
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: 9 }, (_, i) => (
            <button
              key={i}
              onClick={() => controls.current?.goTo(i)}
              aria-label={`Go to ${SPREAD_TITLES[i]}`}
              title={SPREAD_TITLES[i]}
              className={`h-2.5 rounded-full transition-all ${i === spread ? 'w-6 bg-[#f2c14e]' : 'w-2.5 bg-[#FAF6EE]/35 hover:bg-[#FAF6EE]/60'}`}
            />
          ))}
        </div>
        <button
          className={`rounded-full px-4 py-1 bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 disabled:opacity-30 ${spread === 0 ? 'hint' : ''}`}
          onClick={() => controls.current?.turn(1)}
          disabled={spread === 8}
          aria-label="Next page"
        >
          next ›
        </button>
      </nav>
      <p className="sr-only">Use the left and right arrow keys to turn pages.</p>
    </div>
  );
}
