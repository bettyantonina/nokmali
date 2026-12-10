# Rauhnächte oracle

German page: `/de/rauhnaechte/orakel/`. English page: `/rauhnaechte/oracle/`. Both pages have a persistent DE/EN switch in the upper-right header. English titles, readings and reflection prompts live in `rauhnaechte/oracle/cards.js`; keep them in sync when changing the German text. Both languages share the drawing script, stylesheet and original German card artwork (including lettering). The `/orakel/`, `/rauhnächte/orakel/` and `/rauhnaechte/orakel/` paths forward to it on the same host.

The deck currently contains all 20 finished designs in `orakelkarten/` (excluding the shared cover). Each `fullDesign` image is displayed intact. PNG exports preserve all original artwork pixels and add a small Nokmali website signature in a paper strip below the artwork. Accompanying meanings and intentions are editable drafts. Edit `de/rauhnaechte/orakel/cards.js` to replace them. Set `backImage` to the shared card back path and each card's `image` to its front artwork path. Paths are relative to the oracle page. Portrait images work best; fronts are displayed in full without cropping. Each card has a `title`, `meaning`, and `intention`. The number of choices follows the number of entries automatically.

The interaction follows the Claude v2 design handoff in `orakelUI.zip` (README and HTML/JS prototype; the archive contains no video). It uses a full-viewport stage with Mischen, Wählen, and Lesen phases. Holding the deck starts a gentle drift shuffle with a three-second minimum; release lets the cards slow into loose rows. One tap selects and lifts a card, then it flies to the reading position and turns over. Mobile reading uses one scroll column with a large intact artwork and a “Lesen” cue; desktop uses a card and text panel side by side. Drawing again or “Neu beginnen” clears timers and restores the closed deck. Reduced motion skips drift and places shuffled cards immediately. Space/Enter can shuffle or choose, and arrow keys move between choices. Focus management, status announcements, pointer cancellation, and focus-loss handling are included.

Visitors can download or share a PNG preserving the original artwork resolution, and “Alle Karten ansehen” opens a lazy-loaded gallery whose cards can be read individually. Export is prepared only for a revealed card. No card history or email addresses are stored; retired history data is removed on load.

Publish these files through the existing Nokmali hosting process. The aliases do not configure domains: `nokmali.de` must serve this checkout or preserve the requested path when forwarding to the primary domain.


## Viewing assets

Run `python3 scripts/optimize_orakel_assets.py` from the repository root (requires Pillow and fontTools) after changing card artwork. The deck uses 640px WebP viewing images and 320px gallery thumbnails in `de/rauhnaechte/orakel/art/cards/`. Original PNG paths remain in `originalImage` for full-resolution exports, loaded only when saving or sharing. The cover is preloaded; gallery images are assigned only when the gallery opens. Compact Latin WOFF font subsets are local to the Orakel page; source fonts remain unchanged.

## Journal invitation and newsletter

The shared seasonal journal component appears below the complete revealed reading and actions. Its compact cover and two expandable interior previews come from the repository journal PDF. The original Amazon Attribution parameters are preserved. Dates and a master switch live in `assets/nokmali/experience-config.js`. A reusable MailerLite component is mounted on both oracle and coaching pages but remains hidden until real, tested embeds and privacy URLs are provided. See [setup and handoff](oracle-experience-setup.md) for exact provider steps, analytics, image sources, draft welcome emails and verification limits.

## Coaching connection

The original bowl logo and Nokmali name form one homepage link with a quiet, underlined “Über Nokmali” / “About Nokmali” label beneath the name. German links to `/de/`; English links to `/`. The shared styling retains a compact mobile header and visible keyboard focus.

## Reading discovery and legal links

The revealed reading includes quiet journal/newsletter links immediately below its fixed actions, so desktop visitors do not need to discover a separate outer scroll area. Each link scrolls to and focuses the matching section; reduced motion uses immediate scrolling. Journal links follow the seasonal switch, and the letters link appears only when that language/source newsletter component is configured and enabled (including the local preview). The oracle opening screen places the legal links at the lower right. The single visible Datenschutz/Privacy footer control opens consent choices with a link to the full notice; no separate adjacent settings link is repeated. Coaching homepages group both legal controls at the lower-right footer edge.

Verified in German and English at 320, 375, 390, 430, 768, 1024 and 1440px: no footer/action overlap or horizontal overflow; desktop reading links and existing actions fit within the viewport, with at least 100px of definition area. The local German preview's letters link moves keyboard focus to the actual newsletter and makes its service-permission control reachable. Disabled English signup remains unlinked. No subscriptions were submitted and no JavaScript runtime exceptions occurred.


Newsletter visual refinement: the invitation now opens with the email field and the requested signup CTA, not a technical form-service button. A valid action loads and prefills the native provider form for its spam check and final submission. Short supporting/provider text replaces the repeated consent paragraph and long technical explanation. The revealed footer contains one privacy control at the right edge. Preview-only enablement and the production release gate are unchanged.
