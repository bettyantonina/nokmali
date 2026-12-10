# Nokmali oracle experience — setup and handoff

The oracle remains a free, independent drawing experience. Existing artwork, translations, meanings, reflection questions, shuffle/reveal animations and gallery remain unchanged. No account, daily draw limit or last-card storage was introduced.

## Files

- `de/rauhnaechte/orakel/index.html`, `rauhnaechte/oracle/index.html`: language-correct branding links; separate download/share controls; shared follow-up components and return invitation.
- `de/rauhnaechte/orakel/orakel.js`: intact-image export with a small signature strip **below** the original artwork; native image/link sharing, clipboard and manual-copy fallbacks; drawing/download/share events.
- `de/rauhnaechte/orakel/orakel.css`: compact brand subtitle and coordinated action sizing.
- `index.html`, `de/index.html`: quiet illustrated oracle invitation after the existing homepage content; permanent footer link; shared newsletter mount.
- `assets/nokmali/experience-config.js`: public configuration, season dates, original Amazon Attribution URL and disabled newsletter/deck settings.
- `assets/nokmali/experience.js`, `experience.css`: reusable journal and newsletter components, shared typography, delegated link analytics.
- `assets/journal/`: authentic cover and interior JPEGs rendered from repository PDF `20261029_Rauhnächte · Mein Journalatelier.pdf`, pages 1, 16 and 18. No synthetic product imagery. Verify these against the current published edition before replacing the source PDF; these previews are from the repository edition.

## Seasonal journal

The campaign is enabled from **1 November 2026 through 6 January 2027**, Amsterdam time. Set `journal.enabled = false` to remove both the journal presentation and header purchase link. Adjust `starts` and `ends` for a later campaign or replace the images, copy and URL together. End dates are exclusive. Bump asset query versions after changes.

The original Amazon URL is preserved, including `maas`, `ref_` and `tag`. No UTM parameters are appended to Amazon. Cover and two interior pages open at larger resolution in a new tab; interior previews are behind an accessible native disclosure below the purchase link. On mobile the cover and copy stack; desktop uses a compact side-by-side arrangement.

## The 2027 letters

Identity: **Die Kunst, das Leben tiefer zu erleben** / **The Art of Living a Little Deeper**.

Underlying philosophy: **Weniger Selbstoptimierung. Mehr Selbstentdeckung.** / **Less self-improvement. More self-discovery.** This guides the tone; it is not an extra promotional headline. The bilingual invitation in the shared component uses the supplied copy, all three paragraphs, personal launch line and understated professional signature. It makes no promise of weekly delivery, a curriculum or a recurring format.

The letters may combine creative experiments, artistic exploration, playful coaching tools, questions, personal reflections, invitations to slow down, and perspectives on habits, nourishment and holistic well-being. They are personal companionship through 2027, not a coaching programme. The signup does not list or promote separate Nokmali offerings. No stock imagery or invented handwritten signature is used.

`newsletter.launch.enabled`, `until` and bilingual `invitation` in `experience-config.js` control the launch announcement. It is shown through 31 January 2027 (Amsterdam time) and disappears automatically from 1 February. Set `enabled:false` earlier or edit the copy/date as appropriate. The year-long invitation remains. MailerLite's external post-confirmation message must be updated separately in the provider account; this site cannot silently change account settings.

`newsletter.labels` contains the exact bilingual email placeholders and CTA labels. Set the same CTA in the MailerLite editor before exporting. A text-only span with `data-nokmali-submit-label` can optionally wrap the button label in the embed so the shared configuration updates it without replacing the button's loading/spinner children. Native form fields and double opt-in functionality remain the provider's responsibility. The email placeholder is adapted when the full HTML embed loads.

Subscriptions may open **before January**; the launch-copy flag does not gate subscriptions. Only missing provider configuration/testing keeps signup disabled. The German oracle MailerLite embed is installed, and both privacy routes are connected. The other three embeds, provider verification, live confirmation test and final privacy/consent review remain outstanding. Keep signup disabled until these checks are complete; individual configured sources can then be activated without waiting for all four forms. Do not schedule or send any newsletters or welcome automation as part of activation.

## MailerLite: remaining steps for Helene

The actual German oracle HTML embed is installed at `assets/nokmali/forms/de-oracle.html`. Public account/form identifiers come from the supplied embed. German and English privacy drafts exist and are connected. Signup is **disabled and hidden** on all four pages pending the remaining checks below. No dummy signup form, local email storage or custom subscriber database is deployed.

1. In one MailerLite account, verify the Nokmali sending domain and the existing Nokmali email address you actually use. Verify that address before setting it as sender/reply-to; no address has been guessed here.
2. Create four source/language groups: `Nokmali DE Oracle`, `Nokmali EN Oracle`, `Nokmali DE Coaching`, `Nokmali EN Coaching`. Create four **embedded forms**, each assigned to its matching group. Subscribers remain in one account and may belong to more than one group.
3. Require only email. Give the field an explicit visible/accessibility label. German placeholder: **Deine E-Mail-Adresse**; button: **Ich möchte dabei sein**. English placeholder: **Your email address**; button: **I'd love to join**. Do not duplicate the title/body copy inside the embed: the shared component already supplies the requested bilingual newsletter copy.
4. Add the newsletter consent text and the verified language-appropriate privacy-policy URL in MailerLite. Explain the topics, occasional Nokmali product/coaching updates, MailerLite processing and ability to unsubscribe. Do not preselect any consent checkbox. Ensure the real privacy page covers this processing before launch. The component also requires a public privacy URL before rendering.
5. Enable **double opt-in** on each form. Edit the confirmation email in the appropriate language and configure the provider's submission-success message to say **check your inbox and confirm your email address**. On MailerLite's **post-confirmation success screen** (after the inbox confirmation link), set DE: **Schön, dass du dabei bist. Dein erster persönlicher Brief kommt im Januar 2027.** / EN: **I'm glad you're joining me. Your first personal letter will arrive in January 2027.** Use this wording only after actual double opt-in confirmation; do not put it in the submit-success state. Update the provider's post-confirmation copy after January 2027. No website page or URL visit is treated as proof of confirmation. Do not describe submission as a confirmed subscription. Keep native loading, validation and error states enabled. Use Nokmali colours `#E7ECE9`, `#203744`, `#3E6258`, `#F7F6F0`; transparent form/container backgrounds, no heavy panels, imagery or popup forms. Minimum 44px inputs/buttons.
6. Copy each form's **complete HTML embed**, including its provider scripts and native success/error sections, into four local files such as `assets/nokmali/forms/de-oracle.html`, `en-oracle.html`, `de-coaching.html`, `en-coaching.html`. Install exactly the provider code; do not reconstruct an action endpoint or strip hidden fields. These files will be public: include only public embed code, never API keys. Only the email embed form should appear inside each file.
7. In `experience-config.js`, set the four `newsletter.forms` paths and both `newsletter.privacyURL` values. Set `newsletter.submittedSelector` to the **verified submission-success element selector** from those embeds (use the same class in all four). The component observes this only after a valid submit and records it once. It must not be a generic visible container. This event describes accepted signup submission, not double opt-in confirmation.
8. The provider HTML runs in a locally loaded iframe to keep the parent page's analytics away from email inputs. The frame expands to the form height. Preserve MailerLite's native submission and confirmation handling. Test its scripts, CAPTCHA if configured, content-security settings, errors, keyboard behaviour and confirmation flow inside this frame before enabling it. Full HTML embed scripts must work standalone; a JavaScript-only placeholder embed is not sufficient. The component handles embed-fetch failure; provider-internal errors remain MailerLite's responsibility.
9. Temporarily enable `newsletter.enabled` on a local/staging preview. For **each** form, test valid submission, invalid email, provider error and a new test address's actual confirmation email. Confirm no subscription is described as active before the inbox confirmation; check the correct group/language, unsubscribe and reply-to. Check accessibility and narrow screens. Mock browser tests in this change do not establish that the real provider works.
10. Only after these checks, set `newsletter.enabled = true`, bump asset versions and publish through the normal hosting process. Keep it false until then. No welcome automation has been activated or sent.

MailerLite documentation: [embedded forms](https://www.mailerlite.com/help/how-to-create-an-embedded-form), [installing a form](https://www.mailerlite.com/help/how-to-add-a-form-to-your-website), [double opt-in](https://www.mailerlite.com/help/how-to-use-double-opt-in-when-collecting-subscribers).

## Welcome email concept — draft only

Send only to confirmed subscribers, after Helene approves the content and provider configuration. Use the verified Nokmali reply-to address. Do not promise personal replies or coaching.

**DE subject: Was bewegt dich gerade?**

Schön, dass du hier bist.

Vielleicht gibt es etwas, worüber du gerade nachdenkst, eine Frage, die dich begleitet, oder etwas, das du gerne einmal anders betrachten würdest.

Wenn du magst, antworte einfach auf meine E-Mail. Vielleicht entsteht daraus einer meiner nächsten Impulse.

Hier ist Platz für kleine Experimente, Kunst, neue Perspektiven und die Neugier auf das eigene Leben. Weniger Selbstoptimierung. Mehr Selbstentdeckung.

Dein erster persönlicher Brief kommt im Januar 2027. [Nur für bestätigte Anmeldungen vor dem Start; danach aktualisieren.]

Herzlich, Helene

**EN subject: What are you curious about right now?**

I'm glad you're here.

Perhaps there's something on your mind, a question that keeps returning, or something you'd like to look at differently.

If you like, simply reply to this email. Your curiosity might inspire one of my next letters.

There's room here for little experiments, art, fresh perspectives and curiosity about everyday life. Less self-improvement. More self-discovery.

Your first personal letter will arrive in January 2027. [For confirmed signups before launch only; update after launch.]

Warmly, Helene

Include MailerLite's normal unsubscribe and sender-information footer. Keep this as a draft; approve the content and configure the confirmed-subscriber trigger before activation.

## Analytics and attribution

Reuse the existing PostHog project; no second analytics SDK or new account. Existing journal QR tracking remains untouched. `nokmaliTrack` sends only controlled language/surface, card title and sharing method/source; never email values, reflections or form contents. New events honour PostHog opt-out and browser Do Not Track. Existing sitewide analytics policies/configuration remain as before.

| Event | Meaning |
| --- | --- |
| `oracle_visit` | Oracle UI initialized once per page load |
| `card_drawn` | A card was revealed, including gallery readings |
| `card_downloaded` | Image download requested, not proof it reached a device |
| `card_shared` | Native sharing resolved or clipboard copy succeeded; cancelled shares and manual fallback display do not count |
| `amazon_journal_click` | Outbound click only, **not an Amazon sale** |
| `about_nokmali_clicked` | Oracle branding/footer homepage link clicked |
| `oracle_link_clicked` | Coaching invitation/footer oracle link clicked |
| `newsletter_signup_submitted` | Verified provider submission-success element appeared after a valid form submit; unavailable until a real embed is installed and configured |

No `newsletter_subscription_confirmed` is emitted: confirmation occurs through MailerLite's double opt-in, which has not been integrated back into website analytics. Use MailerLite's confirmed subscriber reports. A future verified provider callback/webhook would require separate configuration; visiting a URL is not sufficient proof of subscription.

Incoming UTM query strings are left intact for the existing PostHog pageview/campaign attribution. No new custom campaign storage, subscriber identifier or UTM rewriting was added. Existing journal QR logic still supplies its edition-specific UTMs. Share links use the clean, language-correct canonical oracle URL; paid campaign identifiers are not copied into organic sharing links. Compare Instagram campaigns using their incoming landing-page UTMs in PostHog and Amazon results using Amazon Attribution reports separately.

Physical-card interest uses a bilingual, optional mailto invitation below the reading. The visitor opens a draft addressed to Helene and sends it themselves; there is no automatic submission, payment, release-date promise or newsletter subscription. Configure physicalDeck.enabled and physicalDeck.interestEmail in experience-config.js. A physical_deck_interest event measures the link click only, with analytics consent; it does not prove that an email was sent. Replies and interest records are handled in the contact mailbox. A future mailing-list form must use separate consent from the newsletter.

## Verification and limits

Local browser validation uses Brave/Chromium with external analytics and booking calls blocked. Both oracle languages and both coaching homepages are checked at 320, 375, 390, 430, 768, 1024 and 1440px. Checks cover header overlap, document/reading overflow, language routes, drawing/reset, intact card artwork, purchase-link parameters, preview disclosure and CTA reachability. Sharing tests stub native sharing/clipboard to exercise image sharing, link sharing, cancellation, rejection and manual-copy fallback without sending anything.

The component can be tested using an in-memory provider fixture for missing configuration, loading failure, accepted-submission state and absence of email data in analytics. This is not a live MailerLite delivery test. Native share sheets, downloaded-file handling and Instagram's iOS/Android in-app browsers require physical-device checks before a campaign. The fallback always offers a clean selectable link if clipboard access is blocked; download guidance explains long-press/open-in-browser handling. No automatic welcome emails, actual email sends, subscriber changes or sales attribution claims are made by this implementation.

Validation completed locally on 10 December 2026: 28 language/page/viewport combinations passed with no JavaScript runtime exceptions. All 20 gallery cards in both languages passed. Supplemental tests passed for export dimensions, native image/link sharing stubs, cancellation, rejected native sharing, clipboard success/manual fallback, single download event, mocked newsletter accepted/error/missing-configuration states and seasonal expiry. Normal-motion keyboard drawing, reveal focus, gallery Escape handling, homepage FAQ toggles and existing booking-link presence also passed. Reduced-motion drawing was exercised across all seven oracle widths. `git diff --check` passed. Live booking submission, real MailerLite delivery, native device share sheets and Instagram device testing were not performed.

2027 invitation update, checked 10 December 2026: the configured newsletter was exercised with an in-memory provider fixture on both homepages and both oracle pages at all seven requested widths (28 combinations). Exact headlines, placeholders, CTA labels, launch text, signature layout, document/frame overflow and inbox-confirmation instructions passed. Accepted-submission events fired once and contained no test email address. January visibility, February expiry and disabling the launch announcement independently of the signup form passed. Final 375px/1440px screenshots were checked after transparent form-background and fixed-navigation spacing adjustments. No JavaScript runtime exceptions occurred. The mock fixture is not installed in production; real MailerLite activation and post-confirmation copy are still pending the required public configuration.


Helene supplied **hello.nokmali@gmail.com** as the intended newsletter reply-to address. It is recorded in public configuration with `replyToVerified:false`; this does not change any MailerLite account setting. Verify the address in MailerLite and configure it as reply-to before activation. The German oracle embed and both privacy routes have now been supplied/implemented; the other source embeds and real provider verification remain outstanding.


## German oracle form received

Helene supplied the full MailerLite HTML embed for **Nokmali 2027 - Deutsch - Orakel**, account `2861117`, form `206488780329190970`, container `mlb2-49785599`. It is installed at `assets/nokmali/forms/de-oracle.html` and mapped only to `de-oracle`. The other three form slots remain empty; this form is not repurposed for another source or language. The supplied screenshot shows double opt-in enabled; it does not verify end-to-end email delivery or reply-to handling.

The provider form action, hidden fields, CAPTCHA site key/scripts, loading button, provider SDK and success callback are preserved. Local changes: German accessible required-email field/placeholder, German loading announcement, and replacing the default **You have successfully joined our subscriber list** with **Bitte bestätige deine E-Mail-Adresse. Schau bitte in dein Postfach und klicke auf den Bestätigungslink in meiner E-Mail. Erst danach ist deine Anmeldung vollständig.** This prevents treating form submission as completed double opt-in. The verified DOM success selector is `.ml-form-successBody.row-success`.

The shared signup now also explicitly says that the visitor is requesting Helene's personal letters via MailerLite, with an unsubscribe notice and configured privacy link. There is no separate interest/signup consent or preselected checkbox. The supplied embed itself contains no privacy URL. `newsletter.enabled` remains false. Both privacy URLs are now connected to draft pages. The outstanding work for this first form is finalising privacy/consent and retention settings, then a live CAPTCHA/submission/inbox confirmation check. No real address was submitted and no email was sent during local validation. Confirmation-email content is still the provider default because the account UI did not allow editing it.

The optional provider form-view counter request now catches network rejection so ad blockers do not generate an unhandled promise exception. The subscription endpoint and provider success callback are unchanged. Layout, supplied callback handling, inbox-confirmation language and one-time submission tracking were checked at 320, 375, 390, 430, 768, 1024 and 1440px with MailerLite/Google network requests blocked. This validates local integration, not real provider delivery or CAPTCHA acceptance.


Privacy-page update: German `/de/datenschutz/` and English `/privacy/` now exist and are wired into the newsletter configuration and site footers. They remain marked drafts while account retention and existing tracking-consent arrangements are confirmed; the user has supplied the legal business name and address. The user supplied “Nokmali” as the business name. See [privacy review](privacy-review.md) for verified services and the precise remaining items. Signup remains disabled; a privacy URL alone does not enable it.

Helene has confirmed **Nokmali** as the legal business name registered with KVK and supplied **Keurenplein 41, Box G1119, 1069CD Amsterdam, Netherlands**. These details are now on both privacy pages. Identity/address clarification is resolved; privacy drafts still need retention and consent/provider settings finalised. No independent KVK lookup was performed.

Current privacy implementation: optional trackers are gated, first-party browser retention is explicit, site/form fonts are local and booking/signup providers load only on request. Real MailerLite confirmation/unsubscribe and server-account retention remain unverified. See [privacy operations](privacy-operations.md) for exact checks and the reproducible consent test. No newsletters were sent.
