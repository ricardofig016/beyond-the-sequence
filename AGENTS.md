# Agents

## Documentation

- Give each rule or fact one home, in the document that owns the topic. Remove other copies when you update it.
- Keep pages short enough to read. Omit details that don't help with the page's main topic.

## Lord of the Mysteries research

- Use only the maintained English Lord of the Mysteries wiki at https://lordofmysteries.wiki.gg for lore research.
- Do not use other sources unless the user asks for them.
- Use the [wiki.gg API skill](.agents/skills/wiki-gg-api/SKILL.md) by default for wiki research.

## Layout

- Avoid stray `<p>` elements that add nothing to the page.

## UI Direction

The game should have an immersive, illustration-heavy Victorian occult aesthetic inspired by Lord of the Mysteries. Slay the Spire informs composition, tactile card interactions, motion, and effects.

- Favor layered artwork and subtle parallax over dashboard layouts. Keep text, controls and changing values in Svelte and HTML. Use CSS for layout, simple styling and state transitions.
- Prefer optimized artwork and baked textures for intricate static details. Use nine-slice scaling for resizable frames with ornate corners.
- Use GSAP timelines to coordinate effects, stagger deals and reveals, and use FLIP when cards rearrange in hand. Prefer transforms and opacity.
- Give motion weight through easing, anticipation, subtle overshoot and follow-through. Reserve particle bursts, trails, impact flashes and subtle screen shake for significant events. Keep gameplay readable.

### Images

- Never create or search online for SVGs, generated graphics or other images unless the user explicitly asks you to.
- When an image is needed, explain to the user what it should show and how the game will use it. Then ask the user to get it.
- Prefer WebP for raster assets and SVG for vector graphics.
- Use magick to automatically resize and compress supplied assets before integrating them. Size images according to their maximum rendered dimensions, including animated scaling, targeting a device pixel ratio of 2.
- Preserve aspect ratios and intentional focal points.
- Use seamless tiling for repeating textures.
- Preload critical assets, pre-decode images required for imminent animations and lazy-load non-critical content.
- Organize assets by purpose, reuse existing assets, and keep original source files separate from optimized production assets.
- Verify visual fidelity, transparency, compression, loading behavior and rendering performance without requiring user intervention.

### Interaction details

- Keep card hit areas stable. Lift, scale and tilt the inner artwork and text together. Rapid pointer movement should redirect motion from its current position without queuing animations.
- Keep dragged cards anchored to the grab point. Use GSAP quickTo for secondary motion such as tilt. Ease into place on release.
- Anchor popovers to their trigger with transform-origin. Delay the first tooltip briefly, then switch immediately between adjacent items while browsing.
- Give buttons subtle feedback on press. Keep frequent actions fast and interruptible. Respect reduced motion and preserve essential state cues.
- Test by sweeping across the hand, reversing direction and cancelling a drag. Check for flicker, snapping, stale tooltips and input lag.
