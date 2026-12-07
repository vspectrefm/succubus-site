# Asset guide

Every image the site can show, with the exact filename, the size to aim for and what it should depict. Drop files in with these names and they appear on their own. Anything missing shows a styled placeholder.

**Format:** PNG (or WebP if you also change the extension in content.js). Keep files under about 600 KB; run large CGs through a compressor such as squoosh or `cwebp`.

**House style for every prompt:** expressive contemporary anime in the style of Bocchi the Rock. Crisp clean linework, decisive flat cel shading, playful exaggerated reaction faces, lively composition, an occasional halftone or manga-panel accent. A modern apartment and hobby-culture setting, not gothic fantasy. Stick to the established character designs; use the reference sheets as anchors. Keep it adult and playful, never explicit.

**Site palette, if you want art to sit comfortably on the page:** wine/plum `#702B4D`, hot pink `#EF6A9D`, near-black `#292332`, warm cream `#FFF4EA`, soft sage `#A6AB91`.

**No text in images.** Names, titles and captions are drawn in HTML/CSS. This also handles the name/title band on the four supporting landscapes, so the originals can be used as they are.

---

## 1. Promo

| File | Size | Used for | Notes |
|---|---|---|---|
| `assets/promo/hero-nyxie.png` | ~1200×1300, **transparent background** | Hero panel | Nyxie, full or three-quarter body, relaxed gremlin slouch or smug pose, default hoodie outfit. She is placed bottom-centre in a tilted panel with halftone dots behind, so leave headroom. If this file is missing, the hero uses `assets/cast/nyxie.png` instead. |
| `assets/promo/og-card.png` | 1200×630 | Link previews (Discord, social) | Title art or Nyxie plus the title. This is the one image where baked-in text is fine. |
| `assets/promo/favicon.svg` | — | Browser tab | Already made: horns and a heart. Replace if you like. |
| *(optional)* poster | any | Replaces the hero art | Set `meta.poster` in content.js. |

## 2. Cast cards — `assets/cast/`

The featured three (Kat, Nyxie, Nina, in that order with Nyxie in the centre) are **portrait** (shown at roughly 4:4.2 and cropped from the top). Supporting cast are **landscape 16:9**, the originals from the manifest, with no text needed.

| File | Shape | Status (manifest) | Depict |
|---|---|---|---|
| `nyxie.png` | Portrait ~1000×1050+ | Reference sheet exists. A clean single-figure portrait would read better than a sheet. | Long messy wine/plum hair, golden amber eyes, pointed ears and piercings, two dark curved horns, bat wings, spade tail, black heart choker. Oversized dark plum zip hoodie with vivid pink sleeve stripes, lace-trimmed black top with pink bow, shorts, thigh strap, slouchy leg warmers, novelty slippers. Fuller, clearly adult mid-twenties silhouette. |
| `kat-hartwick.png` | Portrait ~1000×1050+ | **New.** No art yet. | Katherine "Kat" Hartwick. Albino woman with silvery hair, red eyes, pale skin and a rather intense face and attitude. Tattoos all over her body. She runs a bakery, so baker's clothes or an apron would suit. Her expression should read fierce; let warmth show in small details. |
| `nina-collins.png` | Portrait ~1000×1050+ | Original sage reference exists | Dark brown short low ponytail, cream scrunchie, bangs, two hair clips, round dark glasses, brown eyes; cream turtleneck, **sage** cardigan, brown café apron with coffee-cat badge, plaid skirt, dark tights, brown boots. Shy smile. |
| `graham-pike.png` | Landscape 16:9 | Original landscape exists | Tired middle-aged landlord, messy brown hair with grey temples, stubble, neutral jacket, collared shirt, clipboard and keys. |
| `owen-mercer.png` | Landscape 16:9 | Original landscape exists | Mid-to-late twenties, tousled brown hair tied back, stubble, graphic shirt, hoodie, lanyard, earrings; cozy hobby shop. |
| `eleanor-potts.png` | Landscape 16:9 | Original landscape exists | White curled hair, spectacles, floral cardigan, brooch, cream blouse, handbag, cane, warm smile. **No biker hints** (her past is a hidden reveal). |
| `velra-brimstone.png` | Landscape 16:9 | **Provisional.** Needs the horn/anatomy fix (extra arms). | Elegant mature demon executive, long dark hair, glasses, red eyes, refined swept-back horns, tailored dark corporate wear, jewellery, documents; warm burgundy library-like office. |

Bottom ~25% of each landscape sits under a dark name band, so keep faces in the upper two-thirds.

## 3. Emotion modules

These appear in the profile dialog's mood switcher. Use **portrait** framing, ideally the same canvas size as the cast portrait (~1000×1050), cropped from the top. The brief asks for expressive character acting, not floating heads. Missing moods show a speech bubble with the mood's name.

The filename is the mood name in lowercase, with apostrophes dropped and every other run of non-letters turned into `-`.

## Nyxie assets/nyxie/
**Everyday**: `smug.png`, `lazy-slouching.png`, `sleepy.png`, `pouting.png`, `curious.png`, `blankly-confused.png`, `pleased-with-herself.png`, `caught-off-guard.png`
**Affection**: `blue-screen.png`, `flustered-beyond-words.png`, `avoiding-eye-contact.png`, `soft-vulnerable.png`, `embarrassed-but-pushing-through.png`, `cuddly-seeking-contact.png`, `love.png`, `sadness.png`
**Social comedy**: `offended-on-principle.png`, `openly-judgmental.png`, `performing-politeness-badly.png`, `thats-stupid.png`, `unfiltered-honesty.png`, `defensive.png`, `argumentative.png`
**Anime extremes**: `gremlin-mode.png`, `meltdown.png`, `dramatic-suffering.png`, `shocked-rigid.png`, `spiraling.png`, `fake-innocence.png`, `scheming.png`, `horrified-caught.png`, `petty-victory.png`
**Domestic**: `fresh-out-of-bed.png`, `snack-goblin.png`, `couch-nest.png`, `doing-chores-under-protest.png`, `trying-to-cook.png`, `proud-of-cleaning-one-thing.png`, `bored-restless.png`
**Competence**: `relationship-advice.png`, `lockpicking-hobby.png`, `observant-reading-the-room.png`, `problem-solving-brain-on.png`, `protective.png`, `encouraging.png`
**Employment**: `retail-smile-forced.png`, `customer-service-disdain.png`, `accidentally-good-employee.png`, `upselling-with-dangerous-confidence.png`, `post-shift-dead.png`
## Nina Collins assets/nina/
**Core**: `shy.png`, `happy.png`, `embarrassed.png`, `uneasy.png`, `nervous.png`, `determined.png`, `flustered.png`
**Specials**: `terminally-online-passion.png`, `creative-focus.png`, `system-overload.png`

## Katherine "Kat" Hartwick assets/kat/
*Proposed set, not from the manifest. Trim or rename in content.js.*
**Core**: `intense.png`, `glaring.png`, `unimpressed.png`, `happy.png`, `flustered.png`, `determined.png`, `soft-smile.png`
**Specials**: `baking-focus.png`, `protective.png`, `fiercely-caring.png`

**Corrections flagged in the manifest. Use the fixed versions:** `love.png`, `petty-victory.png` and `sadness.png` (unusual legs); `blankly-confused.png` (commit fully to hollow eyes); `relationship-advice.png` (flattened face); Nina `uneasy.png` (arm attachment).

To add, rename or remove a mood, edit the `emotions` arrays in content.js. The switcher builds itself from that list.

## 4. Gallery CGs — `assets/gallery/`

Landscape, **1600×900 or larger** (thumbnails crop to 16:10; the lightbox shows the whole image). Slugs follow the manifest. Each entry's `alt` text in content.js is written to match the description below. If your final art differs, update the alt text.

| File | Category | Scene |
|---|---|---|
| `nyxie-graham-rent.png` | Domestic Chaos | Graham, clipboard up, explaining that an immortal soul cannot be accepted as rent. Nyxie is genuinely baffled. |
| `summoning-gone-wrong.png` | Domestic Chaos | Apartment-floor summoning circle; Nyxie arrives in smoke, unimpressed. *(solo suggestion, not verified as produced)* |
| `couch-goblin-nyxie.png` | Domestic Chaos | Nyxie in a blanket-and-snack nest on the couch. *(solo suggestion)* |
| `glamour-slip.png` | Domestic Chaos | Human disguise failing; horns and tail pop back at a bad moment. *(solo suggestion)* |
| `nyxie-owen-hobby-shop.png` | Work & Hell | Nyxie doing a genuinely good job at the store; Owen watching proudly. |
| `nyxie-velra-deflated.png` | Work & Hell | Velra calmly takes the wind out of Nyxie's sails. |
| `kat-red-eyed-glare.png` | Work & Hell | Kat's intense red-eyed glare. **Supplied.** |
| `nyxie-kat-bakery-catastrophe.png` | Work & Hell | Nyxie causing chaos in Kat's bakery. **Supplied.** |
| `job-interview-catastrophe.png` | Work & Hell | Nyxie answers an interview question with fatal honesty. *(solo suggestion)* |
| `nyxie-nina-internet.png` | Friendship | Nina explaining the internet to a fascinated Nyxie. |
| `nyxie-nina-confidence.png` | Friendship | Nyxie encouraging Nina's confidence. Focus on character acting, agency and comedic contrast. |
| `nyxie-nina-makeover.png` | Friendship | Nyxie dresses Nina in Nyxie's own revealing style; Nina is mortified. Keep it playful, not explicit. |
| `nyxie-mrs-potts-cool.png` | Friendship (spoiler-blurred) | Nyxie and Mrs. Potts in leather jackets and sunglasses, extremely cool. |
| `kat-nina-i-have-your-back.png` | Friendship | Kat standing up for Nina. **Supplied.** |
| `protective-nyxie.png` | Friendship | Nyxie stepping in front of someone she cares about. *(solo suggestion)* |
| `nyxie-nina-realization.png` | Romance (opt-in) | Both realise they might be in love. |
| `nyxie-nina-kiss.png` | Romance (opt-in) | Mutual romantic kiss. |
| `nyxie-player-romance.png` | Romance (opt-in) | Romance CG with the player. Keep the player unshown or ambiguous so it suits any player. |
| `kat-player-romance.png` | Romance (opt-in) | Romance CG with the player and Kat. **Supplied.** |
| `nyxie-kat-realization.png` | Romance (opt-in) | Nyxie and Kat realise they might be in love. **Supplied.** |
| `nyxie-kat-kiss.png` | Romance (opt-in) | Nyxie and Kat kiss. **Supplied.** |
| `kat-nina-realization.png` | Romance (opt-in) | Kat and Nina realise they might be in love. **Supplied.** |
| `kat-nina-kiss.png` | Romance (opt-in) | Kat and Nina kiss. **Supplied.** |
| `nina-player-romance.png` | Romance (opt-in) | Romance CG with the player, same note. |
| `blue-screen-compliment.png` | Romance (opt-in) | Nyxie hollow-eyed and frozen after a sincere compliment. *(solo suggestion)* |
| `unexpectedly-tender-moment.png` | Romance (opt-in) | A quiet, gentle moment. *(solo suggestion)* |

Rows marked *solo suggestion* come from the manifest's brainstorm list. Delete any you don't make from `gallery.items` in content.js, or set `gallery.hidePending: true` to hide every tile that has no art.

**Not for the gallery:** the three Bocchi style-reference images in `art/style/`. They are design guidance only.

## 5. Locations (optional) — `assets/locations/`

Location cards (six, including Kat's bakery) currently use drawn icons on coloured, halftone cards, which looks finished as it is. To add art, set `image:` on a location in content.js. Use 4:3, about 800×600:

`apartment.png`, `corridor.png`, `cyber-cafe.png`, `bakery.png`, `hobby-shop.png`, `velra-office.png`

## 6. Music (optional) — `assets/audio/`

An MP3 or OGG file. Set `music.src` and `music.title`. A small player appears bottom-right, plays only when pressed, and has a volume slider. It never autoplays.
