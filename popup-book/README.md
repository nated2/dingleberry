# Gooby and Goober — a pop-up picture book

React 18 + Vite + Tailwind CSS. The 3D is plain CSS (`perspective`, `transform-style: preserve-3d`); there is no WebGL or animation library.

```bash
cd popup-book
npm install
npm run dev
```

## Using it
- Drag a right-hand page across the spine to turn forward. Drag a left-hand page to go back. Touch works the same way.
- Let go past halfway (`p > 0.5`) and the page finishes turning. Let go before that and it springs back.
- A tap, the arrow keys, or the buttons under the book also turn pages.

## Real screenshots
Put your game screenshots here (until you do, a painted placeholder is shown):
- `public/assets/minecraft.png` → Spread 3, left page
- `public/assets/corekeeper.png` → Spread 5, left page

## Where to change things
| What | File |
|---|---|
| Stanza text | `src/story.js` |
| Page size / book tilt | `src/book/Book.jsx` (`useBookSize`, `TILT`) |
| Turn physics, snap and spring | `src/book/Book.jsx` (`springTo`, `progressFromX`) |
| Pop-up rise (0 → 80°) and cast shadow | `src/index.css` (`.popup`, `.popup-shadow`) and `src/book/PopUp.jsx` |
| Gooby and Goober | `src/art/characters.jsx` |
| 7-stage plant badge | `src/art/plant.jsx` |
| Spread artwork | `src/spreads/*.jsx` |

## How the pop-ups work
Each spread has an openness value from 0 to 1. While leaf *i* turns with progress *p*, the spread it closes has openness `1 − p` and the spread it opens has openness `p`. Each page face passes its openness down as the CSS variable `--open`, and every cut-out uses `rotateX(calc(var(--open) * -80deg))`. Cut-outs therefore stand up and fold flat in step with the page, without React re-rendering the artwork.

Never put `filter`, `overflow: hidden`, `opacity < 1` or `mix-blend-mode` on an element between the book and a pop-up. Each of these makes the browser flatten the 3D, and the cut-outs collapse into the page.
