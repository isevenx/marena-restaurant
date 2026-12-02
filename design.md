# MARENA design brief

Faithful rebuild of the Replit prototype (artifacts/marena on the `replit-original` GitHub branch). Keep this look; change it only when asked.

- **Vibe:** a coastal dining room at golden hour. Noma's restraint, Ace Hotel's warmth, editorial pacing like Monocle.
- **Typography:** Fraunces (display, optical size 144, light weights, tight tracking, italic accents), DM Sans for body, Spline Sans Mono for small uppercase eyebrows.
- **Color:** light site. Sand background `hsl(36 45% 93%)`, ink teal foreground `hsl(192 45% 13%)`, terracotta primary `hsl(14 72% 52%)`, deep teal secondary `hsl(192 40% 17%)`, sun gold accent `hsl(40 70% 62%)`.
- **Layout:** full-bleed hero with an oversized wordmark at the bottom; 12-column editorial grid below, alternating sand and deep-teal bands; a horizontally scrolling evening timeline on desktop.
- **Motion (GSAP + ScrollTrigger):** hero clip-path reveal and letter rise, line-mask heading reveals, manifesto lit word by word on scroll, image clip reveals with parallax, pinned horizontal evening with a setting sun, press marquee. All motion off under `prefers-reduced-motion`.
- **Imagery:** the six generated photos from the prototype, now in the Fimo media library.
- **Quality bar:** would the Noma or Dishoom web team ship it?
- **Avoid:** generic card grids, blue buttons, centered everything, stock icons as decoration, motion that blocks reading.
