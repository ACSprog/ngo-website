'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { SITE } from './lib/site'

export default function Home() {

  // ── State ──
  const [currentSlide, setCurrentSlide] = useState(0)
  const [countersStarted, setCountersStarted] = useState(false)
  const [counts, setCounts] = useState({ children: 0, communities: 0, hours: 0, meals: 0 })
  const [donationAmount, setDonationAmount] = useState(200)

  // ── Data Arrays ──
  const slides = [
    { badge: 'He Left 99 To Find Me', title: 'Restoring Hope to', highlight: 'Every Child', sub: 'Faith • Love • Community • Zambia' },
    { badge: 'Our Programs', title: 'Education', highlight: 'Changes Everything', sub: 'Helping children access the future they deserve' },
    { badge: 'Get Involved', title: 'Join the', highlight: 'Bupe Family', sub: 'Volunteer • Donate • Partner with us' },
  ]




  const programs = [
    { icon: '🤝', title: 'Child Care & Protection', desc: 'Safe, loved and provided for every day.', color: '#E8F5E9', border: 'var(--green)' },
    { icon: '📚', title: 'Education Support', desc: 'No child left behind due to school fees.', color: '#F3E5F5', border: 'var(--purple)' },
    { icon: '💛', title: 'Emotional Healing', desc: 'Restoring identity, joy and confidence.', color: '#FFF8E1', border: 'var(--gold-dark)' },
    { icon: '🏘️', title: 'Community Empowerment', desc: 'Stronger families, stronger futures.', color: '#E3F2FD', border: 'var(--blue)' },
    { icon: '🙏', title: 'Spiritual Development', desc: 'Grounded in faith, purpose and love.', color: '#FCE4EC', border: 'var(--red)' },
    { icon: '🍽️', title: 'Nutrition & Health', desc: 'Every child deserves to be healthy.', color: '#E8F5E9', border: 'var(--orange)' },
  ]

  const stats = [
    { key: 'children', label: 'Children Supported', icon: '👶' },
    { key: 'communities', label: 'Communities Reached', icon: '🏘️' },
    { key: 'hours', label: 'Volunteer Hours', icon: '⏰' },
    { key: 'meals', label: 'Meals Provided', icon: '🍽️' },
  ]


  const impactData = {
    50: { text: 'provides a child with nutritious meals for one week', icon: '🍽️' },
    100: { text: 'covers school stationery for a full term', icon: '📚' },
    200: { text: 'pays for one month of after-school tutoring', icon: '✏️' },
    500: { text: 'covers a school uniform and supplies for the year', icon: '🎒' },
    1000: { text: "sponsors a child's full education for one term", icon: '🎓' },
    2000: { text: 'funds an entire community feeding program for a month', icon: '🤝' },
  }

  const getImpact = (amount) => {
    const keys = Object.keys(impactData).map(Number).sort((a, b) => a - b)
    for (let i = keys.length - 1; i >= 0; i--) {
      if (amount >= keys[i]) return impactData[keys[i]]
    }
    return { text: "makes a difference in a child's life", icon: '💛' }
  }

  // ── Effects ──
  useEffect(() => {
    const t = setInterval(() => setCurrentSlide(p => (p + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('counters')
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && !countersStarted) {
        setCountersStarted(true)
        animateCount('children', SITE.stats.children)
        animateCount('communities', SITE.stats.communities)
        animateCount('hours', SITE.stats.hours)
        animateCount('meals', SITE.stats.meals)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [countersStarted])

  const animateCount = (key, target) => {
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCounts(prev => ({ ...prev, [key]: target }))
        clearInterval(timer)
      } else {
        setCounts(prev => ({ ...prev, [key]: Math.floor(start) }))
      }
    }, 30)
  }

  return (
    <div>

      {/* ════════════════════════════════
          HERO SLIDER
      ════════════════════════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, var(--purple-dark) 0%, var(--purple) 50%, #9C3ABB 100%)',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: '80px 24px 60px',
      }}>
        <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(244,196,48,0.06)', top: '-150px', right: '-150px', animation: 'pulse 6s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(76,175,80,0.06)', bottom: '-100px', left: '-100px', animation: 'pulse 8s ease-in-out infinite reverse' }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', background: 'rgba(244,196,48,0.2)', border: '1px solid var(--gold)', color: 'var(--gold)', fontSize: '12px', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase', padding: '8px 20px', borderRadius: '50px', marginBottom: '30px', fontFamily: "'Lato', sans-serif" }}>
            ✦ {slides[currentSlide].badge}
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 6vw, 68px)', color: 'var(--white)', lineHeight: '1.1', marginBottom: '20px' }}>
            {slides[currentSlide].title}{' '}
            <span style={{ color: 'var(--gold)' }}>{slides[currentSlide].highlight}</span>
          </h1>
          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.8)', marginBottom: '40px', fontFamily: "'Lato', sans-serif" }}>
            {slides[currentSlide].sub}
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/get-involved" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)', padding: '16px 36px', borderRadius: '50px', fontWeight: '700', fontSize: '16px', fontFamily: "'Lato', sans-serif", textDecoration: 'none', boxShadow: '0 8px 24px rgba(244,196,48,0.4)' }}>
              Get Involved 💛
            </Link>
            <Link href="/donate" style={{ backgroundColor: 'transparent', color: 'var(--white)', padding: '16px 36px', borderRadius: '50px', fontWeight: '700', fontSize: '16px', fontFamily: "'Lato', sans-serif", textDecoration: 'none', border: '2px solid rgba(255,255,255,0.5)' }}>
              Donate Now ❤️
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '50px' }}>
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} style={{ width: currentSlide === i ? '28px' : '10px', height: '10px', borderRadius: '5px', backgroundColor: currentSlide === i ? 'var(--gold)' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0 }} />
            ))}
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.5)', fontSize: '24px', animation: 'float 2s ease-in-out infinite' }}>↓</div>
      </section>

      {/* ════════════════════════════════
          MISSION STATEMENT
      ════════════════════════════════ */}
      <section style={{ backgroundColor: 'var(--white)', padding: '70px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '750px', margin: '0 auto' }}>
          <div className="section-label">Our Mission</div>
          <h2 className="section-title">Reaching the One the World Forgot</h2>
          <div className="divider" style={{ margin: '0 auto 24px' }} />
          <p style={{ fontSize: '18px', color: 'var(--text)', lineHeight: '1.9', fontFamily: "'Lato', sans-serif", marginBottom: '32px' }}>
            Bupe Foundation exists to restore <strong style={{ color: 'var(--purple)' }}>hope</strong>,{' '}
            <strong style={{ color: 'var(--green)' }}>dignity</strong> and a{' '}
            <strong style={{ color: 'var(--gold-dark)' }}>future</strong> to orphaned and vulnerable children in Zambia — through faith, love and the power of community coming together as one family.
          </p>
          <Link href="/about" style={{ color: 'var(--purple)', fontWeight: '700', fontSize: '15px', fontFamily: "'Lato', sans-serif", textDecoration: 'none', borderBottom: '2px solid var(--gold)', paddingBottom: '2px' }}>
            Learn More About Us →
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════
          IMPACT COUNTERS
      ════════════════════════════════ */}
      <section id="counters" style={{ background: 'linear-gradient(135deg, var(--purple-dark), var(--purple))', padding: '70px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
          {stats.map((stat) => (
            <div key={stat.key} style={{ padding: '30px 20px', borderRadius: '16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ fontSize: '36px', marginBottom: '10px' }}>{stat.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '48px', fontWeight: '900', color: 'var(--gold)', lineHeight: '1', marginBottom: '8px' }}>
                {counts[stat.key].toLocaleString()}+
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: "'Lato', sans-serif" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          PROGRAMS
      ════════════════════════════════ */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div className="section-label">What We Do</div>
            <h2 className="section-title">Our Programs</h2>
            <div className="divider" style={{ margin: '0 auto' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {programs.map((program) => (
              <div key={program.title} style={{ backgroundColor: program.color, borderRadius: '16px', padding: '32px', borderLeft: `4px solid ${program.border}`, transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{program.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: 'var(--purple)', marginBottom: '10px' }}>{program.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-light)', lineHeight: '1.7', margin: 0 }}>{program.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/programs" className="btn-primary">View All Programs →</Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SCRIPTURE BAND
      ════════════════════════════════ */}
      <div className="scripture-band">
        <h2>"What you do for the least of these, <span>you do for me."</span></h2>
        <p>Matthew 25:40 — The heartbeat of Bupe Foundation</p>
      </div>

      {/* ════════════════════════════════
          IMPACT CALCULATOR
      ════════════════════════════════ */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-label">See Your Impact</div>
          <h2 className="section-title">Your Gift in Action</h2>
          <div className="divider" style={{ margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--text-light)', fontSize: '16px', fontFamily: "'Lato', sans-serif", marginBottom: '40px' }}>
            Move the slider to see exactly what your donation provides.
          </p>
          <div style={{ backgroundColor: 'var(--white)', borderRadius: '24px', padding: '40px', boxShadow: '0 8px 40px rgba(107,45,139,0.1)' }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '56px', fontWeight: '900', color: 'var(--purple)', marginBottom: '8px' }}>
              K{donationAmount.toLocaleString()}
            </div>
            <input type="range" min="50" max="2000" step="50" value={donationAmount} onChange={e => setDonationAmount(Number(e.target.value))} style={{ width: '100%', marginBottom: '30px', accentColor: 'var(--purple)', height: '6px', cursor: 'pointer' }} />
            <div style={{ backgroundColor: '#F3E5F5', borderRadius: '16px', padding: '24px', borderLeft: '4px solid var(--purple)', marginBottom: '24px' }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>{getImpact(donationAmount).icon}</div>
              <p style={{ fontSize: '18px', color: 'var(--text)', fontFamily: "'Lato', sans-serif", lineHeight: '1.7', margin: 0 }}>
                <strong style={{ color: 'var(--purple)' }}>K{donationAmount.toLocaleString()}</strong>{' '}{getImpact(donationAmount).text}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
              {[50, 200, 500, 1000, 2000].map(amt => (
                <button key={amt} onClick={() => setDonationAmount(amt)} style={{ padding: '8px 16px', borderRadius: '20px', border: '2px solid var(--purple)', backgroundColor: donationAmount === amt ? 'var(--purple)' : 'transparent', color: donationAmount === amt ? 'var(--white)' : 'var(--purple)', fontWeight: '700', fontSize: '14px', fontFamily: "'Lato', sans-serif", cursor: 'pointer', transition: 'all 0.2s ease' }}>
                  K{amt.toLocaleString()}
                </button>
              ))}
            </div>
            <Link href="/donate" className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>
              Donate K{donationAmount.toLocaleString()} Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          GET INVOLVED CTA
      ════════════════════════════════ */}
      <section style={{ background: 'linear-gradient(135deg, var(--green), #388E3C)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 48px)', color: 'var(--white)', marginBottom: '16px' }}>Ready to Make a Difference?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '17px', marginBottom: '40px', fontFamily: "'Lato', sans-serif" }}>
            Every act of love counts. Volunteer, donate or partner with us today.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/donate" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)', padding: '16px 36px', borderRadius: '50px', fontWeight: '700', fontSize: '16px', fontFamily: "'Lato', sans-serif", textDecoration: 'none', boxShadow: '0 8px 24px rgba(244,196,48,0.4)' }}>💛 Donate Now</Link>
            <Link href="/get-involved" style={{ backgroundColor: 'transparent', color: 'var(--white)', padding: '16px 36px', borderRadius: '50px', fontWeight: '700', fontSize: '16px', fontFamily: "'Lato', sans-serif", textDecoration: 'none', border: '2px solid rgba(255,255,255,0.6)' }}>🤝 Get Involved</Link>
          </div>
        </div>
      </section>

    </div>
  )
}