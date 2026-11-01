<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use separate TanStack routes with shared editorial shell components for Aoki Labs pages, so metadata and navigation remain consistent.
- Reuse `SystemNotFound` for both the `/404` route and the root router fallback so direct and unknown missing paths share one branded recovery experience.
- Keep missing-page telemetry local and viewport-paused, disable glitch and magnetic motion for reduced-motion users, and use router navigation for recovery so the error experience stays accessible and lightweight.
- Keep the cookie consent bar the only fixed bottom control, positioned clear of the viewport edge, so transient controls never obscure page content.
- Keep the Loop Breaker as an isolated frontend simulation with Framer Motion and reduced-motion support, so brand animation cannot imply real data processing.
- Keep the hero System Matrix as a viewport-paused, reduced-motion-aware frontend demo; never represent its synthetic stream as connected infrastructure.

- Share the `AccessTrace` component between the homepage control section and /security, so both pages describe the same four-node data path without duplicated markup.
- Share core capability definitions between the homepage and services page so service positioning stays consistent without duplicated copy.
