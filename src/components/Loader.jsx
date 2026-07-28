import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)
  const fillRef = useRef(null)
  const counterRef = useRef(null)
  const logoRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        })
      },
    })

    // Count up
    const obj = { val: 0 }
    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) counterRef.current.textContent = Math.round(obj.val) + '%'
        if (fillRef.current) fillRef.current.style.width = obj.val + '%'
      },
    }, 0)

    // Logo reveal
    tl.from(logoRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power3.out',
    }, 0)

    // Text reveal
    tl.from(textRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.5,
      ease: 'power2.out',
    }, 0.2)

    tl.to([logoRef.current, textRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: 'power2.in',
    }, 1.9)
  }, [])

  return (
    <div className="loader" ref={loaderRef}>
      {/* Logo */}
      <div ref={logoRef} className="text-center mb-2">
        <div className="font-display text-4xl font-bold text-gradient mb-1">AK</div>
        <div className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase">
          Arun Kumar
        </div>
      </div>

      {/* Progress */}
      <div className="flex flex-col items-center gap-3">
        <div className="loader-progress-bar">
          <div className="loader-progress-fill" ref={fillRef} />
        </div>
        <div
          ref={counterRef}
          className="font-mono text-xs text-[var(--text-muted)] tracking-widest"
        >
          0%
        </div>
      </div>

      {/* Subtitle */}
      <div
        ref={textRef}
        className="font-body text-xs text-[var(--text-muted)] tracking-[0.2em] uppercase mt-2"
      >
        Loading Experience
      </div>
    </div>
  )
}
