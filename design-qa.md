# Design QA — UNFOLD

final result: passed

## Evidence
- Source: /Users/priyanshuprasadsahu/.codex/generated_images/01a28334-35a6-7eb1-b8c7-cb80b8c61b9d/exec-e97fa732-ae61-4752-8e4a-1d1335d233dc.png
- Initial implementation: qa/desktop.png
- Final implementation: qa/desktop-final.png
- Mobile: qa/mobile.png
- Desktop viewport/source/implementation: 1487 × 1058 CSS/image pixels; same dimensions, no density normalization necessary.
- Mobile viewport: 390 × 844; document width verified 390, no horizontal overflow.
- State: home, entry animation complete, modal closed.
- Source and final implementation emitted together in the same comparison tool input. Full-size text, navigation and CTA were readable, so no additional focused crop was necessary.

## Comparison history
1. Initial comparison found P2 hero height 28px too tall, with CTA and manifesto typography undersized.
2. Reduced hero to 51.3vw and enlarged CTA and manifesto. Final capture confirms section boundary aligns with source and primary action has adequate prominence.
3. Mobile inspection caught adjacent words joining across hidden line breaks. Added explicit whitespace and verified resulting accessible text.

## Required fidelity surfaces
- Typography: Anton closely preserves the condensed display hierarchy; DM Sans provides readable controls and copy. Minor glyph/proportion differences from generated source are P3.
- Spacing: overlapping title/crane/foreground heading, lower-left CTA, right-aligned navigation and section transition preserve selected composition. Responsive layout reflows without clipping controls.
- Colors: near-black, warm ivory and crimson preserved. Light paper grain is stronger than reference and dark grain subtler; P3 refinement only.
- Images: generated transparent red crane maintains subject, facets, texture and diagonal silhouette; paper asset supplies real texture. No handcrafted illustration substitutes.
- Copy: selected hero wording preserved. Supporting content is newly authored; date and venue explicitly unconfirmed. Form consistently states demo status.

## Functional verification
- Production build passed.
- Desktop REGISTER opens native modal.
- Name, email and interest filled; form reaches explicit demo completion; return closes modal.
- FAQ navigation reaches #faq; question opens and exposes answer.
- Mobile menu opens; Schedule navigation reaches #schedule and closes menu.
- Browser console checked: no errors or warnings observed.
- Reduced-motion CSS disables animation and displays all revealed content; preference emulation not performed.
- Native dialog provides keyboard focus containment; exhaustive accessibility audit not performed.

## Follow-up polish
- P3: exact grain intensity and font geometry differ slightly from generated concept.
- Registration backend, official event specifics and publication are outside this local prototype.

## Scroll motion revision — December 17
User explicitly requested vectors, GSAP, direct scroll linkage, and downward following instead of flight. This overrides the original raster artwork and pinned fly-away concept.
- New source: selected option C plus these explicit motion/artwork changes.
- Evidence: qa/vector-final.png (1487×1058 desktop), qa/vector-follow-mobile.png (390×844). Source and desktop revision viewed together. Full-view UI remains legible; focused crops not needed.
- Vector artwork preserves the red folded-bird silhouette; simplified facets are intentional per the request for vectors. Hero now fills viewport to support the motion.
- GSAP ScrollTrigger drives explicit SVG hinge transforms and downward movement; scrolling backward restores poses. No fly-away or hide tween remains.
- Fixed issues: independent entrance/scroll opacity conflict; SVG hinge transform offsets; transformed panels causing overflow; repeated refresh adding translation; mobile right-edge clipping.
- Post-fix mobile crane bounds: x255–373, y468–578 at schedule; 390px document width. Crane visible after reload and navigation. Home link returns to scroll zero.
- Existing typography/palette/content preserved. Grain is intentionally absent from the vector facets; P3 possible polish.
- Desktop and mobile navigation and reverse-scroll states checked; browser console contains no errors.
- Reduced motion follows a static path; operating-system preference toggle not browser-tested.
- Build rerun after final change.
final result: passed

## Multi-position journey revision
- User requested varied scroll positions and poses instead of a small side companion.
- Replaced independent position tweens with a single section-relative scroll director: twelve waypoints, smooth curved crossings, scale changes, tilt, articulated folds, and reversible facing direction.
- Evidence: qa/journey-intro.png, qa/journey-schedule.png, qa/journey-closing.png (690×737); qa/journey-mobile.png (390×844). Visually inspected initial, crossing, folded edge-on, left-facing and closing states.
- Intentional differences from selected static concept: illustration moves across multiple sections and changes size/pose; starting typography, palette, content and vector artwork retained.
- Positions computed from layout offsets, avoiding transformed heading bounds. One director owns transforms to prevent conflicts.
- Text/content layers raised above moving artwork after mobile inspection. Illustration has pointer-events:none.
- Mobile document width 390px, no horizontal page overflow. Intermediate reveal transforms intentionally clip at section boundaries.
- Back-to-top returns to initial pose. Console errors: none observed. Production build passed.
- P3: the bird briefly becomes narrow while turning edge-on; it remains part of the continuous reversible sequence.
final result: passed

## Three.js cinematic scene revision
- User supplied Pinterest 918523286542496050 and explicitly requested a real Three.js object plus removal of text/object overlap.
- Inspected the 11.458-second clip via Video Understanding at 1fps across all 12 samples. Source /tmp/unfold-motion-reference.mp4. Relevant language: geometric environments, perspective shifts, orbiting composition and paper transformations. No audio track in retrieved media.
- Replaced SVG animation with Three.js BufferGeometry paper panels, volumetric body/neck, two articulated wing pivots, directional lights, environment lighting, paper bump texture, perspective camera, receiving ground shadows and architectural/orbit scenery.
- Intentional layout change: isolated fixed scene occupies 46% desktop width. Content is in the remaining column. Mobile has a dedicated panel above the reading area. This supersedes the overlapping hero in option C.
- Evidence: qa/three-hero.png, qa/three-schedule.png (1440×900); qa/three-mobile.png (390×844). Both model poses inspected. Website remains in red/ivory/near-black with Anton/DM Sans and unchanged substantive copy.
- Desktop measured scene right 662.398px and content left 662.398px. Canvas clipped to scene boundary. Mobile scene bottom and hero top both 316.758px; document width 390px. No object/text overlap.
- Fixed overly close camera/cropped wings and replaced removed PCFSoftShadowMap with PCFShadowMap. Existing logged warnings predate that correction; no browser errors observed.
- Tested desktop registration modal, mobile menu navigation, FAQ expansion, home return and responsive canvas resize. Model renders distinct front and reverse orientations with moving shadows.
- Build passed. WebGL fallback uses existing raster asset if renderer creation fails. Actual context-loss recovery and OS reduced-motion toggling not manually exercised.
- P3: art remains a stylized folded-paper model, not a photorealistic animal; richer environmental transitions remain optional polish.
final result: passed

## Restore unified composition
- User rejected split-screen art/content layout. Restored full-width option-C typography and editorial sections; removed fixed desktop sidebar, mobile panel, geometry backdrop and solid canvas background.
- Three.js now renders transparently inside hero composition and reserved section whitespace. Introduction art is in its existing left column; schedule artwork occupies header whitespace. No canvas floats over body copy.
- Evidence: qa/integrated-hero.png and qa/integrated-intro.png (1440×900), qa/integrated-mobile.png (390×844).
- Hero keeps deliberate display-lettering layering from option C; supporting copy and CTA remain clear. Mobile image sits between headline lines without covering text.
- Mobile document width 390, no horizontal overflow. Three canvases render successfully. Off-screen canvases skip render work. Browser console errors: none. Production build passed.
- Fonts, color palette, grain and copy restored/preserved. Three-dimensional paper model remains an intentional substitute for the original raster reference per prior user request.
final result: passed
