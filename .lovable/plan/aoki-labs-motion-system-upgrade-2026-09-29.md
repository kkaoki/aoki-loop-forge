# Aoki Labs Motion System Upgrade

## Shared motion layer
- Add Framer Motion and a small shared motion toolkit: a route-transition wrapper, reusable reveal primitives, a magnetic CTA, and token-aware hover surfaces.
- Wrap every route in an animated mask that fades and rises on navigation while keeping the existing shared Aoki header, metadata, forms, and legal structure unchanged.
- Treat reduced motion as a first-class mode: remove cursor tracking, scroll transforms, springs, pulses, and transition masks when the visitor requests it.

## Homepage system choreography
- Rebuild the opening system visual around four repeated signals—Email, Data, Document, Report—that branch, duplicate, and drift toward the pointer without blocking clicks.
- Tie the visual to page scroll so the branches converge into a stable `INPUT → AOKI SYSTEM → OUTPUT` path, with restrained line traces and explicit system status labels.
- Convert the eight-task pile into a pinned scroll sequence: the cards stack with depth, compress toward a shared axis, and resolve into one running stream as the solution section arrives.

## 30-day handoff timeline
- Build a reusable cinematic timeline for the homepage and `/how-it-works`, with a clear Day 01 → Day 30 progression.
- At the start, Aoki support nodes remain visibly embedded among workflow nodes; across the timeline they detach, pulse, and fade while the core automation path continues running independently.
- Keep the timeline usable on touch screens and small viewports with a vertical fallback and no cursor dependency.

## Premium interaction details
- Apply a subtle magnetic pull to the primary `SHOW US THE LOOP ↗` links and equivalent main problem-start CTA, with keyboard behavior unchanged.
- Add restrained border-glow movement to capability cards and other primary interactive surfaces using dedicated Oxidized Green `#526B58` and Burnt Persimmon `#C65A3A` semantic tokens; keep the existing bone, jade, cobalt, ink, and apricot surfaces intact.
- Use transform/opacity animation paths, `will-change` only on actively animated elements, bounded pointer listeners, and automatic cleanup on unmount.

## Verification
- Confirm every route transitions cleanly without hydration or runtime errors.
- Test pointer response, scroll progression, timeline handoff, CTA magnetism, keyboard focus, reduced-motion behavior, and mobile/desktop layouts.
- Confirm the forms, cookie controls, 404 recovery, route metadata, and existing navigation remain functional.