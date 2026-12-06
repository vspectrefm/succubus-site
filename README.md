# I Summoned a Succubus and She Got Fired: companion site

This is a static promo site for the OOC.ai story. It is plain HTML, CSS and JavaScript, with no build step, libraries, tracking or external requests. The fonts are bundled locally.

## Files

```
index.html        page skeleton (sections, dialogs, blue screen)
style.css         all styling, tokens at the top
script.js         renders content.js and runs every effect
content.js        ALL words, links and image paths. Edit this, not the HTML.
.nojekyll         tells GitHub Pages to serve files as-is
assets/
  fonts/          Dela Gothic One + M PLUS Rounded 1c (SIL OFL, licences included)
  promo/          hero cut-out, social card, favicon
  cast/           6 cast card images
  nyxie/          Nyxie emotion modules (one PNG per mood)
  nina/           Nina emotion modules
  gallery/        CGs
  locations/      optional location art
  audio/          optional music
docs/
  ASSET_GUIDE.md      every image slot: path, size, what to draw, generation notes
  EDITING_CONTENT.md  content.js field by field
  EFFECTS.md          every animation/effect, how to tune or turn it off
  DESIGN_NOTES.md     palette, type, layout rules
```

## Preview locally

Opening `index.html` directly works. For identical behaviour to GitHub Pages, serve the folder:

```
cd succubus-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages

1. Push the folder contents to a repo (the root, or a `/docs` folder).
2. Go to Settings → Pages and serve from that branch and folder.
3. All paths are relative, so it works from a project subpath (`user.github.io/repo/`).

## Missing art is fine

Every image is optional. If a file is missing, the site shows a styled placeholder (monogram on halftone, "Art coming soon"). Drop a correctly named file into `assets/` and it appears; nothing needs editing. To see which file a placeholder expects, hover over it (`title` attribute) or inspect its `data-expected`.

## Still to do before launch

- [ ] `meta.playUrl` in content.js: the real OOC.ai link. Until then the play buttons say "link coming soon" and go nowhere.
- [ ] Cast art (6), hero cut-out, social card: see docs/ASSET_GUIDE.md.
- [ ] Final Velra art with the horn/anatomy fix (the provisional one can go in now).
- [ ] CGs. Set `gallery.hidePending: true` at launch to hide tiles without art.
- [ ] Emotion modules (Nyxie 52, Nina 10). Corrected versions of the six flagged in the manifest.
- [ ] Optional: music file → `music.src`.
- [ ] Copy review. Lines marked `[DRAFT]` in content.js come from the brief and aren't locked canon, including the tagline and Nina's unspecified creative project.

## Accessibility and motion

The site has keyboard access throughout, visible focus, focus return from dialogs, alt text on every image and a skip link. It respects `prefers-reduced-motion` and has a **Calm mode** toggle in the nav that turns off particles, trails and big motion. The setting is remembered per browser.
