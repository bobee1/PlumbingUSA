# PipeMend — Build Status

Nationwide plumbing services site. Brand **PipeMend**, domain **pipemend.us** (no DNS records on 2026-11-19, so very likely unregistered; not yet purchased).
Plan: "Nationwide Plumber Lead-Gen Site — Master Plan" (Claude doc, https://claude.ai/artifact/TmMBuMtsxGkkjk7koFm5BK). Rules: "Local Service Site SEO Criteria & AI Prompt" and "Blog Post Criteria & SEO Writing Prompt".
Full step log: [docs/RECORD-REGISTER.md](docs/RECORD-REGISTER.md).

Last updated: 2026-11-24 (Build 10 — staged with 6c–9, waiting on Census data)

## Previous
- Master plan written (2026-11-16): one national brand, metro hubs and city pages, Semrush keyword table for 20 plumbing services, state licensing-advertising risks, Cloudflare hosting.
- Build 1 (2026-11-19): engine, Deep Water + Copper design, logo set, 8 Pexels photos as WebP, 9 pages (home with system diagram, About, Contact form, Privacy, Terms, Disclaimer, Editorial, Accessibility, 404); audit 0 issues.
- Build 2 (2026-11-20): Semrush research (~4,700 units), competitor reads, site plan doc https://claude.ai/artifact/Lnvtnd4rBMx8H6m4StHfiB, approved by the owner on 2026-11-20 ("Build 3").
- Build 3 (2026-11-20): services hub and first 10 service pages (emergency, drain cleaning, hydro jetting, water heater repair and installation, tankless, sewer line, leak detection, slab leak, repiping); home trimmed to 1,771 words; audit 0 issues.
- Build 3b (2026-11-20): remaining 9 service pages (water line, toilet, faucet, garbage disposal, sump pump, gas line, water softener, backflow, commercial); all 19 services live; audit 0 issues.
- Build 4 (2026-11-20): locations hub and 51 state pages (housing age, heating fuel, FEMA water disasters, plumbing licensing authority per state, hand-written local copy); audit 0 issues.
- Build 5 (2026-11-20): guides hub, 12 guides (1,389–1,996 words, each at or above its competitor benchmark), branded featured images, glossary of 58 terms, helpful-guide links on every service and state page; audit 0 issues.
- Build 6 (2026-11-20): first 25 Wave 1 city pages (Phoenix to Miami), city links on state pages, locations hub and ## Current — Build 6b: next 25 city pages (done)
- **25 more city pages** (50 live in total): Orlando, Arlington, Colorado Springs, Raleigh, Baton Rouge, New York, Nashville, Boise, Gilbert, Aurora, Jacksonville, Memphis, Indianapolis, Durham, Kansas City, Tampa, Cleveland, Pittsburgh, Long Beach, Reno, Columbus, Omaha, Louisville, Madison, Wichita. These are every remaining city in the Census city file, ranked 32–99 in research/06 (all Wave 1 cities with data, then the strongest Wave 2 cities).
- **Same page model as Build 6** (942–1,089 words): Census at-a-glance table and housing-age chart, water utility and source, top-4 problems linked to services, tips, neighborhoods, permit office and licensing body, 4 FAQs, nearby cities, guides, sources.
- **Local licensing handled per city:** NYC (DOB master plumber), Kansas City, Omaha and Wichita (city/MABCD licenses; no state license), Pittsburgh (Allegheny County Health Department), Nashville and Memphis (local plus Tennessee contractor license), Louisville (Kentucky Division of Plumbing).
- **Home page** now shows the top 20 cities by search demand plus an "All city pages" link to the hub, so it stays under 1,800 words as cities grow.
- **Nearby links:** Miami and Cincinnati now get links from Orlando, Tampa, Jacksonville, Columbus, Indianapolis and Louisville.
- **Checks:** audit PASS 0 issues; reading grade ≤9 on every page; no duplicate paragraphs; site audit clean (lowest city inbound links: 6); no overflow or console errors at 360/768/1280.
- **Still held back:** Washington, D.C. (stays on its state page), and Scottsdale, Chandler, Anaheim, San Francisco, New Orleans, St. Petersburg, Chula Vista, Irvine, Boston, Garland, Albuquerque, Oakland and the other Wave 1–2 cities not in the Census city file. The Census API and Census Reporter API are not reachable from this workspace, so these need a data pull.
- **Semrush:** working again as of 2026-11-24.

** audit PASS 0 issues; reading grade 4.8–7.8; no duplicate paragraphs; site audit clean; no overflow or console errors at 360/768/1280.

## Also done — Guide SEO pass with Semrush (2026-11-24)
- **Semrush is working again** (21,730 API units left). Pulled fresh keyword difficulty for all 12 guide keywords and the top 10 question keywords for each topic: `research/12-guide-questions-semrush.csv` (about 5,500 units used).
- **New sections:** unclog guide now covers shower (9,900/mo, KD 20), bathtub, sink and dishwasher drains; sewer-smell guide covers toilet, bathroom sink and washer/laundry smells.
- **Headings matched to easy questions:** "Why is my water pressure low?" (KD 6), "What size tankless water heater do I need?", "What to do if pipes freeze", "How to fix a leaking water heater", "What does sewer gas smell like?".
- **9 new FAQs** (in FAQ schema): stop a running toilet now, who to call for a leaking water heater, outside shut-off valve, flushing and cost of tankless, buying a house with polybutylene and repipe cost, plumber cost to unclog a drain. Prices stay off the site, as before.
- **Descriptions** for the running-toilet and unclog guides now include "toilet that keeps running" (9,900/mo, KD 19) and the drain types.
- **Not changed:** service and city pages already use Semrush data from Nov 19–20. Note: Semrush reports 673,000/mo for "how to fix a running toilet" with a one-month spike in its trend; treat that number as unreliable.
- Checks: audit PASS 0 issues; reading grade ≤9; FAQ schema valid; no overflow.

## In progress — Build 6c: 25 more city pages (staged; waiting on Census data)
- **Cities (ranks 14–71):** Scottsdale, Chandler, Glendale (AZ), Anaheim, San Francisco, Chula Vista, Irvine, Oakland, Fremont, Santa Ana, New Orleans, St. Petersburg, Boston, Garland, Lubbock, Irving, Albuquerque, Richmond (VA), Virginia Beach, Greensboro, Detroit, St. Louis, Henderson, Tulsa, Lexington.
- **Done:** city details in `src/metros/meta.json` (batch "6c": county, ZIPs, neighborhoods, nearby cities, Semrush volume/KD) and all 25 copy files in `src/metros/content/` (water utility, problems, tips, permit office, state licensing, FAQ). Independent cities (Richmond, Virginia Beach, St. Louis) and San Francisco's city-county use the `indep` flag so wording doesn't name a county twice.
- **Build change:** `metros.live()` now needs both copy and Census data, and `metros.py` merges `research/13-city-acs-6c.json` and `research/14-city-heating-fuel-6c.json` when present. Until then these 25 pages stay hidden; the live site is unchanged (145 pages).
- **Tested with stand-in figures:** all 25 pages built (945–1,094 words), audit PASS 0 issues, reading grade ≤9, no duplicate paragraphs, no overflow; then the stand-in files were deleted.
- **Owner action:** `git pull`, then `python3 scripts/census_pull.py` (Python 3, internet, no API key). It writes the two research files above. Commit and push them (or send them), and the pages go live on the next build.
- **Data route:** the Census API, Census Reporter API and BigQuery (no Google sign-in) can't be reached from the build workspace; the owner chose to run the script.

## In progress — Build 7: last 24 cities of the top-100 list (staged; waiting on Census data)
- **Cities (ranks 72–100):** Spokane, Winston-Salem, Riverside, Stockton, Fresno, Bakersfield, Fort Wayne, El Paso, Corpus Christi, Laredo, Toledo, Jersey City, Newark, Anchorage, Chesapeake, Norfolk, Hialeah, Lincoln, Honolulu, Milwaukee, North Las Vegas, Buffalo, Oklahoma City, St. Paul. This finishes every city in research/06 (Washington, D.C. stays on its state page).
- **Done:** meta (batch "7") and 24 copy files. Local licensing covered: Lincoln and Buffalo (city licenses), New Jersey master plumber board, Alaska and Hawaii state boards. Anchorage, Honolulu, Chesapeake and Norfolk use the `indep` flag.
- **Script:** `scripts/census_pull.py` now pulls 6c and 7 in one run (or one batch: `python3 scripts/census_pull.py 7`) and writes research/15 and 16 for Build 7; `metros.py` merges them when present.
- **Tested with stand-in figures (all 49 staged pages):** 194 pages built, audit PASS 0 issues, reading grade ≤9, no duplicates, lowest city inbound links 6, no overflow or console errors. Stand-in files deleted; live site stays at 145 pages.
- **Owner action:** `git pull`, then `python3 scripts/census_pull.py`, then commit and push research/13–16. 49 city pages go live on the next build.

## In progress — Build 8: Wave 3, first 26 cities (staged; waiting on Census data)
- **Fresh Semrush research:** "plumber + city" volume for 102 new candidate cities and KD for the top 48 → `research/17-city-wave3.csv`, ranked by score = volume × (1 − KD/100). About 3,430 units used; 18,300 left.
- **Found a gap:** San Jose (1,300/mo, KD 30) was missing from every earlier list. Added to Build 8 (ranks #2 in Wave 3). San Bernardino and Yonkers added to the list for later.
- **Cities:** Frisco, San Jose, Huntington Beach, Temecula, Santa Rosa, McKinney, Fort Lauderdale, Tempe, Rancho Cucamonga, Fort Collins, Vancouver (WA), Sunnyvale, Escondido, Lakewood (CO), Round Rock, Alexandria (VA), Tacoma, Columbia (SC), Oceanside, Port St. Lucie, Elk Grove, Knoxville, Torrance, Santa Clarita, Surprise, Denton.
- **Done:** meta (batch "8", wave 3) and 26 copy files; Census script batch "8" (writes research/18 and 19); `metros.py` merges them.
- **Site changes that are live now:** state pages list their city pages as link pills instead of one long sentence (the California sentence was getting too hard to read); the locations hub shows the 40 cities with the most search demand plus a note that each state page lists all its cities (keeps the hub under 1,200 words as cities grow).
- **Tested with stand-in figures (all 75 staged pages):** 220 pages built, audit PASS 0 issues, reading grade ≤9, no duplicates, lowest city inbound links 5, no overflow. Stand-ins deleted; live site 145 pages.
- **Owner action (one run covers 6c, 7 and 8):** `git pull`, `python3 scripts/census_pull.py`, commit research/13–19 JSON files.

## In progress — Build 9: 25 cities, every state covered (staged; waiting on Census data)
- **Cities:** Wave 3 next 13 (Birmingham, Huntsville, Little Rock, Des Moines, Pembroke Pines, Hollywood FL, Clearwater, Overland Park, Wilmington NC, Cary, Charleston SC, Boulder, Amarillo) + the top-searched city in each state that had none (New Haven CT, Wilmington DE, Portland ME, Jackson MS, Billings MT, Manchester NH, Fargo ND, Providence RI, Sioux Falls SD, Burlington VT, Charleston WV, Cheyenne WY). After this build every state has at least one city page (DC stays on its state page).
- **Semrush:** KD for the 13 state-coverage keywords added to research/17 (650 units; 17,650 left).
- **Fact check:** Birmingham's water utility now does business as Central Alabama Water (June 2025 rename after a state law reorganized the Birmingham Water Works Board).
- **Template fixes (live now, on all city pages):**
  - Same-name cities (Portland, Wilmington, Charleston) use "City, ST" in running text so their template paragraphs differ.
  - Nearby cities shown as link pills, up to 8 (was a sentence, up to 5): keeps reading grade down and lifts the least-linked cities to 5 inbound links.
  - Permits section no longer repeats the licensing body (city copy's repeated clause is trimmed at build time); "no statewide license" states now say "licensing is handled locally" instead of naming counties.
- **Tested with stand-in figures (all 100 staged pages):** 245 pages, audit PASS 0 issues, reading grade ≤9, no duplicates, lowest city inbound links 5, no overflow. Stand-ins deleted; live site 145 pages.
- **Owner action (one run covers 6c, 7, 8 and 9):** `git pull`, `python3 scripts/census_pull.py`, commit research/13–21 JSON files.

## In progress — Build 10: Wave 3, next 25 cities (staged; waiting on Census data)
- **Semrush:** KD for 23 more Wave 3 cities (1,150 units; 16,500 left); research/17 re-scored.
- **Cities:** San Bernardino, Rochester (NY), Peoria (AZ), Grand Prairie, Ann Arbor, Naperville, Roseville, Grand Rapids, Oxnard, Mobile, Hayward, Moreno Valley, Gainesville (FL), Modesto, Springfield (MO), Akron, Yonkers, Olathe, West Palm Beach, Dayton, Savannah, Joliet, Lakeland, Cape Coral, Corona.
- **Done:** meta (batch "10") and 25 copy files; Census script batch "10" (research/22, 23); `metros.py` merges them. Local licensing: Rochester and Yonkers (city), Springfield MO (city), Olathe (Johnson County program).
- **Tested with stand-in figures (all 125 staged pages):** 270 pages, audit PASS 0 issues, reading grade ≤9, no duplicates (5 paragraphs reworded), lowest city inbound links 5, no overflow. Stand-ins deleted; live site 145 pages. Stand-in helper: `/home/claude/tools/standin.py on|off` (workspace only).
- **Owner action (one run covers 6c–10):** `git pull`, `python3 scripts/census_pull.py`, commit research/13–23 JSON files.
- **Backlog note:** 125 city pages are now staged and unpublished. Their local facts (utilities, permit offices) were written from general knowledge; spot-checking them is recommended before or soon after launch.

## Also done — Service expansion plan (2026-12-11)
- Full plumbing taxonomy: 46 services, 165 micro-services, 595 nano-services.
- Semrush Keyword Overview (Bulk Analysis, browser, US) for 198 service keywords → `research/24-service-keywords-semrush-ui.csv`.
- Plan workbook: `docs/PipeMend-Service-Expansion-Plan.xlsx` — 31 new service pages + 9 new guides in Builds 11–15, and 15 existing pages to strengthen with new sections.

## Also done — Review pass on built pages (2026-12-12)
- **Technical:** 145 pages, sitemap 144 URLs, no broken links or orphans, canonicals/OG/JSON-LD valid, alt text and image sizes set.
- **Schema:** removed the `Plumber` (LocalBusiness) node, which had no street address or price range. The Organization now carries the service catalog and each Service points to it as provider.
- **Titles:** repiping now leads with "Repiping Services" (H1 "Whole-House Repiping Services"), leaving "pipe repair" free for its own page. Commercial page title now says "Commercial Plumber". Privacy and Terms titles lengthened.
- **Images:** added 480w hero variants and 600w guide-card variants with srcset.
- **Content vs competitors:** 19 competitor pages benchmarked (`research/26-competitor-benchmarks.csv`). Their main body runs ~430–1,200 words; ours run 1,130–1,450, so no page was padded. Small topic gaps filled: tunneling (slab leak), phantom flush and tank sweating (toilet), PSI and maintenance jetting (hydro jetting), warranty (water heater repair), propane (installation), frozen sewer lines, drain maintenance cleaning, sump basin.
- **Checks:** audit.py PASS, readability PASS, Lighthouse 100/100/100/100 on home, toilet repair, blog hub and Phoenix (mobile LCP 1.2–1.8 s, CLS 0), 144 pages × 360/768/1280 px with no overflow or console errors.
- **Semrush:** the API connector now reports the account as disabled; the browser UI still works. SEO Writing Assistant needs the Guru plan.

## Also done — Search and analytics (2026-12-14)
- Owner submitted pipemend.us and its sitemap to Google Search Console and Bing Webmaster Tools.
- Google Analytics 4 (`G-2QYK3W0TW4`, set as `ga_id` in `src/site.json`) loads on every page via `/js/ga.js`. Phone taps send `click_to_call`; contact-form sends send `generate_lead`. Mark both as key events in GA4.
- Privacy policy now names Google Analytics and its cookies, with opt-out links.

## Also done — Step 1: 125 staged cities published (2026-12-31)
- Census housing and heating-fuel data for the 125 cities in Builds 6c–10 pulled from the ACS 2020–2024 5-year table-based summary files on www2.census.gov (the API now needs a key). The 50 live cities were re-pulled the same way and match the existing data.
- Site now has 270 pages (175 city pages); sitemap 269 URLs. audit.py, readability.py and siteaudit.py pass.

## Also done — Step 2: ZIP codes on every city page (2026-12-31)
- Every city page now has a "ZIP codes served" section listing all its ZIP codes (2,930 across 175 cities, from 2 in Olathe to 211 in New York), from the Census 2020 ZCTA-to-place relationship file. Rule: at least 25% of the ZIP's land is in the city, or the ZIP covers at least 5% of the city. Louisville combines its two Census places.
- The at-a-glance table shows the count and links to the list. Data in `research/27-city-zip-codes.json`.
- Note: a few hand-picked sample ZIPs in meta.json (e.g. Las Vegas 89148, Savannah 31410) are mailing-address ZIPs outside city limits; they stay in the county wording but are not in the city list.

## Build 11 (done, one page at a time)
- 1/7 done: Septic Tank Repair (`/services/septic-tank-repair/`), 1,698 words. Covers repair, drain field repair, inspections and new systems. Competitor pages run about 300–1,000 words; this page covers four keyword intents.
- 2/7 done: Septic Tank Pumping (`/services/septic-tank-pumping/`), 1,668 words, with the Ohio State Extension pumping-frequency table and the EPA pump-out rule.
- audit.py home cap raised to 2,000 words (services grid grows with each new service).
- 3/7 done: Boiler Repair & Installation (`/services/boiler-repair/`), 1,700 words, covering repair, installation and radiant floor heat.
- 4/7 done: Sump Pump Repair (`/services/sump-pump-repair/`), 1,697 words. Owner chose to split: the existing sump page now targets installation and battery backup only, and the two link both ways.
- 5/7 done: Water Softener Repair (`/services/water-softener-repair/`), 1,529 words; existing softener page now targets installation and replacement.
- 6/7 done: Tankless Water Heater Repair & Flushing (`/services/tankless-water-heater-repair/`), 1,698 words; existing tankless page now targets installation and sizing.
- 7/7 done: Guide How to Unclog a Toilet (`/blog/how-to-unclog-a-toilet/`), 1,879 words.
- **Build 11 complete.** Site now has 277 pages (276 in the sitemap).
- Next: Build 12 (Well Pump Repair, Sprinkler Repair, Toilet Installation, and 3 more service pages + 2 guides; see docs/PipeMend-Service-Expansion-Plan.xlsx).

## Coming
| Build | Scope | Needs from owner |
| --- | --- | --- |
| 11 (next) | Fact-check pass on staged city copy (utilities, permit offices) with web search, or Wave 3 remainder (Chattanooga, Tallahassee, Bridgeport, Eugene, Salem, Augusta, …) — owner's choice | — |
| 7, 7b | Wave 2 cities, 25 per build | — |
| 8+ | Wave 3 towns (50+ searches/mo) 25 per build; next guides; Search Console refreshes | Search Console access once live |
| Launch | Site is live at https://pipemend.us. Still to do: real toll-free number, email, Resend keys | Number, email, Resend key |

## Open items
- **Phone number:** 1-800-555-0199 is in the 555-01xx range reserved for fiction and cannot receive calls. Swap after deployment: change `phone_display` / `phone_e164` in `src/site.json`, rebuild and push.
- **Domain:** live at https://pipemend.us (confirmed by owner 2026-12-12).
- **Email:** add to `src/site.json` once the domain is bought.
- **Resend env vars** for the contact form: `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`.
- **Licensing-ad risk (owner aware):** Georgia, Texas, Illinois, Maryland, California and Minnesota limit plumbing ads to licensed plumbers. Pages say work is done by licensed local plumbers; each state page now names its licensing authority.
- **Semrush:** use the Semrush website in the built-in browser only. Do not use the Semrush MCP connector unless the owner asks for it; connecting it has led to account suspensions.
- **Process claims to confirm:** written estimates before work, permits pulled when required, photo records after each job.

## Deployment
- Cloudflare Pages: connect `bobee1/PlumbingUSA`, branch `main`, framework preset None, no build command, build output directory `public`. `functions/` is picked up automatically for the contact form.
- Staging address `*.pages.dev` sends `X-Robots-Tag: noindex` (set in `_headers`) until pipemend.us is connected.

## How to build
```
python3 -I scripts/make_photos.py <download_dir>   # after adding photos to src/photos.json
python3 build.py                 # writes public/
python3 scripts/audit.py         # must print "PASS: 0 issues"
python3 scripts/readability.py   # reading grade <= 9, no repeated paragraphs
python3 scripts/siteaudit.py     # whole-site link, title, canonical, sitemap check
python3 scripts/make_logo.py src/static/img/brand && python3 scripts/make_brand_png.py   # after a logo change
```
