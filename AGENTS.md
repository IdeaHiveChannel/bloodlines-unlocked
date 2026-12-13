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

## Search and clinical provenance
- Enumerate only rendered pillar guides in discovery files; catalogue conditions must resolve to an existing guide or remain non-linking, because catalogue slugs do not all have pages.
- Keep public clinical guidance in a shared source registry used by visible guide references and structured data, so citations stay consistent.
- Do not assert clinician authorship, review dates, qualifications or medical codes until supplied and verified; practice attribution is not a clinical sign-off.
- Generate AI-readable content from public content modules without runtime timestamps or inferred anatomical mappings, to prevent fabricated freshness and medical classifications.
- Public credential photos/certificates and their descriptions live only in src/lib/credentials.ts (journey + showcase); pages, JSON-LD ImageObjects and sitemap image entries all derive from it, so captions stay consistent.
- The homepage uses a dedicated image-led credential presentation fed by the shared registry; About and Media retain the full gallery so homepage layout changes do not affect their inventories.
- Keep the mobile menu's contact actions outside its independently scrolling link list so expanded groups cannot push booking offscreen.
- Disable homepage copy and portrait scroll transforms below the desktop breakpoint to keep mobile framing stable; use fully labelled anatomy buttons as the touch alternative to diagram hotspots.
- Homepage procedure scenes and both languages share explicit stages from the procedure-stage registry; use one stage index for captions and scene progress to prevent timing drift.
- Measure device shafts, tips, retrieval and embolic trajectories against their SVG vessel paths; unique SVG identifiers and offscreen-paused flow prevent scene interference.
- Drive homepage procedure chapters exclusively from page scroll on every screen size, with no manual stage controls; reduced-motion visitors get an unpinned complete stage list to preserve access without animation.
