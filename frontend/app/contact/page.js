'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { sendForm } from '../lib/sendForm'
import { SITE } from '../lib/site'

export default function ContactPage() {

  // ── State ──
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', category: '', message: '', urgent: false,
  })
  const [submitted, setSubmitted]     = useState(false)
  const [submitting, setSubmitting]   = useState(false)
  const [activeFaq, setActiveFaq]     = useState(null)
  const [charCount, setCharCount]     = useState(0)
  const [copyToast, setCopyToast]     = useState('')

  const MAX_CHARS = 1000

  // ── Data ──
  const activeOffice = 0
  const offices = [
    {
      name:    'Bupe Foundation',
      address: SITE.address || 'Lusaka, Zambia',
      phone:   SITE.phoneDisplay,
      email:   SITE.email,
      hours:   SITE.hours,
      icon:    '🏢',
      color:   '#F3E5F5',
      border:  '#6B2D8B',
      primary: !!SITE.address,
    },
  ]

  const categories = [
    { id: 'general',     label: '💬 General Enquiry',       desc: 'Any question not covered below' },
    { id: 'donation',    label: '💛 Donating',               desc: 'Ask how to give' },
    { id: 'volunteer',   label: '🙋 Volunteering',           desc: 'Join us as a volunteer' },
    { id: 'partnership', label: '🤝 Partnership',            desc: 'Organisations wanting to partner' },
    { id: 'media',       label: '📸 Media & Press',          desc: 'Journalists and content creators' },
    { id: 'prayer',      label: '🙏 Prayer Request',         desc: 'Share a personal prayer need' },
    { id: 'complaint',   label: '⚠️ Concern / Complaint',    desc: 'Safeguarding or programme concerns' },
  ]

  const socials = [
    { name: 'Facebook',  handle: 'Bupe Foundation', icon: '📘', color: '#1877F2', url: 'https://www.facebook.com/share/17FNeJM4qK/', followers: 'Follow' },
    { name: 'Instagram', handle: '@bupefoundation', icon: '📷', color: '#E1306C', url: 'https://www.instagram.com/bupefoundation?igsh=aWRmeGprem45M2xx', followers: 'Follow' },
    { name: 'X (Twitter)', handle: '@bupefoundation', icon: '🐦', color: '#000000', url: 'https://x.com/bupefoundation', followers: 'Follow' },
    { name: 'YouTube',   handle: 'Bupe Foundation', icon: '▶️', color: '#FF0000', url: 'https://www.youtube.com/channel/UCmT_2MsBT3f_6uko3Bw2Z5A', followers: 'Watch' },
    { name: 'WhatsApp',  handle: SITE.phoneDisplay, icon: '💬', color: '#25D366', url: `https://wa.me/${SITE.whatsapp}`, followers: 'Chat' },
  ]

  const faqs = [
    { q: 'How do I make a donation?',
      a: 'We do not take payments on this website. Please contact us using the form, phone, WhatsApp or email on this page and we will give you the donation details and answer any questions.' },
    { q: 'How do I volunteer?',
      a: 'Send us a message using the form on this page, choosing "Volunteering" as the category, and tell us a little about yourself and how you would like to help. We will get back to you.' },
    { q: 'Can my church or company partner with you?',
      a: 'We would love to talk. Use the form on this page and choose "Partnership", and tell us about your organisation.' },
    { q: 'I have a safeguarding concern — who do I contact?',
      a: `Please contact us straight away on ${SITE.phoneDisplay} or at ${SITE.email}, or use the form and choose "Concern / Complaint". All concerns are taken seriously.` },
    { q: 'Can I visit your programmes in person?',
      a: `We welcome visits, but they need to be arranged in advance so they are safe and respectful for the children. Please contact us at ${SITE.email}.` },
  ]

  const [sendMode, setSendMode] = useState('online')
  const [sendError, setSendError] = useState('')
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message || !form.category) return
    setSubmitting(true); setSendError('')
    const res = await sendForm(`Website enquiry: ${form.subject || form.category}${form.urgent ? ' (URGENT)' : ''}`, {
      Name: form.name, Email: form.email, Phone: form.phone, Category: form.category,
      Subject: form.subject, Urgent: form.urgent ? 'Yes' : '', Message: form.message,
    })
    setSubmitting(false)
    if (res.ok) { setSendMode(res.mode); setSubmitted(true) }
    else setSendError(`Sorry, your message could not be sent. Please email us at ${SITE.email}.`)
  }

  const copyToClipboard = (text, label) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text)
    setCopyToast(label)
    setTimeout(() => setCopyToast(''), 2000)
  }

  const inp = {
    width: '100%', padding: '13px 16px', borderRadius: '10px',
    border: '2px solid rgba(107,45,139,0.15)', fontSize: '14px',
    fontFamily: "'Lato', sans-serif", outline: 'none',
    backgroundColor: 'var(--white)', color: 'var(--text)',
    boxSizing: 'border-box', marginBottom: '16px', display: 'block',
  }
  const lbl = {
    display: 'block', fontSize: '12px', fontWeight: '700',
    color: 'var(--purple)', fontFamily: "'Lato', sans-serif",
    marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px',
  }

  // ── SUCCESS STATE ──
  if (submitted) {
    const cat = categories.find(c => c.id === form.category)
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--cream)', padding: '40px 24px' }}>
        <div style={{ maxWidth: '560px', width: '100%', backgroundColor: 'var(--white)', borderRadius: '32px', padding: '60px 40px', textAlign: 'center', boxShadow: '0 20px 60px rgba(107,45,139,0.12)' }}>
          <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--purple), var(--green))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '44px', margin: '0 auto 24px' }}>✅</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '30px', marginBottom: '12px' }}>{sendMode === 'mailto' ? 'Almost done!' : 'Message Sent!'}</h2>
          <p style={{ color: 'var(--text-light)', fontFamily: "'Lato', sans-serif", fontSize: '16px', lineHeight: 1.8, marginBottom: '16px' }}>
            {sendMode === 'mailto'
              ? <>Thank you, <strong style={{ color: 'var(--purple)' }}>{form.name}</strong>. Your email app has opened with your message ready — please press <strong>Send</strong> there to deliver it to us. If nothing opened, write to <strong style={{ color: 'var(--purple)' }}>{SITE.email}</strong>.</>
              : <>Thank you, <strong style={{ color: 'var(--purple)' }}>{form.name}</strong>. We have received your{' '}<strong style={{ color: 'var(--purple)' }}>{cat?.label.replace(/[^\w\s]/g,'').trim()}</strong>{' '}and will reply to{' '}<strong style={{ color: 'var(--purple)' }}>{form.email}</strong> as soon as we can.</>}
          </p>
          {form.urgent && (
            <div style={{ backgroundColor: '#FFF8E1', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', border: '2px solid var(--gold)' }}>
              <p style={{ margin: 0, fontSize: '13px', fontFamily: "'Lato', sans-serif", color: 'var(--gold-dark)', fontWeight: '700' }}>
                ⚡ Marked urgent — for an emergency please also call us directly.
              </p>
            </div>
          )}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" style={{ backgroundColor: 'var(--purple)', color: 'white', padding: '12px 24px', borderRadius: '50px', textDecoration: 'none', fontWeight: '700', fontFamily: "'Lato', sans-serif", fontSize: '14px' }}>Back to Home</Link>
            <button onClick={() => { setSubmitted(false); setForm({ name:'', email:'', phone:'', subject:'', category:'', message:'', urgent:false }) }} style={{ backgroundColor: 'transparent', color: 'var(--purple)', padding: '12px 24px', borderRadius: '50px', border: '2px solid var(--purple)', fontWeight: '700', fontFamily: "'Lato', sans-serif", fontSize: '14px', cursor: 'pointer' }}>Send Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>

      {/* ════ COPY TOAST ════ */}
      {copyToast && (
        <div style={{ position: 'fixed', bottom: '32px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--dark)', color: 'white', padding: '12px 24px', borderRadius: '50px', fontSize: '14px', fontFamily: "'Lato', sans-serif", fontWeight: '700', zIndex: 9999, whiteSpace: 'nowrap', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
          ✅ {copyToast} copied!
        </div>
      )}

      {/* ════ HERO ════ */}
      <section style={{ background: 'linear-gradient(135deg, var(--purple-dark) 0%, var(--purple) 55%, #9C3ABB 100%)', padding: '80px 24px 60px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '450px', height: '450px', borderRadius: '50%', background: 'rgba(244,196,48,0.06)', top: '-160px', right: '-120px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(76,175,80,0.06)', bottom: '-100px', left: '-60px', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', background: 'rgba(244,196,48,0.18)', border: '1px solid var(--gold)', color: 'var(--gold)', fontSize: '11px', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase', padding: '8px 22px', borderRadius: '50px', marginBottom: '24px', fontFamily: "'Lato', sans-serif" }}>
            ✦ We'd Love to Hear From You
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(34px,6vw,64px)', color: 'var(--white)', lineHeight: 1.08, marginBottom: '20px' }}>
            Get in <span style={{ color: 'var(--gold)' }}>Touch</span>
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.82)', fontFamily: "'Lato', sans-serif", lineHeight: 1.85, marginBottom: '32px' }}>
            Whether you want to donate, volunteer, partner or simply pray with us — our team is here and we would love to connect with you.
          </p>

          {/* Quick contact pills */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: '📞 Call Us', action: () => window.open('tel:'+SITE.phone) },
              { label: '📧 Email Us', action: () => window.open('mailto:'+SITE.email) },
              { label: '💬 WhatsApp', action: () => window.open('https://wa.me/'+SITE.whatsapp, '_blank') },
            ].map(btn => (
              <button key={btn.label} onClick={btn.action} style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', padding: '10px 20px', borderRadius: '50px', fontWeight: '700', fontSize: '13px', fontFamily: "'Lato', sans-serif", cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center', marginTop: '28px' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', fontFamily: "'Lato', sans-serif", textDecoration: 'none' }}>Home</Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
            <span style={{ color: 'var(--gold)', fontSize: '13px', fontFamily: "'Lato', sans-serif" }}>Contact</span>
          </div>
        </div>
      </section>

      {/* ════ MAIN CONTENT GRID ════ */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '40px', alignItems: 'start' }}>

          {/* LEFT — Contact Form */}
          <div>
            <div style={{ backgroundColor: 'var(--white)', borderRadius: '24px', padding: '40px', boxShadow: '0 8px 40px rgba(107,45,139,0.08)' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '28px', marginBottom: '8px' }}>Send Us a Message</h2>
              <p style={{ color: 'var(--text-light)', fontFamily: "'Lato', sans-serif", fontSize: '14px', marginBottom: '32px' }}>Fill in the form below and we will get back to you promptly.</p>

              {/* Category Picker */}
              <div style={{ marginBottom: '24px' }}>
                <label style={lbl}>What is your enquiry about? *</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {categories.map(cat => (
                    <div key={cat.id} onClick={() => setForm({ ...form, category: cat.id })} style={{ padding: '12px 14px', borderRadius: '12px', border: '2px solid', borderColor: form.category === cat.id ? 'var(--purple)' : 'rgba(107,45,139,0.12)', backgroundColor: form.category === cat.id ? '#F3E5F5' : 'var(--cream)', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                      <p style={{ margin: '0 0 2px', fontWeight: '700', fontSize: '13px', color: 'var(--purple)', fontFamily: "'Lato', sans-serif" }}>{cat.label}</p>
                      <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-light)', fontFamily: "'Lato', sans-serif" }}>{cat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                <div>
                  <label style={lbl}>Full Name *</label>
                  <input style={inp} placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label style={lbl}>Email Address *</label>
                  <input style={inp} type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                <div>
                  <label style={lbl}>Phone Number</label>
                  <input style={inp} placeholder="+260 …" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label style={lbl}>Subject</label>
                  <input style={inp} placeholder="Brief subject line" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
              </div>

              {/* Message */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ ...lbl, marginBottom: 0 }}>Message *</label>
                  <span style={{ fontSize: '11px', color: charCount > MAX_CHARS * 0.9 ? '#C62828' : 'var(--text-light)', fontFamily: "'Lato', sans-serif" }}>{charCount}/{MAX_CHARS}</span>
                </div>
                <textarea placeholder="Tell us how we can help you..." rows={5} value={form.message} onChange={e => { setForm({ ...form, message: e.target.value }); setCharCount(e.target.value.length) }} maxLength={MAX_CHARS} style={{ ...inp, resize: 'none', marginBottom: '8px' }} />
              </div>

              {/* Urgent toggle */}
              <div onClick={() => setForm({ ...form, urgent: !form.urgent })} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 16px', borderRadius: '12px', border: `2px solid ${form.urgent ? '#D4A017' : 'rgba(107,45,139,0.12)'}`, backgroundColor: form.urgent ? '#FFF8E1' : 'var(--cream)', cursor: 'pointer', marginBottom: '24px', transition: 'all 0.2s ease' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: `2px solid ${form.urgent ? '#D4A017' : 'rgba(107,45,139,0.3)'}`, backgroundColor: form.urgent ? '#D4A017' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s ease' }}>
                  {form.urgent && <span style={{ color: 'white', fontSize: '12px' }}>✓</span>}
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', fontSize: '13px', color: form.urgent ? '#D4A017' : 'var(--text)', fontFamily: "'Lato', sans-serif" }}>⚡ This is urgent — please reply within 2 hours</p>
                  <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-light)', fontFamily: "'Lato', sans-serif" }}>For safeguarding concerns, emergencies or time-sensitive matters</p>
                </div>
              </div>

              {/* Submit */}
              <button onClick={handleSubmit} disabled={submitting || !form.name || !form.email || !form.message || !form.category} style={{ width: '100%', backgroundColor: (!form.name || !form.email || !form.message || !form.category) ? 'var(--grey)' : 'var(--purple)', color: (!form.name || !form.email || !form.message || !form.category) ? 'var(--text-light)' : 'white', padding: '17px', borderRadius: '50px', border: 'none', fontWeight: '700', fontSize: '16px', fontFamily: "'Lato', sans-serif", cursor: (!form.name || !form.email || !form.message || !form.category) ? 'not-allowed' : 'pointer', transition: 'all 0.3s ease', boxShadow: (!form.name || !form.email || !form.message || !form.category) ? 'none' : '0 8px 24px rgba(107,45,139,0.3)' }}>
                {submitting ? '⏳ Sending...' : '📨 Send Message'}
              </button>
              {sendError && <p style={{ color:'#C62828', fontSize:'13px', fontFamily:"'Lato', sans-serif", marginTop:'10px' }}>⚠️ {sendError}</p>}

              <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-light)', fontFamily: "'Lato', sans-serif", marginTop: '12px' }}>
                🔒 Your information is private and will never be shared.
              </p>
            </div>
          </div>

          {/* RIGHT — Info Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Office selector */}
            <div style={{ backgroundColor: 'var(--white)', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 24px rgba(107,45,139,0.07)' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '20px', marginBottom: '16px' }}>📍 Our Offices</h3>

              <div style={{ backgroundColor: offices[activeOffice].color, borderRadius: '14px', padding: '20px', borderLeft: `4px solid ${offices[activeOffice].border}` }}>
                <h4 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '17px', marginBottom: '14px' }}>{offices[activeOffice].name}</h4>
                {[
                  { icon: '📍', text: offices[activeOffice].address, copy: offices[activeOffice].address, copyLabel: 'Address' },
                  { icon: '📞', text: offices[activeOffice].phone,   copy: offices[activeOffice].phone,   copyLabel: 'Phone' },
                  { icon: '📧', text: offices[activeOffice].email,   copy: offices[activeOffice].email,   copyLabel: 'Email' },
                  { icon: '🕐', text: offices[activeOffice].hours,   copy: null },
                ].map((item, i) => (
                  <div key={i} onClick={() => item.copy && copyToClipboard(item.copy, item.copyLabel)} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'flex-start', cursor: item.copy ? 'pointer' : 'default', padding: '6px', borderRadius: '8px', transition: 'background 0.2s ease' }}
                    onMouseEnter={e => item.copy && (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.5)')}
                    onMouseLeave={e => item.copy && (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <span style={{ fontSize: '14px', flexShrink: 0, marginTop: '1px' }}>{item.icon}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text)', fontFamily: "'Lato', sans-serif", lineHeight: 1.55 }}>{item.text}</span>
                    {item.copy && <span style={{ marginLeft: 'auto', fontSize: '11px', color: offices[activeOffice].border, fontFamily: "'Lato', sans-serif", fontWeight: '700', flexShrink: 0 }}>Copy</span>}
                  </div>
                ))}
              </div>

              {offices[activeOffice].primary && (
                <a href={`https://www.google.com/maps/search/Bupe+Foundation+Lusaka+Zambia`} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', marginTop: '14px', backgroundColor: '#4285F4', color: 'white', padding: '10px', borderRadius: '10px', textDecoration: 'none', fontWeight: '700', fontSize: '13px', fontFamily: "'Lato', sans-serif" }}>
                  🗺️ Open in Google Maps →
                </a>
              )}
            </div>

            {/* Social Media */}
            <div style={{ backgroundColor: 'var(--white)', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 24px rgba(107,45,139,0.07)' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '20px', marginBottom: '16px' }}>🌐 Follow Us</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {socials.map(s => (
                  <a key={s.name} href={s.url} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 14px', borderRadius: '12px', textDecoration: 'none', backgroundColor: 'var(--cream)', transition: 'all 0.2s ease', border: '2px solid transparent' }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${s.color}15`; e.currentTarget.style.borderColor = s.color }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--cream)'; e.currentTarget.style.borderColor = 'transparent' }}
                  >
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{s.icon}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontWeight: '700', fontSize: '14px', color: 'var(--text)', fontFamily: "'Lato', sans-serif" }}>{s.name}</p>
                      <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-light)', fontFamily: "'Lato', sans-serif" }}>{s.handle}</p>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: s.color, fontFamily: "'Lato', sans-serif", flexShrink: 0 }}>{s.followers}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ backgroundColor: 'var(--white)', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 24px rgba(107,45,139,0.07)' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--purple)', fontSize: '18px', marginBottom: '14px' }}>Quick Actions</h3>
              {[
                { label: '❤️ Make a Donation',   href: '/donate',       bg: '#FFF8E1', color: '#D4A017' },
                { label: '🙋 Volunteer With Us', href: '/get-involved', bg: '#F3E5F5', color: '#6B2D8B' },
                { label: '📊 View Our Reports',  href: '/impact',       bg: '#E8F5E9', color: '#2E7D32' },
                { label: '📰 Read Our Stories',  href: '/news',         bg: '#E3F2FD', color: '#1A4B8C' },
              ].map(a => (
                <Link key={a.label} href={a.href} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', borderRadius: '10px', marginBottom: '8px', backgroundColor: a.bg, textDecoration: 'none', transition: 'opacity 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <span style={{ fontWeight: '700', fontSize: '13px', color: a.color, fontFamily: "'Lato', sans-serif" }}>{a.label}</span>
                  <span style={{ color: a.color, fontSize: '16px' }}>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ FAQ ════ */}
      <section style={{ backgroundColor: 'var(--white)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ color: 'var(--gold)', fontSize: '11px', fontWeight: '700', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: "'Lato', sans-serif", marginBottom: '12px' }}>Before You Write</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(26px,4vw,40px)', color: 'var(--purple)', marginBottom: 0 }}>Frequently Asked Questions</h2>
            <div className="divider" style={{ margin: '12px auto 0' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ backgroundColor: activeFaq === i ? '#F3E5F5' : 'var(--cream)', borderRadius: '16px', overflow: 'hidden', border: `2px solid ${activeFaq === i ? 'var(--purple)' : 'transparent'}`, transition: 'all 0.3s ease' }}>
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} style={{ width: '100%', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '12px' }}>
                  <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: '700', fontSize: '15px', color: activeFaq === i ? 'var(--purple)' : 'var(--text)', lineHeight: 1.4 }}>{faq.q}</span>
                  <span style={{ color: 'var(--purple)', fontSize: '20px', fontWeight: '900', flexShrink: 0, transform: activeFaq === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s ease' }}>+</span>
                </button>
                <div style={{ maxHeight: activeFaq === i ? '300px' : '0', overflow: 'hidden', transition: 'max-height 0.4s ease', padding: activeFaq === i ? '0 22px 20px' : '0 22px' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-light)', fontFamily: "'Lato', sans-serif", lineHeight: 1.75 }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <p style={{ color: 'var(--text-light)', fontFamily: "'Lato', sans-serif", fontSize: '15px' }}>
              Still have questions? <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => document.getElementById('contact-form'), 300) }} style={{ background: 'none', border: 'none', color: 'var(--purple)', fontWeight: '700', fontSize: '15px', fontFamily: "'Lato', sans-serif", cursor: 'pointer', borderBottom: '2px solid var(--gold)', paddingBottom: '2px' }}>Send us a message →</button>
            </p>
          </div>
        </div>
      </section>

      {/* ════ CTA SCRIPTURE ════ */}
      <div className="scripture-band">
        <h2>"Come to me, all you who are weary, <span>and I will give you rest."</span></h2>
        <p>Matthew 11:28 — Our door is always open</p>
      </div>

    </div>
  )
}