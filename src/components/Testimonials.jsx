import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Project Manager',
    company: 'Digital Agency',
    text: "Arun's attention to detail and his ability to translate designs into pixel-perfect, animated web pages is exceptional. His work on our AEM project was delivered ahead of schedule with outstanding quality.",
    avatar: 'SM',
    color: '#c48c4a',
  },
  {
    name: 'Rahul Verma',
    role: 'Lead Developer',
    company: 'Tech Startup',
    text: "Working with Arun was a great experience. He understood complex CMS workflows quickly and contributed meaningfully to our content publishing pipeline. His WordPress skills are solid and reliable.",
    avatar: 'RV',
    color: '#f0c472',
  },
  {
    name: 'Priya Sharma',
    role: 'UX Designer',
    company: 'Creative Studio',
    text: "Arun brings both technical skill and creative sensibility to his work. The animations he implemented on our portfolio site are buttery smooth and truly cinematic. He has a great eye for detail.",
    avatar: 'PS',
    color: '#e0ae6e',
  },
  {
    name: 'James Carter',
    role: 'Product Owner',
    company: 'SaaS Company',
    text: "Arun consistently delivered high-quality work and was always proactive in suggesting improvements. His understanding of modern frontend practices and CMS platforms makes him a versatile asset to any team.",
    avatar: 'JC',
    color: '#10b981',
  },
]

export default function Testimonials() {
  const sectionRef  = useRef(null)
  const headingRef  = useRef(null)
  const cardRef     = useRef(null)
  const intervalRef = useRef(null)
  const [active, setActive] = useState(0)

  const goTo = (idx) => {
    gsap.to(cardRef.current, {
      opacity: 0, y: 16, duration: 0.22, ease: 'power2.in',
      onComplete: () => {
        setActive(idx)
        gsap.fromTo(cardRef.current,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
        )
      },
    })
  }

  const next = () => goTo((active + 1) % testimonials.length)
  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length)

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [active])

  // Scroll entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      })
      gsap.from(cardRef.current, {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: cardRef.current, start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const t = testimonials[active]

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-purple absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] top-0 right-0 opacity-10 pointer-events-none" />
      <div className="orb orb-cyan   absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bottom-0 left-0 opacity-10 pointer-events-none" />

      <div className="site-container">

        {/* ── Section heading ── */}
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            Testimonials
          </div>
          <h2 className="heading-lg">
            What People <span className="text-gradient">Say</span>
          </h2>
        </div>

        {/* ── Card ── */}
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div
            ref={cardRef}
            className="glass-strong"
            style={{
              borderRadius: 28,
              border: '1px solid var(--border)',
              padding: 'clamp(2rem, 5vw, 3.5rem)',
              textAlign: 'center',
              position: 'relative',
              marginBottom: '2rem',
            }}
          >
            {/* Quote mark */}
            <div style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(3.5rem, 8vw, 5rem)',
              lineHeight: 1,
              color: t.color,
              opacity: 0.35,
              marginBottom: '1.25rem',
              userSelect: 'none',
            }}>
              "
            </div>

            {/* Quote text */}
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(0.95rem, 1.8vw, 1.125rem)',
              lineHeight: 1.8,
              maxWidth: 580,
              margin: '0 auto 2.25rem',
            }}>
              {t.text}
            </p>

            {/* Author */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.875rem',
            }}>
              {/* Avatar */}
              <div style={{
                width: 48, height: 48, flexShrink: 0,
                borderRadius: '50%',
                background: `${t.color}20`,
                border: `2px solid ${t.color}50`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '0.8rem',
                color: t.color,
              }}>
                {t.avatar}
              </div>

              {/* Name + role */}
              <div style={{ textAlign: 'left' }}>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  color: '#f8fafc',
                  fontSize: '1rem',
                  lineHeight: 1.3,
                }}>
                  {t.name}
                </div>
                <div style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginTop: 2,
                }}>
                  {t.role} · {t.company}
                </div>
              </div>
            </div>

            {/* Subtle accent line at bottom */}
            <div style={{
              position: 'absolute',
              bottom: 0, left: '10%', right: '10%',
              height: 1,
              background: `linear-gradient(90deg, transparent, ${t.color}60, transparent)`,
              borderRadius: 1,
            }} />
          </div>

          {/* ── Controls ── */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.25rem',
          }}>
            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              style={{
                width: 40, height: 40,
                borderRadius: '50%',
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'none',
                transition: 'border-color 0.2s, color 0.2s',
                fontSize: '1rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-glow)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
            >
              ←
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{
                    width: i === active ? 24 : 8,
                    height: 8,
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'none',
                    background: i === active ? t.color : 'var(--border)',
                    opacity: i === active ? 1 : 0.5,
                    transition: 'width 0.3s, background 0.3s, opacity 0.3s',
                    padding: 0,
                  }}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              aria-label="Next testimonial"
              style={{
                width: 40, height: 40,
                borderRadius: '50%',
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'none',
                transition: 'border-color 0.2s, color 0.2s',
                fontSize: '1rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-glow)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
