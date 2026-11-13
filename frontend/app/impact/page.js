'use client'
import Link from 'next/link'
import { SITE } from '../lib/site'

const base = { fontFamily: "'Lato', sans-serif" }
const stats = [
  { key: 'children',    icon: '👶', label: 'Children Supported' },
  { key: 'communities', icon: '🏘️', label: 'Communities Reached' },
  { key: 'meals',       icon: '🍽️', label: 'Meals Provided' },
  { key: 'hours',       icon: '⏰', label: 'Volunteer Hours' },
].filter(s => SITE.stats[s.key] > 0)

const ways = [
  { icon: '📚', title: 'Education',        text: 'Keeping children in school with fees, uniforms and learning materials.' },
  { icon: '🍽️', title: 'Nutrition & Health', text: 'Regular meals and health support so children can grow strong.' },
  { icon: '💛', title: 'Emotional Healing', text: 'Counselling, mentorship and a loving community.' },
  { icon: '🏘️', title: 'Community',        text: 'Strengthening the families and guardians who care for the children.' },
]

export default function ImpactPage() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--purple-dark) 0%, var(--purple) 60%, #9C3ABB 100%)', padding: '80px 24px 60px', textAlign: 'center' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ display: 'inline-block', background: 'rgba(244,196,48,0.2)', border: '1px solid var(--gold)', color: 'var(--gold)', fontSize: '11px', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase', padding: '6px 18px', borderRadius: '50px', marginBottom: '20px', ...base }}>
            ✦ Our Impact
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 56px)', color: 'var(--white)', lineHeight: 1.1, marginBottom: '20px' }}>
            Lives <span style={{ color: 'var(--gold)' }}>Changed</span>
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, ...base }}>
            Every child has a name, a story and a future. Here is a snapshot of the work your support makes possible.
          </p>
        </div>
      </section>

      {stats.length > 0 && (
        <section style={{ backgroundColor: 'var(--cream)', padding: '70px 24px' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {stats.map(s => (
              <div key={s.key} style={{ backgroundColor: 'var(--white)', borderRadius: '18px', padding: '30px 20px', textAlign: 'center', boxShadow: '0 4px 20px rgba(107,45,139,0.07)' }}>
                <div style={{ fontSize: '34px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '40px', fontWeight: '900', color: 'var(--purple)' }}>{SITE.stats[s.key].toLocaleString()}+</div>
                <div style={{ fontSize: '12px', color: 'var(--text-light)', letterSpacing: '1px', textTransform: 'uppercase', ...base }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section style={{ backgroundColor: 'var(--white)', padding: '70px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: 'clamp(26px,4vw,38px)', textAlign: 'center', marginBottom: '36px' }}>Where Your Support Goes</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {ways.map(w => (
              <div key={w.title} style={{ backgroundColor: 'var(--cream)', borderRadius: '18px', padding: '26px' }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>{w.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '19px', marginBottom: '8px' }}>{w.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-light)', lineHeight: 1.7, margin: 0, ...base }}>{w.text}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '34px' }}>
            <Link href="/programs" style={{ color: 'var(--purple)', fontWeight: '700', textDecoration: 'none', borderBottom: '2px solid var(--gold)', ...base }}>See all our programs →</Link>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--cream)', padding: '70px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: 'clamp(24px,4vw,34px)', marginBottom: '14px' }}>Want to know more?</h2>
          <p style={{ color: 'var(--text-light)', lineHeight: 1.8, marginBottom: '26px', ...base }}>
            To request our annual or financial reports, or to hear how we measure our work, please get in touch.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{ backgroundColor: 'var(--purple)', color: 'white', padding: '14px 30px', borderRadius: '50px', textDecoration: 'none', fontWeight: '700', ...base }}>Contact Us</Link>
            <Link href="/donate" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)', padding: '14px 30px', borderRadius: '50px', textDecoration: 'none', fontWeight: '700', ...base }}>Support Our Work</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
