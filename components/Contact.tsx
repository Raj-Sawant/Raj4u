'use client'
import { useEffect, useRef, useState } from 'react'
import PixelHeart from './PixelHeart'

function RevealOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el) }
    }, { threshold: 0.1 })
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)'
    el.style.transition = `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

// LeetCode icon SVG
const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
)

export default function Contact() {
  const heartRef = useRef<HTMLDivElement>(null)
  const [heartInView, setHeartInView] = useState(false)

  useEffect(() => {
    const el = heartRef.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setHeartInView(true); obs.unobserve(el) }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const links = [
    { label: 'Email', val: 'rajsawant200@gmail.com', href: 'mailto:rajsawant200@gmail.com', icon: null },
    { label: 'LinkedIn', val: 'raj-sawant-06489a358', href: 'https://linkedin.com/in/raj-sawant-06489a358', icon: null },
    { label: 'GitHub', val: 'github.com/Raj-Sawant', href: 'https://github.com/Raj-Sawant', icon: null },
    { label: 'LeetCode', val: 'leetcode.com/u/Raj0saw', href: 'https://leetcode.com/u/Raj0saw', icon: <LeetCodeIcon /> },
  ]

  return (
    <section id="contact" className="bg-black text-white py-28 px-6 relative overflow-hidden">
      {/* Background radial */}
      <svg className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.025] pointer-events-none" viewBox="0 0 500 500" fill="none">
        <circle cx="500" cy="500" r="240" stroke="#FF4500" strokeWidth="1" />
        <circle cx="500" cy="500" r="180" stroke="#FF4500" strokeWidth="0.5" />
        <circle cx="500" cy="500" r="120" stroke="#FF4500" strokeWidth="0.5" />
        <circle cx="500" cy="500" r="60" stroke="#FF4500" strokeWidth="0.5" />
      </svg>

      <div className="max-w-[1100px] mx-auto relative z-10">
        <RevealOnScroll>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-600 mb-6">/ 06 — Get In Touch</p>
        </RevealOnScroll>

        {/* Headline row — text + pixel heart side by side */}
        <RevealOnScroll delay={100}>
          <div className="flex flex-col lg:flex-row lg:items-end gap-10 lg:gap-16 mb-8">
            {/* Left: headline */}
            <div className="flex-1">
              <h2 className="font-bold leading-[0.92] tracking-tighter"
                style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}>
                Let&apos;s build
                <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>something.</span>
              </h2>
            </div>

            {/* Right: pixelated heart draws in line by line */}
            <div ref={heartRef} className="flex-shrink-0 flex flex-col items-center gap-3">
              <PixelHeart inView={heartInView} />
              <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-zinc-700">
                built with passion
              </span>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mb-16">
            Open to internships, collaborations, and conversations about AI &amp; full-stack development.
          </p>
        </RevealOnScroll>

        {/* Contact links */}
        <div className="divide-y divide-zinc-800/60 mb-16">
          {links.map((l, i) => (
            <RevealOnScroll key={l.label} delay={i * 90 + 250}>
              <a href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex justify-between items-center py-6 group hover:pl-3 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.68rem] tracking-[0.15em] uppercase text-zinc-600 w-20">{l.label}</span>
                  {l.icon && <span className="text-zinc-600 group-hover:text-[#FF4500] transition-colors">{l.icon}</span>}
                </div>
                <span className="text-base md:text-lg font-medium text-zinc-300 group-hover:text-[#FF4500] transition-colors">
                  {l.val} →
                </span>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={500}>
          <a href="mailto:rajsawant200@gmail.com"
            className="inline-flex items-center gap-3 bg-[#FF4500] text-white font-semibold text-lg px-10 py-5 rounded-[2px] hover:bg-[#cc3700] transition-colors">
            Start a conversation →
          </a>
        </RevealOnScroll>
      </div>
    </section>
  )
}
