# Michał Nicki — portfolio V5

Eksperyment na gałęzi `v5-experimental` wyprowadzonej z `v4-dual` (`e31df08`). Wersja statyczna zawiera `index.html` i katalog `assets/`. Gotowe warianty zdjęć, lokalne podglądy filmowe i finał historii pochodzą z opublikowanego portfolio Michała. Skrypty przygotowujące multimedia w V4 nie są potrzebne do uruchomienia V5.

## Podgląd

Z katalogu repozytorium uruchom `python3 -m http.server 3000 --bind 127.0.0.1` i otwórz [portfolio](http://127.0.0.1:3000/). Do publikacji statycznej wystarczą plik HTML i zasoby. Pełne filmy, Instagram i demo AppSheet wymagają połączenia z zewnętrznymi usługami. Strona zachowuje linki do oryginałów.

## Obsługa

- Na okładce gest w bok, strzałki i miniatury zmieniają kadr. Kliknięcie zdjęcia otwiera pełną kompozycję.
- Showreel działa przez 24 sekundy. Spacja zatrzymuje i wznawia pokaz, a suwak pozwala wybrać moment.
- „Realizacje” prowadzą do wyboru rozdziału. „Wyniki” pokazują liczby wraz z zakresem pomiaru.
- „Indeks prac” pozwala filtrować i szukać bez polskich znaków. W powiększeniu zdjęcia można zmieniać strzałkami i gestem. Escape zamyka okno.
- „Moja historia” działa z przewijaniem ręcznym i odtwarzaniem na żądanie. Przewijanie przerywa automatyczny przebieg. Przyciski u dołu służą do wyboru scen, pauzy i powrotu do portfolio.
- Ruch w interfejsie respektuje systemową preferencję ograniczenia animacji. Pokazy multimedialne startują na żądanie. Nowe sekwencje nie zawierają muzyki.

## Testy w Chromium

Po uruchomieniu lokalnego podglądu w osobnym terminalu wykonaj w katalogu projektu poniższe polecenia.

```sh
npm install --no-save playwright
npx playwright install chromium
mkdir -p qa
PREVIEW_URL=http://127.0.0.1:3000 node tests/browser.cjs
```

Zmienna `CHROMIUM_PATH` pozwala wskazać zainstalowaną przeglądarkę. Testy sprawdzają układ, sterowanie, źródła, kolejność i przejścia między scenami. Nie potwierdzają uprawnień do zewnętrznych aplikacji. Poniżej zostają wcześniejsze notatki o materiałach i ich pochodzeniu.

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

## Campaign results
Owner-provided Ads Manager export screenshot: 94 reported contacts (90 form contacts and 4 other contacts). Aggregate non-overlapping date intervals, inclusive: 2026-04-02–2026-06-30 (90 days, 36 leads); 2026-07-03–2026-08-18 (47 days, 16 leads); 2026-10-05–2026-11-13 (40 days, 42 leads). Total 177 calendar days within campaign date ranges, not independently verified daily delivery. Public chart is an illustrative animated total without intermediate day labels; the 177-day campaign period is stated only in the caption. No campaign names or screenshot published. Any AppSheet demo must use a separate copy and synthetic data, with production automations and integrations disconnected; do not expose the live reservation application.

## Album stack choreography
One visible print per page, independent alternating left/right stacks. A departing print reveals the next print on its own page, never transfers to the opposite page, and exits above the viewport. The flight uses the exact same image URL as the outgoing print. Distinct fullscreen gallery follows via scene crossfade. All seven departures are covered by regression tests.

## Technology and album ending
Full-viewport vector pipeline first, then independent application showcase within the technology chapter. The scroll-controlled impulse follows Meta Ads → Make → email → team notification → phone contact. AppSheet is not embedded until a safe demo URL and access/write settings are confirmed. The last print on each album page stays visible during the gallery crossfade; earlier prints depart once, revealing their own page's next print.

## Owner-supplied graphics
Metrohouse billboard (source 6667×3148), three 4:5 social graphics, and the complete 10-page Aurivon B2C brochure. Local optimized WebP, uncropped, ordered booklet pages, full-page reader with navigation and separate zoom link. Source PDF and PNG originals remain on Drive. Social graphics are also discoverable in the social category; they are not described as actual printed flyers. No placeholder art remains in the print composition or organic feed.

## Print sharpness and cover
Print art uses layout zoom instead of scaling a cached 640px compositing layer; focus translation is converted to zoom-local coordinates. Existing brochure assets are re-rendered from the original PDF at 2.8x (approximately 1670×2360) and the existing billboard asset is replaced at 3600px width. Closed brochure begins with a single front cover. During a page turn the front/back belong to the moving sheet; the next right page is underneath. No new duplicate media files.

## Opel case motion sequence
Seven stages, including business objective, modular script, actual raw clips, animated illustrative editing timeline, four authentic hook-only video cuts, campaign structure and results. The script's original A1/A2/A3 ordering differs from the exported advertisement filenames; reported metrics follow the Ads Manager creative identifiers. Hook previews are muted, stop at the trimmed hook endpoint, and link to full versions on click. Media is loaded on approach and paused when inactive. The scene uses persistent panels, no inner scroll container. Timeline depiction is an illustrative reconstruction, not a CapCut screen capture.

## Creative dwell and AppSheet demo
The creative comparison has 2.4× the scroll allocation of a normal case stage, persistent variant names above all four videos, and a user-triggered hook replay. The real AppSheet demo loads only on user click in an app-sized iframe; desktop browser and mobile shortcut links are available as fallbacks. Application access, public sharing and write permissions remain controlled in AppSheet; automated browser tests use a local response fixture and do not verify production data isolation or anonymous access.

## Live application showcase
Incomplete agent tools are omitted from public V2 and the library. AppSheet preloads near the end of the case study or on reaching technology, then appears in a full-width application window. Explicit interaction activation protects the page's scroll; a return button restores scroll. The embedded cross-origin application cannot be inspected for internal readiness; iframe load is a navigation signal only. Access and data permissions remain in AppSheet. No production settings modified.

## Expanded portfolio media
70 unique photos from the supplied source folder, preserving the existing 29 and adding 41 optimized WebP files. Strict portrait and landscape sequences are disjoint; borderline formats appear only in the full library. Eight vertical films use local muted previews and original Drive playback on demand. Tablet order is Ola (Drive), backstage (YouTube), music video (YouTube). Lower-resolution/older exports of the same apparent project are not repeated. The original source files are not changed. AppSheet copy describes the actual reservation workflow; no changes to application permissions or data.

## Metrohouse social case
Three actual reels (information, community, sales) appear together before a separate animated Facebook results scene. Aggregate results are explicitly scoped to the entire profile, 2026-03-16 through 2026-12-13, not the three sample reels. Organic and paid views are separate; growth rates are Meta's comparisons. The dossier uses the same metrics. New preview videos load only when needed.

## V3 storytelling branch
V2 remains untouched. V3 uses a curated five-reel journey and separate six-image portrait/LCD/fullscreen sets, eight landscape album prints and six landscape fullscreen highlights. All 70 photos and all ten reels remain in the library. Case-study scroll covers goal, edit, creative tests and results; the direct full case contains all seven stages. The introductory film scene restores seven years behind the lens, connecting creative production, design, marketing and technology. No new duplicate source files. Target ~30 viewport heights instead of ~47.5; verify on real devices.

## V3 personal narrative
New origin scene (actual 2019 boat photo) and reordered journey: personal origin, photography, film, design, marketing, technology, contact. Curated 31 photos from the 42-photo archive plus the origin image, with 26 separate animation selections and 102 library images; preserve native framing. Foreground effects reuse pixels from the displayed photograph only during the reveal, then show its unchanged original. The photography and film narrative is based on Michał's own account; no invented client/location identities. V2 unchanged. Rebalanced scroll timing, and regression tests cover order, real origin image, depth reveal and the complete library.
