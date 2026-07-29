import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiGit, SiWordpress,
  SiBootstrap, SiGithub, SiSupabase,
} from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'

const showcaseCards = [
  {
    title: 'Scroll Storytelling',
    desc: 'ScrollTrigger-powered narrative that reveals content as you scroll, creating a cinematic experience.',
    icon: '📜',
    color: '#c48c4a',
  },
  {
    title: 'Clip-Path Reveals',
    desc: 'Text and images revealed using animated clip-path transitions for a premium editorial feel.',
    icon: '✂️',
    color: '#e0ae6e',
  },
  {
    title: 'Stagger Animations',
    desc: 'Orchestrated stagger effects that create visual rhythm and guide user attention naturally.',
    icon: '⚡',
    color: '#f0c472',
  },
  {
    title: 'Magnetic Buttons',
    desc: 'Buttons that magnetically attract the cursor on hover using GSAP mouse tracking.',
    icon: '🧲',
    color: '#10b981',
  },
  {
    title: 'Parallax Layers',
    desc: 'Multi-layer parallax backgrounds that create depth and dimension while scrolling.',
    icon: '🌊',
    color: '#f59e0b',
  },
  {
    title: 'Image Reveals',
    desc: 'Cinematic image reveals using scale and clip-path animations triggered on scroll.',
    icon: '🖼️',
    color: '#ec4899',
  },
]

const floatingIcons = [
  { Icon: SiReact, color: '#61DAFB', delay: 0 },
  { Icon: SiHtml5, color: '#E44D26', delay: 0.5 },
  { Icon: SiCss, color: '#264DE4', delay: 1 },
  { Icon: SiJavascript, color: '#F7DF1E', delay: 1.5 },
  { Icon: SiGit, color: '#F05032', delay: 2 },
  { Icon: SiWordpress, color: '#21759B', delay: 2.5 },
  { Icon: SiBootstrap, color: '#7952B3', delay: 0.3 },
  { Icon: SiGithub, color: '#ffffff', delay: 0.8 },
  { Icon: SiSupabase, color: '#3ECF8E', delay: 1.3 },
  { Icon: VscCode, color: '#007ACC', delay: 1.8 },
]

export default function GSAPShowcase() {
  const sectionRef    = useRef(null)
  const titleRef      = useRef(null)
  const floatingRef   = useRef(null)
  const orbitRef      = useRef(null)
  const clipRef       = useRef(null)
  const marqueeRef    = useRef(null)
  const parallaxRef   = useRef(null)
  const iconRefs      = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0, y: 50,
        duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' },
      })


      // Clip path reveal wrapper
      gsap.from(clipRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: clipRef.current, start: 'top 80%' },
      })

      // Seamless Marquee
      gsap.to(marqueeRef.current, {
        xPercent: -33.3333,
        duration: 12,
        repeat: -1,
        ease: "none"
      });

      // Orbit container continuous rotation
      gsap.to(orbitRef.current, {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none"
      });
      // Counter-rotation so icons stay upright
      gsap.to(iconRefs.current, {
        rotation: -360,
        duration: 35,
        repeat: -1,
        ease: "none"
      });

      // Floating icons - Circular layout
      const radius = window.innerWidth < 640 ? 110 : 160;
      const numIcons = floatingIcons.length;

      iconRefs.current.forEach((el, i) => {
        if (!el) return;
        const angle = (i / numIcons) * Math.PI * 2;
        const baseX = Math.cos(angle) * radius;
        const baseY = Math.sin(angle) * radius;
        
        el.dataset.baseX = baseX;
        el.dataset.baseY = baseY;

        // Set initial circular position relative to the center
        gsap.set(el, { x: baseX, y: baseY, xPercent: -50, yPercent: -50, left: '50%', top: '50%' });

        const duration = 3 + Math.random() * 2;
        // Start gentle wobble around base position
        gsap.to(el, {
          x: baseX + (Math.random() - 0.5) * 20,
          y: baseY + (Math.random() - 0.5) * 20,
          duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.2,
        });
      });

      gsap.to(parallaxRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.showcase-card', {
        opacity: 0, scale: 0.85, y: 30,
        stagger: 0.1, duration: 0.6, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.showcase-card', start: 'top 90%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleIconHover = (e, index) => {
    const el = iconRefs.current[index];
    if (!el) return;

    // Get vector from cursor to element center
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let dx = centerX - e.clientX;
    let dy = centerY - e.clientY;
    
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
      dx = (Math.random() - 0.5) * 10;
      dy = (Math.random() - 0.5) * 10;
    }

    const length = Math.sqrt(dx * dx + dy * dy);
    const pushDist = 120; // Distance to escape
    
    // Normalize and scale
    const normDx = (dx / length) * pushDist;
    const normDy = (dy / length) * pushDist;

    // Inverse rotation to account for the parent orbit container's rotation
    const orbitRot = gsap.getProperty(orbitRef.current, "rotation") || 0;
    const angleRad = -orbitRot * (Math.PI / 180);
    const localDx = normDx * Math.cos(angleRad) - normDy * Math.sin(angleRad);
    const localDy = normDx * Math.sin(angleRad) + normDy * Math.cos(angleRad);
    
    const currentX = gsap.getProperty(el, "x");
    const currentY = gsap.getProperty(el, "y");
    
    const targetX = currentX + localDx;
    const targetY = currentY + localDy;

    // Kill ONLY x and y animations so rotation continues
    gsap.killTweensOf(el, "x,y");

    // Fly away
    gsap.to(el, {
      x: targetX,
      y: targetY,
      duration: 0.35,
      ease: "power2.out",
      onComplete: () => {
        // Return to normal
        const baseX = parseFloat(el.dataset.baseX);
        const baseY = parseFloat(el.dataset.baseY);
        
        gsap.to(el, {
          x: baseX + (Math.random() - 0.5) * 20,
          y: baseY + (Math.random() - 0.5) * 20,
          duration: 1.5,
          ease: "elastic.out(1, 0.4)",
          onComplete: () => {
            // Resume infinite float
            gsap.to(el, {
              x: baseX + (Math.random() - 0.5) * 20,
              y: baseY + (Math.random() - 0.5) * 20,
              duration: 3 + Math.random() * 2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut'
            });
          }
        });
      }
    });
  };

  return (
    <section id="gsap-showcase" ref={sectionRef} className="relative overflow-hidden">
      {/* Parallax bg */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(196,140,74,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Intro */}
      <div>
        <div className="site-container">
          <div ref={titleRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-tag" style={{ display: 'inline-flex', marginBottom: '1.25rem', marginInline: 'auto' }}>Animation Mastery</div>
            <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
              GSAP <span className="text-gradient">Showcase</span>
            </h2>
            <p style={{
              color: 'var(--text-secondary)',
              maxWidth: '36rem',
              margin: '0 auto',
              textAlign: 'center',
              fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
              padding: '0 1rem'
            }}>
              Demonstrating advanced animation capabilities that elevate user experience
            </p>
          </div>

          {/* Marquee Banner */}
          <div 
            style={{ width: '100%', maxWidth: '1000px', margin: '0 auto 2rem auto' }}
            className="overflow-hidden rounded-2xl border border-[var(--border)]"
          >
            <div
              ref={clipRef}
              className="relative h-16 sm:h-24 flex items-center overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #c48c4a 0%, #e0ae6e 50%, #f0c472 100%)' }}
            >
              <div ref={marqueeRef} className="flex whitespace-nowrap" style={{ width: 'max-content' }}>
                {Array(4).fill('Scroll • Animate • Inspire • Create • Design • Build • ').map((text, i) => (
                  <div key={i} className="font-display text-2xl sm:text-3xl md:text-4xl font-black px-4"
                    style={{ color: '#0a0a1e' }}>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>


          {/* Floating Icons */}
          <div
            ref={floatingRef}
            className="relative h-[320px] sm:h-[420px] rounded-3xl border border-[var(--border)] overflow-hidden"
            style={{ 
              width: '100%', 
              maxWidth: '1000px', 
              margin: '0 auto 2.5rem auto',
              background: 'radial-gradient(circle at 50% 50%, rgba(196,140,74,0.06) 0%, transparent 60%)' 
            }}
          >
            {/* Center element */}
            <div 
              className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[var(--border)] flex items-center justify-center bg-black/20 backdrop-blur-md z-10 pointer-events-none"
              style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            >
              <span className="text-xl sm:text-2xl">✨</span>
            </div>

            {/* Rotating Orbit Container */}
            <div ref={orbitRef} className="absolute w-full h-full" style={{ left: 0, top: 0 }}>
              {floatingIcons.map(({ Icon, color }, i) => (
                <div
                  key={i}
                  ref={el => iconRefs.current[i] = el}
                  onMouseEnter={(e) => handleIconHover(e, i)}
                  className="absolute flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl cursor-pointer hover:border-[var(--border-glow)] transition-colors z-20"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={24} color={color} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}
