import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const experiences = [
  {
    period: '2024 – 2025',
    role: 'Adobe Experience Manager Content Author',
    company: 'AEM Enterprise Project',
    type: 'CMS',
    color: '#c48c4a',
    responsibilities: [
      'Created and structured web pages using AEM page templates',
      'Edited and maintained existing page content and layouts',
      'Published content following organizational approval workflows',
      'Managed and organized assets in the Digital Asset Manager (DAM)',
      'Implemented reusable components across multiple page types',
      'Authored Content Fragments and Experience Fragments',
      'Collaborated closely with frontend developers on component design',
    ],
    tags: ['AEM', 'DAM', 'Content Fragments', 'Experience Fragments', 'Publishing Workflow'],
  },
  {
    period: '2023 – 2024',
    role: 'WordPress Developer Intern',
    company: 'Web Agency Project',
    type: 'Development',
    color: '#f0c472',
    responsibilities: [
      'Created and designed new website pages using WordPress CMS',
      'Updated and refreshed existing website content regularly',
      'Maintained site health, backups, and performance',
      'Fixed layout issues and ensured cross-browser compatibility',
      'Worked with themes, child themes, and custom CSS',
      'Installed and configured plugins for extended functionality',
    ],
    tags: ['WordPress', 'PHP', 'CSS', 'Plugins', 'Themes'],
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const cardsRef   = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        gsap.from(card, {
          opacity: 0, y: 50, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 82%' },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative overflow-hidden">
      <div className="orb orb-purple absolute w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] top-0 right-0 opacity-15" />

      <div className="site-container">
        {/* ── Section heading ── */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="section-tag" style={{ margin: '0 auto 1rem' }}>Work History</div>
          <h2 className="heading-lg">
            Professional <span className="text-gradient">Experience</span>
          </h2>
        </div>

        {/* ── Timeline column ── */}
        <div style={{ position: 'relative', paddingLeft: 'clamp(2rem, 5vw, 3rem)' }}>

          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: 8,
            bottom: 8,
            width: 1,
            background: 'linear-gradient(to bottom, #c48c4a, #f0c472, transparent)',
          }} />

          {/* Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {experiences.map((exp, i) => (
              <div
                key={i}
                ref={el => cardsRef.current[i] = el}
                style={{ position: 'relative' }}
              >
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: '-2.9rem',
                  top: '1.5rem',
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: exp.color,
                  border: '2px solid var(--bg-primary)',
                  boxShadow: `0 0 14px ${exp.color}`,
                  zIndex: 1,
                }} />

                {/* Card */}
                <div
                  className="glass-strong experience-card"
                  style={{
                    borderRadius: 20,
                    border: '1px solid var(--border)',
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-glow)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  {/* ── Top meta row ── */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <span style={{
                      fontFamily: 'monospace',
                      fontSize: '0.75rem',
                      padding: '0.3rem 0.9rem',
                      borderRadius: 999,
                      background: `${exp.color}18`,
                      color: exp.color,
                      border: `1px solid ${exp.color}35`,
                      whiteSpace: 'nowrap',
                    }}>
                      {exp.period}
                    </span>
                    <span style={{
                      fontSize: '0.72rem',
                      padding: '0.3rem 0.75rem',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-muted)',
                    }}>
                      {exp.type}
                    </span>
                  </div>

                  {/* ── Role + company ── */}
                  <h3 style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                    color: '#f8fafc',
                    marginBottom: '0.35rem',
                    lineHeight: 1.3,
                  }}>
                    {exp.role}
                  </h3>

                  <p style={{
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: exp.color,
                    marginBottom: '1.5rem',
                  }}>
                    {exp.company}
                  </p>

                  {/* ── Responsibilities ── */}
                  <ul style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                    marginBottom: '1.75rem',
                    paddingLeft: 0,
                    listStyle: 'none',
                  }}>
                    {exp.responsibilities.map((r, j) => (
                      <li key={j} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.65rem',
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                      }}>
                        <span style={{
                          display: 'inline-block',
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background: exp.color,
                          marginTop: '0.45rem',
                          flexShrink: 0,
                        }} />
                        {r}
                      </li>
                    ))}
                  </ul>

                  {/* ── Tags ── */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {exp.tags.map(tag => (
                      <span key={tag} className="tech-badge">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
