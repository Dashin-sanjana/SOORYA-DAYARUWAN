# SOORYA DAYARUWAN — Premium Portfolio: 5 Design Concepts

Actor · Playback Singer · Music Performer · TV Personality · Presenter · Model · Voice Artist · Stage Performer · Entertainer

Target audience: international producers, casting directors, OTT platforms, music labels, media agencies, event organizers, brands.

Shared site map (all concepts): Home → About → Career Timeline → Filmography → Television → Stage/Theatre → Music (Singles/Albums/Playback/Videos) → Showreels (Acting/Voice/Presenting) → Modeling → Gallery (Photo/Video/BTS) → Awards & International Performances → Education & Training → Skills (Languages/Dance/Singing/Acting) → Press & Media → Testimonials/Brands → Upcoming/News/Blog → Downloads (Media Kit/Press Kit/CV) → Contact/Booking.

Shared tech stack (all concepts): Next.js 14 + React + TailwindCSS, Framer Motion + GSAP (ScrollTrigger), Three.js where noted, Lenis smooth scroll, next/image with AVIF/WebP + lazy loading, CMS-ready (Sanity/Contentful schema per section), Framer & Figma component parity, dark/light mode via CSS variables, WCAG AA, Core Web Vitals targets: LCP < 2s, CLS < 0.05.

---

# CONCEPT 01 — "THE GOLDEN FRAME" (Luxury Black + Gold)

Inspired by: Netflix, the Oscars, Rolex, Cartier, classic Hollywood.

**1. Design Philosophy** — Treat Soorya like a prestige brand, not a person with a resume. Every screen is a red-carpet moment: deep blacks, restrained gold, generous negative space. Nothing shouts; everything gleams.

**2. Moodboard** — Oscar statuette lighting, Rolex macro product shots, Netflix title-card typography, velvet curtain textures, spotlight beams in haze, champagne-gold foil on black card stock, tuxedo lapels.

**3. Color Palette**
- Obsidian `#0B0B0D` (base)
- Rich Black `#141417` (surfaces)
- Champagne Gold `#C9A227` (primary accent)
- Soft Gold `#E8D48B` (hover/highlight)
- Ivory `#F5F1E8` (text)
- Smoke `#8A8780` (muted text)
- Crimson `#8B1E2D` (rare accent — "Now Showing" tags)

**4. Typography** — Display: *Canela* or *Playfair Display* (fashion serif, tight tracking for the name; wide letterspaced caps for labels). Body/UI: *Neue Haas Grotesk* or *Inter*. Numerals in filmography use lining serif figures. Scale: 12/14/17/24/40/72/140.

**5. Layout Structure** — Center-axis symmetry, 12-col grid with wide gutters, hairline gold rules as section dividers, thin double-border "frame" motif around key blocks (echoing an award plaque).

**6. Homepage Sections** — Full-screen video hero → signature quote band → "Now / Next" (latest release + upcoming) → Showreel → Selected Filmography (5) → Music spotlight → Awards strip → Press logos marquee → Brands → CTA (Book Soorya) → Footer.

**7. Page-by-page Structure** — Home as above. About: portrait left, long-form bio with drop cap, philosophy pull-quotes. Work pages each open with a full-bleed section hero + gold breadcrumb. Downloads page styled as a "Press Vault" with card-stock tiles. Contact styled as a private concierge form.

**8. Animation Ideas** — Gold light-sweep across the name on load; curtain-style reveal wipes between sections; award icons draw in with stroke animation; numbers count up (films, awards, years).

**9. Scroll Experience** — Slow, weighted Lenis scroll. Hero video subtly scales down and darkens as you scroll; gold hairlines draw across as sections enter; parallax at 0.9x on portraits.

**10. Background Style** — Pure black with a faint film-grain overlay (2% opacity) and occasional radial spotlight gradients behind key content.

**11. UI Components** — Gold hairline dividers, plaque-style stat blocks, letterspaced caps labels ("FILMOGRAPHY — 2016 → 2026"), gold laurel award badges, ticket-stub tags for genres.

**12. Button Styles** — Primary: gold fill, black text, sharp corners, gold glow on hover. Secondary: 1px gold outline, ivory text, fill-on-hover with a 300ms sweep. Tertiary: text + gold underline that draws in.

**13. Cards** — Black cards with 1px `#26262B` border; on hover the border transitions to gold and a soft gold ambient glow appears beneath. Poster cards get a foil-stamp corner year.

**14. Image Treatments** — High-contrast B&W portraits with a warm gold duotone option; film stills in full color inside thin gold frames; grain overlay unifies mixed-source photography.

**15. Gallery Design** — "Exhibition" layout: large single image center-stage with filmstrip thumbnails below; category tabs (Portraits / Stills / Stage / BTS) in letterspaced caps; lightbox with black vignette.

**16. Filmography Layout** — Vertical prestige list: year (gold) — title (large serif) — role (italic) — platform badge (Netflix-style chip). Hover swaps in the film still as a full-row background.

**17. Music Layout** — Vinyl/record motif: circular artwork that rotates slowly on hover; tracklist rows with waveform preview on hover; embedded players skinned black/gold; "Playback Songs" grouped by film.

**18. Awards Showcase** — Trophy-case wall: gold laurels around each award name, year in Roman numerals, spotlight gradient behind the featured (biggest) award, count-up totals.

**19. Timeline Design** — Vertical gold thread down the center; alternating left/right milestone plaques; era labels (Theatre Years → Screen Debut → Playback Era → International).

**20. Contact Section** — "Private Booking" concierge framing: split layout — management contacts in a plaque block, booking form with gold underline inputs; response-time promise line.

**21. Footer** — Three-tier: large serif name wordmark, sitemap in caps columns, social icons in gold circles, hairline rule, copyright + management credit.

**22. Mobile Design** — Hero becomes portrait video; nav collapses to a full-screen black menu with oversized serif links; filmography rows stack year-above-title; sticky bottom "Book" bar.

**23. Tablet Design** — 8-col grid; gallery becomes 2-col exhibition; timeline switches to left-rail thread.

**24. Accessibility** — Gold on black passes AA at ≥ 17px (verify `#C9A227` 5.9:1); focus rings in Soft Gold; reduced-motion swaps sweeps for fades; all video with captions/transcripts.

**25. Performance** — Poster-image hero fallback before video; video ≤ 2MB looping WebM; grain via CSS not image; font subsetting; ISR for news/blog.

**26. SEO** — Schema.org `Person` + `PerformingArtist` + `CreativeWork` per film; per-film landing URLs; "Sri Lankan actor/singer" + name keyword architecture; OG images auto-generated per page in the gold frame style.

**27. Personal Branding** — Positioning: "Sri Lanka's leading multidisciplinary screen artist." Monogram "SD" in a gold frame as favicon/watermark. Tagline system: one-word descriptors (ACTOR · VOICE · STAGE) used as recurring stamps.

**28. Visual Storytelling** — The site reads as an award ceremony for one man: arrival (hero) → body of work (nominees) → awards (the win) → contact (the after-party invitation).

**29. Photography Direction** — Rembrandt lighting, black backdrop, tuxedo + traditional Sri Lankan formalwear set; 3/4 profile hero shot; on-stage long-exposure shots for performance pages.

**30. Icon Style** — 1px stroke line icons, gold, rounded caps; laurel and star motifs only where earned.

**31. Illustration Style** — None decorative — only engraved-style flourishes (frame corners, laurels), like currency engraving.

**32. Motion Design** — 400–700ms ease-out-quart; everything enters from 20px below with slight blur-to-sharp; gold elements shimmer once (never loop).

**33. Hover Effects** — Rows illuminate with a spotlight radial that follows the cursor; poster cards tilt 2° with gold rim light.

**34. Micro Interactions** — Form inputs draw a gold underline on focus; copy-email button morphs to a checkmark in a gold circle; audio player needle-drop animation on play.

**35. Cursor Effects** — Small gold dot cursor; expands to a ring with "PLAY" label over video, "VIEW" over gallery items.

**36. Loading Animation** — Black screen; "SD" monogram traced in gold stroke, then a light sweep — 1.2s max, skipped on repeat visits.

**37. Transition Effects** — Page transitions as a vertical curtain wipe (black panel with hairline gold edge); shared-element transition for poster → film page.

**38. Premium Features** — Password-protected casting room (unreleased reels), downloadable one-tap EPK, "Add to considered list" for casting directors, availability calendar.

**39. AI Features** — AI concierge trained on his CV ("Ask about Soorya's vocal range"); auto-generated role-fit summaries for casting queries; smart search across filmography/press.

**40. Summary** — The Oscar campaign site: black-tie restraint, gold used like jewelry, prestige-list layouts. Best for signaling award-caliber status to producers and OTT platforms.

---

# CONCEPT 02 — "THE WHITE STAGE" (Minimal White)

Inspired by: Apple, Aesop, Sony Music, Spotify, modern editorial.

**1. Design Philosophy** — Confidence through absence. A gallery-white space where the work is the only color. If Concept 01 is a gala, this is a private viewing at a Chelsea gallery — quiet, expensive, exact.

**2. Moodboard** — Apple product pages, Aesop store interiors, Kinfolk spreads, Sony Music artist one-sheets, Swiss grids, off-white paper textures, single-object still lifes.

**3. Color Palette**
- Paper `#FAFAF7` (base)
- Pure White `#FFFFFF` (cards)
- Ink `#101010` (text)
- Graphite `#6E6E6A` (muted)
- Signal Red `#E13B2F` (single accent — used < 5% of any screen)
- Fog `#E9E8E3` (rules/dividers)
- Dark mode inverts to `#0E0E0E` / `#F5F5F2`

**4. Typography** — One family, many weights: *Söhne* / *Neue Haas* / *Inter*. Display at 300 weight, huge (up to 120px), tight leading; labels 11px caps 2px tracking. Optional serif *only* for pull quotes (*Tiempos*).

**5. Layout Structure** — Strict 12-col Swiss grid, left-aligned, massive whitespace (sections breathe 160–220px); content max-width 1080px; single-column reading measure for bio.

**6. Homepage Sections** — Typographic hero (name huge, one photo) → one-line positioning → Selected Work (3 only) → Showreel → Music (latest single) → Numbers row → Press line → Contact. Ruthlessly short.

**7. Page-by-page Structure** — Homepage is a teaser; depth lives in section pages. Each page: label / headline / one hero image / content. Downloads page like an Apple spec sheet. Index page listing *everything* alphabetically (a power-user casting tool).

**8. Animation Ideas** — Text reveals by line mask (no bounce); images fade + 1.02→1.00 settle; red accent elements are the only things that ever move quickly.

**9. Scroll Experience** — Native-feeling with gentle Lenis smoothing; sticky section labels on the left rail that swap as you scroll; no parallax — stillness is the luxury.

**10. Background Style** — Flat paper white; occasional full-bleed photo sections as "chapter breaks"; subtle top-light gradient in dark mode.

**11. UI Components** — Hairline rules, index-style tables, sticky left labels, small red dot as "live/new" indicator, tabular data blocks for skills and languages.

**12. Button Styles** — Ink text buttons with arrow → that nudges 4px on hover; primary CTA is a full-width black bar with white text; red used only for "Book Now."

**13. Cards** — No borders, no shadows — cards are defined by whitespace and alignment alone; hover raises the image 2px and reveals a caption line.

**14. Image Treatments** — Untouched natural-light color photography; consistent 3:4 and 16:9 crops only; generous margins — images never touch each other.

**15. Gallery Design** — Editorial stack: alternating full-bleed and half-width images with captions, like a printed lookbook; optional grid toggle; keyboard-navigable lightbox.

**16. Filmography Layout** — Index table: Year / Title / Role / Director / Platform in tabular columns with hairline rows; hover shows a thumbnail in the right margin. Feels like a catalogue raisonné.

**17. Music Layout** — Spotify-clean rows: artwork square, title, duration, play button; albums as large artwork + tracklist two-column; embedded minimal player at page bottom, persistent.

**18. Awards Showcase** — A plain numbered list set huge (01 — Award Name, Year). No trophies, no laurels. The restraint says: too many to decorate.

**19. Timeline Design** — Horizontal scroll strip with years as large ghosted numerals; one photo + one sentence per milestone.

**20. Contact Section** — Near-empty page: "Work with Soorya." + email set at 60px + a 3-field form (name, organization, message). Management details in a small footnote block.

**21. Footer** — One hairline, three lines: name/© , index links in a single row, social as text links (no icons).

**22. Mobile Design** — Everything single-column; typographic hero scales beautifully; tables become stacked definition lists; persistent mini music player docks bottom.

**23. Tablet Design** — 8-col; editorial stack keeps alternating rhythm; index tables keep 4 columns.

**24. Accessibility** — Highest-contrast concept (16.7:1 body text); visible focus outlines in Signal Red; semantic tables for filmography; excellent screen-reader order by design.

**25. Performance** — Lightest concept: system-adjacent fonts, no Three.js, no video autoplay (click-to-play reel); target 100 Lighthouse.

**26. SEO** — Fast + semantic = strong baseline; per-work pages with clean URLs (/film/title-2026); text-first content is highly indexable.

**27. Personal Branding** — Positioning: "The professional's professional." Wordmark: SOORYA DAYARUWAN set in caps, letterspaced — the name *is* the logo. Reads international by default.

**28. Visual Storytelling** — The story is told through curation: only the best three works on the homepage. Scarcity signals stature.

**29. Photography Direction** — Daylight studio, white/neutral seamless, minimal styling, honest color; candid rehearsal photography for texture pages.

**30. Icon Style** — Almost none; where required, 1.5px geometric line icons in Ink.

**31. Illustration Style** — None. Photography and typography only.

**32. Motion Design** — 200–350ms, ease-in-out; opacity + small translate only; motion should be felt, not seen.

**33. Hover Effects** — Underlines draw in; images get a caption; table rows tint Fog.

**34. Micro Interactions** — Red dot pulses once on "new" items; form fields animate label to top; success state is a single red checkmark.

**35. Cursor Effects** — Default cursor (restraint); over the showreel only, cursor becomes a red "PLAY" pill.

**36. Loading Animation** — White screen, name fades in letter-spaced, then content — 0.6s.

**37. Transition Effects** — Instant-feeling crossfades (150ms); shared image transitions between list and detail.

**38. Premium Features** — One-click EPK download front and center; casting-director "index view" of entire career; print stylesheet that outputs a beautiful CV.

**39. AI Features** — Invisible AI: smart search ("comedy roles after 2022"), auto-summarized press quotes, AI-generated alt text pipeline in CMS.

**40. Summary** — The Apple keynote of actor portfolios: silence, precision, one red accent. Best for signaling international professionalism to labels, agencies, and modern OTT teams.

---

# CONCEPT 03 — "NOW SHOWING" (Cinematic Dark)

Inspired by: Marvel Studios, Warner Bros, Universal, IMAX, movie posters.

**1. Design Philosophy** — The site *is* a film. Soorya is the title character. Every page is a scene, every scroll a camera move, every section break a cut. Built to make a casting director feel like they're watching a trailer for his career.

**2. Moodboard** — IMAX countdowns, Marvel Studios logo flip, teal-orange grading, anamorphic lens flares, letterboxed frames, end-credit typography, dark theater ambience, poster key art.

**3. Color Palette**
- Theater Black `#050608` (base)
- Deep Slate `#10141B` (surfaces)
- Electric Cyan `#39C6D6` (accent A — sci-fi/highlight)
- Ember Orange `#F2762E` (accent B — warmth/CTAs)
- Bone `#EDEAE4` (text)
- Steel `#6B7280` (muted)
- Teal-orange gradients reserved for hero moments

**4. Typography** — Display: *Bebas Neue* or *Druk Condensed* (poster caps, huge and tight). Secondary display: *Cinzel* for "epic" moments. Body: *Archivo* / *Inter*. Credits-style small caps for metadata.

**5. Layout Structure** — Full-bleed, edge-to-edge; letterbox bars (cinema aspect) frame hero media; asymmetric poster-like compositions; content emerges from darkness — no visible grid.

**6. Homepage Sections** — Trailer-style hero (auto-playing montage, letterboxed, title card "SOORYA DAYARUWAN") → "In this career:" role cards (Actor/Singer/Voice/Host as movie genres) → Featured film with poster art → Showreel theater → Filmography wall → Music as "Original Soundtrack" → Awards as end-credits crawl teaser → Booking CTA styled as a ticket purchase.

**7. Page-by-page Structure** — Each section page opens with its own "title card" (name of section in poster type over a still). Filmography = poster wall → film detail pages designed as individual movie microsites. About = "Origin Story." Contact = "Final Scene."

**8. Animation Ideas** — Opening title sequence on first visit; Ken Burns drift on stills; letterbox bars that open/close between sections; light-flare sweeps on headings; end-credits crawl for the full CV.

**9. Scroll Experience** — GSAP ScrollTrigger–driven "camera": scroll pins the hero while the montage plays; horizontal dolly through the poster wall; scenes fade from black into each section. Scroll = playhead.

**10. Background Style** — Near-black with animated volumetric haze (Three.js particles at low opacity); teal-orange gradient glows anchored to featured media.

**11. UI Components** — Title cards, rating-style badges ("LEAD ROLE", "AWARD WINNER" as certification marks), runtime chips (2h 14m), ticket-stub CTAs, credits blocks.

**12. Button Styles** — Primary: Ember Orange fill, slight skew, glow on hover ("🎟 BOOK SOORYA"). Secondary: outlined in cyan with scanline hover. Play buttons: large circular with pulsing ring.

**13. Cards** — Poster cards (2:3) with key-art treatment: title at bottom, gradient scrim, cyan edge-light on hover, 3D tilt toward cursor.

**14. Image Treatments** — Teal-orange cinematic grade applied via CSS duotone/LUT-style overlays; anamorphic crop (2.39:1) for section heroes; grain + subtle vignette everywhere.

**15. Gallery Design** — "Screening room": horizontal reel of stills that scrub with scroll; BTS section styled as director's-monitor view with timecode overlay.

**16. Filmography Layout** — Poster wall grid (auto-generated key art for works without posters); filter by Film/TV/Stage; each opens a detail page with trailer, synopsis, role, stills, and "credits."

**17. Music Layout** — "Original Soundtrack" — tracklisting over a slow-panning concert image; each single gets cover art in vinyl + cassette mockups; music videos in a theater-style player with dimmed surroundings.

**18. Awards Showcase** — End-credits crawl (auto-scrolling, pausable) listing every award; featured awards as illuminated marquee signs with bulb-flicker animation.

**19. Timeline Design** — Film-reel timeline: horizontal sprocket strip; each frame is a year; clicking a frame "projects" that milestone full-screen.

**20. Contact Section** — "The Next Scene Starts With You." Booking form styled as a call sheet (Production / Role Type / Dates / Budget range); management contacts as "Production Office."

**21. Footer** — Mini end-credits: name in poster type, "Directed by" style credit lines for sitemap, MPAA-style rating box containing the © notice.

**22. Mobile Design** — Vertical "stories" feel: full-screen scenes that snap-scroll; posters in 2-col; trailer hero swaps to 9:16 cut; bottom ticket bar for booking.

**23. Tablet Design** — Keeps letterboxed heroes; poster wall at 3-col; horizontal reels become swipe carousels.

**24. Accessibility** — Cyan `#39C6D6` on black passes AA; all autoplay muted with visible pause; reduced-motion mode disables pinned scenes and serves static stills; captions on every video.

**25. Performance** — Montage as ≤ 3MB WebM with poster fallback; particles capped at 200 and disabled on low-power devices; posters lazy-loaded with LQIP blur.

**26. SEO** — VideoObject schema for every reel/music video; film detail pages target "<title> Soorya Dayaruwan" queries; trailer pages get rich video snippets.

**27. Personal Branding** — Positioning: "A one-man cinematic universe." Logo: SD monogram designed like a studio ident (with a 2s animated version). Genre-tag system brands his range.

**28. Visual Storytelling** — Three-act structure: Act I (who he is — hero/about), Act II (the body of work — conflict/range), Act III (awards + booking — resolution). The site has a narrative arc by design.

**29. Photography Direction** — Character-driven shoots: 5 looks as 5 film genres (noir, action, romance, period, thriller) — one artist, five posters. Haze, hard rim light, anamorphic bokeh.

**30. Icon Style** — Solid glyphs with slight glow — clapperboards, reels, tickets — used sparingly like set dressing.

**31. Illustration Style** — Key-art composites only (photo-illustration posters); no flat illustration.

**32. Motion Design** — Cuts, not tweens: hard 100ms transitions between scenes, then slow drifts inside them — real film-editing rhythm (fast cut, slow scene).

**33. Hover Effects** — Posters tilt + rim-light; titles get a lens-flare sweep; play buttons ripple like a projector starting.

**34. Micro Interactions** — Sound-design option (subtle projector click on nav, off by default); ticket CTA "tears" on click; volume/scrub controls styled as mixing-desk faders.

**35. Cursor Effects** — Cursor is a small focus-ring reticle; over media it becomes ▶; during horizontal reels it becomes ◀ ▶ arrows.

**36. Loading Animation** — 3-2-1 film leader countdown with projector flicker (1.5s, first visit only; afterwards a 300ms flash-to-black).

**37. Transition Effects** — Fade-through-black between pages (like a cut to black); iris-wipe into video pages.

**38. Premium Features** — Private "screening room" links with expiry for unreleased work; self-tape request pipeline; per-project one-pager PDFs generated on demand.

**39. AI Features** — AI trailer generator (assembles a custom reel by role type requested); scene-search across reels ("show me his villain scenes"); AI dubbing samples showcasing voice work in multiple languages.

**40. Summary** — The blockbuster: trailer hero, poster walls, credits crawl, scroll-as-camera. Best for pure acting-first impact on directors and OTT content teams.

---

# CONCEPT 04 — "THE COVER STORY" (Luxury Magazine)

Inspired by: Vogue, GQ, Esquire, Harper's Bazaar, editorial fashion.

**1. Design Philosophy** — Soorya as this month's cover star, permanently. The site is a living magazine issue about one artist: bold mastheads, art-directed spreads, fashion-caliber photography, text and image in tension.

**2. Moodboard** — Vogue covers, GQ feature spreads, Bazaar's serif+photo collisions, pull-quotes cutting through portraits, thin rules and folios, cream paper, editorial captions, runway backstage photography.

**3. Color Palette**
- Cream `#F6F2EA` (base)
- Editorial Black `#1A1815` (text/blocks)
- Bordeaux `#6E1423` (accent)
- Blush `#D9B8A6` (secondary tint)
- Gold Leaf `#B08D3E` (fine details)
- Slate Blue `#3C4A5E` (cool counterpoint)
- Dark mode: "night issue" — `#171512` paper with cream text

**4. Typography** — Masthead/display: *Didot* or *Ogg* (high-contrast fashion serif). Subheads: *GT Sectra*. Body: *Freight Text*. Captions/folios: *Founders Grotesk* 10px caps. Huge italic numerals for section numbers ("No. 04").

**5. Layout Structure** — Magazine spreads: broken grid, text wrapping around images, overlapping layers (headline over photo edge), folio marks ("SOORYA — ISSUE 01 — P.12"), vertical captions rotated 90°.

**6. Homepage Sections** — Cover (full-height portrait + masthead "DAYARUWAN" + cover lines listing his titles like magazine headlines) → Editor's Letter (intro) → Feature Well (3 big stories: The Actor / The Voice / The Performer) → Portfolio spread → "In Conversation" (testimonials as interview pull-quotes) → The List (awards) → Stockists (brands/clients) → Subscribe (contact).

**7. Page-by-page Structure** — Every section is an "article": headline, standfirst, byline-style metadata, drop cap, art-directed images. Filmography = "The Index" (fashion-catalogue). Gallery = "Portfolio." News/Blog = "The Journal" with issue numbers. Downloads = "Press Room."

**8. Animation Ideas** — Page-turn hints on section transitions; headlines that slide from behind images; cover lines typing in; images revealed by editorial crop-marks that draw then vanish.

**9. Scroll Experience** — Vertical scroll with occasional horizontal "spread" sections (scroll-jacked briefly, like turning to a centerfold); sticky pull-quotes that hold while imagery scrolls past.

**10. Background Style** — Cream paper texture (barely visible); full-bleed photo spreads as rhythm breaks; bordeaux ink blocks behind feature headlines.

**11. UI Components** — Mastheads, kickers ("EXCLUSIVE"), standfirsts, drop caps, folios, crop marks, "Continued on…" links, barcode graphic in footer (playful print artifact).

**12. Button Styles** — Understated text buttons in caps with long em-dash prefix ("— READ THE STORY"); primary CTA as a bordeaux ink block with cream text; hover shifts the block 2px like a misregistered print.

**13. Cards** — Article cards: image, kicker, serif headline, one-line standfirst, thin rule beneath — exactly like a magazine contents page.

**14. Image Treatments** — Fashion-editorial grade: rich color, real shadows; occasional duotone (bordeaux/cream) for archival material; images bleed off edges; polaroid-style borders for BTS.

**15. Gallery Design** — Contact-sheet aesthetic: numbered frames, red grease-pencil circle marking "selects"; click a select to open the full spread; separate "Covers" section showing actual press covers he's appeared on.

**16. Filmography Layout** — Catalogue index: two-column list with italic serif titles, roles as standfirst lines, tiny thumbnails in margins; featured works break the list as full spreads.

**17. Music Layout** — "The B-Side" section: singles as 7-inch sleeve mockups laid on paper; lyrics excerpts set as poetry with drop caps; playback songs presented as a discography table with film credits.

**18. Awards Showcase** — "The List" — a Bazaar-style ranked layout with huge italic numerals; each award gets a one-line citation in editorial voice ("For a performance of uncommon restraint…").

**19. Timeline Design** — "The Story So Far" — a long-read article where years are drop-cap chapter breaks, milestones told in narrative prose with inline images. A timeline you *read*.

**20. Contact Section** — "Commissions & Enquiries" — styled like a magazine's contact page: management masthead (names, roles, emails), booking form as a letter-to-the-editor layout.

**21. Footer** — Print-issue colophon: masthead, issue number, "Published by SD Management," sitemap in two justified columns, barcode + © line.

**22. Mobile Design** — Becomes a phone-native magazine: cover fills the screen, stories stack, horizontal spreads become swipe carousels, pull-quotes go full-width; drop caps preserved.

**23. Tablet Design** — The sweet spot — true two-page spread layouts side by side, closest to print experience.

**24. Accessibility** — Serif body at 19px+ for readability; bordeaux on cream checked at AA (7.4:1); rotated captions get proper reading order; drop caps aria-hidden with full text for screen readers.

**25. Performance** — Font strategy is critical (4 families): subset aggressively, preload display faces; editorial images served in responsive art-directed crops via `<picture>`.

**26. SEO** — Long-form article structure is an SEO gift: rich headings, real prose, high dwell time; "Journal" gives fresh content cadence; Person + Article schema throughout.

**27. Personal Branding** — Positioning: "The face of modern Sri Lankan artistry." The masthead treatment of DAYARUWAN becomes his wordmark; a monogram seal (SD in a circular stamp) signs every page like an editor's mark.

**28. Visual Storytelling** — Told journalistically: the site profiles him rather than promotes him. Third-person editorial voice creates the sense that the world is already writing about him.

**29. Photography Direction** — Two fashion shoots: (1) studio color on seamless cream — GQ energy; (2) location narrative shoot in Sri Lanka (heritage sites, urban Colombo) — Vogue travel-issue energy. Mix formal and candid.

**30. Icon Style** — Minimal print glyphs: asterisks, daggers (†), section marks (§), arrows — typographic characters as icons.

**31. Illustration Style** — Occasional fashion-illustration line drawings (ink sketch of his profile) as chapter ornaments.

**32. Motion Design** — Paper-like: slides and settles, no bounces; 350–500ms; parallax layers mimic layered print cutouts.

**33. Hover Effects** — Headlines get italic swash alternates on hover; images reveal their caption + photo credit; index rows show margin thumbnails.

**34. Micro Interactions** — Pull-quotes can be shared as designed quote-cards; drop cap subtly inks in; "clipping" animation saves items to a personal press-kit builder.

**35. Cursor Effects** — Cursor becomes a grease pencil over the contact sheet; a small "P.12 →" page indicator follows the cursor in spread sections.

**36. Loading Animation** — A cover flash: masthead prints in (letterpress fade), cover lines stamp on — 1s.

**37. Transition Effects** — Page-flip suggestion: outgoing page slides left with a soft shadow fold; incoming slides from right — quick (300ms), never skeuomorphic-cheesy.

**38. Premium Features** — Auto-built press-kit from "clipped" items; hi-res image bank with usage licensing terms; embeddable press quotes; printable magazine-style PDF portfolio.

**39. AI Features** — AI editorial assistant writes press-release drafts from project data; auto-tagging of gallery by outfit/location/event; smart pull-quote extraction from long interviews.

**40. Summary** — The permanent cover story: masthead typography, spread layouts, editorial voice. Best for brand collaborations, media agencies, and positioning him as a style icon as much as a performer.

---

# CONCEPT 05 — "THE IMMERSION" (Premium Creative / Interactive)

Inspired by: Behance/Awwwards winners, Framer showcases, Apple Vision Pro, interactive storytelling.

**1. Design Philosophy** — Not a website about a performer — a performance itself. WebGL-driven, spatially deep, story-led. Built to win Site of the Day and be *the* thing casting directors forward to each other.

**2. Moodboard** — Apple Vision Pro glassmorphism, Awwwards SOTD winners, Active Theory / Locomotive studio work, particle typography, depth-of-field 3D scenes, aurora gradients on dark glass, kinetic type.

**3. Color Palette**
- Void `#07070B` (base)
- Glass `rgba(255,255,255,0.06)` (surfaces w/ blur)
- Aurora gradient: Violet `#7C5CFF` → Cyan `#3EE6C1` → Magenta `#FF4D8F` (animated, slow)
- Starlight `#F2F3F7` (text)
- Mist `#8B90A3` (muted)
- Light mode: frosted white `#F4F5F9` with the same aurora at 20% saturation

**4. Typography** — Display: *Clash Display* or *PP Neue Machina* (contemporary, techy-but-warm); Body: *General Sans* / *Inter*; kinetic type moments use variable-font weight animation (100→800 on scroll).

**5. Layout Structure** — Z-axis layout: content exists in 3D layers (Three.js scene + DOM); sections are "spaces" you move through rather than stack; floating glass panels over a reactive particle field.

**6. Homepage Sections** — WebGL hero (his silhouette formed from particles that disperse into stars; name in kinetic type) → "Nine Crafts" interactive orbit (his 9 disciplines as orbiting nodes — click to dive) → Signature work showcase (3D carousel) → Live showreel chamber → Discography constellation → Awards nebula → Contact portal.

**7. Page-by-page Structure** — Each discipline (Actor / Singer / Voice / Host / Model…) is its own immersive "room" with a distinct sub-theme, entered through the orbit; a persistent HUD nav (glass pill) teleports between rooms; a classic "flat mode" toggle renders everything as a clean scrolling page (also the reduced-motion / SEO-friendly fallback).

**8. Animation Ideas** — Particle portrait that reforms into different roles; variable-font name that stretches with scroll velocity; glass panels that tilt with device gyro on mobile; discography stars that connect into constellations on hover.

**9. Scroll Experience** — Scroll moves the camera through the 3D scene (GSAP + Three.js camera path); scroll velocity affects particle turbulence; snap-points at each "space"; progress shown as a thin aurora line.

**10. Background Style** — Living background: slow aurora gradients + particle starfield reacting to cursor within 120px radius; depth fog gives real distance between layers.

**11. UI Components** — Glass panels (blur 24px, 1px inner light border), HUD pill nav, orbital node menus, holographic tags, progress constellations, floating tooltips with depth shadows.

**12. Button Styles** — Glass buttons with aurora border animating around the perimeter; primary CTA has a magnetic pull (cursor attraction within 40px) and a soft chromatic-aberration hover.

**13. Cards** — Floating glass cards with parallax content layers inside (image moves 1.05x, text 1x); hover lifts the card toward the camera with real depth-of-field blur on siblings.

**14. Image Treatments** — Photos displayed as "holograms": slight scanline shimmer on load, depth-mapped 3D photos (LeiaPix-style) for hero portraits so they shift perspective with cursor.

**15. Gallery Design** — Infinite 3D wall: images arranged in a curved plane you fly along; pinch/scroll to zoom out to see the whole career at once — a "memory palace" of his work.

**16. Filmography Layout** — Interactive career graph: works as nodes sized by significance, connected by collaborators/genres; filter morphs the graph live; each node expands into a glass detail panel.

**17. Music Layout** — Audio-reactive room: real-time waveform visualizer responds to his actual vocals; singles as floating orbs that play on approach; playback discography as a constellation grouped by film.

**18. Awards Showcase** — "The Nebula": each award is a light in a 3D cluster; hover to focus (DOF blur elsewhere) and read the citation; the cluster visibly grows over time — a living record.

**19. Timeline Design** — A path through space: camera travels a line from 2010→2026, milestones as illuminated stations; drag to scrub time in either direction.

**20. Contact Section** — "Open a Channel" portal: form fields on a single glass panel; on submit, the message visually launches into the starfield; management contacts on holo-cards with one-tap vCard download.

**21. Footer** — Minimal HUD strip: monogram, flat-mode toggle, social constellation (icons connected by faint lines), © line. In flat mode, a standard accessible footer.

**22. Mobile Design** — Gyro-driven parallax replaces cursor reactivity; rooms become full-screen snap sections; particle counts halved; orbit menu becomes a radial thumb menu; everything degrades gracefully to flat mode on low-power devices.

**23. Tablet Design** — Touch-drag to orbit the 3D scenes; two-panel layouts (scene + content) in landscape.

**24. Accessibility** — Flat mode is a first-class citizen (full content parity, semantic HTML, no WebGL required); prefers-reduced-motion auto-enables it; all interactive 3D has keyboard equivalents; AA contrast on all glass panels via backdrop dimming.

**25. Performance** — WebGL budget: single scene, instanced particles (≤ 8k desktop / 3k mobile), draco-compressed models, texture atlases; flat mode ships < 200KB JS; adaptive quality via GPU tier detection.

**26. SEO** — Flat mode *is* the crawlable site (SSR'd by Next.js); WebGL layers hydrate on top; full schema + per-room URLs; zero SEO penalty for the spectacle.

**27. Personal Branding** — Positioning: "A new-generation entertainer from Sri Lanka — nine crafts, one artist." The orbit/constellation motif becomes his brand system: nine points of light forming an SD monogram, usable across socials, EPK, and stage visuals.

**28. Visual Storytelling** — Spatial narrative: you don't read about his range, you *travel through it*. The dispersing-particle portrait says the thesis in 3 seconds: one man, many forms.

**29. Photography Direction** — Volumetric studio shoots with projected light patterns; 360°/depth captures for the holographic portraits; motion capture of a signature stage move for the particle hero.

**30. Icon Style** — Thin luminous line icons with soft glow; nodes and orbits as the recurring glyph language.

**31. Illustration Style** — Generative art only: particle systems, light trails, constellations — no drawn illustration.

**32. Motion Design** — Physics-based (spring, inertia, magnetic); nothing linear; 60fps non-negotiable; motion carries meaning (approach = interest, dispersion = transition).

**33. Hover Effects** — Magnetic buttons; DOF focus-pulling (hovered item sharp, world blurs); text gets subtle chromatic shift; nodes glow and emit particles.

**34. Micro Interactions** — Cursor trails particles when moving fast; long-press on mobile "charges" and opens items with a burst; form submit launches a comet; audio UI ripples with actual amplitude.

**35. Cursor Effects** — Custom orb cursor with gravity-lens distortion of the starfield beneath it; morphs contextually (▶, ↗, drag-arrows, grab-hand in 3D scenes).

**36. Loading Animation** — Particles stream in from edges and assemble his silhouette, then burst into the hero (2s, doubles as asset preloader with real progress driving particle density).

**37. Transition Effects** — Camera flights between rooms (no page reloads — route changes move the camera); flat mode gets elegant 200ms fades.

**38. Premium Features** — Live availability status; interactive EPK (a mini-version of the site as a shareable link); VR/Vision Pro mode of the gallery; personalized landing pages per producer (name greeted in the starfield).

**39. AI Features** — AI guide voiced by Soorya himself (voice-cloned with consent, showcasing his voice-artist skill *as* the interface); natural-language navigation ("show me his singing"); generative reel assembly; AI-translated site voice-over in 6 languages.

**40. Summary** — The Awwwards contender: WebGL spaces, particle identity, nine-crafts orbit, flat-mode integrity underneath. Best for making an unforgettable first impression on international platforms and winning design-world press that itself becomes PR.

---

# CHOOSING BETWEEN THEM

| # | Concept | Signals | Strongest audience | Build complexity |
|---|---------|---------|--------------------|------------------|
| 01 | Golden Frame | Prestige, awards | Producers, OTT | Medium |
| 02 | White Stage | Precision, pro | Labels, agencies | Low |
| 03 | Now Showing | Screen presence | Directors, casting | Medium-High |
| 04 | Cover Story | Star/style icon | Brands, media | Medium |
| 05 | Immersion | Innovation, buzz | International/OTT, design press | High |

Hybrid recommendation: **03 hero + 01 restraint** (cinematic impact with black-gold luxury) or **05 hero + 02 inner pages** (spectacular entry, professional depth) are the two strongest pairings.

Next step: pick a concept (or hybrid) and I'll build the full homepage as a working HTML prototype.
