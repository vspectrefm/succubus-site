# Effects reference

All effects are vanilla JS and CSS. Each one turns off automatically for visitors with **reduced motion** set in their OS, and when the **Calm mode** button in the nav is on (remembered in `localStorage` as `nyxie-calm`).

Master switches are at the top of `script.js`:

```js
const FX_CONFIG = {
  heroIntro: true, heroParticles: true, cursorTrail: true, clickBursts: true,
  cardTilt: true, scrollReveal: true, easterEggs: true,
  particleColors: ["#EF6A9D", "#FFD3E2", "#FFF4EA", "#F4B544"],
};
```

| Effect | Where | How it works | Tune it |
|---|---|---|---|
| **Hero intro** | Hero | Runs once per load, after the fonts are ready (or 0.9 s at most). The summoning circle draws itself with SVG stroke-dashoffset, the title lines slide in, the art panel pops, the pink slip flies in, then a **FIRED** rubber stamp slams down (~2.05 s). The hero shakes and bursts confetti. | Timings are the `animation-delay` values under "hero load sequence" in style.css. The shake and burst are in `script.js` → "hero intro" (2300 ms). |
| **Summoning circle spin** | Hero | Pure CSS, one turn every 60 s. | `.summon-circle { animation: spin 60s … }` |
| **Speed lines** | Hero | `repeating-conic-gradient` radiating from behind the art, masked in the centre. | `.hero__speedlines` |
| **Hero particles** | Hero | Canvas of drifting hearts, spades and four-point sparkles. Pauses when the hero scrolls out of view. Count scales with width, up to 46. | `heroFX` in script.js: `spawn()` for speed and size, `target` for count |
| **Cursor trail** | Everywhere (mouse only) | Small pink and amber hearts float up from the pointer on a fixed full-screen canvas, at most one every 45 ms. Touch devices skip it. | `fx` → the `pointermove` handler |
| **Click bursts** | Any `.btn` or `[data-burst]` | Confetti of hearts, spades and sparkles from the click point. Also fires on the stamp slam and the Mrs. Potts reveal. | `fx.burst(x, y, count)`; call `burstAt(element)` from anywhere |
| **Scroll progress tail** | Top of page | Pink bar with a spade tip that grows as you scroll. | `.tail-progress` |
| **Current-section nav** | Nav | IntersectionObserver highlights the link for the section in view. | — |
| **Ticker** | Under hero | Seamless CSS marquee of `ticker` lines from content.js, with spade separators. Pauses on hover. Turns into a static wrapped list in calm mode. | `@keyframes ticker`, 45 s |
| **Scroll reveal** | Cards, panels, steps | Elements marked `data-reveal` "slap" into place as they enter the viewport, settling from slightly large and rotated. Uses the `scale`/`rotate` properties so each element keeps its own tilt. | `--rv` per element sets the starting rotation |
| **Card tilt** | Cast cards | 3D tilt following the pointer (±8°). | `cardTilt` in script.js |
| **Mood switcher** | Nyxie and Nina profiles | Mood chips swap in `assets/<char>/<slug>.png`. A missing file shows a speech bubble with the mood name. | See ASSET_GUIDE §3 |
| **Mrs. Potts reveal** | Eleanor's profile | A 3D card flip from her polite front to the leather-jacket back. Focus moves to the revealed text for screen readers. | `.secret` in style.css |
| **Glitching skill** | Skill tree | The "Accepting a sincere compliment" node glitches every few seconds with RGB-split text. | `@keyframes glitch` |
| **The blue screen** | Skill tree crash node; "Tell her she's wonderful company" in Nyxie's profile | A full-screen fake crash: blue background, `:(`, a fake percentage, stop code `GENUINE_AFFECTION_UNHANDLED`. Any key, click or Esc dismisses it, a toast says Nyxie has "restarted", and focus returns to the trigger. | Text is in index.html (`#bsod`). Call `triggerBlueScreen(el)` from script.js to fire it from anywhere else. |
| **Toasts** | Bottom-left | Sticky-note pop-ups. | `toast(title, text, ms)` |
| **Easter eggs** | Type anywhere | `rent` gives a note from Graham, `soul` gives Hell HR, `hire` gives Owen. They're ignored while typing in a form field. The footer hints at `rent`. | `eggs` object at the bottom of script.js. Add a word with `word: ["Title", "Message"]`. |
| **Gallery lightbox** | Gallery | Native `<dialog>`. ←/→ change image, Esc closes, a click outside closes, and focus returns to the tile. It only cycles through tiles that have art and aren't hidden spoilers. | — |
| **Spoilers** | Gallery | Romance-category tiles are hidden until "Show romance spoilers" is switched on. Items with `spoiler: true` (Mrs. Potts's leather-jacket CG) are blurred until clicked, even when the toggle is on. | `gallery.spoilerCategories`, `spoiler: true` per item |
| **Paper grain** | Whole page | Fixed SVG-noise overlay at 7% opacity in multiply mode. | `body::after` |
| **Stamp texture** | Hero stamp | SVG turbulence mask gives an uneven rubber-ink look. | `.stamp` mask-image |

## Adding a new effect

Check `motionOK()` before animating. It returns false under reduced motion or calm mode. For a CSS-only effect, the existing `.calm` and `prefers-reduced-motion` rules at the bottom of style.css already collapse animations to an instant final state.
