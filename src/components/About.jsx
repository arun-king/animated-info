import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const stats = [
  { value: '1+', label: 'Year Experience' },
  { value: '15+', label: 'Projects Built' },
  { value: '10+', label: 'Technologies' },
  { value: '100%', label: 'Passion Driven' },
]

const skills = [
  { name: 'React & JS', level: 90, color: '#c48c4a' },
  { name: 'GSAP Animations', level: 85, color: '#e0ae6e' },
  { name: 'HTML & CSS', level: 95, color: '#f0c472' },
  { name: 'WordPress / AEM', level: 80, color: '#c48c4a' },
]

const pills = ['React', 'GSAP', 'JavaScript', 'HTML5', 'CSS3', 'WordPress', 'AEM', 'Supabase', 'Tailwind', 'Git']

export default function About() {
  const sectionRef   = useRef(null)
  const headRef      = useRef(null)
  const leftRef      = useRef(null)
  const rightRef     = useRef(null)
  const barRefs      = useRef([])
  const statRefs     = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.from(headRef.current, {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 85%' },
      })

      // Left panel
      gsap.from(leftRef.current, {
        opacity: 0, x: -60, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%' },
      })

      // Right panel
      gsap.from(rightRef.current, {
        opacity: 0, x: 60, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: rightRef.current, start: 'top 80%' },
      })

      // Skill bars — animate width from 0 on scroll
      barRefs.current.forEach((bar, i) => {
        if (!bar) return
        const target = skills[i].level
        gsap.fromTo(bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.2, ease: 'power3.out', delay: i * 0.12,
            scrollTrigger: { trigger: bar, start: 'top 90%' },
          }
        )
      })

      // Stats count-up feel (just a reveal stagger)
      gsap.from(statRefs.current.filter(Boolean), {
        opacity: 0, y: 20, scale: 0.9,
        stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: statRefs.current[0], start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden">
      {/* Background glow orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '500px', height: '500px',
          top: '-100px', right: '-150px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(196,140,74,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: '400px', height: '400px',
          bottom: '-100px', left: '-100px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(240,196,114,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="site-container">
        {/* ── Header ── */}
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>About Me</div>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
            The Developer <span className="text-gradient">Behind the Code</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            maxWidth: '42rem',
            margin: '0 auto',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            lineHeight: 1.7,
          }}>
            Blending engineering precision with creative storytelling to build digital experiences that truly resonate.
          </p>
        </div>

        {/* ── Two column layout ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

          {/* ── LEFT ── */}
          <div ref={leftRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Avatar Card */}
            <div
              className="glass"
              style={{
                borderRadius: '2rem',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: 'linear-gradient(145deg, rgba(196,140,74,0.06) 0%, rgba(10,10,30,0.8) 100%)',
              }}
            >
              {/* Top golden strip */}
              <div style={{ height: '4px', background: 'linear-gradient(90deg, #c48c4a, #f0c472, #e0ae6e)' }} />

              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                {/* Monogram */}
                <div style={{ position: 'relative' }}>
                  <div style={{
                    width: '120px', height: '120px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(196,140,74,0.2) 0%, rgba(240,196,114,0.1) 100%)',
                    border: '2px solid rgba(196,140,74,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 40px rgba(196,140,74,0.15)',
                  }}>
                    <span className="font-display font-black text-gradient" style={{ fontSize: '2.5rem' }}>AK</span>
                  </div>
                  {/* Status dot */}
                  <div style={{
                    position: 'absolute', bottom: '6px', right: '6px',
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: '#10b981', border: '2px solid #0a0a1e',
                    boxShadow: '0 0 8px rgba(16,185,129,0.7)',
                  }} />
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div className="font-display font-bold text-white" style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>
                    Arun Kumar
                  </div>
                  <div style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.75rem' }}>
                    Frontend Developer & UI Animator
                  </div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                    color: '#10b981', borderRadius: '100px', padding: '0.25rem 0.75rem', fontSize: '0.75rem',
                  }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                    Open to Opportunities
                  </div>
                </div>
              </div>
            </div>

            {/* Stat cards 2×2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {stats.map((stat, i) => (
                <div
                  key={i}
                  ref={el => statRefs.current[i] = el}
                  className="glass"
                  style={{
                    borderRadius: '1.25rem',
                    border: '1px solid var(--border)',
                    padding: '1.5rem 1rem',
                    textAlign: 'center',
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(196,140,74,0.4)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div className="font-display font-black text-gradient" style={{ fontSize: '2rem', lineHeight: 1, marginBottom: '0.4rem' }}>
                    {stat.value}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', lineHeight: 1.3 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT ── */}
          <div ref={rightRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Bio */}
            <div
              className="glass"
              style={{
                borderRadius: '2rem',
                border: '1px solid var(--border)',
                padding: '2rem',
              }}
            >
              <div style={{ color: 'var(--accent)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '1rem' }}>
                My Story
              </div>
              <h3 className="font-display font-bold text-white" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)', marginBottom: '1.25rem', lineHeight: 1.3 }}>
                I Build Digital Products<br />
                <span className="text-gradient">That Leave Impressions</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.75 }}>
                <p>
                  Electronics and Communication Engineering graduate with nearly one year of professional experience in web development. I specialize in crafting visually engaging, content-rich digital experiences.
                </p>
                <p>
                  Passionate about React, GSAP animations, and building interfaces that don't just work — they <em style={{ color: 'white', fontStyle: 'normal', fontWeight: 600 }}>wow</em>. I blend technical precision with creative storytelling.
                </p>
              </div>
            </div>

            {/* Skill bars */}
            <div
              className="glass"
              style={{
                borderRadius: '2rem',
                border: '1px solid var(--border)',
                padding: '2rem',
              }}
            >
              <div style={{ color: 'var(--accent)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '1.5rem' }}>
                Core Skills
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {skills.map((skill, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ color: skill.color, fontSize: '0.8rem', fontWeight: 700 }}>{skill.level}%</span>
                    </div>
                    <div style={{
                      height: '6px', borderRadius: '100px',
                      background: 'rgba(255,255,255,0.06)', overflow: 'hidden',
                    }}>
                      <div
                        ref={el => barRefs.current[i] = el}
                        style={{
                          height: '100%', width: 0, borderRadius: '100px',
                          background: `linear-gradient(90deg, ${skill.color}, #f0c472)`,
                          boxShadow: `0 0 8px ${skill.color}80`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech pills */}
            <div
              className="glass"
              style={{
                borderRadius: '2rem',
                border: '1px solid var(--border)',
                padding: '2rem',
              }}
            >
              <div style={{ color: 'var(--accent)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '1.25rem' }}>
                Tech Stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {pills.map((pill) => (
                  <span
                    key={pill}
                    style={{
                      background: 'rgba(196,140,74,0.08)',
                      border: '1px solid rgba(196,140,74,0.2)',
                      color: '#e0ae6e',
                      borderRadius: '100px',
                      padding: '0.35rem 0.9rem',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      transition: 'all 0.2s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(196,140,74,0.18)'
                      e.currentTarget.style.borderColor = 'rgba(196,140,74,0.5)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(196,140,74,0.08)'
                      e.currentTarget.style.borderColor = 'rgba(196,140,74,0.2)'
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
