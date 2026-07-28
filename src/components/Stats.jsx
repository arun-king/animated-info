import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const stats = [
  { value: 10, suffix: '+', label: 'Projects Completed', icon: '🚀', color: '#c48c4a' },
  { value: 50, suffix: '+', label: 'Web Pages Created', icon: '📄', color: '#f0c472' },
  { value: 12, suffix: '+', label: 'Technologies Learned', icon: '⚡', color: '#e0ae6e' },
  { value: 10, suffix: ' mo', label: 'Professional Experience', icon: '💼', color: '#10b981' },
]

export default function Stats() {
  const sectionRef = useRef(null)
  const counterRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = counterRefs.current[i]
        if (!el) return
        const obj = { val: 0 }

        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: stat.value,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = Math.round(obj.val) + stat.suffix
              },
            })
          },
        })
      })

      gsap.from('.stat-card', {
        opacity: 0, y: 40, scale: 0.9,
        stagger: 0.12, duration: 0.7, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.stat-card', start: 'top 85%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div className="orb orb-cyan absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] bottom-0 right-0 opacity-15" />
      <div className="site-container">
        <div className="text-center mb-10 sm:mb-12">
          <div className="section-tag mx-auto mb-4">By The Numbers</div>
          <h2 className="heading-lg">
            Impact in <span className="text-gradient">Numbers</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card group">
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div
                ref={el => counterRefs.current[i] = el}
                className="font-display font-black text-3xl sm:text-4xl md:text-5xl mb-1 sm:mb-2 leading-none"
                style={{ color: stat.color }}
              >
                0{stat.suffix}
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
