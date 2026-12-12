# Michał Nicki — portfolio
Clean-room design preview. No legacy frontend files.
The site uses ordinary document flow: a unique composition per chapter, scroll-dependent motion local to that chapter, and a separate library dialog. The only phone is inside #reels. No JS framework.
Production consists of index.html and assets/. tests/browser.cjs validates four viewport sizes in CI and produces screenshots before deployment.
Demo imagery is stock or placeholder, not the author's work. Do not remove noindex or use as final recruitment portfolio until real assets, rights, contact details and visual QA are complete. The project list in assets/site.js accepts demo, image, video, youtube, facebook, instagram, embed or link entries. For external content always retain original url; for a generic embed provide verified embedUrl.

## Mandatory maintenance rules / zasady pracy
- Edit the existing canonical files in place: index.html, assets/site.css, assets/site.js, tests/browser.cjs and the existing workflow where relevant.
- Never create versioned copies or alternate frontend files to replace existing ones (no style-v2.css, script-v3.js, parallel index files, etc.). Git history is the sole versioning mechanism.
- Read current code first; make targeted changes and remove obsolete or conflicting code instead of layering overrides over old implementations.
- Add new files only for genuinely new functionality or media, not as replacements or duplicates of existing files. Keep production assets minimal; cache invalidation may use query parameters on canonical paths, never duplicate files.
- Keep phone mockups exclusively in the vertical-video chapter. Preserve the approved project direction unless the owner explicitly requests a change.
- Run browser tests and verify mobile/desktop layout, interactions, and deployment before claiming a change works. Report unverified visual quality honestly.
