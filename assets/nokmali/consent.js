(() => {
  'use strict';
  if (window.nokmaliConsent) return;
  const key = 'nokmali-consent-v1';
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  const de = document.documentElement.lang === 'de';
  const protectedSignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const privacy = de ? '/de/datenschutz/' : '/privacy/';
  let choice = null, returnFocus = null, bookingReady = false, bookingPromise;
  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (value?.version === 1 && typeof value.analytics === 'boolean' && typeof value.marketing === 'boolean' && Number.isFinite(value.at) && value.at <= Date.now() && Date.now() - value.at < maxAge) return value;
      localStorage.removeItem(key);
    } catch { /* No persistent storage: choices still work for this page. */ }
    return null;
  }
  choice = read();
  function allows(category) { return !protectedSignal && choice?.[category] === true && Date.now()-choice.at<maxAge; }
  function cleanup() {
    // Remove legacy first-party tracking storage without touching reflection entries.
    try {
      Object.keys(localStorage).filter(k => /^(ph_|__ph_|_gcl|_ga)/.test(k)).forEach(k => localStorage.removeItem(k));
      Object.keys(sessionStorage).filter(k => /^(ph_|__ph_|_gcl|_ga)/.test(k)).forEach(k => sessionStorage.removeItem(k));
    } catch {}
    document.cookie.split(';').forEach(part => {
      const name = part.split('=')[0].trim();
      if (!/^(ph_|__ph_|_gcl|_ga|_gid|_gat)/.test(name)) return;
      const domains = ['', location.hostname, '.' + location.hostname, '.nokmali.com'];
      const parts = location.pathname.split('/').filter(Boolean);
      const paths = ['/'];
      for (let i=1;i<=parts.length;i++) paths.push('/'+parts.slice(0,i).join('/'),'/'+parts.slice(0,i).join('/')+'/');
      domains.forEach(domain => paths.forEach(path => { document.cookie = `${name}=; Max-Age=0; Path=${path}; SameSite=Lax${domain ? '; Domain='+domain : ''}`; }));
    });
  }
  function activate(category) {
    if (!allows(category)) return;
    document.querySelectorAll(`script[type="text/plain"][data-nk-consent="${category}"]`).forEach(source => {
      if (source.dataset.activated) return;
      source.dataset.activated = 'true';
      const script = document.createElement('script');
      if (source.hasAttribute('src')) { script.src = source.getAttribute('src'); script.async = false;script.addEventListener('load',()=>document.dispatchEvent(new Event('nokmali:tracking-ready')),{once:true}); }
      else script.textContent = source.textContent;
      source.after(script);
    });
  }
  function save(analytics,marketing) {
    const hadVendor = !!document.querySelector('script[data-nk-consent][data-activated]');
    const revoked = (allows('analytics') && !analytics) || (allows('marketing') && !marketing);
    choice = {version:1,at:Date.now(),analytics:!protectedSignal && !!analytics,marketing:!protectedSignal && !!marketing};
    try { localStorage.setItem(key,JSON.stringify(choice)); } catch {}
    if (!allows('analytics')) window.posthog?.opt_out_capturing?.();
    if (!allows('marketing') && window.gtag) window.gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
    if (!allows('analytics') || !allows('marketing')) cleanup();
    banner.hidden = true;
    if (dialog.open) dialog.close();
    document.dispatchEvent(new CustomEvent('nokmali:consent-change',{detail:{analytics:allows('analytics'),marketing:allows('marketing')}}));
    // Reload after withdrawal unloads previously allowed SDKs and their timers.
    if (revoked && hadVendor) { location.reload(); return; }
    activate('analytics'); activate('marketing');
    document.dispatchEvent(new Event('nokmali:tracking-ready'));
    returnFocus?.focus?.();
  }
  function open() {
    returnFocus = document.activeElement;
    dialog.querySelector('[name=analytics]').checked = allows('analytics');
    dialog.querySelector('[name=marketing]').checked = allows('marketing');
    banner.hidden=true;
    dialog.showModal();
  }
  const banner = document.createElement('aside');
  banner.className = 'nk-consent-banner'; banner.hidden = true;
  banner.setAttribute('aria-label',de ? 'Datenschutzeinstellungen' : 'Privacy choices');
  banner.innerHTML = `<p>${de ? 'Du entscheidest: Dürfen wir optionale Nutzungsanalyse (PostHog) und Werbemessung (Google Ads) laden? Das Orakel funktioniert auch ohne.' : 'Your choice: may we load optional usage analytics (PostHog) and advertising measurement (Google Ads)? The oracle works without them.'} <a href="${privacy}">${de ? 'Datenschutz' : 'Privacy'}</a></p><div class="nk-consent-buttons"><button type="button" data-action="reject">${de ? 'Optionale ablehnen' : 'Reject optional'}</button><button type="button" data-action="accept">${de ? 'Alle erlauben' : 'Allow all'}</button><button type="button" data-action="manage">${de ? 'Auswählen' : 'Choose settings'}</button></div>`;
  const dialog = document.createElement('dialog');
  dialog.className = 'nk-consent-dialog'; dialog.setAttribute('aria-labelledby','nk-consent-title');
  dialog.innerHTML = `<h2 id="nk-consent-title">${de ? 'Deine Datenschutzeinstellungen' : 'Your privacy choices'}</h2><p>${de ? 'Optionale Dienste bleiben ohne deine Einwilligung ausgeschaltet. Deine Auswahl wird für 180 Tage in diesem Browser gespeichert. Du kannst sie jederzeit hier ändern.' : 'Optional services stay off without your consent. Your choice is saved in this browser for 180 days. You can change it here at any time.'}</p><label><input type="checkbox" checked disabled><span>${de ? 'Notwendige Funktionen' : 'Necessary functions'}<small>${de ? 'Seiten, lokale Schriftarten und das Speichern dieser Auswahl. Immer aktiv.' : 'Pages, local fonts and saving this choice. Always active.'}</small></span></label><label><input name="analytics" type="checkbox"><span>${de ? 'Nutzungsanalyse · PostHog EU' : 'Usage analytics · PostHog EU'}<small>${de ? 'Seitenaufrufe und ausgewählte Aktionen. Keine Sitzungsaufzeichnung oder automatische Formularerfassung. Die Analysekennung bleibt nur im Arbeitsspeicher dieser Seite.' : 'Pageviews and selected actions. No session recording or automatic form capture. The analytics identifier stays in this page’s memory only.'}</small></span></label><label><input name="marketing" type="checkbox"><span>${de ? 'Werbemessung · Google Ads' : 'Advertising measurement · Google Ads'}<small>${de ? 'Misst Werbung und Kampagnen. Dabei können Google-Kennungen und Cookies eingesetzt werden. Google kann Daten außerhalb der EU verarbeiten.' : 'Measures advertising and campaigns. Google identifiers and cookies may be used. Google may process data outside the EU.'}</small></span></label><p class="nk-consent-signal" hidden>${de ? 'Dein Browser sendet ein Datenschutzsignal (DNT/GPC). Optionale Messdienste bleiben deshalb ausgeschaltet.' : 'Your browser sends a privacy signal (DNT/GPC), so optional measurement remains off.'}</p><p><a href="${privacy}">${de ? 'Datenschutzhinweise und Anbieter' : 'Privacy notice and providers'}</a></p><div class="nk-consent-buttons"><button type="button" data-action="reject">${de ? 'Optionale ablehnen' : 'Reject optional'}</button><button type="button" data-action="save">${de ? 'Auswahl speichern' : 'Save choices'}</button></div><button class="nk-consent-close" type="button" data-action="close">${de ? 'Schließen' : 'Close'}</button>`;
  window.nokmaliConsent = {
    allows, open, reject:()=>save(false,false),
    // Strip raw query strings, hashes and arbitrary properties from outgoing events.
    filterEvent(event) {
      if (!allows('analytics') || !event) return null;
      const keep = new Set(['distinct_id','$device_id','$session_id','$lib','$lib_version','$insert_id','$time','language','surface','card','method','source','cal_link','cal_namespace','cta_text','journal_source','journal_medium','journal_campaign','journal_edition','journal_qr_kind','journal_qr_content','journal_qr_number']);
      const props = event.properties || {}, clean = {};
      for (const [k,v] of Object.entries(props)) if (keep.has(k) && ['string','number','boolean'].includes(typeof v)) clean[k] = typeof v === 'string' ? v.slice(0,200) : v;
      clean.$current_url = location.origin + location.pathname;
      clean.$pathname = location.pathname;
      clean.$ip = null;
      clean.$geoip_disable = true;
      for (const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
        const v = new URL(location.href).searchParams.get(k);
        if (v && /^[a-zA-Z0-9._ -]{1,100}$/.test(v)) clean[k]=v;
      }
      event.properties = clean; return event;
    }
  };
  document.body.append(banner,dialog);
  dialog.addEventListener('close',()=>{if (!choice && !protectedSignal) banner.hidden=false;returnFocus?.focus?.();});
  if (protectedSignal) {
    dialog.querySelector('.nk-consent-signal').hidden=false;
    dialog.querySelectorAll('input[name]').forEach(input=>input.disabled=true);
  }
  document.addEventListener('click',event=>{
    const preferences = event.target.closest('[data-nk-privacy-settings]');
    if (preferences) { event.preventDefault(); open(); return; }
    const action = event.target.closest('[data-action]');
    if (!action || !(banner.contains(action) || dialog.contains(action))) return;
    if (action.dataset.action==='reject') save(false,false);
    if (action.dataset.action==='accept') save(true,true);
    if (action.dataset.action==='manage') open();
    if (action.dataset.action==='save') save(dialog.querySelector('[name=analytics]').checked,dialog.querySelector('[name=marketing]').checked);
    if (action.dataset.action==='close') dialog.close();
  });
  // Every public page gets a permanent route back to the same choices.
  const footer = document.querySelector('.oracle-footer') || document.querySelector('footer') || document.body.appendChild(Object.assign(document.createElement('footer'),{className:'nk-legal-footnote'}));
  const preferences = document.createElement('button'); preferences.type='button'; preferences.className='nk-privacy-preferences'; preferences.dataset.nkPrivacySettings=''; preferences.textContent=de ? 'Datenschutzeinstellungen' : 'Privacy settings';
  const legal=document.querySelector('.footer-legal');
  const target=legal || document.querySelector('.foot-bottom') || footer;
  if (legal) target.prepend(preferences); else target.append(preferences);
  const startFooter=document.querySelector('.oracle-start-footer');
  if (startFooter) startFooter.prepend(preferences.cloneNode(true));
  if (!allows('analytics') || !allows('marketing')) cleanup();
  if (!choice && !protectedSignal && document.querySelector('script[data-nk-consent]')) banner.hidden=false;
  activate('analytics'); activate('marketing');
  if (location.pathname==='/disable-tracking/') save(false,false);
  window.addEventListener('storage',event=>{
    if (event.key===key) { window.posthog?.opt_out_capturing?.(); location.reload(); }
  });
  // Bookings are requested explicitly, independently of optional tracking choices.
  document.addEventListener('click',event=>{
    const link=event.target.closest('[data-cal-link]');
    const source=document.querySelector('script[type="text/plain"][data-nk-service="booking"]');
    if (!link || !source || bookingReady) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (!bookingPromise) bookingPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script'); script.textContent=source.textContent;source.after(script);
      const sdk=document.querySelector('script[src="https://app.cal.eu/embed/embed.js"]');
      if (!sdk) { reject(new Error('Booking unavailable'));return; }
      sdk.addEventListener('load',()=>{bookingReady=true;resolve();},{once:true});
      sdk.addEventListener('error',()=>reject(new Error('Booking unavailable')),{once:true});
    });
    bookingPromise.then(()=>setTimeout(()=>link.click(),0)).catch(()=>{
      // A regular provider page remains available if an in-app browser blocks the embed.
      location.href='https://app.cal.eu/'+link.dataset.calLink;
    });
  },true);
})();
