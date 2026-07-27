'use client'
import { useEffect, useRef } from 'react'

function RevealOnScroll({ children, className = '', delay = 0, style }: {
  children: React.ReactNode; className?: string; delay?: number; style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el) }
    }, { threshold: 0.1 })
    el.style.opacity = '0'; el.style.transform = 'translateY(36px)'
    el.style.transition = `opacity 0.65s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.65s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className} style={style}>{children}</div>
}

/* ── Cert badge SVGs ───────────────────────────────────────────────────── */
const BadgeSVG = ({ code, accent }: { code: string; accent: string }) => (
  <svg viewBox="0 0 52 52" fill="none" className="w-12 h-12 flex-shrink-0">
    {/* outer hex */}
    <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" stroke={accent} strokeWidth="1.5" fill="none" />
    {/* inner hex */}
    <polygon points="26,8 42,17 42,35 26,44 10,35 10,17" stroke={accent} strokeWidth="0.6" fill="none" opacity="0.3" />
    {/* fill */}
    <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" fill={accent} fillOpacity="0.06" />
    <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle"
      fontSize={code.length > 3 ? '7' : '9'} fill={accent} fontFamily="monospace" fontWeight="700">
      {code}
    </text>
  </svg>
)

/* ── Corner-bracket card border ─────────────────────────────────────── */
const CornerBrackets = ({ color = '#FF4500', size = 16 }: { color?: string; size?: number }) => (
  <>
    <svg className="absolute top-0 left-0" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <path d={`M0,0 L${size},0 L${size},3 L3,3 L3,${size} L0,${size} Z`} fill={color} />
    </svg>
    <svg className="absolute top-0 right-0" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <path d={`M${size},0 L0,0 L0,3 L${size - 3},3 L${size - 3},${size} L${size},${size} Z`} fill={color} opacity="0.4" />
    </svg>
    <svg className="absolute bottom-0 right-0" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <path d={`M${size},${size} L0,${size} L0,${size - 3} L${size - 3},${size - 3} L${size - 3},0 L${size},0 Z`} fill={color} />
    </svg>
    <svg className="absolute bottom-0 left-0" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <path d={`M0,${size} L${size},${size} L${size},${size - 3} L3,${size - 3} L3,0 L0,0 Z`} fill={color} opacity="0.4" />
    </svg>
  </>
)

const certs = [
  { code: 'AWS', accent: '#FF9900', title: 'Prompt Engineering', issuer: 'Amazon Web Services', skills: ['Prompt Engineering'], dark: false },
  { code: 'MSFT', accent: '#00a2ed', title: 'Career Essentials in GenAI', issuer: 'Microsoft & LinkedIn', skills: ['AI Ethics', 'Copilot', 'Gen AI'], dark: true },
  { code: 'OCI', accent: '#f80000', title: 'OCI 2025 AI Foundation', issuer: 'Oracle · Oct 2025', skills: ['Cloud', 'AI Foundation', '+4'], dark: false },
  { code: 'GFG', accent: '#2f8d46', title: 'Full Stack Web Dev', issuer: 'GeeksForGeeks — Skillup', skills: ['Express.js', 'MongoDB', 'Node'], dark: false },
  { code: 'IIT', accent: '#003087', title: 'Java Training', issuer: 'Spoken Tutorial, IIT Bombay', skills: ['Java'], dark: false },
  { code: 'AI', accent: '#c96442', title: 'Claude Code in Action', issuer: 'Anthropic · Sep 2025', skills: ['Git', 'Vibe Coding'], dark: false },
]

/* ── Hackathon medal graphics ─────────────────────────────────────────── */
const TrophySVG = () => (
  <svg viewBox="0 0 100 120" fill="none" className="w-24 h-28 flex-shrink-0">
    <circle cx="50" cy="52" r="38" fill="#f59e0b" fillOpacity="0.07" />
    {/* Cup */}
    <path d="M28 18 Q25 52 50 66 Q75 52 72 18 Z" stroke="#f59e0b" strokeWidth="2" fill="#f59e0b" fillOpacity="0.08" />
    {/* Handles */}
    <path d="M28 26 Q14 26 14 40 Q14 54 28 50" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M72 26 Q86 26 86 40 Q86 54 72 50" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    {/* Stem + base */}
    <line x1="50" y1="66" x2="50" y2="88" stroke="#f59e0b" strokeWidth="2" />
    <rect x="36" y="88" width="28" height="5" rx="2" fill="#f59e0b" fillOpacity="0.5" stroke="#f59e0b" strokeWidth="1" />
    <rect x="32" y="93" width="36" height="4" rx="1.5" fill="#f59e0b" fillOpacity="0.35" stroke="#f59e0b" strokeWidth="1" />
    {/* Crown star */}
    <polygon points="50,4 52.5,11 60,11 54,15.5 56.5,22.5 50,18 43.5,22.5 46,15.5 40,11 47.5,11"
      fill="#f59e0b" fillOpacity="0.9" />
    {/* Inner label */}
    <text x="50" y="48" textAnchor="middle" fontSize="10" fill="#f59e0b" fontFamily="monospace" fontWeight="700">1ST</text>
  </svg>
)

const MedalSVG = ({ rank, color }: { rank: string; color: string }) => (
  <svg viewBox="0 0 100 120" fill="none" className="w-24 h-28 flex-shrink-0">
    {/* Ribbon */}
    <path d="M36 8 L50 28 L64 8" stroke={color} strokeWidth="2" fill="none" />
    <rect x="33" y="6" width="34" height="10" rx="3" fill={color} fillOpacity="0.35" />
    {/* Medal disc */}
    <circle cx="50" cy="72" r="36" fill={color} fillOpacity="0.07" />
    <circle cx="50" cy="72" r="34" stroke={color} strokeWidth="2" />
    <circle cx="50" cy="72" r="26" stroke={color} strokeWidth="0.8" strokeDasharray="5 4" />
    <circle cx="50" cy="72" r="18" fill={color} fillOpacity="0.1" />
    {/* Rank text */}
    <text x="50" y="65" textAnchor="middle" fontSize="8" fill={color} fontFamily="monospace" fontWeight="700">TOP</text>
    <text x="50" y="80" textAnchor="middle" fontSize="20" fill={color} fontFamily="monospace" fontWeight="700">{rank}</text>
  </svg>
)

const hackathons = [
  {
    graphic: <TrophySVG />,
    place: '1st Place',
    placeColor: '#f59e0b',
    bgAccent: 'from-amber-50 to-white',
    borderColor: 'border-amber-200',
    title: 'Hawkthon',
    org: 'Universal AI University',
    detail: 'Mini Creative Solution Award · Most Creative Entry',
  },
  {
    graphic: <MedalSVG rank="8" color="#FF4500" />,
    place: 'Top 8',
    placeColor: '#FF4500',
    bgAccent: 'from-orange-50 to-white',
    borderColor: 'border-orange-200',
    title: 'Asperia',
    org: 'Pillai HOC College of Engineering & Technology',
    detail: 'Project Competition — National Level',
  },
  {
    graphic: <MedalSVG rank="10" color="#71717a" />,
    place: 'Top 10',
    placeColor: '#71717a',
    bgAccent: 'from-zinc-50 to-white',
    borderColor: 'border-zinc-200',
    title: 'Aarohan 1.0',
    org: 'Ramrao Adik Institute of Technology',
    detail: 'National Level Hackathon',
  },
  {
    graphic: <MedalSVG rank="10" color="#71717a" />,
    place: 'Top 10',
    placeColor: '#71717a',
    bgAccent: 'from-zinc-50 to-white',
    borderColor: 'border-zinc-200',
    title: 'Paradox — SIESGST',
    org: 'SIES Graduate School of Technology',
    detail: 'National Level Hackathon',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="bg-white text-black py-28 px-6">
      <div className="max-w-[1280px] mx-auto">

        <RevealOnScroll>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-400 mb-6">/ 05 — Credentials</p>
          <h2 className="font-bold leading-[1.05] tracking-tighter mb-16" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            Certifications &amp;<br />Achievements
          </h2>
        </RevealOnScroll>

        {/* ── Cert cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-28">
          {certs.map((c, i) => (
            <RevealOnScroll key={c.code} delay={i * 70}
              className="relative overflow-hidden group"
              style={c.dark ? { background: '#09090b', color: '#fff' } : { background: '#fff' }}>

              {/* Outer border with gradient top accent */}
              <div className="absolute inset-0 rounded-[2px] pointer-events-none"
                style={{ border: `1.5px solid ${c.dark ? '#27272a' : '#e4e4e7'}`, borderTopColor: c.accent, borderTopWidth: 3 }} />

              {/* Corner brackets */}
              <CornerBrackets color={c.accent} size={14} />

              {/* Bg radial glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-5"
                style={{ background: c.accent, transform: 'translate(30%, -30%)' }} />

              <div className="relative z-10 p-7">
                {/* Top row */}
                <div className="flex items-start gap-4 mb-5">
                  <BadgeSVG code={c.code} accent={c.accent} />
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-base font-bold leading-snug tracking-tight mb-1 ${c.dark ? 'text-white' : 'text-black'}`}>
                      {c.title}
                    </h3>
                    <p className="text-sm text-zinc-400 truncate">{c.issuer}</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px mb-4" style={{ background: `linear-gradient(to right, ${c.accent}40, transparent)` }} />

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5">
                  {c.skills.map(s => (
                    <span key={s}
                      className="font-mono text-[0.6rem] px-2 py-0.5 rounded-[2px]"
                      style={{ border: `1px solid ${c.accent}50`, color: c.accent, background: `${c.accent}08` }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* ── Hackathons ── */}
        <RevealOnScroll>
          <div className="border-t-2 border-black pt-16 mb-12">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-400 mb-3">4x National Finalist</p>
            <h2 className="font-bold leading-[1.0] tracking-tighter" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)' }}>
              Hackathon<br />Track Record
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hackathons.map((h, i) => (
            <RevealOnScroll key={h.title} delay={i * 90}>
              <div className={`relative flex items-center gap-6 p-7 border ${h.borderColor} bg-gradient-to-br ${h.bgAccent} overflow-hidden group`}>
                {/* 3-border accent top */}
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: h.placeColor }} />

                {/* Big watermark number */}
                <span className="absolute right-5 bottom-2 font-mono font-bold leading-none opacity-[0.05] select-none pointer-events-none"
                  style={{ fontSize: '6rem', color: h.placeColor }}>
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Medal */}
                <div className="flex-shrink-0">{h.graphic}</div>

                {/* Text */}
                <div className="flex-1 relative z-10">
                  <span className="font-mono font-bold block mb-2"
                    style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: h.placeColor, lineHeight: 1 }}>
                    {h.place}
                  </span>
                  <h4 className="font-bold tracking-tight leading-tight mb-1"
                    style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)' }}>
                    {h.title}
                  </h4>
                  <p className="text-sm text-zinc-500 font-medium mb-1">{h.org}</p>
                  <p className="font-mono text-[0.62rem] tracking-widest uppercase text-zinc-400">{h.detail}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
