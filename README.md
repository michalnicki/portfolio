# Michał Nicki — portfolio
Single sticky-stage timeline design preview. 12 visual beats / 9 navigation chapters. Separate portrait and landscape full-screen photo sequences; contained device compositions; two user-supplied YouTube embeds; technology chapter; vector camera. Only reels has a phone. Local portrait remains full-resolution. Demo assets marked. No duplicate frontend files. Browser QA tests geometry, gallery navigation and embed source.

## Mandatory maintenance rules / zasady pracy
- Edit the existing canonical files in place: index.html, assets/site.css, assets/site.js, tests/browser.cjs and the existing workflow where relevant.
- Never create versioned copies or alternate frontend files to replace existing ones (no style-v2.css, script-v3.js, parallel index files, etc.). Git history is the sole versioning mechanism.
- Read current code first; make targeted changes and remove obsolete or conflicting code instead of layering overrides over old implementations.
- Add new files only for genuinely new functionality or media, not as replacements or duplicates of existing files. Keep production assets minimal; cache invalidation may use query parameters on canonical paths, never duplicate files.
- Keep phone mockups exclusively in the vertical-video chapter. Preserve the approved project direction unless the owner explicitly requests a change.
- Run browser tests and verify mobile/desktop layout, interactions, and deployment before claiming a change works. Report unverified visual quality honestly.

## Photo content curation
When real media is supplied, use distinct portrait and landscape collections with enough varied projects. Avoid repeating a photo across floating previews and fullscreen highlights except the one matching frame needed for the continuous zoom transition. Retain original aspect ratios. Do not treat demo photos as the author's work. Keep the technology chapter in the same light blue-gray/navy visual system; use approved screenshots of the public-facing projects when available.

## V2 experiment (v2-immersive)
Main is the approved baseline; this branch is test-only and cannot deploy GitHub Pages. Mobile choreography introduces copy, then hands the viewport to the art; individual print objects and the phone receive a focus beat, with nonfocused objects fading before the zoom. Existing aspect-ratio rules, galleries, two YouTube sources and original links remain. Organic social, copy/script samples and tool names extend the content plan without inventing results. Only approved materials may replace placeholders. Preview is a CI artifact, not a second production website.

## First real media batch
17 owner-supplied photographs, transformed to WebP without cropping, divided by measured original aspect ratio. 2 original portrait-format videos linked to their publicly shared Google Drive previews; local silent 3-second MP4s and posters for scroll preview only. Source originals are not copied into GitHub. Load current preview only while its scene is active; stop it on exit, dialog or hidden tab. Tablet screen uses exact 16:9 and YouTube maxres poster with 16:9 mqdefault fallback. Other demo chapters still need approved content. No sharing permissions changed.
