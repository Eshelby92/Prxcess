# Agent Rules

- **Display Order**: Apps must be displayed in progress order (descending, highest completion percentage first).
- **Button & Badge Styling**: Never use translucent tinted boxes with matching foreground and background colours (e.g. light amber text on dark/translucent amber background, or cyan text on tinted cyan background) unless explicitly specified by the user. Always use solid, crisp fills with white text (or clean neutral dark/white surfaces).
- **Division Hero Banner Consistency**: Every division page (`/apps/`, `/publishing/`, and any future division pages) must use identical top spacing (`pt-28 md:pt-32`), identical badge row (`mb-6 h-8 flex items-center justify-end`, pill `py-1.5`), identical banner frame (`py-7 px-6 sm:py-9 sm:px-10 lg:py-0 lg:h-[400px] w-full rounded-[28px] sm:rounded-[32px] mb-12 overflow-hidden` so stacked mobile views never clip), and identical nav bar height (`h-20`).
- **Motion & Performance**: Use lightweight, GPU-friendly CSS animations (`transform`/`opacity` only, respecting `prefers-reduced-motion`). Never attach heavy blur layers or `element.animate({ left, top })` handlers to `pointermove`.
