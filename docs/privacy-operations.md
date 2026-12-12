# Privacy controls: implemented behaviour and remaining account work

## Website controls implemented

- PostHog and Google Ads bootstrap code is inert until consent. No optional vendor SDK, flag request, cookie-less analytics request or ad tag is loaded before the relevant choice.
- Visitors can reject both, allow both or choose analytics and advertising independently. Neither optional category is preselected. Reject and allow use equal visual styling. Refusal does not restrict cards, readings, downloads, coaching content or booking.
- Necessary consent preference: `nokmali-consent-v1`, localStorage, version/timestamp/two booleans only, 180 days. Expired or malformed choices are discarded. Storage failure leaves optional services off by default and lets an explicit choice work for the current page. Browser GPC and DNT override a saved opt-in.
- One footer “Privacy” / “Datenschutz” control opens the accessible dialog with cookie choices and the full privacy-notice link. A second adjacent legal/settings control is no longer added. The initial oracle's discreet Datenschutz/Privacy action opens the choices and links to the notice. Escape closes without saving. Withdrawing clears accessible legacy first-party tracking storage, preserves reflection entries and reloads to unload previous SDKs. Other open tabs refresh their choice on storage changes. Consent is origin-specific; a choice on a different domain is not assumed to transfer.
- PostHog after consent: `persistence:'memory'`, `person_profiles:'never'`, autocapture/session replay/performance/pageleave/feature-flag requests disabled, IP capture disabled in client configuration. `before_send` rechecks consent, sends `$ip:null` and `$geoip_disable:true`, removes unknown properties, raw query strings, hashes, input values and initial/referrer URL properties; only controlled event properties and bounded campaign labels remain. HTTP connections still expose a transport IP to the provider. Account IP handling and server retention need verification separately; this is not a claim that the provider never receives an IP.
- Google Ads after advertising consent only. `ad_personalization` and `analytics_storage` denied; Google signals and ad-personalisation signals disabled. On initial rejection, neither consent-mode pings nor tags are loaded. On withdrawal after a previous opt-in, an already loaded Google SDK is given a denied update before the page reloads; this cannot recall requests already sent. Google third-party cookies/server records cannot be deleted from this site's JavaScript; withdrawal stops new loading and clears accessible first-party tracking storage.
- Site fonts are hosted locally under `fonts/hanken/` with their SIL Open Font License. No initial Google Fonts connection. Existing typography and weight mapping retained.
- Existing Cal.com EU booking scripts load on the first booking click, independently of optional tracking consent. If loading fails, use the normal external booking URL. Arbitrary incoming URL parameters are no longer forwarded to Cal.com. Existing booking callbacks and redirects are retained; their analytic events require analytics consent.
- The newsletter initially displays a **local email field** and the supplied signup CTA. No provider connects merely to display the field. A valid signup action loads the supplied MailerLite HTML and Google reCAPTCHA, copies the email into the native form and replaces the local field with the provider's prefilled form. It does not automatically submit the provider form. The short provider/spam-protection note remains beside the signup; full privacy information and tracking choices are reached through the single footer control. There is no separate “Formulardienste erlauben” gate or repeated consent paragraph.
- The native action, hidden fields, CAPTCHA, loading UI and callback are retained. The field requires email only. Failed script loads restore the local field and retry button. Cancel aborts pending local loading or unloads the embed, without pretending to unsubscribe an existing subscription. Accepted provider submission asks for inbox confirmation and clears the local copy of the address; it never claims confirmed subscription. No confirmed-subscription event or fabricated confirmation route exists. Local fields are not written to analytics or browser storage.
- Public privacy drafts now describe these actual controls. Both keep `noindex` and clear remaining-review wording. Newsletter remains disabled pending real provider/email verification. No campaign or automation was scheduled or sent.

## What the website cannot configure

JavaScript in this public GitHub Pages repository cannot log in to provider accounts, set server-side deletion periods, change mailbox retention or edit MailerLite campaign defaults. Public form IDs and the public PostHog ingest key do not grant those administrator permissions. No private credentials have been requested or embedded. Setting a number in public configuration would not implement deletion in those systems.

A PostHog integration was found but is not installed/connected as of this work. It was suggested so account configuration can be inspected with verified access. No MailerLite integration was returned by the available plugin search. Do not claim account settings were changed without an authenticated tool result or verified owner action. Some integration permissions may still not expose retention settings; check actual capabilities after connection.

## Exact remaining owner/account steps

### MailerLite (no newsletters should be sent yet)

1. Open **Account settings → Default settings** and disable **Track opens**, if available. Confirm that it is also off in each future campaign before sending. This website cannot set that toggle.
2. Review click tracking separately: disabling opens does **not** disable clicks. The current [MailerLite guidance](https://www.mailerlite.com/help/how-to-enable-and-disable-tracking) says clicks remain tracked. Check the actual account capabilities or ask MailerLite support about disabling individual click tracking. If the selected service keeps it, describe it accurately and obtain the appropriate consent before sending; do not promise “no click tracking” on the basis of an open-tracking toggle.
3. Keep the German oracle form’s **Double opt-in** toggle on. The owner screenshot showed it enabled. Verify sender and reply-to as `hello.nokmali@gmail.com`. Configure the provider's post-confirmation screen with the January launch text, if the account allows editing; never copy that into submission-success text. Current default confirmation content was locked in the owner's UI.
4. Review the MailerLite DPA, provider entity/region and retention/deletion controls. Apply the owner-supplied newsletter policy recorded below and verify provider-side deletion, consent-evidence and suppression behaviour. Do not delete suppression information without considering re-import prevention. Record the actual chosen settings/process; no deletion automation has been installed by this task.
5. On a preview with this form enabled, manually complete the CAPTCHA using a test address you control, submit once, check the inbox and confirm. Verify the correct subscriber group in MailerLite and the configured reply-to. Test unsubscribe using a provider-generated test message with its genuine unsubscribe link, not an invented URL. Do not send a broadcast or activate a welcome automation as part of this test. A mocked callback is not a delivery/confirmation/unsubscribe test.
6. Provide the remaining three source/language form embeds when ready. Each source without its own configuration remains hidden; the configured German oracle can open independently once verified.

### PostHog

1. Install/connect the suggested PostHog integration, or open the project settings directly. Confirm the current EU project and applicable DPA/region.
2. Under **Settings → Project → General**, check that **IP data capture** discards IP data. Review server-side transformations/GeoIP too. Browser filtering is already active; it does not set the account's data-retention controls. [Provider data-collection guidance](https://posthog.com/docs/privacy/data-collection).
3. Set a documented, purpose-appropriate event retention period if the plan exposes it, or establish a real deletion/review process supported by the account. Verify what the account actually applies. Session replay is disabled in this site's client code, but this does not retroactively delete old recordings; review/delete older data through the account only with proper scope.

### Other service records

- Check Google Ads account retention and audience settings. No personalised advertising is enabled by the new site code. Previously collected data and account audiences need separate review.
- Check Cal.com and connected calendars/video services, their DPAs, account region and deletion settings for past appointments.
- Decide an enquiry-record deletion practice for the Gmail business inbox. Retention for client contracts, invoices and any sensitive coaching records must reflect the actual business obligations; a website notice is not a substitute for that policy.
- GitHub Pages controls its own host/security logs. Do not invent a log-deletion period or claim that a public repo can configure it.

## Release gate and verification

Do not remove the privacy draft notice or enable newsletter signup merely because the UI tests pass. Finish the real provider settings and email-flow checks above, record the results and update the public retention/recipient details to match. Keep the code in the review branch until these release requirements are resolved. Main/deployment is not automatically authorised by this implementation.

Regression test: `python3 scripts/check_privacy_controls.py --base-url http://127.0.0.1:8765 --cdp-url http://127.0.0.1:9338` (requires the existing development dependency `websocket-client`, a local preview server and Chromium remote debugging). It blocks optional vendor requests while checking whether requests would occur. It does not submit email, create appointments, change provider accounts or send newsletters. It covers both languages at seven widths, separate category choices, rejection, withdrawal, expiry, GPC, blocked-default public routes and absence of runtime exceptions.


## Owner-confirmed MailerLite checks

Helene reports the following completed checks in the guided setup:

- Disabled **Track opens** in MailerLite's default settings. This is owner-reported; The supplied campaign-details screenshot also shows **Track opens**, **UTM tags** and **Track links** off for that test campaign; this does not establish click-tracking defaults for every future campaign.
- Enabled a custom reply-to of **hello.nokmali@gmail.com** and saved it. Helene sent a reply to the received test campaign and confirmed that it arrived.
- Submitted the German oracle form using its MailerLite **Share URL**, received the confirmation email, clicked the confirmation link and verified that the test subscriber is **Active** in the German oracle group. This verifies the provider-hosted signup/confirmation flow, not the embedded website flow.

- Sent a one-recipient campaign to the test group. Helene clicked its real unsubscribe link, observed zero active subscribers in that group, and confirmed the recipient appears under **All subscribers → Unsubscribed**. The unsubscribe check passed.

Do not repeat these completed steps. No test subscriber address is recorded here. The provider-hosted signup, confirmation, reply and recipient unsubscribe checks are complete, based on the owner's reports and screenshots. Website embed/CAPTCHA testing still needs to be completed on a permitted preview or deployed site. Provider retention/contract settings remain unverified. Signup remains disabled in website configuration; no broadcast or welcome automation was sent by this agent.


## Hosted CAPTCHA diagnostic (owner-approved test publication)

Only `/newsletter-test/index.html` and `/newsletter-test/form.html` were published from an isolated checkout of main in commits e1d58da and f8664f1. Existing production pages were unchanged. The page is unlinked and noindex; provider services load on opening the test form. No submission was made by the agent.

Actual live browser checks found the CAPTCHA rejected `iframe.srcdoc` on nokmali.com as well as local previews. Serving the same native form in a same-origin `iframe.src` document at `/newsletter-test/form.html` displayed the normal checkbox without the invalid-domain error. At the diagnostic stage the review-branch component still used srcdoc; the correction is now implemented below. Mocked success tests did not detect this provider restriction. Do not claim the embedded production flow is verified until this correction and the owner's actual inbox-confirmation test are complete.

Live diagnostic URL: https://nokmali.com/newsletter-test/?v=f8664f1 . Awaiting owner submission/confirmation result. Main now includes these isolated test commits; preserve them or remove deliberately when preparing the full release rather than force-pushing the older review history over main.


## Owner-supplied newsletter retention policy

- Review unconfirmed registrations manually every month. For registrations still unconfirmed after 30 days, review the filtered list carefully and use MailerLite’s Forget action. Do not select active subscribers or unsubscribe/suppression records in that cleanup. No automatic task or deletion has been configured. A monthly check means removal at the next review after day 30, not guaranteed deletion on day 30.
- Confirmed subscriptions: until unsubscribe.
- Consent records: while subscribed, then only as needed to demonstrate compliance; periodically review continued need.
- Unsubscribed addresses: retain minimum suppression information as needed to prevent unwanted resubscription/mail. Do not include these records in the unconfirmed-registration Forget cleanup.

These are the owner’s chosen business criteria, not statutory deadlines or verified provider retention/backup settings. MailerLite contract and provider-side deletion details remain to be checked.

The owner reports completing signup and inbox confirmation on the hosted test page and seeing the address in Subscribers. Active status was not explicitly reconfirmed in the latest reply. Earlier reply and unsubscribe tests remain complete. The final component’s real-document CAPTCHA correction is recorded below.

Latest account screenshots show Campaigns defaults for Track opens, E-commerce link tracking and Google Analytics tracking unchecked. This does not establish Built-in emails or Automations settings, nor all individual link-tracking defaults.


## Confirmed account updates and final component correction

Owner reports: MailerLite built-in and automation open tracking disabled and saved; PostHog event retention changed to 3 months; PostHog DPA status Signed. Screenshot shows Discard client IP data enabled. Session replay was switched off. Console-log capture remains configured on but disabled by the UI because session replay is off; do not describe the saved log toggle as off or ask the owner to re-enable replay. Provider transformations may use IP before discard. These are owner reports/screenshots, not administrator API verification.

The newsletter now navigates the iframe to the reviewed same-origin form document instead of srcdoc. The form file supplies its own viewport, error detection, local fonts and layout overrides. Email prefill still uses DOM values only, after load; native submission, CAPTCHA and double opt-in are preserved. No newsletter send or automation was scheduled.

MailerLite public DPA and Terms reviewed 11 December 2026: DPA effective with Terms acceptance (introduction and 16.7); Terms identify MailerLite Limited, Ireland for EEA account country/free plans or billing address. Section 9 addresses deletion after termination, with legal/backup exceptions; it does not establish automatic unconfirmed-subscriber cleanup. Sources: https://www.mailerlite.com/legal/data-processing-agreement and https://www.mailerlite.com/legal/terms-of-service . No separate acceptance button is indicated by these published terms.


## Release preparation — 12 December 2026

Owner confirms Google Calendar and Google Meet are the connected booking providers. Agreed booking policy: monthly manual review, delete appointments more than three months after their date; invoice/ongoing-client records handled separately. No scheduled cleanup was configured. Google Ads screenshots show default consent not automatically granted for website and imported/uploaded data; owner was guided to enter a primary privacy contact, but final saving was not explicitly reported. Ads remain paused. No account-specific Google retention period or signed Google contract was verified. Public notices describe provider-controlled retention and link to Google's published retention rules without inventing a setting.

Cal.com public DPA v2.3 / effective 1 November 2026 reviewed: applicable DPA incorporated into governing service agreement, connected calendar/video services excluded from its processor scope. No separate signed Cal.com agreement or account-acceptance audit was asserted. Public notice names actual connected providers and describes transfer safeguards by published agreements, without claiming EU-only processing.

Newsletter enabled in review configuration for German oracle only; missing language/source forms remain hidden. Public privacy text updated with chosen business practices and verified settings; draft wording removed. This is release preparation, not a declaration that all statutory business/client-record obligations have been audited. No full release deployed. Before sending each letter, owner must keep individual click/UTM tracking off; open tracking defaults were confirmed off for campaigns, automations and built-in emails.
