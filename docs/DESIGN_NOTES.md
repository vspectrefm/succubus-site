# Design notes

## Concept
A manga zine with a notice of termination stapled to it. The brief asked for Bocchi the Rock energy: crisp outlines, flat colour, big reactions, halftone and panel accents. The page leans on comic-print materials (thick ink borders, hard offset shadows, dot screens, stickers, tape) and keeps the setting contemporary and domestic, with no gothic fantasy. The signature moment is the **FIRED** stamp slamming onto Velra's pink slip in the hero, and the running gag is the **blue screen** when anyone is sincerely nice to Nyxie.

## Palette
The palette comes from the brief (proposed there, not sampled from art).

| Token | Hex | Role |
|---|---|---|
| `--plum` | `#702B4D` | Hero, skill tree, accents, links |
| `--plum-deep` | `#45182F` | Hero edges, footer |
| `--pink` | `#EF6A9D` | Shadows, highlights, buttons, particles. **Never** body text on cream (fails contrast); fine on ink or plum. |
| `--ink` | `#292332` | Text, outlines, gallery background |
| `--cream` | `#FFF4EA` | Page background |
| `--sage` | `#A6AB91` | Nina, "good" skill stickers, locations band |
| `--amber` | `#F4B544` | Stickers, from Nyxie's eye colour |
| `--bsod` | `#2449C6` | Only for the blue-screen gag |

## Type
- **Dela Gothic One** for display: heavy, chunky and slightly Japanese-poster. Used for headings, names, buttons and the stamp.
- **M PLUS Rounded 1c** (400/700/800) for body text: rounded, friendly and very legible, with a nod to Japanese UI typography.
- Both are bundled in `assets/fonts/` under the SIL Open Font License, so no Google Fonts request is made.

## Layout rules
- Content is left-aligned. Only the hero and play card use centred moments.
- Panels tilt between −1.5° and +1.5° to keep the hand-pasted look; text inside never rotates further than that.
- Thick borders (3px) and hard offset shadows (no blur) everywhere. Pink shadow means "featured or interactive"; ink shadow is the default.
- Section titles get a highlighter-marker underline, not a label above.
- Supporting-cast art is never cropped by baked text; the name band is HTML.

## Tone of copy
Playful and candid, never explicit. Copy describes possibilities ("could", "if it gets there") rather than routes, so no ending is implied. Mrs. Potts's past is hidden behind a reveal, and romance CGs are opt-in.
