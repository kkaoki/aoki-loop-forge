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
- Centralize site motion in shared Motion components so route transitions, reduced-motion behavior, and transformation narratives remain consistent.
