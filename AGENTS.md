# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable animation direction

- Keep the original dark, ivory, and red editorial design integrated across the full page; do not introduce a separate visual panel.
- Use one articulated vector origami bird, not a raster image or a Three.js model.
- The bird must remain large throughout the scroll journey, including transitions; never shrink it into a tiny icon.
- Use smooth scroll-linked travel, restrained perspective, and natural connected wing movement.
- Restore the first poster hero with the bird in front of IDEAS TAKE and behind SHAPE. Allow occasional overlaps with large display headings during flight. Keep body copy and controls clear on desktop and mobile.
- Alternate the copy between sides and glide the large bird through the center at section changes. Keep the path reversible with scrolling.
- Keep sections close together. Spread each turn over a long scroll distance and keep the bird moving between turns.
- Follow a smooth S-shaped path. The bird should face its travel direction, bank into turns and show depth through moving wing folds, rotation and light.
- Preserve rigid paper facets throughout rotations. Hinge the wings around fixed creases and project the same geometry at every angle.
- The designathon is called Creo (CREO in the wordmark). Credit Design Tab as the host in the header and footer.
