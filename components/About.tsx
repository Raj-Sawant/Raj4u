'use client'
import { useEffect, useRef } from 'react'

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
    el.style.transition=`opacity .7s cubic-bezier(.16,1,.3,1) ${delay}ms,transform .7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

/* ── Each tech item: name, brand color, and its own SVG icon ──────────── */
type Tech = { name: string; color: string; bg: string; icon: React.ReactNode }

const TECH: Tech[] = [
  {
    name: 'Java', color: '#f89820', bg: '#1a1200',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M13 6s-2.5 3.5-1 6c1.5 2.5 5 3 5 6.5s-3.5 4.5-3.5 4.5" stroke="#f89820" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 22s-1 1.5 4 2.5 9 1 9-1.5" stroke="#5382a1" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M8 26s-1 1.5 5 2 10 .5 10-2" stroke="#5382a1" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  },
  {
    name: 'HTML5', color: '#E44D26', bg: '#1a0800',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M5 4l2.5 22L16 29l8.5-3L27 4H5z" fill="#E44D26" fillOpacity="0.15" stroke="#E44D26" strokeWidth="1.4"/>
      <path d="M16 24.5l6.5-1.8 1.8-13.7H16" fill="#E44D26" fillOpacity="0.08"/>
      <text x="10" y="20" fontSize="9" fill="#E44D26" fontFamily="monospace" fontWeight="bold">5</text>
    </svg>
  },
  {
    name: 'CSS3', color: '#264de4', bg: '#00001a',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M5 4l2.5 22L16 29l8.5-3L27 4H5z" fill="#264de4" fillOpacity="0.15" stroke="#264de4" strokeWidth="1.4"/>
      <text x="10" y="20" fontSize="9" fill="#264de4" fontFamily="monospace" fontWeight="bold">3</text>
    </svg>
  },
  {
    name: 'MySQL', color: '#00758F', bg: '#001a1f',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <ellipse cx="16" cy="9" rx="10" ry="4" stroke="#00758F" strokeWidth="1.4"/>
      <path d="M6 9v14c0 2 4.5 4 10 4s10-2 10-4V9" stroke="#00758F" strokeWidth="1.4"/>
      <path d="M6 16c0 2 4.5 3.5 10 3.5S26 18 26 16" stroke="#00758F" strokeWidth="1" strokeDasharray="3 2"/>
    </svg>
  },
  {
    name: 'Python', color: '#4B8BBE', bg: '#000d1a',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5">
      <path d="M16 4C11 4 9 7 9 10v3h7v1H8s-3.5 0-3.5 6S7 26 7 26h3v-3s-.2-3 3-3h7c2 0 3.5-1.5 3.5-3.5V10c0-2.5-2.5-6-7.5-6zm-1.5 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" fill="#4B8BBE"/>
      <path d="M16 28c5 0 7.5-3 7.5-6v-3h-7v-1h8s3.5 0 3.5-6S25 6 25 6h-3v3s.2 3-3 3h-7C9.5 12 8 13.5 8 15.5V22c0 2.5 2.5 6 7.5 6zm1.5-3.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="#FFD43B"/>
    </svg>
  },
  {
    name: 'JavaScript', color: '#F7DF1E', bg: '#1a1800',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5">
      <rect width="32" height="32" rx="3" fill="#F7DF1E" fillOpacity="0.12"/>
      <rect x="1" y="1" width="30" height="30" rx="2.5" stroke="#F7DF1E" strokeWidth="1.2"/>
      <text x="6" y="23" fontSize="14" fontWeight="bold" fill="#F7DF1E" fontFamily="monospace">JS</text>
    </svg>
  },
  {
    name: 'TypeScript', color: '#3178C6', bg: '#00091a',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5">
      <rect width="32" height="32" rx="3" fill="#3178C6" fillOpacity="0.15"/>
      <rect x="1" y="1" width="30" height="30" rx="2.5" stroke="#3178C6" strokeWidth="1.2"/>
      <text x="4" y="23" fontSize="14" fontWeight="bold" fill="#3178C6" fontFamily="monospace">TS</text>
    </svg>
  },
  {
    name: 'React', color: '#61DAFB', bg: '#001a1f',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <circle cx="16" cy="16" r="3" fill="#61DAFB"/>
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.4"/>
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 16 16)"/>
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 16 16)"/>
    </svg>
  },
  {
    name: 'Next.js', color: '#ffffff', bg: '#111111',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <circle cx="16" cy="16" r="13" stroke="#fff" strokeWidth="1.4"/>
      <path d="M11 10v12l10-12.5v12" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  },
  {
    name: 'Node.js', color: '#68A063', bg: '#001200',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <polygon points="16,3 29,10 29,23 16,30 3,23 3,10" stroke="#68A063" strokeWidth="1.5"/>
      <text x="9" y="21" fontSize="8.5" fill="#68A063" fontFamily="monospace" fontWeight="bold">JS</text>
    </svg>
  },
  {
    name: 'Express', color: '#999999', bg: '#111111',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="3" stroke="#666" strokeWidth="1"/>
      <text x="5" y="22" fontSize="11" fill="#aaa" fontFamily="monospace" fontWeight="bold">ex</text>
    </svg>
  },
  {
    name: 'MongoDB', color: '#47A248', bg: '#001200',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M16 3C16 3 8 10 8 18s4.5 9 7 10v-7l1 1.5 1-1.5v7c2.5-1 7-2 7-10S16 3 16 3z" fill="#47A248" fillOpacity="0.7" stroke="#47A248" strokeWidth="0.8"/>
    </svg>
  },
  {
    name: 'Git', color: '#F05032', bg: '#1a0500',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <circle cx="8"  cy="8"  r="3.5" stroke="#F05032" strokeWidth="1.5"/>
      <circle cx="24" cy="8"  r="3.5" stroke="#F05032" strokeWidth="1.5"/>
      <circle cx="8"  cy="24" r="3.5" stroke="#F05032" strokeWidth="1.5"/>
      <path d="M11.5 8h9M8 11.5v9" stroke="#F05032" strokeWidth="1.5"/>
      <path d="M11.5 24L22 9" stroke="#F05032" strokeWidth="1.5"/>
    </svg>
  },
  {
    name: 'GitHub', color: '#aaaaaa', bg: '#111111',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M16 3C9 3 3 9 3 16c0 5.7 3.7 10.6 8.9 12.3.6.1.8-.3.8-.6v-2.1c-3.5.8-4.3-1.7-4.3-1.7-.6-1.5-1.4-1.9-1.4-1.9-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.5 1.3a12 12 0 016.4 0c2.4-1.6 3.5-1.3 3.5-1.3.7 1.7.3 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.5.4.9 1.2.9 2.4v3.5c0 .3.2.7.8.6C25.3 26.6 29 21.7 29 16c0-7-6-13-13-13z" fill="#aaaaaa"/>
    </svg>
  },
  {
    name: 'Docker', color: '#2496ED', bg: '#00091a',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <rect x="3"  y="11" width="6" height="5" rx="1" stroke="#2496ED" strokeWidth="1.3"/>
      <rect x="11" y="11" width="6" height="5" rx="1" stroke="#2496ED" strokeWidth="1.3"/>
      <rect x="19" y="11" width="6" height="5" rx="1" stroke="#2496ED" strokeWidth="1.3"/>
      <rect x="11" y="5"  width="6" height="5" rx="1" stroke="#2496ED" strokeWidth="1.3"/>
      <path d="M3 19c0 4 5 6 13 6s17-2 17-7" stroke="#2496ED" strokeWidth="1.3"/>
      <circle cx="26" cy="12" r="2" fill="#2496ED" opacity="0.7"/>
    </svg>
  },
  {
    name: 'AWS', color: '#FF9900', bg: '#1a0f00',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M6 15s0-5 5-5M26 15s0-5-5-5M11 15h10" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M4 22h24" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M8 19L4 22M24 19l4 3" stroke="#FF9900" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  },
  {
    name: 'Linux', color: '#FCC624', bg: '#1a1400',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M16 4c-3 0-7 4-7 12 0 4 1.5 7 3 9l-2 3h12l-2-3c1.5-2 3-5 3-9 0-8-4-12-7-12z" stroke="#FCC624" strokeWidth="1.3" fill="#FCC624" fillOpacity="0.1"/>
      <circle cx="13" cy="14" r="1.5" fill="#FCC624"/>
      <circle cx="19" cy="14" r="1.5" fill="#FCC624"/>
    </svg>
  },
  {
    name: 'VS Code', color: '#007ACC', bg: '#00091a',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M23 4L9 17l-6-4-2 2 8 7L3 29l3 1 5-4 12 5 6-3V7L23 4z" stroke="#007ACC" strokeWidth="1.3" fill="#007ACC" fillOpacity="0.1"/>
      <path d="M23 4v24M9 17l14-13" stroke="#007ACC" strokeWidth="1"/>
    </svg>
  },
  {
    name: 'NumPy', color: '#013243', bg: '#000d12',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <rect x="4" y="4" width="24" height="24" rx="2" stroke="#4dabcf" strokeWidth="1.3"/>
      <path d="M4 16h24M16 4v24" stroke="#4dabcf" strokeWidth="1" strokeDasharray="3 2"/>
      <text x="8" y="21" fontSize="7.5" fill="#4dabcf" fontFamily="monospace" fontWeight="bold">NP</text>
    </svg>
  },
  {
    name: 'TensorFlow', color: '#FF6F00', bg: '#1a0c00',
    icon: <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
      <path d="M16 4L6 9.5v13L16 28l10-5.5v-13L16 4z" stroke="#FF6F00" strokeWidth="1.3" fill="#FF6F00" fillOpacity="0.08"/>
      <path d="M16 4v24M6 9.5l20 13M26 9.5L6 22.5" stroke="#FF6F00" strokeWidth="0.8" opacity="0.5"/>
    </svg>
  },
]

/* ── 3 rows — each offset for visual variety ─────────────────────────── */
const ROW1 = TECH.slice(0, 7)
const ROW2 = TECH.slice(7, 14)
const ROW3 = TECH.slice(14)

/* ── Single pill ─────────────────────────────────────────────────────── */
function Pill({ t }: { t: Tech }) {
  return (
    <div
      className="flex-shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-full cursor-default select-none
                 transition-all duration-200 hover:scale-105 hover:brightness-125"
      style={{
        background: t.bg,
        border: `1px solid ${t.color}28`,
        boxShadow: `0 0 0 0 ${t.color}`,
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px ${t.color}40` }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}
    >
      {t.icon}
      <span className="font-mono text-[0.67rem] font-medium whitespace-nowrap" style={{ color: t.color }}>
        {t.name}
      </span>
    </div>
  )
}

/* ── Marquee strip ───────────────────────────────────────────────────── */
function Strip({ items, cls, dur }: { items: Tech[]; cls: string; dur: string }) {
  const rep = [...items, ...items, ...items, ...items]
  return (
    <div className="flex overflow-hidden py-1">
      <div className={`flex gap-2.5 ${cls}`} style={{ animationDuration: dur }}>
        {rep.map((t, i) => <Pill key={i} t={t} />)}
      </div>
    </div>
  )
}

/* ── Animated card background SVG ───────────────────────────────────── */
function CardBgSVG() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 420 580" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="cg2" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0L0 0 0 28" fill="none" stroke="#FF4500" strokeWidth="0.35"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cg2)" opacity="0.06"/>
      <g style={{ transformOrigin:'380px 70px', animation:'spin-cw 18s linear infinite' }}>
        <circle cx="380" cy="70" r="65" stroke="#FF4500" strokeWidth="0.9" strokeDasharray="7 9" opacity="0.22"/>
        <circle cx="380" cy="5"  r="3" fill="#FF4500" opacity="0.5"/>
      </g>
      <g style={{ transformOrigin:'50px 490px', animation:'spin-ccw 26s linear infinite' }}>
        <circle cx="50" cy="490" r="58" stroke="#FF4500" strokeWidth="0.8" strokeDasharray="5 11" opacity="0.18"/>
        <circle cx="50" cy="432" r="2.5" fill="#FF4500" opacity="0.4"/>
      </g>
      <style>{`
        @keyframes spin-cw  { from{transform:rotate(0deg)}  to{transform:rotate(360deg)}  }
        @keyframes spin-ccw { from{transform:rotate(0deg)}  to{transform:rotate(-360deg)} }
      `}</style>
    </svg>
  )
}

export default function About() {
  return (
    <section id="about" className="bg-white text-black py-28 px-6">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* ── Left ── */}
        <RevealOnScroll>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-400 mb-6">/ 01 — Who I Am</p>
          <h2 className="font-bold leading-[1.02] tracking-tighter mb-8"
            style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>
            Code is my<br /><em className="not-italic text-[#FF4500]">native language.</em>
          </h2>
          <p className="text-zinc-600 text-lg leading-[1.75] mb-4">
            I&apos;m Raj — an AI Engineer and Full Stack Developer currently pursuing B.E. in
            Computer Engineering at Pillai HOC College (2024–2028). Intern at Cognifyz Technologies,
            hackathon addict, and builder of things that matter.
          </p>
          <p className="text-zinc-600 text-lg leading-[1.75] mb-10">
            My stack spans the MERN ecosystem, machine learning, cloud infra, and generative AI.
            I don&apos;t just learn technologies — I deploy them.
          </p>
          <div className="flex gap-10 py-8 border-t border-b border-zinc-200 mb-10">
            {[
              { num: '2x', label: 'Hackathon\nWinner' },
              { num: '4x', label: 'National\nFinalist' },
              { num: '19+', label: 'Repos on\nGitHub' },
            ].map(s => (
              <div key={s.num}>
                <span className="font-mono text-5xl font-bold text-[#FF4500] block leading-none">{s.num}</span>
                <span className="font-mono text-[0.7rem] tracking-widest uppercase text-zinc-400 mt-1 block whitespace-pre-line">{s.label}</span>
              </div>
            ))}
          </div>
          <a href="https://github.com/Raj-Sawant" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 border-2 border-black text-black font-semibold px-6 py-3 rounded-[2px] hover:bg-black hover:text-white transition-colors text-sm">
            View GitHub →
          </a>
        </RevealOnScroll>

        {/* ── Right: Profile Card ── */}
        <RevealOnScroll delay={150}>
          <div className="relative bg-[#090909] border border-zinc-800 overflow-hidden">
            <CardBgSVG />

            {/* Corner brackets */}
            {([
              ['top-0 left-0',     'M0,0 L42,0 L42,4 L4,4 L4,42 L0,42 Z',          '1'],
              ['top-0 right-0',    'M42,0 L0,0 L0,4 L38,4 L38,42 L42,42 Z',         '0.35'],
              ['bottom-0 right-0', 'M42,42 L0,42 L0,38 L38,38 L38,0 L42,0 Z',       '1'],
              ['bottom-0 left-0',  'M0,42 L42,42 L42,38 L4,38 L4,0 L0,0 Z',         '0.35'],
            ] as [string, string, string][]).map(([pos, d, op], i) => (
              <svg key={i} className={`absolute w-10 h-10 z-20 ${pos}`} viewBox="0 0 42 42">
                <path d={d} fill="#FF4500" opacity={op}/>
              </svg>
            ))}

            {/* Avatar + info */}
            <div className="relative z-10 p-7 pb-5">
              <div className="flex items-center gap-5 mb-5">
                {/* Real photo with styled frame */}
                <div className="relative w-[72px] h-[72px] flex-shrink-0">
                  {/* Spinning dashed ring */}
                  <svg viewBox="0 0 80 80" className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                    <circle cx="40" cy="40" r="37" stroke="#FF4500" strokeWidth="1.5"
                      strokeDasharray="5 4" fill="none"
                      style={{ transformOrigin:'40px 40px', animation:'spin-cw 10s linear infinite' }}/>
                  </svg>
                  {/* Photo */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/raj.jpg"
                    alt="Raj Kisan Sawant"
                    className="w-full h-full rounded-full object-cover object-top border-2 border-zinc-800"
                    style={{ display: 'block' }}
                  />
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold leading-tight">Raj Kisan Sawant</h3>
                  <p className="text-zinc-500 text-xs font-mono mt-0.5">he/him · Mumbai, India</p>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {['AI Engineer','Full Stack','MERN'].map(t => (
                      <span key={t} className="font-mono text-[0.58rem] border border-[#FF4500]/40 text-[#FF4500] px-1.5 py-0.5 rounded-[2px] bg-[#FF4500]/5">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 py-2 rounded-[2px]">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0"/>
                <span className="font-mono text-[0.6rem] text-zinc-400 tracking-widest">OPEN TO OPPORTUNITIES</span>
              </div>
            </div>

            {/* Separator */}
            <div className="relative z-10 mx-7 h-px bg-gradient-to-r from-transparent via-[#FF4500]/30 to-transparent"/>

            {/* ── Full photo above tech stack ── */}
            <div className="relative z-10 mx-7 mt-5 mb-1 overflow-hidden rounded-[2px]"
              style={{ height: '200px' }}>
              {/* Corner brackets on photo */}
              <svg className="absolute top-0 left-0 w-7 h-7 z-10" viewBox="0 0 28 28">
                <path d="M0,0 L28,0 L28,3 L3,3 L3,28 L0,28 Z" fill="#FF4500"/>
              </svg>
              <svg className="absolute bottom-0 right-0 w-7 h-7 z-10" viewBox="0 0 28 28">
                <path d="M28,28 L0,28 L0,25 L25,25 L25,0 L28,0 Z" fill="#FF4500"/>
              </svg>
              {/* Orange gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-16 z-10"
                style={{ background: 'linear-gradient(to top, rgba(9,9,9,0.95), transparent)' }}/>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/raj.jpg"
                alt="Raj Kisan Sawant"
                className="w-full h-full object-cover object-top"
                style={{ filter: 'contrast(1.05) brightness(0.92)' }}
              />
              {/* Name overlay at bottom */}
              <div className="absolute bottom-3 left-4 z-20">
                <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[#FF4500]">Raj Kisan Sawant</p>
              </div>
            </div>

            {/* ── 3 marquee rows of brand-colored pills ── */}
            <div className="relative z-10 py-4 overflow-hidden space-y-1.5">
              <p className="font-mono text-[0.58rem] tracking-[0.18em] uppercase text-zinc-600 px-7 mb-3">
                Tech Stack
              </p>
              <Strip items={ROW1} cls="animate-marquee"         dur="26s" />
              <Strip items={ROW2} cls="animate-marquee-mid"     dur="34s" />
              <Strip items={ROW3} cls="animate-marquee-reverse" dur="20s" />
            </div>

            {/* Bottom link */}
            <div className="relative z-10 px-7 py-4 border-t border-zinc-800/70 flex justify-between items-center">
              <a href="https://github.com/Raj-Sawant" target="_blank" rel="noreferrer"
                className="font-mono text-[0.62rem] text-zinc-600 hover:text-[#FF4500] transition-colors tracking-wider">
                github.com/Raj-Sawant →
              </a>
              <span className="font-mono text-[0.58rem] text-zinc-700">2024 — present</span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
