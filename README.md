# Sagnic Bhattacharyya – Portfolio
Plain HTML, CSS and vanilla JS. No build step, no API keys, no audio.
Run: open the folder in VS Code → Live Server on `index.html` (hard refresh with Ctrl+Shift+R after updating).
Deploy: push to a GitHub repo → Settings → Pages → deploy from `main`. `404.html` is served automatically.

## Changelog (latest)
- Sound feature removed completely (toggle, audio code, styles).
- SIH image fixed: it never loaded because the script lazy-loaded a detached image. `assets/images/sih.jpg` is now the event poster you supplied; replace that one file to change it.
- Intro rebuilt: compositor-only animation, 36-particle half-resolution canvas, no full-screen blur/mask/grain, page animations frozen during the intro, all loops stopped after it.
- New: floating glass nav, HUD corner brackets on panels, pointer light, skill icons, heading reveals, smooth theme transition.
Still missing: resume PDF (`assets/resume/Sagnic_Bhattacharyya_Resume.pdf`) and local copies of project screenshots.

## Changelog (cinematic main-site pass)
Intro untouched. Internship certificate viewers restored (image previews, no downloads). New: per-section motion styles, sticky project navigation, animated counters + timestamps for real LeetCode/GitHub data, contact cards, layered hero frame.

## LeetCode stats (automatic)
The site reads `data/leetcode.json` first, then free public APIs. To keep your own file fresh: push the project to GitHub, open Actions → "Update LeetCode stats" → Run workflow (it then refreshes every 12 hours and commits `data/leetcode.json`). Until that file exists the site falls back to the public APIs, then to a profile link with a Try again button.

## Changelog (style + resume pass)
Cursor ring removed (native cursor only). Resume added: hero button, nav link, preview card with viewer, footer link (file: assets/resume/Sagnic_Bhattacharyya_Resume.pdf). New: stats strip (real counts), project-name marquee, panel spotlight, button shimmer, footer links. Fixed oversized contact email and a stray toast sliver at the bottom of the screen.
