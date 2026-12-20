'use client'
import { useEffect, useRef, useState } from 'react'
import PixelHeart from './PixelHeart'

function RevealOnScroll({ children, className = '', delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity='1'; el.style.transform='translateY(0)'; obs.unobserve(el) }
    }, { threshold: 0.1 })
    el.style.opacity='0'; el.style.transform='translateY(40px)'
    el.style.transition=`opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms,transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

/* ── SVG icons only — no text ─────────────────────────────────────────── */
const IconEmail = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="M2 7l10 7 10-7"/>
  </svg>
)

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const IconLeetCode = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
)

const links = [
  {
    label: 'Email',
    sub:   'raajsawant200@gmail.com',
    href:  'mailto:raajsawant200@gmail.com',
    icon:  <IconEmail />,
    color: '#FF4500',
  },
  {
    label: 'LinkedIn',
    sub:   'raj-sawant-06489a358',
    href:  'https://linkedin.com/in/raj-sawant-06489a358',
    icon:  <IconLinkedIn />,
    color: '#0A66C2',
  },
  {
    label: 'GitHub',
    sub:   'Raj-Sawant',
    href:  'https://github.com/Raj-Sawant',
    icon:  <IconGitHub />,
    color: '#ffffff',
  },
  {
    label: 'LeetCode',
    sub:   'Raj0saw',
    href:  'https://leetcode.com/u/Raj0saw',
    icon:  <IconLeetCode />,
    color: '#FFA116',
  },
]

export default function Contact() {
  const heartRef = useRef<HTMLDivElement>(null)
  const [heartInView, setHeartInView] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const el = heartRef.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setHeartInView(true); obs.unobserve(el) }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="contact" className="bg-black text-white py-28 px-6 relative overflow-hidden">
      {/* bg radial */}
      <svg className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.025] pointer-events-none" viewBox="0 0 500 500" fill="none">
        <circle cx="500" cy="500" r="240" stroke="#FF4500" strokeWidth="1"/>
        <circle cx="500" cy="500" r="180" stroke="#FF4500" strokeWidth="0.5"/>
        <circle cx="500" cy="500" r="120" stroke="#FF4500" strokeWidth="0.5"/>
        <circle cx="500" cy="500" r="60"  stroke="#FF4500" strokeWidth="0.5"/>
      </svg>

      <div className="max-w-[1100px] mx-auto relative z-10">
        <RevealOnScroll delay={100}>
          <div className="flex flex-col lg:flex-row lg:items-end gap-10 lg:gap-16 mb-8">
            <div className="flex-1">
              <h2 className="font-bold leading-[0.92] tracking-tighter"
                style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}>
                Let&apos;s build
                <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>something.</span>
              </h2>
            </div>
            <div ref={heartRef} className="flex-shrink-0 flex flex-col items-center gap-3">
              <PixelHeart inView={heartInView} />
              <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-zinc-700">built with passion</span>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mb-16">
            Open to internships, collaborations, and conversations about AI &amp; full-stack development.
          </p>
        </RevealOnScroll>

        {/* ── Contact pill row ── */}
        <div className="flex flex-wrap gap-3 mb-16">
          {links.map((l, i) => (
            <RevealOnScroll key={l.label} delay={i * 70 + 250}>
              <a href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-zinc-800 bg-zinc-950 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-200 group">
                <span className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-zinc-400 group-hover:text-zinc-200 transition-colors flex-shrink-0">
                  {l.label}
                </span>
                <span className="w-px h-4 bg-zinc-700 flex-shrink-0" />
                <span className="flex-shrink-0 opacity-50 group-hover:opacity-100 transition-all duration-200 group-hover:scale-110"
                  style={{ color: l.color }}>
                  {l.icon}
                </span>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={500}>
          <a href="mailto:raajsawant200@gmail.com"
            className="inline-flex items-center gap-3 bg-[#FF4500] text-white font-semibold text-lg px-10 py-5 rounded-[2px] hover:bg-[#cc3700] transition-colors">
            Start a conversation →
          </a>
        </RevealOnScroll>
      </div>

      {/* ── Scroll to top — only after scrolling past hero ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#FF4500] text-white flex items-center justify-center shadow-lg hover:bg-[#cc3700] hover:scale-110 active:scale-95 transition-all duration-300"
        style={{ opacity: showTop ? 1 : 0, pointerEvents: showTop ? 'auto' : 'none', transform: showTop ? 'scale(1)' : 'scale(0.6)' }}>
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
    </section>
  )
}
