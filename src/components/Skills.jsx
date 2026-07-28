import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiHtml5, SiCss, SiJavascript, SiBootstrap,
  SiWordpress, SiGit, SiGithub, SiSupabase,
  SiReact,
} from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'

const skillGroups = [
  {
    category: 'Frontend',
    color: '#c48c4a',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E44D26' },
      { name: 'CSS3', icon: SiCss, color: '#264DE4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    category: 'CMS',
    color: '#f0c472',
    skills: [
      {
        name: 'AEM', icon: null, color: '#FF0000',
        customIcon: () => (
          <span className="text-xl font-black" style={{ color: '#FF0000', fontFamily: 'Arial' }}>Ae</span>
        ),
      },
      { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
    ],
  },
  {
    category: 'Tools',
    color: '#e0ae6e',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'VS Code', icon: VscCode, color: '#007ACC' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
    ],
  },
]

function SkillCard({ skill }) {
  const cardRef = useRef(null)
  const Icon = skill.icon
  const CustomIcon = skill.customIcon

  const handleMouseMove = (e) => {
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    const rotX = -(y / rect.height) * 15
    const rotY = (x / rect.width) * 15
    gsap.to(card, { rotateX: rotX, rotateY: rotY, duration: 0.3, ease: 'power1.out', transformPerspective: 600 })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' })
  }

  return (
    <div
      ref={cardRef}
      className="skill-card flex flex-col items-center justify-center gap-2 sm:gap-3 p-4 sm:p-6 text-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${skill.color}18`, border: `1px solid ${skill.color}30` }}
      >
        {CustomIcon ? (
          <CustomIcon />
        ) : Icon ? (
          <Icon size={22} color={skill.color} />
        ) : (
          <span className="text-lg font-bold" style={{ color: skill.color }}>{skill.name[0]}</span>
        )}
      </div>
      <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] leading-tight">{skill.name}</span>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      })

      gsap.from('.skill-group', {
        opacity: 0, y: 50,
        duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.skill-group', start: 'top 85%' },
      })

      gsap.from('.skill-card', {
        opacity: 0, scale: 0.8,
        duration: 0.5, stagger: 0.05, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.skill-card', start: 'top 90%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden">
      <div className="orb orb-cyan absolute w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] bottom-0 left-0 opacity-15" />

      <div className="site-container">
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>Technical Skills</div>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
            My <span className="text-gradient">Toolkit</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            maxWidth: '36rem',
            margin: '0 auto',
            fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
            textAlign: 'center',
            padding: '0 1rem',
          }}>
            Technologies I work with to craft premium digital experiences
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-group">
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5 sm:mb-6 min-w-0">
                <div
                  className="w-2 h-6 rounded-full shrink-0"
                  style={{ background: group.color, boxShadow: `0 0 12px ${group.color}` }}
                />
                <span
                  className="font-display font-semibold text-base sm:text-lg shrink-0"
                  style={{ color: group.color }}
                >
                  {group.category}
                </span>
                <div className="flex-1 h-px bg-[var(--border)] min-w-0" />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
                {group.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
