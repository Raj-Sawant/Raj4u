'use client'
import { useEffect, useRef, useState } from 'react'

function RevealOnScroll({ children, className = '', delay = 0, style }: {
  children: React.ReactNode; className?: string; delay?: number; style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el) }
    }, { threshold: 0.1 })
    el.style.opacity = '0'; el.style.transform = 'translateY(32px)'
    el.style.transition = `opacity 0.6s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.6s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className} style={style}>{children}</div>
}

const BadgeSVG = ({ code, accent }: { code: string; accent: string }) => (
  <svg viewBox="0 0 52 52" fill="none" className="w-10 h-10 flex-shrink-0">
    <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" stroke={accent} strokeWidth="1.5" fill="none" />
    <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" fill={accent} fillOpacity="0.05" />
    <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle"
      fontSize={code.length > 3 ? '7' : '9'} fill={accent} fontFamily="monospace" fontWeight="700">
      {code}
    </text>
  </svg>
)

const certs = [
  { code: 'AWS',  accent: '#FF9900', title: 'Prompt Engineering',                    issuer: 'Amazon Web Services',         skills: ['Prompt Engineering'],           dark: false },
  { code: 'MSFT', accent: '#00a2ed', title: 'Career Essentials in GenAI',            issuer: 'Microsoft & LinkedIn',         skills: ['AI Ethics', 'Gen AI'],          dark: true  },
  { code: 'OCI',  accent: '#f80000', title: 'OCI 2025 AI Foundation',                issuer: 'Oracle',                       skills: ['Cloud', 'AI Foundation'],       dark: false },
  { code: 'GFG',  accent: '#2f8d46', title: 'Full Stack Web Dev',                    issuer: 'GeeksForGeeks',                skills: ['Express.js', 'MongoDB'],        dark: false },
  { code: 'IIT',  accent: '#003087', title: 'Java Training',                         issuer: 'Spoken Tutorial, IIT Bombay',  skills: ['Java'],                         dark: false },
  { code: 'AI',   accent: '#c96442', title: 'Claude Code in Action',                 issuer: 'Anthropic',                    skills: ['Git'],                          dark: false },
  { code: 'ISRO', accent: '#FF6B00', title: 'Bharatiya Antariksh Hackathon 2026',    issuer: 'ISRO & Hack2skill',            skills: ['Space Tech', 'AI'],             dark: false },
  { code: 'MCP',  accent: '#c96442', title: 'Model Context Protocol: Advanced',      issuer: 'Anthropic',                    skills: ['MCP', 'AI'],                    dark: false },
  { code: 'SNW',  accent: '#29B5E8', title: 'Intro to Modern Data Engineering',      issuer: 'Snowflake & GeeksForGeeks',    skills: ['Snowflake', 'Data Eng'],        dark: false },
  { code: 'FLY',  accent: '#1a7c5a', title: 'Backend AI Engineering',               issuer: 'FlyRank Corp.',                skills: ['AI Backend', 'Python'],         dark: false },
  { code: 'UDM',  accent: '#A435F0', title: 'AI Engineer Explorer Certificate',      issuer: 'Udemy — School of AI',         skills: ['AI Engineering'],               dark: false },
]

const allHackathons = [
  { place: '1st Place',  placeColor: '#f59e0b', title: 'Hawkthon',          org: 'Universal AI University',                       detail: 'Most Creative Entry · Mini Creative Solution Award'  },
  { place: '2nd Place',  placeColor: '#94a3b8', title: 'Tech Sprint — GDG PHCET', org: 'Google Developer Group · PHCET',           detail: 'Built Student2Job — AI Placement Portal'             },
  { place: 'Top 8',      placeColor: '#FF4500', title: 'Asperia',           org: 'Pillai HOC College of Engineering & Technology', detail: 'National Level Project Competition'                  },
  { place: 'Top 10',     placeColor: '#71717a', title: 'Aarohan 1.0',       org: 'Ramrao Adik Institute of Technology',            detail: 'National Level Hackathon'                            },
  { place: 'Top 10',     placeColor: '#71717a', title: 'Paradox — SIESGST', org: 'SIES Graduate School of Technology',             detail: 'National Level Hackathon'                            },
]

const VISIBLE_CERTS = 3
const VISIBLE_HACK  = 3

export default function Certifications() {
  const [certsExpanded, setCertsExpanded] = useState(false)
  const [hackExpanded,  setHackExpanded]  = useState(false)

  const visibleCerts = certsExpanded ? certs            : certs.slice(0, VISIBLE_CERTS)
  const visibleHack  = hackExpanded  ? allHackathons    : allHackathons.slice(0, VISIBLE_HACK)

  return (
    <section id="certifications" className="bg-white text-black py-24 px-6">
      <div className="max-w-[1100px] mx-auto">

        {/* ── Section header ── */}
        <RevealOnScroll>
          <h2 className="font-bold tracking-tight mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Certifications
          </h2>
          <div className="h-px bg-zinc-200 mb-12" />
        </RevealOnScroll>

        {/* ── Cert cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {visibleCerts.map((c, i) => (
            <RevealOnScroll key={c.code} delay={i * 60}
              className="relative overflow-hidden border border-zinc-100 hover:border-zinc-300 transition-colors"
              style={c.dark ? { background: '#09090b' } : { background: '#fafafa' }}>
              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: c.accent }} />
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <BadgeSVG code={c.code} accent={c.accent} />
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-semibold leading-snug mb-0.5 ${c.dark ? 'text-white' : 'text-black'}`}>
                      {c.title}
                    </h3>
                    <p className="text-xs text-zinc-400">{c.issuer}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.skills.map(s => (
                    <span key={s} className="font-mono text-[0.58rem] px-1.5 py-0.5"
                      style={{ border: `1px solid ${c.accent}40`, color: c.accent, background: `${c.accent}06` }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* View more certs */}
        <div className="mb-16">
          <button
            onClick={() => setCertsExpanded(v => !v)}
            className="font-mono text-[0.72rem] text-zinc-400 hover:text-black transition-colors">
            {certsExpanded ? 'Show less' : `View ${certs.length - VISIBLE_CERTS} more certifications`}
          </button>
        </div>

        {/* ── Hackathon section ── */}
        <RevealOnScroll>
          <h2 className="font-bold tracking-tight mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Hackathon Track Record
          </h2>
          <div className="h-px bg-zinc-200 mb-8" />
        </RevealOnScroll>

        {/* SIH — always shown, special row */}
        <RevealOnScroll>
          <div className="grid grid-cols-[80px_1fr_auto] md:grid-cols-[90px_1fr_200px] items-center gap-4 py-4 border-b-2 border-zinc-200 mb-1">
            <span className="font-mono text-xs font-black" style={{ color: '#138808' }}>3rd Place</span>
            <div>
              <span className="font-semibold text-sm text-black">Smart India Hackathon 2026</span>
              <span className="text-zinc-400 text-xs ml-2 hidden sm:inline">PHCET Internal Round</span>
            </div>
            <span className="font-mono text-xs text-zinc-400 text-right hidden md:block">Govt. of India · 2026</span>
          </div>
        </RevealOnScroll>

        {/* Other rows */}
        <div className="mb-6">
          {visibleHack.map((h, i) => (
            <RevealOnScroll key={h.title} delay={i * 50}>
              <div className="grid grid-cols-[80px_1fr_auto] md:grid-cols-[90px_1fr_200px] items-center gap-4 py-4 border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                <span className="font-mono text-xs font-bold" style={{ color: h.placeColor }}>
                  {h.place}
                </span>
                <div className="min-w-0">
                  <span className="font-semibold text-sm text-black">{h.title}</span>
                  <span className="text-zinc-400 text-xs ml-2 hidden sm:inline">{h.detail}</span>
                </div>
                <span className="font-mono text-xs text-zinc-400 text-right hidden md:block truncate">
                  {h.org}
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mb-4">
          <button
            onClick={() => setHackExpanded(v => !v)}
            className="font-mono text-[0.72rem] text-zinc-400 hover:text-black transition-colors">
            {hackExpanded ? 'Show less' : `View ${allHackathons.length - VISIBLE_HACK} more`}
          </button>
        </div>

      </div>
    </section>
  )
}
