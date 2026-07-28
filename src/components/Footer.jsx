import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current.children, {
        opacity: 0, y: 20,
        stagger: 0.1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 90%' },
      })
    }, footerRef)
    return () => ctx.revert()
  }, [])

  const scrollToSection = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[var(--border)] relative overflow-hidden" style={{ paddingTop: '5rem', paddingBottom: '3.5rem' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 sm:w-96 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50" />
      <div ref={footerRef} className="site-container">
        {/* Top row — stacked on mobile, row on md+ */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-10 sm:mb-12">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <div className="font-display text-2xl sm:text-3xl font-black text-gradient mb-2">AK.</div>
            <p className="text-sm text-[var(--text-muted)] max-w-xs leading-relaxed mx-auto md:mx-0">
              Frontend Developer crafting premium digital experiences with React, AEM, and GSAP.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="nav-link text-sm"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex gap-3 justify-center md:justify-start">
            {[
              { Icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
              { Icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { Icon: FiTwitter, href: 'https://twitter.com', label: 'Twitter' },
              { Icon: FiMail, href: 'mailto:arun.kumar@example.com', label: 'Email' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noreferrer"
                title={label}
                className="w-9 h-9 sm:w-10 sm:h-10 glass rounded-xl flex items-center justify-center border border-[var(--border)] hover:border-[var(--border-glow)] hover:text-white text-[var(--text-muted)] transition-all duration-200 hover:scale-110"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[var(--border)] mb-6 sm:mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[var(--text-muted)] text-center sm:text-left">
          <div>
            © 2025 <span className="text-[var(--accent)]">Arun Kumar</span>. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1">
            Built with
            <span className="text-[var(--accent)] mx-0.5">React</span>+
            <span className="text-[var(--accent)] mx-0.5">GSAP</span>+
            <span className="text-[var(--accent)] mx-0.5">Tailwind</span>
            <span className="ml-1">✨</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
