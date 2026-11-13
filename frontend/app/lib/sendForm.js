import { SITE } from './site'

// Sends a form to the foundation.
//  - with SITE.formspreeId set: posts to Formspree (arrives in the foundation inbox)
//  - otherwise: opens the visitor's email app with the message pre-filled
// Returns { ok, mode: 'online' | 'mailto' }
export async function sendForm(subject, fields) {
  if (SITE.formspreeId) {
    try {
      const res = await fetch(`https://formspree.io/f/${SITE.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: subject, ...fields }),
      })
      return { ok: res.ok, mode: 'online' }
    } catch {
      return { ok: false, mode: 'online' }
    }
  }
  const body = Object.entries(fields)
    .filter(([, v]) => v !== '' && v !== undefined && v !== null && v !== false)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
    .join('\n')
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { ok: true, mode: 'mailto' }
}
