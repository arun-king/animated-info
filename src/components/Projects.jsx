import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'

const projects = [
  {
    id: 1,
    title: 'Cinematic Portfolio',
    description: 'World-class developer portfolio with GSAP animations, particle systems, custom cursor, and premium UI/UX design.',
    longDesc: 'A meticulously crafted portfolio website inspired by Apple, Linear, and Stripe aesthetics. Features a particle canvas hero, scroll-triggered GSAP animations, glassmorphism components, and a cinematic page loader.',
    tags: ['React', 'GSAP', 'Tailwind', 'Framer Motion', 'Lenis'],
    color: '#c48c4a',
    gradient: 'from-indigo-500/20 to-purple-500/20',
    icon: '🎬',
    features: ['Custom cursor with magnetic effect', 'Canvas particle system', 'ScrollTrigger animations', 'Responsive glassmorphism UI', 'Cinematic page loader'],
    challenges: 'Achieving 60fps while running GSAP ScrollTrigger, Lenis smooth scroll, and canvas animations simultaneously required careful optimization using will-change and RAF management.',
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Restaurant Management System',
    description: 'Full-stack restaurant management app with order tracking, table management, menu builder, and real-time updates.',
    longDesc: 'A comprehensive restaurant management system built with React and Supabase. Handles order management, table reservations, inventory tracking, and staff roles with real-time database sync.',
    tags: ['React', 'Supabase', 'JavaScript', 'CSS', 'Bootstrap'],
    color: '#f0c472',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    icon: '🍽️',
    features: ['Real-time order updates with Supabase', 'Table management system', 'Menu builder & inventory', 'Staff role management', 'Print-ready bill generation'],
    challenges: 'Implementing real-time synchronization across multiple dashboard views required careful Supabase subscription management to avoid memory leaks.',
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'iPhone Scroll Animation',
    description: 'Apple-inspired scroll animation website recreating the iconic iPhone product page with pinned canvas animations.',
    longDesc: "Recreated Apple's iconic iPhone product page scroll animations using GSAP ScrollTrigger and canvas. Features a 3D model transition, feature reveals, and color picker with smooth scroll storytelling.",
    tags: ['JavaScript', 'GSAP', 'HTML5 Canvas', 'CSS', 'ScrollTrigger'],
    color: '#e0ae6e',
    gradient: 'from-violet-500/20 to-purple-500/20',
    icon: '📱',
    features: ['Canvas-based 3D model animation', 'Pinned scroll sections', 'GSAP ScrollTrigger storytelling', 'Color variant picker', 'Apple-quality micro-interactions'],
    challenges: "Canvas frame-by-frame animation synced with GSAP's scrub ScrollTrigger required precise image sequence loading and canvas compositing.",
    demo: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Responsive Landing Pages',
    description: 'Collection of premium, pixel-perfect landing pages for SaaS, agencies, and digital products with modern design.',
    longDesc: 'A collection of high-conversion landing pages built with semantic HTML, CSS animations, and responsive layouts. Each page demonstrates best practices in modern web design and performance optimization.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'WordPress'],
    color: '#10b981',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    icon: '🎨',
    features: ['Mobile-first responsive design', 'CSS animations & transitions', 'SEO optimized structure', 'Cross-browser compatibility', 'Performance optimized'],
    challenges: 'Creating pixel-perfect designs that work flawlessly across all screen sizes and browsers while maintaining clean, semantic HTML structure.',
    demo: '#',
    github: '#',
  },
]

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
    gsap.fromTo(contentRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 }
    )

    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [])

  const handleClose = () => {
    gsap.to(contentRef.current, { y: 40, opacity: 0, duration: 0.3 })
    gsap.to(modalRef.current, { opacity: 0, duration: 0.3, delay: 0.1, onComplete: onClose })
  }

  return (
    <div
      className="modal-overlay"
      ref={modalRef}
      onClick={e => e.target === modalRef.current && handleClose()}
    >
      <div className="modal-content" ref={contentRef}>
        {/* Header */}
        <div
          className="relative rounded-t-3xl flex items-start justify-between gap-4"
          style={{ 
            padding: '2rem',
            background: `linear-gradient(135deg, ${project.color}15 0%, transparent 100%)` 
          }}
        >
          <div className="min-w-0">
            <div className="text-4xl sm:text-5xl" style={{ marginBottom: '0.75rem' }}>{project.icon}</div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white" style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base">{project.longDesc}</p>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full border border-[var(--border)] hover:border-[var(--border-glow)] transition-colors shrink-0 mt-1"
            style={{ padding: '0.5rem' }}
            aria-label="Close modal"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '2rem' }}>
          {/* Tags */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]" style={{ marginBottom: '0.75rem' }}>Technologies</div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="tech-badge">{tag}</span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]" style={{ marginBottom: '0.75rem' }}>Key Features</div>
            <div className="grid sm:grid-cols-2" style={{ gap: '0.5rem' }}>
              {project.features.map((f, i) => (
                <div key={i} className="flex text-sm text-[var(--text-secondary)]" style={{ gap: '0.5rem' }}>
                  <span style={{ color: project.color }}>✦</span> {f}
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]" style={{ marginBottom: '0.75rem' }}>Technical Challenges</div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.challenges}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row" style={{ gap: '0.75rem', paddingTop: '0.5rem' }}>
            <a href={project.demo} className="btn-primary flex items-center justify-center gap-2 text-sm">
              <FiExternalLink size={16} /> Live Demo
            </a>
            <a href={project.github} className="btn-outline flex items-center justify-center gap-2 text-sm">
              <FiGithub size={16} /> Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        opacity: 0, y: 60, scale: 0.95,
        duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.project-card', start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative overflow-hidden">
      <div className="orb orb-purple absolute w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] top-0 left-0 opacity-10" />
      <div className="site-container">
        <div ref={sectionRef} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem', marginInline: 'auto' }}>Portfolio</div>
          <h2 className="heading-lg" style={{ marginBottom: '1.25rem' }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            maxWidth: '36rem',
            margin: '0 auto',
            textAlign: 'center',
            fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
            padding: '0 1rem'
          }}>
            A selection of my best work — each project crafted with precision and passion
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group cursor-pointer glass rounded-3xl overflow-hidden border border-[var(--border)] hover:border-[var(--border-glow)] transition-all duration-300 flex flex-col h-full"
              style={{ background: 'rgba(255,255,255,0.02)' }}
              onClick={() => setActiveProject(project)}
            >
              {/* Card image area */}
              <div
                className={`relative h-48 sm:h-56 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden shrink-0 border-b border-[var(--border)]`}
              >
                <div className="text-6xl sm:text-7xl group-hover:scale-110 transition-transform duration-500 float-anim">
                  {project.icon}
                </div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 50%, ${project.color}20 0%, transparent 70%)` }}
                />
                
                {/* Tech Badges on Image */}
                <div className="absolute flex flex-wrap gap-2" style={{ bottom: '1rem', left: '1rem' }}>
                  {project.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 font-medium tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-grow" style={{ padding: '1.75rem' }}>
                <div className="flex items-start justify-between gap-4" style={{ marginBottom: '1.25rem' }}>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-gradient transition-all duration-300 min-w-0">
                    {project.title}
                  </h3>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}
                  >
                    <FiExternalLink size={16} style={{ color: project.color }} />
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed flex-grow" style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  {project.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-4" style={{ paddingTop: '0.5rem' }}>
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveProject(project) }}
                    className="text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 hover:scale-105"
                    style={{ 
                      padding: '0.625rem 1.25rem',
                      background: 'rgba(196,140,74,0.15)', 
                      color: '#c48c4a', 
                      border: '1px solid rgba(196,140,74,0.3)' 
                    }}
                  >
                    View Details
                  </button>
                  <div className="flex gap-3 ml-auto">
                    <a
                      href={project.github}
                      onClick={e => e.stopPropagation()}
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-white hover:border-[var(--border-glow)] transition-all duration-300"
                      aria-label="GitHub"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FiGithub size={18} />
                    </a>
                    <a
                      href={project.demo}
                      onClick={e => e.stopPropagation()}
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-white hover:border-[var(--border-glow)] transition-all duration-300"
                      aria-label="Live Demo"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FiExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}
