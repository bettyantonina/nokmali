/* Public configuration only. No API keys or subscriber data belong here. */
window.nokmaliExperience = {
  journal: {
    enabled: true,
    // Amsterdam seasonal window. Set enabled:false to remove all journal invitations.
    starts: '2026-11-01T00:00:00+01:00',
    ends: '2027-01-07T00:00:00+01:00',
    amazonURL: 'https://www.amazon.de/dp/B0HRLJPKWW/?maas=maas_adg_F3A5A4504FAFA6C15F69821BF29303D9_afap_abs&ref_=aa_maas&tag=maas',
    cover: '/assets/journal/cover.jpg',
    previews: ['/assets/journal/creative-page.jpg', '/assets/journal/letter-page.jpg']
  },
  newsletter: {
    // Configured in MailerLite; Helene confirmed a real reply reached this inbox.
    replyTo: 'hello.nokmali@gmail.com',
    replyToVerified: true,
    enabled: false, // Hosted signup, confirmation, reply and unsubscribe passed; website embed and account privacy checks remain.
    // Launch copy disappears automatically from February; set enabled:false to remove earlier.
    launch: {
      enabled: true,
      until: '2027-02-01T00:00:00+01:00',
      invitation: {
        de: 'Ab Januar 2027 – in persönlichen Briefen von mir an dich.',
        en: 'Starting in January 2027 – in personal letters from me to you.'
      }
    },
    // Copy these labels into each MailerLite form; preserve the provider's button markup.
    labels: {
      de: { email: 'Deine E-Mail-Adresse', submit: 'Ich möchte dabei sein' },
      en: { email: 'Your email address', submit: "I'd love to join" }
    },
    // After provider testing, add the SAME-ORIGIN paths to MailerLite's full HTML embeds.
    forms: { 'de-oracle': '/assets/nokmali/forms/de-oracle.html', 'en-oracle': null, 'de-coaching': null, 'en-coaching': null },
    privacyURL: { de: '/de/datenschutz/', en: '/privacy/' },
    // Verified provider success element, e.g. a selector from the supplied embed.
    // It means submission accepted / check inbox, NEVER confirmed double opt-in.
    submittedSelector: '.ml-form-successBody.row-success'
  },
  physicalDeck: { enabled: false, forms: { de: null, en: null } }
};
