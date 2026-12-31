# Color Therapy: After Dark — development handoff

Updated December 15, 2026. This file is the ongoing handoff between development sessions. The application lives on the main branch; preserve existing artwork and saved-progress keys.

## Inventory (source-code audit, not a completed device test)

- 52 registered gallery entries: 22 standalone HTML artworks and 30 built-in vector artworks.
- 25 registered 21+ designs: 11 standalone and 14 vector. Target: 25; registration target reached, mobile validation pending.
- Launch target: 93 entries total (68 general, including 3 free; 25 age-gated). 41 entries still to add.
- Current membership is a local preview; real billing, account authentication, and server-side entitlement enforcement are not implemented.

### Existing 21+ collection
1. Mobile Weed Truck
2. Retro Alien Diner
3. 420 Haunted Cemetery
4. Midnight Munchies
5. Stoner Friends
6. The 420 Animal Club
7. Neon Girls’ Night
8. Groovy Garden Road Trip
9. Midnight Cartoon Hangout
10. Retro 420 Cartoon Lounge
11. Tropical Sunset Retreat
12. Cannabis Secret Garden
13. Magic Mushroom Forest
14. Cosmic Record Shop (397 defined vector paths, 29 palette colors; mobile runtime test pending)

15. Retro Drive-In Movie Theater (328 defined vector paths; mobile runtime test pending)
16. Psychedelic Aquarium (563 defined vector paths; mobile runtime test pending)
17. Desert Music Festival (292 defined vector paths; mobile runtime test pending)
18. Mushroom Village Night Market (476 defined vector paths; mobile runtime test pending)
19. Vintage Pinball Arcade (237 defined vector paths; mobile runtime test pending)
20. Botanical Greenhouse (918 defined vector paths; mobile runtime test pending)
21. Neon Bowling Alley (249 defined vector paths; mobile runtime test pending)
22. Rooftop Observatory (444 defined vector paths; mobile runtime test pending)
23. Surreal Carnival (315 defined vector paths; mobile runtime test pending)
24. Moonlit Train Carriage (211 defined vector paths; mobile runtime test pending)
25. Underwater Submarine Party (432 defined vector paths; mobile runtime test pending)

## Next steps

- Test all 25 420 artworks in the live mobile app; verify actual selectable regions, coloring controls and save/resume.
- Review visual quality with the owner; these new artworks are original programmatically drawn vector illustrations, not the previously approved image-generated art style.
- Expand the 27 registered general pictures toward the 68-picture target, then validate billing and access controls before launch.

Art direction: rich, original, detailed, solid-color illustration with clear separable regions, varied compositions, and a polished hand-drawn look. Avoid repeated lounge scenes. User approval of specific new artwork is not assumed.

## Definition of done per picture
- Save original art and working numbered coloring regions in the repository.
- Register one gallery entry with a working cover and URL.
- Preserve the age-gate and appropriate preview tier.
- Test opening, palette selection, filling, zoom/pan, undo, save/resume, and gallery return on a phone.
- Update this inventory after upload; do not count a concept or a source-only image as a tested coloring page.

## Latest changes
- All eleven remaining 420 designs added; gallery and studio updated to art-library version 35. Source registration confirmed; browser and mobile tests remain outstanding.
- Cosmic Record Shop added to the vector library and placed first in the 420 gallery; source registration verified, device test pending.
- Mobile Weed Truck and Retro Alien Diner files are present in main; mobile runtime and live deployment still need verification.
- Gallery footer now calculates the count directly from registered cards rather than a hard-coded number.
- Do not rebuild the app or replace approved artwork to resume a new conversation.

## Mascot expansion — December 15, 2026

Five new generated flat-color cartoon illustrations have been prepared locally as `mascot-artwork.js`. All five artworks (Nug & Pizza Besties, 420 Smoke Buddies, Munchies Mascot Party, Stoner Girl & Her Bestie and Alien & Bong Besties) successfully transferred into mascot-artwork.js and verified against the original asset file. The gallery and `mascot-studio.html` are already committed; `mascot-artwork.js` is now present at repository root and all five designs meet the gallery registration condition. Current registered count is 57 (30 adult). All five asset uploads are complete; live mobile testing remains pending. New planned total: 98. The user's preferred direction is expressive, simple TV-cartoon characters, not geometric scenery. Runtime/mobile tests and individual visual approval remain outstanding. Two of the new illustrations feature closely related nug/pizza pairings.

## Distinct cartoon expansion
- Vampire Barbershop: approved colored artwork uploaded and registered; 58 total designs, 31 adult designs. Separate black-and-white variation is not registered as a duplicate. Remaining planned distinct designs: skeleton/werewolf carnival, melting rainbow face, three-eyed musician, witch/fairy candy clouds, magical woodland picnic. Mobile tests remain outstanding.

- Skeleton & Werewolf Carnival: approved final line art with original sign, cannabis motifs, bong and double cup retained; region-based flat-color guide uploaded and registered. 59 total, 32 adult designs. Remaining four distinct cartoon concepts: melting rainbow face, three-eyed musician, witch/fairy candy clouds, magical woodland picnic. Mobile runtime validation pending.

- Melting Rainbow Smiley Dreamscape: full-color generated image uploaded and verified; 60 total, 33 adult. Next: cosmic elf guitarist, witch/fairy, woodland picnic, plus separately approved psychedelic woman. Mobile tests pending.

- Moonlit Elf Guitarist: original full-color cartoon uploaded and verified; 61 total, 34 adult. Remaining: witch/fairy, woodland picnic and psychedelic woman. Mobile tests pending.

- Witch & Fairy Cauldron: cropped from the owner's supplied six-panel screenshot, compressed to WebP, uploaded as a separate source script, and registered in the 21+ gallery and mascot studio. 62 total, 35 adult. Remaining: Woodland Friends Picnic and Psychedelic Melting Woman. Mobile runtime validation and live deployment confirmation remain pending.

- Woodland Friends Picnic: cropped from the owner's supplied six-panel screenshot, compressed to WebP, uploaded as a separate source script and verified in the 21+ gallery and mascot studio source. 63 total, 36 adult. Remaining previously approved design: Psychedelic Melting Woman. Live deployment confirmation and mobile coloring validation remain pending.

- Redraw replacements: Witch & Fairy Cauldron (205 traced vector regions, 31 palette colors) and Woodland Friends Picnic (274 traced vector regions, 31 palette colors; no hanging 420 sign, Don Julio bottle, psychedelic sun) now route to the original pink studio.html interface. Both redraw datasets and generated SVG paths verified from GitHub source. Counts unchanged: 63 total, 36 adult. New region identifiers mean old mascot progress does not migrate. Phone interaction and live Pages deployment not yet tested. Remaining: Psychedelic Melting Woman.

- Psychedelic Melting Woman: approved black-and-white 1536×1024 artwork traced into 228 vector regions with 31 assigned palette colors; registered in original pink 21+ studio, SVG generation verified. All three remaining approved designs are now registered. 64 total, 37 adult. Live deployment and mobile coloring interaction still require verification.

- Owner corrected the reclassification request: keep the 11 geometric scenery designs in After Dark and strengthen their 420 themes. Restored original adult metadata and cannabis motifs; appended distinct scene-specific vector details including trippy faces, stash jars, mushrooms, smoke, pizza and alien designs. All 11 source definitions and generated regions validated. 64 total, 37 adult and 27 general. Original region IDs retained but some previously visible areas may be covered by added detail; device validation and owner visual review pending.

- Added six original Christmas pictures to the general premium library and created a Christmas tab: Christmas Fireside (1771 traced regions, 41 colors), Christmas Bakery Wonderland (1551, 42), Christmas Glamour (1759, 42), Christmas Market at Dusk (1805, 42), Cozy Christmas Morning (1780, 42), Enchanted Nutcracker Ballroom (1839, 41). Detailed original-art WebP previews and precomputed vector region data use the existing pink studio. Verified source decoding, SVG generation, gallery registration hooks, and general access metadata; actual selectable region counts, touch interaction, performance and live deployment still require mobile validation. Total 70 pictures: 37 adult, 33 general.

- Added six Melanin Magic original portraits to General Plus: Golden Afro Elegance (1111 traced regions), Luxury Fashion Editorial (1025), 90s Avenue (891), Melanin Pop Art (849), Celestial Goddess (804), Soft Morning Ritual (1053). Original image previews encoded as compressed WebP; automatically traced vector paths use pink studio. Validated source data, SVG rendering markup and gallery/studio registration. Total expected 76, general 39, adult 37. Actual mobile touch behavior, artwork appearance, load performance and deployment still unverified.

- Added four Pretty Little Things original artworks to General Plus / Beauty: Luxury Handbag Boutique (1698 traced regions), Vintage Perfume Collection (1302), Makeup Wonderland (1306), Jewelry Treasure Box (1456). Used the latest four generated full-color references with compressed WebP previews and automated color-quantized vector region tracing. Validated source decoding, region data, SVG output, registration and script syntax. Expected collection: 80 total, 43 general, 37 adult. Mobile touch, appearance, load performance and live deployment remain unverified.

## Category-first gallery redesign — December 29, 2026

- Replaced the scrolling category-chip gallery with a mobile-first visual collection browser. Home now has six featured collection tiles, a resume action, and a short artwork gallery; Categories shows all twelve collections with existing artwork covers, exact runtime picture counts, and the 21+ age-check tile. Category detail screens use full names and retain difficulty filters, search, favorites and existing picture links.
- Kept artwork registration definitions, source script paths, studio URLs, membership preview and saved-progress storage keys unchanged. The navigation label Library became Categories; Artwork opens the full general gallery. The last gallery view is remembered for the current session.
- Updated PWA theme colors and service-worker cache version so returning installations can receive the redesign.
- Verified inline script syntax and compared the gallery registration block against the original byte-for-byte. DOM simulation of the existing vector library with representative metadata fixtures passed category routing, 21+ consent, membership dialog, search, favorites, progress, resume, Daily and Profile. Local Chromium executable was unavailable; subsequently verified the published GitHub Pages build, mobile-sized gallery appearance, all 12 category tiles, 95 registered pictures (57 general, 38 adult), Cozy Girl Era browsing, and the adult confirmation dialog in a live browser. Real-device coloring-studio touch tests remain outstanding. Final polish positions portrait covers higher and provides explicit Start/Unlock/Continue buttons. No new artwork or billing changes.

## New Year's collection — owner-approved seven-artwork batch

- Seven original generated illustrations approved by the owner: Golden Rooftop Countdown, Midnight Masquerade, New Year's Midnight Street Fair, Cozy Countdown Kitchen, Harbor Kiss at Midnight, Retro New Year's Roller Party, First Sunrise, Fresh Start.
- Added a dedicated New Year's collection, featured on Home; the prior Seasonal & Holidays Christmas artwork remains intact. Registered 7 premium general entries in holiday-catalog.js (expected live total 102, 64 general, 38 adult). No age or billing changes; preview membership counts now read from the actual registered gallery.
- Each approved 1122×1402 source appears as a high-quality WebP cover and uses a separate compressed vector region dataset derived from spatially coherent palette segmentation. 42 palette colors and 2,400 defined regions per picture; geometric region coverage 91.5–95.8%. Tiny fragments not suitable for touch remain visible as part of the original cover. Runtime selectable counts may differ from source counts.
- Catalog metadata and covers load independently of artwork geometry; studio.html loads only the selected holiday dataset. Source decode, renderer, path IDs, cover references, source counts, gallery routes, and script syntax verified. Live Pages deployment and actual touch/coloring/resume checks pending at this entry.
- Owner requests two more seven-picture New Year's sets with genuinely different illustration styles, faces, character compositions and themes; then Valentine's Day. Show previews before registering each subsequent batch. No copied characters, brands, celebrity likenesses, or cultural caricatures.

## New Year's extension — two approved previews
- Previous seven-artwork release successfully published with 102 entries. Live gallery and Golden Rooftop Countdown studio validated: 2,351 actual selectable pieces, 42 colors, zoom, hint, color fill, undo, finished-art preview. Remaining individual device tests pending.
- Owner approved only First Day Train Journey and Midnight Radio Countdown from the second preview set, and requested genuinely different graphics instead of repeating the vintage comic character face/style. Registered both as general premium entries; 9 New Year's pictures; expected total 104 (66 general, 38 adult). Both 42 colors, 2,400 defined source regions.
- The next five previews must vary composition, artistic medium, outline treatment, proportions, character faces, and settings. Do not upload other previews until the owner approves them.

## Three further owner-approved New Year's pictures
- Approved 1–3 from the mixed-aesthetic previews: Sunrise Streetcar (modern cel-animation), New Year's Bakery (clay-look animals), Midnight Fashion Walk (luxury editorial). Retain the approved covers; 42 colors each, with 2,400, 2,400 and 2,265 defined source regions respectively. Total expected 107 (69 general, 38 adult); 12 New Year's pictures.
- Owner requested revisions rather than upload for After-Midnight Bowling and New Year's Wish Tree: emphasize actual New Year's countdown elements on both, and crisp clarity for Wish Tree. Show revisions before registering. No other earlier previews are approved.
- Reusable offline region compilation script now in scripts/prepare-holiday-art.py; does not affect site runtime. Uses Pillow, NumPy, SciPy and contourpy. Existing artwork and progress IDs unchanged.

## New Year's set two complete and priorities
- Owner approved revised New Year's Eve Bowling and Midnight Wish Tree (2027 designs). 14 New Year's pages, 109 expected total, 71 general and 38 adult. Both use the same premium general access as the collection. Each has 42 colors and 2400 source regions. Device tests pending.
- Finish the third seven-picture New Year's set, Valentine's Day and outstanding prior category work including 420 representation and horror review before starting any destination artwork. Preview new designs for owner review first.
- Owner defers new destinations until just before app finalization. New York first, then Thailand, Japan, personalized Caribbean island artwork including Jamaica, and England. Standalone destination themes can be independent of New Year's.

## New Year's third set, five approved
- Publish #1 Midnight Photo Booth, #2 The Last Page (retain December 31 raven), #3 The Year Breaks Open, #5 Midnight in Orbit, #6 Twelve Wishes. 19 New Year's pictures, 114 expected overall, 76 general and 38 adult.
- Leave #4 and #7 unpublished pending review. Owner requested the Grinch himself for #4 and a different aesthetic for the disco-ball phoenix in #7. Verify commercial permissions before using any recognizable third-party character. Destination work remains deferred.

## Valentine's Day
- First five shown and approved were #1 The Locket Below, #2 The Heart Heist, #4 Love.exe, #5 The Rose Wrangler, #6 The Matchmaker’s Gambit. Added premium general category on Home and in Collections. Expected 119 overall (81 general, 38 adult).
- #3 Two Tickets to Love and #7 Duet in the Rain appeared later. Keep the preview numbers for review with #8–14 from the original list.
- Added both couples #3 and #7, and #8 Cupid’s Hotline. 8 Valentine pictures, 122 expected total. Exclude #14 Self-Love Sunday. Other original-list designs remain previews.
- Owner approved all five numbered previews #9–13, including the revised Galentine’s Slumber Party (016f22fb). Added all five to general premium. Valentine's Day now has 13 pictures, 127 expected overall (89 general, 38 adult). #14 remains excluded.
- Added five approved styles from the next batch (Cherry Bomb, Love Grows Here, The Last Slice, Moonlit Serenade, Sugar Rush). 18 Valentine pictures, 132 expected overall (94 general, 38 adult).

## Horror
- Five approved premium designs on Home and in Collections. Midnight Manicure is the cover. 137 expected overall (99 general, 38 adult). Preview future batches seven at a time and wait for selection before publishing.
- Horror batch 2 approved in full. Added Dead Air, The Crooked Feast, Under the Bed, The Uninvited Guest, Night Shift, The Mirror Lies, and The Angler. Horror now has 12 pages, 144 expected overall. Keep batch 3 for review.
- Horror batch 3 approved and added in full. 19 Horror pages, 151 expected overall. Batch 4 awaits approval.
- Horror batch 4 fully approved. 26 Horror pages, 158 expected overall. Final batches 5 and 6 await review, numbered 1–14.
- Final Horror batches 5 and 6 approved in full. Added 6 Easy, 6 Medium and 2 Advanced. 40 Horror, 172 expected overall. For future sets mix difficulty by selecting larger touch areas and fewer pieces on easier pages, preserving the original cover and 30+ colors. Keep existing page IDs and saved progress.
- 420 After Dark batches 1 and 2 approved. 14 added (6 Easy, 4 Medium, 4 Advanced), 52 adult and 186 expected overall. Access requires age confirmation and VIP preview. Batches 3–4 await review.
- 420 After Dark batches 3 and 4 approved including the corrected Moonwalk (4ba8f5ec). 66 adult and 200 expected overall. Move on to Bloom & Butterfly for review.

## Artwork review and testing defaults for all future batches

The owner wants these defaults kept across categories and sessions. Follow newer owner instructions when provided. These replace the older seven-picture batch convention.

- Present every picture individually numbered in groups of ten, including revisions. Vary the drawing technique, texture, subjects and composition within each batch. Include some cartoons. Avoid stained glass and repeated artwork. Preserve approved originals.
- Plan four Easy, four Medium and two Advanced per ten. Aim for 200, 470 and 850 pieces respectively. Verify at least 30 usable colors and 100 selectable pieces per page. Track difficulty by category.
- Before review, stage each page away from the live catalog. Check for duplicates, clipped edges, adjacent artwork, missing assets, IDs, region paths, color indices, compressed data decoding and rendering. Exercise wrong-color and duplicate taps, correct coloring, undo, saving, restoring and completion. Check zoom, touch targets, responsiveness and mobile performance where possible. Report untested checks separately. Fix problems and retest.
- Show all previews and check results before publishing. Wait for explicit approval. Keep unapproved artwork out of GitHub and the live app. Preserve existing IDs, progress and access settings. After approval verify the published files and catalog counts and distinguish repository checks from live device tests.
- Include people of varied races, cultures, ages, abilities and backgrounds in everyday roles across collections. For Retro & Hobbies mix 1990s and Y2K nostalgia, elegant adult nightlife, neighborhood life and realistic vintage illustration. The first cartoon-heavy draft was rejected. Keep the replacement drafts in preview until approved.
