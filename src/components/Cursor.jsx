import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// ── Star colour palette (gold tones) ─────────────────────────────────────
const STAR_COLORS = ['#fff7c0', '#f5c842', '#ffd700', '#c48c4a', '#ffe066', '#ffb347']

// ── Golden Star Particle ──────────────────────────────────────────────────
function spawnStar(x, y) {
  const wrapper = document.createElement('div')
  wrapper.className = 'cursor-star'

  // Randomise each star
  const size     = Math.random() * 10 + 6           // 6–16 px
  const angle    = Math.random() * Math.PI * 2      // any direction
  const speed    = Math.random() * 60 + 20          // 20–80 px drift
  const duration = Math.random() * 0.6 + 0.5        // 0.5–1.1 s life
  const rotation = (Math.random() - 0.5) * 360      // spin ±180°
  const color    = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
  const dx       = Math.cos(angle) * speed
  const dy       = Math.sin(angle) * speed

  // 4-pointed star SVG
  wrapper.innerHTML = `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"
         xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 4px ${color}) drop-shadow(0 0 8px #f5c84288)">
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"/>
    </svg>`

  Object.assign(wrapper.style, {
    left: x + 'px',
    top:  y + 'px',
  })

  document.body.appendChild(wrapper)

  gsap.fromTo(wrapper,
    { scale: 0.2, rotate: 0, opacity: 1 },
    {
      x: dx,
      y: dy,
      scale: 1,
      rotate: rotation,
      opacity: 0,
      duration,
      ease: 'power2.out',
      onComplete: () => wrapper.remove(),
    }
  )
}

// ── Component ─────────────────────────────────────────────────────────────
export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current

    let mouseX = 0, mouseY = 0
    let ringX  = 0, ringY  = 0
    let lastStarX = 0, lastStarY = 0
    const STAR_DIST = 8   // spawn a star every ~8 px of travel

    // ── Mouse move ──
    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Move the dot instantly
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'power3.out' })

      // Throttle star spawning by distance travelled
      const dx   = mouseX - lastStarX
      const dy   = mouseY - lastStarY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist >= STAR_DIST) {
        const count = Math.floor(dist / STAR_DIST)
        for (let i = 0; i < Math.min(count, 2); i++) {
          spawnStar(mouseX, mouseY)
        }
        lastStarX = mouseX
        lastStarY = mouseY
      }
    }

    // ── Laggy ring ──
    const tick = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      gsap.set(ring, { x: ringX, y: ringY })
    }

    gsap.ticker.add(tick)
    window.addEventListener('mousemove', onMove)

    // ── Hover effects ──
    const addHover    = () => ring.classList.add('hovered')
    const removeHover = () => ring.classList.remove('hovered')

    const bindHover = () => {
      document.querySelectorAll('a, button, .btn-magnetic, .project-card, .skill-card, .nav-link').forEach(el => {
        el.removeEventListener('mouseenter', addHover)
        el.removeEventListener('mouseleave', removeHover)
        el.addEventListener('mouseenter', addHover)
        el.addEventListener('mouseleave', removeHover)
      })
    }

    bindHover()

    const observer = new MutationObserver(bindHover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('mousemove', onMove)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="cursor-dot"  ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
