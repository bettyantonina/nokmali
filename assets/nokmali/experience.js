(() => {
  'use strict';
  const config = window.nokmaliExperience || {};
  const en = document.documentElement.lang === 'en';
  const events = new Set(['oracle_visit','card_drawn','card_downloaded','card_shared','amazon_journal_click','newsletter_signup_submitted','about_nokmali_clicked','oracle_link_clicked','physical_deck_interest']);
  window.nokmaliTrack = (event, properties = {}) => {
    if (!events.has(event) || !window.nokmaliConsent?.allows('analytics')) return;
    const client = window.posthog;
    if (!client || client.has_opted_out_capturing?.() === true) return;
    // Only controlled properties; never pass form fields, clipboard contents or reflections.
    const safe = { language: en ? 'en' : 'de', surface: document.querySelector('.stage') ? 'oracle' : 'coaching' };
    for (const key of ['card','method','source']) {
      if (typeof properties[key] === 'string') safe[key] = properties[key].slice(0,100);
    }
    client.capture(event, safe);
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-nokmali-event]');
    if (link) window.nokmaliTrack(link.dataset.nokmaliEvent);
  });
  function invitation(kind, available) {
    document.querySelectorAll(`[data-oracle-invitation="${kind}"]`).forEach(link => link.hidden=!available);
    document.querySelectorAll('.reading-invitations').forEach(nav => nav.hidden=!nav.querySelector('a:not([hidden])'));
  }
  document.addEventListener('click', event => {
    const link=event.target.closest('[data-oracle-invitation]');
    if (!link || link.hidden) return;
    const target=document.querySelector(link.getAttribute('href'));
    if (!target || target.hidden) return;
    event.preventDefault();
    target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    target.focus({preventScroll:true});
  });
  const season = config.journal;
  const seasonal = !!(season?.enabled && Date.now() >= Date.parse(season.starts) && Date.now() < Date.parse(season.ends));
  document.querySelectorAll('#toJournal').forEach(link => {
    link.hidden = !seasonal;
    if (seasonal) { link.href = season.amazonURL; link.dataset.nokmaliEvent = 'amazon_journal_click'; }
  });
  class Journal extends HTMLElement {
    connectedCallback() {
      invitation('journal',seasonal);
      if (!seasonal) { this.hidden = true; return; }
      this.innerHTML = `<section class="nk-journal" aria-label="${en ? 'The Rauhnächte journal' : 'Das Rauhnächte-Journal'}">
        <a class="nk-cover" href="${season.cover}" target="_blank" rel="noopener" aria-label="${en ? 'Enlarge journal cover (new tab)' : 'Journalcover vergrößern (neuer Tab)'}"><img src="${season.cover}" width="160" height="226" loading="lazy" alt="Die zwölf Nächte · Nokmali"></a>
        <div class="nk-journal-copy"><h2>${en ? 'Your card is just the beginning.' : 'Deine Karte ist erst der Anfang.'}</h2>
        <p>${en ? 'Give yourself twelve nights of creativity, reflection and connection with yourself.' : 'Schenke dir zwölf Nächte voller Kreativität, Reflexion und Begegnungen mit dir selbst.'}</p>
        <h3>Die Zwölf Nächte</h3><p>${en ? 'A creative journal for your personal journey through the Rauhnächte. In German.' : 'Ein kreatives Journal für deine persönliche Reise durch die Rauhnächte.'}</p>
        <p class="nk-small">${en ? 'The journey begins on 25 December.' : 'Die Reise beginnt am 25. Dezember.'}</p>
        <a class="nk-link" data-nokmali-event="amazon_journal_click" href="${season.amazonURL}" target="_blank" rel="noopener noreferrer">${en ? 'Discover the journal' : 'Entdecke das Journal'} <span aria-hidden="true">↗</span></a></div>
        <details class="nk-previews"><summary>${en ? 'A look inside' : 'Ein Blick ins Journal'}</summary><div>${season.previews.map((src,i) => `<a href="${src}" target="_blank" rel="noopener" aria-label="${en ? 'Enlarge interior page' : 'Innenseite vergrößern'} ${i+1} (${en ? 'new tab' : 'neuer Tab'})"><img src="${src}" loading="lazy" width="130" height="184" alt="${en ? 'Journal interior' : 'Journal-Innenseite'} · ${i ? (en ? 'Letter to myself' : 'Brief an mich selbst') : (en ? 'Three colours, one moment' : 'Drei Farben, ein Moment')}"></a>`).join('')}</div></details>
      </section>`;
    }
  }
  customElements.define('nokmali-journal', Journal);
  class Newsletter extends HTMLElement {
    async connectedCallback() {
      const settings = config.newsletter;
      const source = this.getAttribute('source');
      const lang = en ? 'en' : 'de';
      const embed = settings?.forms?.[`${lang}-${source}`];
      if (source==='oracle') invitation('newsletter',false);
      if (!settings?.enabled || !embed || !settings.privacyURL?.[lang]) { this.hidden = true; return; }
      // Only a reviewed, locally installed provider embed; retain its native submission flow.
      const url = new URL(embed, location.href);
      if (url.origin !== location.origin) { this.hidden = true; return; }
      this.hidden=false;
      if (source==='oracle') {
        if (!this.id) this.id='oracle-newsletter';
        if (!this.hasAttribute('tabindex')) this.tabIndex=-1;
        invitation('newsletter',true);
      }
      const launch = settings.launch;
      const launchVisible = launch?.enabled && Date.now() < Date.parse(launch.until);
      this.innerHTML = `<section class="nk-newsletter"><p class="nk-letter-eyebrow">${en ? 'Letters from Nokmali · 2027' : 'Briefe von Nokmali · 2027'}</p>
        <h2>${en ? 'A little creative companionship for 2027. Free, and just for you.' : 'Lass dich 2027 kostenlos kreativ begleiten.'}</h2>
        <p class="nk-newsletter-lead">${en ? 'For a life with a little more calm, depth, curiosity and creativity.' : 'Für ein Leben mit etwas mehr Ruhe, Tiefe, Neugier und Kreativität.'}</p>
        <div class="nk-letter-body"><p>${en ? 'Personal letters with playful experiments, art, reflections and questions that bring you a little closer to yourself and to life.' : 'Persönliche Briefe mit spielerischen Experimenten, Kunst, Gedanken und Fragen, die dich dir selbst und dem Leben ein bisschen näherbringen.'}</p></div>
        <p class="nk-signature"><em>${en ? 'From Helene · Certified Coach, Yoga Teacher &amp; Artist' : 'Von Helene · Zertifizierte Coachin, Yogalehrerin &amp; Künstlerin'}</em></p>
        <div class="nk-form" aria-busy="false"></div><p class="nk-form-status" id="nk-signup-status-${lang}-${source}" role="status"></p>
        <p class="nk-small nk-newsletter-meta"><span class="nk-newsletter-launch" hidden></span>${en ? 'By email · Unsubscribe anytime' : 'Per E-Mail · Jederzeit abbestellbar'}</p>
        <p class="nk-service-note" id="nk-signup-info-${lang}-${source}">${en ? 'Signup via MailerLite · Spam protection by Google reCAPTCHA.' : 'Anmeldung über MailerLite · Spamschutz mit Google reCAPTCHA.'}</p></section>`;
      if (launchVisible && launch.invitation?.[lang]) {
        const announcement = this.querySelector('.nk-newsletter-launch');
        announcement.hidden = false;
        announcement.textContent = launch.invitation[lang] + ' · ';
      }
      const mount = this.querySelector('.nk-form');
      const status = this.querySelector('.nk-form-status');
      // The email field is local. Provider services load only on a valid signup action.
      const form=document.createElement('form');form.className='nk-signup-form';
      const email=document.createElement('input');
      email.type='email';email.name='newsletter-email';email.required=true;email.autocomplete='email';
      email.placeholder=settings.labels?.[lang]?.email || (en ? 'Your email address' : 'Deine E-Mail-Adresse');
      email.setAttribute('aria-label',email.placeholder);
      email.setAttribute('aria-describedby',`nk-signup-info-${lang}-${source} nk-signup-status-${lang}-${source}`);
      const load=document.createElement('button');load.type='submit';load.className='nk-newsletter-load';
      load.textContent=settings.labels?.[lang]?.submit || (en ? "I'd love to join" : 'Ich möchte dabei sein');
      form.append(email,load);mount.append(form);
      const closeForm=document.createElement('button');closeForm.type='button';closeForm.className='nk-form-close';closeForm.hidden=true;
      closeForm.textContent=en ? 'Cancel' : 'Abbrechen';mount.append(closeForm);
      let opening=false,version=0,request;
      closeForm.addEventListener('click',()=>{
        version++;request?.abort();opening=false;
        mount.querySelector('iframe')?.remove();
        this._resizeObserver?.disconnect();this._submissionObserver?.disconnect();
        mount.setAttribute('aria-busy','false');form.hidden=false;load.disabled=false;closeForm.hidden=true;
        status.textContent='';email.focus();
      });
      form.addEventListener('submit',async event=>{
        event.preventDefault();
        if (opening || !form.reportValidity()) return;
        opening=true;const current=++version;request=new AbortController();
        load.disabled=true;closeForm.hidden=false;mount.setAttribute('aria-busy','true');
        status.textContent=en ? 'Preparing the signup and spam check…' : 'Anmeldung und Spamschutz werden vorbereitet…';
        try {
        const response=await fetch(url,{cache:'no-cache',signal:request.signal});
        if (!response.ok) throw new Error('Embed unavailable');
        const html=await response.text();
        if (current!==version || !this.isConnected) return;
        const frame = document.createElement('iframe');
        frame.title = en ? 'Letters from Helene · signup' : 'Briefe von Helene · Anmeldung';
        frame.hidden=true;
        // Isolation keeps emails away from the parent site's analytics/autocapture.
        frame.setAttribute('sandbox','allow-scripts allow-forms allow-popups allow-same-origin');
        frame.srcdoc = `<!doctype html><html lang="${lang}"><head><meta name="viewport" content="width=device-width, initial-scale=1"><script>window.addEventListener('error',function(event){var src=event.target&&event.target.src;if(src&&(src.indexOf('groot.mailerlite.com')!==-1||src.indexOf('google.com/recaptcha')!==-1))document.documentElement.dataset.nkProviderError='true';},true);</script><link rel="stylesheet" href="/assets/nokmali/local-fonts.css?v=1"><style>body{margin:0;background:transparent;color:#203744;font-family:Avenir,system-ui,sans-serif}input,button{font:inherit;min-height:44px}input{max-width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #bbc9c2;border-radius:0;background:transparent;color:inherit;padding:10px 0}button{cursor:pointer;border:1px solid #3e6258;border-radius:24px;padding:10px 18px;background:#3e6258;color:#f7f6f0}:focus-visible{outline:2px solid #3e6258;outline-offset:3px}a{color:#3e6258}.ml-form-embedContainer .ml-form-embedWrapper.embedForm{max-width:100%!important;width:100%!important;background:transparent!important}.ml-form-embedContainer .ml-form-embedBody,.ml-form-embedContainer .ml-form-successBody{padding:0!important}.ml-form-embedContainer .ml-form-embedSubmit button{min-height:44px}</style></head><body>${html}</body></html>`;
        frame.addEventListener('load', () => {
          if (current!==version || !this.isConnected) {frame.remove();return;}
          opening=false;
          mount.setAttribute('aria-busy','false');
          status.textContent = '';
          const doc = frame.contentDocument;
          if (!doc) return;
          if (doc.documentElement.dataset.nkProviderError === 'true') {
            frame.remove();form.hidden=false;load.disabled=false;closeForm.hidden=true;
            status.textContent=en ? 'The signup service or spam check could not load. Check your connection or browser settings and try again.' : 'Der Anmeldedienst oder Spamschutz konnte nicht geladen werden. Prüfe deine Verbindung oder Browsereinstellungen und versuche es erneut.';
            return;
          }
          const labels = settings.labels?.[lang];
          frame.hidden=false;form.hidden=true;
          const providerEmail=doc.querySelector('input[type="email"]');
          if (providerEmail) {providerEmail.value=email.value;providerEmail.dispatchEvent(new frame.contentWindow.Event('input',{bubbles:true}));}
          // Field copy is safe to adapt; MailerLite retains its own validation and submission.
          doc.querySelectorAll('input[type="email"]').forEach(input => {
            if (labels?.email) input.placeholder = labels.email;
          });
          // Optional explicit text-only marker in the provider embed: never replace button
          // children wholesale, since provider loading/spinner markup must keep working.
          doc.querySelectorAll('[data-nokmali-submit-label]').forEach(label => {
            if (labels?.submit) label.textContent = labels.submit;
          });
          const resize = () => { frame.style.height = `${Math.max(120,doc.body.scrollHeight)}px`; };
          const resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(doc.body); resize();
          this._resizeObserver = resizeObserver;
          let accepted = false, attempted = false;
          doc.addEventListener('submit', event => {
            if (event.target instanceof frame.contentWindow.HTMLFormElement && event.target.checkValidity()) attempted = true;
          }, true);
          const observe = () => {
            if (accepted || !attempted || !settings.submittedSelector) return;
            const success = doc.querySelector(settings.submittedSelector);
            if (success && success.getClientRects().length && getComputedStyle(success).visibility !== 'hidden') {
              accepted = true;
              email.value='';
              status.textContent = en ? 'Please check your inbox and confirm your email address.' : 'Bitte schau in dein Postfach und bestätige deine E-Mail-Adresse.';
              window.nokmaliTrack('newsletter_signup_submitted',{source});
            }
          };
          const observer = new MutationObserver(observe);
          observer.observe(doc.body,{subtree:true,attributes:true,childList:true});
          this._submissionObserver = observer; observe();
        });
        mount.append(frame);
        } catch (error) {
          if (current!==version || error.name==='AbortError') return;
          opening=false;mount.setAttribute('aria-busy','false');load.disabled=false;form.hidden=false;closeForm.hidden=true;
          status.textContent=en ? 'The signup form could not load. Please try again.' : 'Die Anmeldung konnte nicht geladen werden. Bitte versuche es erneut.';
        }
      });
    }
    disconnectedCallback() {
      if (this.getAttribute('source')==='oracle') invitation('newsletter',false);
      this._resizeObserver?.disconnect();
      this._submissionObserver?.disconnect();
    }
  }
  customElements.define('nokmali-newsletter',Newsletter);
  class CardInterest extends HTMLElement {
    connectedCallback() {
      const deck=config.physicalDeck;
      if (!deck?.enabled || !deck.interestEmail) {this.hidden=true;return;}
      this.innerHTML=`<section class="nk-card-interest"><p>${en ? 'Would you like to hold these cards in your hands?' : 'Diese Karten auch zum Anfassen?'}</p><a class="nk-link" data-nokmali-event="physical_deck_interest">${en ? 'I’m interested in the physical cards' : 'Ich interessiere mich für die gedruckten Karten'}</a><p class="nk-small">${en ? 'Opens an email to Helene. No preorder and no newsletter signup.' : 'Öffnet eine E-Mail an Helene. Keine Vorbestellung und keine Newsletter-Anmeldung.'}</p></section>`;
      const subject=en ? 'Interest in the Nokmali physical cards' : 'Interesse an den gedruckten Nokmali-Karten';
      const body=en ? 'Hello Helene,\n\nI’m interested in the physical Nokmali cards. Please let me know when they become available.\n\nWarm wishes' : 'Hallo Helene,\n\nich interessiere mich für die gedruckten Nokmali-Karten. Bitte gib mir Bescheid, wenn sie erhältlich sind.\n\nHerzliche Grüße';
      this.querySelector('a').href='mailto:'+deck.interestEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    }
  }
  customElements.define('nokmali-card-interest',CardInterest);

  let oracleVisitRecorded=false;
  const visit=()=>{if (!oracleVisitRecorded && document.querySelector('.stage') && window.nokmaliConsent?.allows('analytics') && window.posthog) { oracleVisitRecorded=true;window.nokmaliTrack('oracle_visit'); }};
  document.addEventListener('nokmali:tracking-ready',visit); visit();
})();
