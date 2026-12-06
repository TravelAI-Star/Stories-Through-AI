STORIES THROUGH AI - PREMIUM EDITION

Deploy: Extract the ZIP, then upload index.html, explore-on-wheels.html,
premium.css, premium.js and the images folder into the root of your existing
GitHub Pages repository. Keep the directory structure. Commit to the branch
used by Pages. Keep a backup of your previous version.

New: cinematic homepage, searchable film library and watchlist, explorer
rank dashboard, JSON data export, personal expedition garage, shared design.
Original features and scripts are retained. Existing passport storage key is
unchanged. Watchlist and garage use browser localStorage, not an account or
cloud database. Voting remains local as in the original.

Before launch: replace VIDEO_ID placeholders in index.html with actual YouTube
video IDs and verify player permissions, captions, durations and titles.
The original catalogue contains planned films; they are marked Coming soon
in the new cinema library. Confirm image usage rights before publishing.

Validation: inline and external JavaScript syntax checks completed. Browser
navigation in the test environment was blocked by administrator policy, so
full visual and interactive testing remains necessary on your device.

V7 Signature Edition
Open index.html through a local HTTP server or GitHub Pages. All V6 pages retained; shared design layer, new featured experience deck and Explorer Club added.
Online setup: Create a Supabase project, run club-schema.sql once in SQL editor, enable email/password authentication, set Site URL and allowed redirect URLs to your deployed site, and enter the project URL and public publishable/anon key in club-config.js. Never use a service role key. Test signup, confirmation, login and score publication with two accounts before launch. Without setup, Club runs only in local guest mode. Scores are client-reported and not anti-cheat verified; do not use for prizes. Public aliases and scores are visible; authenticated users can also query profile UUIDs. No full passport or garage cloud sync. For production, add privacy notice, account deletion flow and abuse controls. Do not upload SQL if you prefer keeping setup files out of the public repository.

V8 Beyond Reality: story.html adds a fictional Sri Lanka branching adventure, two endings, missions, a local journal, scripted offline guide, and generated ambient audio. Set episodeId in story.js when a real YouTube episode is available. No live AI API or cloud story sync. Existing V7 backend setup still required.

V9 Editorial Edition: all seven V8 pages retained. Added shared visual polish,
mobile collapsible homepage navigation, larger touch controls, skip links,
reduced-motion CSS, back-to-top button, below-fold rendering optimization,
lazy gallery images and a local logo asset replacing duplicate inline data.
Upload ALL files and directories, not just index.html. Test on a staging branch.
Static local-link and JavaScript syntax checks passed. Chromium browser testing
was attempted but blocked by administrator policy; actual loading speed, mobile
layout and interactive behavior are not verified. External services and V8
backend/YouTube configuration requirements remain unchanged.

V10 Launch Edition: creator.html provides a local catalogue editor, YouTube URL
validation, draft backup/import, catalog.js export and a self-reported launch
checklist. Save each edited video before exporting. Replace catalog.js in the
website directory and deploy via GitHub. World films, Sri Lanka films, the trip
and the story episode now use this shared catalogue. No live YouTube API or
remote publishing. Creator Studio is a public utility, not a secure CMS.
Removed the missing luxury image reference (existing SVG fallback retained).
Placeholder film previews no longer award passport stamps. Existing stamps are
not reset; all rankings are still client-reported. Full browser navigation was
attempted and blocked by administrator policy. Static checks do not establish
production readiness. Backend, real video IDs, rights and privacy review, and
staging tests remain required. Deploy all files or remove the creator link and
exclude creator.html, creator.js and creator.css for a public-only site.

V12 / EDITORIAL VEHICLE UPDATE
==============================
Open index.html from the extracted folder. For deployment upload ALL files
and folders, preserving paths. The main navigation now groups secondary
features under More experiences. The homepage has a manually controlled
three-image feature gallery, a separated headline and vehicle photograph,
and six entry points for the film library and interactive experiences.

The three supplied source photographs were resampled to 2400 px width,
lightly sharpened and compressed as WebP. Resampling cannot recover missing
original detail. No new licensed photographic originals were downloaded:
network restrictions prevented retrieval. The original JPGs remain intact.
Replace images/editorial/cruiser.webp, overland.webp, or motorcycle.webp with
higher-resolution licensed photographs as available; retain filenames.
Possible source to evaluate: Todd Felton, 4x4 Off Road at Dawn, Pexels
https://www.pexels.com/photo/4x4-off-road-at-dawn-19379648/
Verify rights and suitability before using any external imagery.

The 3D garage includes two additional fictional procedural designs, Trail
Scout and Expedition Voyager. These are not official branded CAD assets.
The online YouTube catalogue and Supabase settings still need configuration.
A browser-isolated visual preview and controls test was performed for the
homepage; full navigation and WebGL testing remain pending.

V13 FIELD NOTES: Start at index.html, the new independent studio landing page.
All previous explorer sections and scripts live in atlas.html. Existing hash links
from the home URL redirect to the atlas. Keep all files together. The original
photographs remain local; an optional licensed high-resolution Defender photo
loads from Wikimedia Commons with a local fallback and visible credit. Its
remote delivery was not verified in this environment. See credits.html.
Design research: Nomadic Road (NOMIA case study), White Desert (Creer journal),
National Geographic Into the Amazon (Best Design Awards), Red Dot Tours
(Scottish Design Awards). Principles: narrative-led journeys, restrained editorial
layout, map-inspired visual identity, strong information hierarchy, no forced intro.
Browser navigation blocked in test environment; test locally before publishing.

V15 language and appearance update
- Use the Sinhala / English button and Light / Dark button in the shared header on all ten pages.
- Selection is saved in localStorage when available; local file navigation also passes preferences in the URL.
- Sinhala covers main navigation, home copy, section headings, and common controls. Some descriptions, generated content, story text, and dynamic messages remain English.
- Light theme uses blush and muted plum. Simulators and photo backgrounds retain their original visual environment.
- Browser testing was blocked by environment policy. External services and 3D still require internet and compatible browser.

V16 - Driving and Garage upgrade
Run START-WEBSITE.bat on Windows (Python required), or from the extracted directory run python -m http.server 8000 --bind 127.0.0.1 and open http://127.0.0.1:8000/index.html. Do not double-click HTML for 3D module pages. Internet access to jsDelivr and WebGL are required. On GitHub Pages the local server is unnecessary.
Drive: arrow keys or WASD, or hold touch controls. Choose terrain, weather, vehicle and camera. Sound is optional synthesized engine audio. The garage shares seven procedural vehicle designs with the driving experience; save your build or use Drive this vehicle. These are fictional landscapes and concept cars, not licensed photorealistic models or a full physics simulator. Steering is arcade-style. External 3D module loading could not be verified in the development environment.

V17: authentic.html is a third-party 3D gallery with on-demand Sketchfab embeds. No third-party GLB binaries bundled (download access unavailable). Garage and drive support optional local GLB files; see models/README.txt. The source pages list CC Attribution; verify underlying rights before public use. Imported models have original materials and no rigged customization. Browser/WebGL behavior not tested.

V18 LOCAL RENDERER UPDATE
Drive and Immersive pages now use local3d.js, a dependency-free WebGL engine with a software projection fallback. No Three.js/CDN request is needed for these two experiences. Open index.html, or use START-WEBSITE.bat for consistent storage across pages. Vehicle geometry and landscapes are procedural concepts. Real model gallery remains an online external viewer. Local GLB files are not supported by the new renderer; the previous source modules are retained for future integration. Other website sections may still require internet. Graphics quality is Auto/High or Low. Browser testing was blocked by environment policy; JavaScript syntax and simulated software-mode smoke checks were performed. No guarantee of error-free execution on every device.

V19 STUDIO EDITION
Open index.html directly, or use START-WEBSITE.bat. The independent vehicle collection links directly into the local garage and driving renderer. No Sketchfab embedded viewer remains. Seven built-in concept vehicles are not manufacturer models. Optional local GLB import on the garage and driving pages accepts static uncompressed geometry (maximum 120,000 triangles, 30 MB), with base colors/vertex colors only; no embedded texture rendering, animation, persistence, or paint/accessory editing for imported meshes. Re-import on each page. Free licensed model downloads could not be retrieved due to network restrictions, so no branded GLB is bundled. Existing photographs retained, not native 4K.
