import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter, FiSend } from 'react-icons/fi'

const socialLinks = [
  { icon: FiGithub,   label: 'GitHub',   href: 'https://github.com',   color: '#ffffff' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: '#0A66C2' },
  { icon: FiTwitter,  label: 'Twitter',  href: 'https://twitter.com',  color: '#1DA1F2' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const leftRef    = useRef(null)
  const formRef    = useRef(null)
  const btnRef     = useRef(null)

  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent]       = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      })
      gsap.from(leftRef.current, {
        opacity: 0, x: -50, duration: 0.8, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%' },
      })
      gsap.from(formRef.current, {
        opacity: 0, x: 50, duration: 0.8, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: formRef.current, start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    gsap.to(btnRef.current, { scale: 0.96, duration: 0.1 })
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
    gsap.to(btnRef.current, { scale: 1, duration: 0.3, ease: 'back.out(2)' })
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-purple absolute w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bottom-0 left-0 opacity-10 pointer-events-none" />
      <div className="orb orb-cyan   absolute w-[200px] h-[200px] lg:w-[350px] lg:h-[350px] top-0 right-0 opacity-10 pointer-events-none" />

      <div className="site-container">

        {/* ── Section heading — fully centered ── */}
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            Get In Touch
          </div>
          <h2
            className="heading-lg"
            style={{ marginBottom: '1rem' }}
          >
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            lineHeight: 1.7,
            maxWidth: 520,
            margin: '0 auto',
          }}>
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's create something amazing together.
          </p>
        </div>

        {/* ── Two-column grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '2.5rem',
        }}
          className="lg:grid-cols-[1fr_1.4fr]"
        >

          {/* ── LEFT: contact info ── */}
          <div ref={leftRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Email */}
              <div className="glass" style={{
                borderRadius: 16,
                border: '1px solid var(--border)',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'border-color 0.25s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-glow)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{
                  width: 44, height: 44, flexShrink: 0,
                  borderRadius: 12,
                  background: 'rgba(196,140,74,0.12)',
                  border: '1px solid rgba(196,140,74,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FiMail size={18} color="#c48c4a" />
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 4 }}>Email</div>
                  <a
                    href="mailto:arun.kumar@example.com"
                    style={{ color: '#f8fafc', fontWeight: 500, fontSize: '0.95rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.target.style.color = '#f8fafc'}
                  >
                    arun.kumar@example.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="glass" style={{
                borderRadius: 16,
                border: '1px solid var(--border)',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'border-color 0.25s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-glow)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{
                  width: 44, height: 44, flexShrink: 0,
                  borderRadius: 12,
                  background: 'rgba(224,174,110,0.12)',
                  border: '1px solid rgba(224,174,110,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FiMapPin size={18} color="#f0c472" />
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 4 }}>Location</div>
                  <div style={{ color: '#f8fafc', fontWeight: 500, fontSize: '0.95rem' }}>India · Available Remotely</div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.875rem' }}>
                Connect With Me
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    title={label}
                    className="glass"
                    style={{
                      width: 46, height: 46,
                      borderRadius: 12,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1px solid var(--border)',
                      transition: 'border-color 0.2s, transform 0.2s',
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-glow)'; e.currentTarget.style.transform = 'scale(1.1)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'scale(1)' }}
                  >
                    <Icon size={18} color={color} />
                  </a>
                ))}
              </div>
            </div>

            {/* Resume card */}
            <div className="glass-strong" style={{
              borderRadius: 18,
              border: '1px solid var(--border)',
              padding: '1.5rem',
            }}>
              <div style={{ fontSize: '1.25rem', marginBottom: '0.625rem' }}>📄</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#f8fafc', fontSize: '1rem', marginBottom: '0.5rem' }}>
                Download Resume
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Get a full copy of my resume with experience and skills details.
              </p>
              <a href="/resume.pdf" download className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.875rem' }}>
                Download PDF ↓
              </a>
            </div>
          </div>

          {/* ── RIGHT: contact form ── */}
          <div ref={formRef}>
            <form
              onSubmit={handleSubmit}
              className="glass-strong"
              style={{
                borderRadius: 24,
                border: '1px solid var(--border)',
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {/* Name + Email row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
                className="contact-row"
              >
                <div>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration..."
                  className="input-field"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="input-field"
                  style={{ resize: 'none' }}
                  required
                />
              </div>

              {/* Submit */}
              <button
                ref={btnRef}
                type="submit"
                disabled={sending}
                className="btn-primary"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: '0.25rem',
                  opacity: sending ? 0.7 : 1,
                  cursor: sending ? 'not-allowed' : 'none',
                }}
              >
                {sent ? (
                  <>✓ Message Sent!</>
                ) : sending ? (
                  <>
                    <div style={{
                      width: 16, height: 16,
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                    }} />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
