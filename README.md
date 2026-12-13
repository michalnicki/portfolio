# Michał Nicki — portfolio
Single sticky-stage timeline design preview. Native reversible scroll interpolation; separate visual layers share the same progress value. 10 visual beats / 8 navigation chapters: intro, landscape tablet, reels, print, portrait camera, landscape album, fullscreen photos, performance, process, contact. Only reels has a phone. Local portrait is a full-resolution 954 × 1536 background-removed WebP of the author's supplied image. No duplicate frontend files. Demo assets are marked, noindex retained until final approval. Camera credits shown in the gallery and in the page markup. External embeds load in the library only; original public URL is retained. Browser QA screenshots cover desktop, tablet and phone.

## Mandatory maintenance rules / zasady pracy
- Edit the existing canonical files in place: index.html, assets/site.css, assets/site.js, tests/browser.cjs and the existing workflow where relevant.
- Never create versioned copies or alternate frontend files to replace existing ones (no style-v2.css, script-v3.js, parallel index files, etc.). Git history is the sole versioning mechanism.
- Read current code first; make targeted changes and remove obsolete or conflicting code instead of layering overrides over old implementations.
- Add new files only for genuinely new functionality or media, not as replacements or duplicates of existing files. Keep production assets minimal; cache invalidation may use query parameters on canonical paths, never duplicate files.
- Keep phone mockups exclusively in the vertical-video chapter. Preserve the approved project direction unless the owner explicitly requests a change.
- Run browser tests and verify mobile/desktop layout, interactions, and deployment before claiming a change works. Report unverified visual quality honestly.
