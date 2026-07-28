import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const PARTICLE_COUNT = 60

function createParticles(canvas) {
  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.4 + 0.1,
    color: Math.random() > 0.6 ? '#c48c4a' : Math.random() > 0.5 ? '#e0ae6e' : '#f0c472',
  }))

  let animId
  function draw() {
    const W = canvas.width
    const H = canvas.height
    ctx.clearRect(0, 0, W, H)
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.color
      ctx.globalAlpha = p.alpha
      ctx.fill()
    })
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = '#c48c4a'
          ctx.globalAlpha = (1 - dist / 100) * 0.07
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }
    ctx.globalAlpha = 1
    animId = requestAnimationFrame(draw)
  }
  draw()
  return () => cancelAnimationFrame(animId)
}

export default function Hero() {
  const sectionRef  = useRef(null)
  const canvasRef   = useRef(null)
  const contentRef  = useRef(null)
  const titleRef    = useRef(null)
  const subtitleRef = useRef(null)
  const buttonsRef  = useRef(null)
  const badgeRef    = useRef(null)
  const orb1Ref     = useRef(null)
  const orb2Ref     = useRef(null)
  const orb3Ref     = useRef(null)

  useEffect(() => {
    const cleanup = createParticles(canvasRef.current)

    const onResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width  = window.innerWidth
        canvasRef.current.height = window.innerHeight
      }
    }
    window.addEventListener('resize', onResize)

    // Use fromTo so start+end states are always explicit (safe with StrictMode)
    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo(contentRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.01 }
    )
    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
    tl.fromTo(titleRef.current.children,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, '-=0.2')
    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
    tl.fromTo(buttonsRef.current.children,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, '-=0.3')

    // Orb idle animations
    gsap.to(orb1Ref.current, { x: 40, y: -30, duration: 8,  repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to(orb2Ref.current, { x: -50, y: 40, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to(orb3Ref.current, { x: 30, y: 30,  duration: 7,  repeat: -1, yoyo: true, ease: 'sine.inOut' })

    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      gsap.to(orb1Ref.current, { x: x * 1.2, y: y * 0.8, duration: 1.5, ease: 'power1.out', overwrite: true })
      gsap.to(orb2Ref.current, { x: -x * 0.8, y: y * 1.2, duration: 2,  ease: 'power1.out', overwrite: true })
    }
    window.addEventListener('mousemove', handleMouse)

    return () => {
      cleanup()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', handleMouse)
      tl.kill()
    }
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: 0,
      }}
      className="grid-bg"
    >
      {/* Particles */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Gradient orbs */}
      <div ref={orb1Ref} className="orb orb-purple" style={{ width: 600, height: 600, top: -128, left: -128 }} />
      <div ref={orb2Ref} className="orb orb-cyan"   style={{ width: 500, height: 500, bottom: -128, right: -128 }} />
      <div ref={orb3Ref} className="orb orb-violet" style={{ width: 400, height: 400, top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

      {/* ── Main content ── */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 860,
          margin: '0 auto',
          padding: 'clamp(5.5rem, 12vh, 8rem) 1.5rem clamp(3.5rem, 6vh, 5rem)',
          textAlign: 'center',
          opacity: 0,
        }}
      >
        {/* Badge */}
        <div ref={badgeRef} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <span className="section-tag" style={{ margin: 0 }}>
            <span style={{
              display: 'inline-block',
              width: 6, height: 6,
              borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 6px #4ade80',
              marginRight: 4,
            }} />
            Available for Work
          </span>
        </div>

        {/* Title */}
        <div
          ref={titleRef}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2.4rem, 7vw, 6.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'block', color: '#f8fafc' }}>
            Crafting Premium
          </div>
          <div
            className="text-gradient-gold"
            style={{ display: 'block' }}
          >
            Digital Experiences
          </div>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.95rem, 1.8vw, 1.125rem)',
            lineHeight: 1.7,
            maxWidth: 580,
            margin: '0 auto 2.5rem',
          }}
        >
          Frontend Developer specializing in{' '}
          <span style={{ color: '#f8fafc', fontWeight: 500 }}>React</span>,{' '}
          <span style={{ color: '#f8fafc', fontWeight: 500 }}>Adobe Experience Manager</span>,{' '}
          <span style={{ color: '#f8fafc', fontWeight: 500 }}>WordPress</span>,{' '}
          and immersive web experiences.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="btn-primary btn-magnetic"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <a
            href="/resume.pdf"
            download
            className="btn-outline btn-magnetic"
          >
            Download Resume ↓
          </a>
          <button
            onClick={() => scrollTo('#contact')}
            className="btn-outline btn-magnetic"
          >
            Contact Me
          </button>
        </div>

        {/* Scroll indicator */}
        <div style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: 'var(--text-muted)' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
          <div
            className="scroll-indicator"
            style={{
              width: 20, height: 32,
              border: '1px solid var(--border)',
              borderRadius: 999,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: 6,
            }}
          >
            <div style={{ width: 4, height: 6, background: 'var(--accent)', borderRadius: 2 }} />
          </div>
        </div>
      </div>
    </section>
  )
}
