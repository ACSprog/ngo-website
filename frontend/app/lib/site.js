// ─────────────────────────────────────────────────────────────
// SITE CONFIG — the ONE place for real contact details.
// Fill in the empty values; pages read from here.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name:    'Bupe Foundation',
  url:     'https://www.bupefoundation.org',   // change to the real domain
  email:   'thebupefoundation@gmail.com',
  phone:   '+260973229312',                    // used for tel: links
  phoneDisplay: '+260 97 322 9312',
  whatsapp: '260973229312',                    // digits only, no +
  address: '',                                 // e.g. 'Plot 123, Street, Lusaka, Zambia'  (leave '' to hide)
  hours:   'Mon–Fri, 8am–5pm',
  registrationNumber: '',                      // leave '' to hide

  // Headline numbers shown on the home and impact pages.
  // ⚠ These are the figures that were already on the site — CONFIRM they are accurate
  // (or change them) before going live. Set a value to 0 to hide it.
  stats: { children: 250, communities: 18, hours: 5000, meals: 12000 },

  // Where web forms are delivered. Create a free form at https://formspree.io
  // using the foundation email, then paste the id here (the part after /f/).
  // While EMPTY, forms open the visitor's email app addressed to `email`.
  formspreeId: '',
}
