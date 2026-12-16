## Project rules

- Homepage copy and card data live in `src/content/site.ts`; sections render from it. Why: content edits never touch layout code.
- One file per homepage section in `src/components/site/sections/`, composed in `src/routes/index.tsx`; shared pieces (Reveal, GlowCard, Counter, Magnetic) in `src/components/site/primitives.tsx`. Why: sections stay independent and easy to reorder.
- Animation variants and easing come from `src/lib/motion.ts` (framer-motion). Why: consistent motion across sections.
- Colors, glows, fonts and keyframes are tokens/utilities in `src/styles.css` (single dark neon theme); components use them, never raw colors. Accent classes come from the static maps in `src/components/site/accent.ts`. Why: Tailwind must see full class names.
- Timed or looping motion must respect `prefers-reduced-motion` and autoplay needs a visible pause control. Why: accessibility.
- The contact form has no backend yet and is labelled as a demo; do not show a success message until it really delivers. Why: no fake sends.
- 3D effects are hand-built with canvas 2D projection and CSS 3D transforms (`NeuralBackground`, `Tilt`, `HoloCore`), not a 3D library. Why: keeps the page light and safe to render on the server.
- Section-to-section jumps go through `SectionTransition` in `effects.tsx`, which handles every in-page `#` link; do not add per-link scroll handlers. Why: one transition, one place for focus and reduced-motion handling.
