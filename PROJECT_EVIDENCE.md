# Project evidence audit

Checked on 2026-09-10. This is an evidence-based selection, not a claim that omitted projects do not exist.

## Display order

1. **UniMates** — public, usable product with an identifiable student use case. https://unimates.sbs/ and https://github.com/erikHtoo/roomieSBS . The repository README confirms the live URL, React/Express/Supabase architecture, profiles, listings, and image uploads. `public/projects/unimates.jpg` is an unmodified screenshot of the live roommate discovery page.
2. **Argus** — newer, substantive desktop software with public implementation, documentation, and tests. https://github.com/erikHtoo/Argus . `public/projects/argus.jpg` is an unmodified capture of the repository's actual Vite browser preview, with the bundled sample day and session details visible. It is not a screenshot of real user tracking or proof of desktop execution. No activity tracking was enabled. The card labels the sample data explicitly.
3. **BraveStep Reddit Pipeline** — backend engineering supported by https://github.com/erikHtoo/BraveStep_Reddit and its README: Reddit-ID upserts, CSV/SQLite/Neon outputs, and a six-hour Actions schedule. The schedule is a configuration claim, not a claim that production runs were tested. No fabricated dashboard screenshot is used.
4. **RoundNote** — https://github.com/erikHtoo/roundnotes contains the review UI, filters, category grouping, and D1-backed API. The previous live link (https://roundnote-game-sense.neat-dell-5284.chatgpt.site/) shows a ChatGPT sign-in gate. The card links to source instead. Removed unsupported AI, Google/Supabase sign-in, and user-scoped API claims; those are not supported by the current checked source.

## Removed from project cards

- **Shelfy**: no public source, working demo, or project evidence was found in the supplied portfolio or public GitHub repository listing. The existing timeline was left unchanged because this edit is scoped to project cards; the award claim there has not been independently verified.
- **Daily Career Agent**: no public source or demo was found for this entry. Argus is presented as its own documented project, not assumed to be a rename.
- **MacProvider**: the public repository is a fork. Comparison with its parent found only a merge and a draft-document removal ahead of upstream, not evidence supporting the card's claimed inference/snapshot implementation. Do not present upstream work as Erik's original implementation. It can be restored with specific contribution links.

## Screenshot policy

Screenshots are stored locally, not hotlinked or generated. Full-size images can be opened from their cards. Captions distinguish the live product from a local preview. Source-only projects have text cards rather than placeholder art. No private account screens, tokens, or activity history are included.

## Verification

- Production Vite build: passed.
- ESLint on `src/components/Portfolio.tsx`: passed.
- `git diff --check`: passed.
- Browser review: desktop and 390px mobile layout checked; no document-level horizontal overflow; both screenshot assets loaded successfully.
- Full `tsc --noEmit`: blocked by existing router scaffolding (`src/router.tsx` imports a missing `routeTree.gen`, and `src/routes/__root.tsx` has an error-component prop type mismatch). Neither file was edited; `src/main.tsx` renders the portfolio directly without this router.
- The environment provides pnpm rather than npm. Dependencies were installed without lifecycle scripts; the installed Tailwind 4 dependency was exposed at the top level to match npm's hoisted resolution. The original package manifests and npm lockfile are unchanged; no pnpm lockfile is shipped.
- Deployment status is not covered by these local verification checks.
