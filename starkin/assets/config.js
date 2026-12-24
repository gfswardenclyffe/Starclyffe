// Things you may want to change without touching the rest of the site.
window.STARKIN = {
  // What the website shows for StarKin Plus. The real charge is the yearly price you create in Stripe; keep them the same.
  priceYear: '$39.99',
  priceNote: { es: 'USD al año', en: 'USD per year' },
  trialDays: 14, // shown on the site; set the same number as TRIAL_DAYS in Cloudflare (0 = no free trial)
  freePeople: 250,
  // Desktop downloads: files attached to the latest release of the public GitHub repo "starkin".
  downloads: {
    macArm: 'https://github.com/gfswardenclyffe/starkin-downloads/releases/latest/download/StarKin-mac-apple-silicon.zip',
    macIntel: 'https://github.com/gfswardenclyffe/starkin-downloads/releases/latest/download/StarKin-mac-intel.zip',
    win: 'https://github.com/gfswardenclyffe/starkin-downloads/releases/latest/download/StarKin-Setup-windows.exe',
  },
  supportEmail: 'hola@starclyffe.com',
};
