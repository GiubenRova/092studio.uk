092 Studio v0.3
Open index.html with Live Server. Click Carpi Calcio to open the first full case study. Other projects are still placeholders.

To add a project: duplicate work/template.html, rename it, update its title, metadata and copy, and link to it from index.html. Both case pages share css/style.css and css/case-study.css.

To replace a placeholder: replace the entire <div class="asset-placeholder">...</div> with <img src="../images/projects/carpi-calcio/filename.webp" alt="Describe the image" loading="lazy">. For the cover omit loading="lazy". Create the images/projects/carpi-calcio folder as needed. Update captions and credits.

Suggested export sizes: hero 1920 x 1080; landscape 1600 x 1000; square 1200 x 1200. Preserve original artwork proportions when appropriate.

The Carpi copy is provisional; confirm dates, credits and usage rights before publication. The generic template is not linked from the homepage. New logo and favicon use the supplied artwork. Contact and other projects remain unfinished.

v0.3 — Full-panel case study navigation
Open index.html via Live Server (not file://). Carpi opens in a sliding panel, with a sticky close/share bar. Escape, browser back/forward and the sidebar return to the portfolio. Direct project URLs retain standalone HTML pages. New project links to work/<slug>.html automatically use the overlay; retain article.case in each page. Keep relative asset paths in the individual HTML files. Mobile uses the full viewport. The generic template remains excluded from overlay routing.
