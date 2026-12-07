# Editing content.js

Everything visible on the site comes from `window.SITE` in `content.js`. Save the file and reload; no build step. Keep it valid JavaScript: commas between items, and quotes escaped (`\"`) or swapped for curly quotes.

Comments marked `[PENDING]` need an input from you. `[DRAFT]` marks copy taken from the brief that isn't locked canon.

## meta

| Field | What it does |
|---|---|
| `title` | Story title (the hero title itself is hand-styled in index.html) |
| `tagline` | Line under the hero buttons and on the play card. Draft, not locked. |
| `hook` | Hero subhead and the play card headline |
| `playUrl` | **The OOC.ai link.** While empty, every play button shows "link coming soon" and isn't clickable. |
| `playLabel` | Button text |
| `poster` | Optional. Replaces the hero art with a poster. |
| `heroArt` / `heroArtFallback` | Hero image, then a backup image |
| `synopsis` | Paragraphs in "The situation" |
| `pillars` | The three sticky notes beside the synopsis |

## ticker
A list of short lines for the scrolling strip. Keep each one under about 45 characters.

## cast
One object per character. Order sets display order. `featured: true` makes a large portrait card (Kat, Nyxie, Nina); the rest become landscape cards with a name band. `lead: true` (Nyxie) makes the centre card larger, adds the "Main character" badge and puts it first on tablets and phones.

| Field | Notes |
|---|---|
| `id` | Unique, lowercase |
| `name`, `role`, `short` | Shown on the card |
| `shortName` | Optional nickname used in the mood switcher heading ("Kat's moods") |
| `color` | Placeholder background and profile art backdrop |
| `image`, `alt` | Card and profile image, plus its description for screen readers |
| `quote` | Optional speech bubble in the profile. Nyxie's and Owen's come from the bible's illustrative samples. |
| `personality`, `quirks` | Bullet lists |
| `relationships` | `{ with, text }` pairs |
| `secret` | Optional reveal card: `button`, `title`, `text` (used for Mrs. Potts) |
| `complimentButton` | `true` adds the blue-screen button (Nyxie only) |
| `emotionsFolder`, `emotions` | Mood switcher groups. See ASSET_GUIDE §3 for filenames. |

## skills
`branches[]` each have a `name` and `nodes[]`. A node has `name`, `status` (the sticker), `tone` (`good` = sage, `odd` = amber, `bad` = pink, `crash` = blue glitch) and `text` (shown in the readout). `action: "bluescreen"` makes a node trigger the blue screen. There are deliberately no numbers: the brief says no RPG stats.

## relationships
`pair` is two names; including `"You"` gives the card a pink highlight. `kind` is the small tag, `states` are the possibility chips (any containing "Romance" get plum), and `text` is the description. These are written as possibilities, not routes.

## locations
`name`, `icon` (`couch`, `door`, `coffee`, `bread`, `die` or `flame`), `who` (list), `text`, and an optional `image`.

## gallery
- `hidePending`: set to `true` for launch to hide tiles with no art.
- `categories`: tab order.
- `spoilerCategories`: tabs locked behind the spoiler toggle.
- `items[]`: `slug`, `category`, `title`, `image`, `alt` (also used as the caption and as the placeholder description), and optional `spoiler: true` for blur-until-clicked.

## music
`{ src: "assets/audio/theme.mp3", title: "Track name" }`. Leave `src` empty to hide the player.

## footer
`credit` and `contentNote`.
