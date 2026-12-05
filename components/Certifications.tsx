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
  { code: 'ISRO', accent: '#FF6B00', title: 'Bharatiya Antariksh Hackathon 2026', issuer: 'ISRO & Hack2skill', skills: ['Space Tech', 'Innovation', 'AI'], dark: false },
  { code: 'MCP', accent: '#c96442', title: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', skills: ['MCP', 'AI', 'Advanced'], dark: false },
  { code: 'SNW', accent: '#29B5E8', title: 'Intro to Modern Data Engineering', issuer: 'Snowflake & GeeksForGeeks', skills: ['Snowflake', 'Data Eng', 'SQL'], dark: false },
  { code: 'FLY', accent: '#1a7c5a', title: 'Backend AI Engineering', issuer: 'FlyRank Corp. · Sep 2026', skills: ['AI Backend', 'Python', 'LLMs'], dark: false },
  { code: 'UDM', accent: '#A435F0', title: 'AI Engineer Explorer Certificate', issuer: 'Udemy — School of AI · Nov 2026', skills: ['AI Engineering', 'LLMs', '12.5h'], dark: false },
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
    sih: false,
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
    sih: false,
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
    sih: false,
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
    sih: false,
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

        {/* ── LeetCode 50 Days Badge ── */}
        <RevealOnScroll>
          <div className="border-t-2 border-black pt-16 mb-12">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-400 mb-3">Competitive Programming</p>
            <h2 className="font-bold leading-[1.0] tracking-tighter mb-10" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)' }}>
              LeetCode<br />Milestone
            </h2>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <div className="relative overflow-hidden mb-28" style={{ background: '#0a0a0a', border: '1px solid #1f1f1f' }}>

            {/* Animated bg grid */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{ backgroundImage: 'linear-gradient(#FFA116 1px, transparent 1px), linear-gradient(90deg, #FFA116 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px]"
              style={{ background: 'linear-gradient(to right, #FFA116, #22c55e, transparent)' }} />

            {/* Corner brackets */}
            <CornerBrackets color="#FFA116" size={16} />

            {/* Radial glow top-right */}
            <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none opacity-10 rounded-full"
              style={{ background: 'radial-gradient(circle, #FFA116 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
            {/* Radial glow bottom-left */}
            <div className="absolute bottom-0 left-0 w-56 h-56 pointer-events-none opacity-5 rounded-full"
              style={{ background: 'radial-gradient(circle, #22c55e 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

            <div className="relative z-10 flex flex-col lg:flex-row">

              {/* ── LEFT: Badge + rank ── */}
              <div className="flex-shrink-0 flex flex-col items-center justify-center gap-6 px-12 py-12 lg:border-r lg:border-zinc-800">
                {/* Badge */}
                <div className="relative">
                  <svg viewBox="0 0 140 140" fill="none" className="w-36 h-36">
                    {/* outer glow ring */}
                    <circle cx="70" cy="70" r="65" stroke="#FFA116" strokeWidth="1" opacity="0.15" />
                    {/* Hexagon outer */}
                    <polygon points="70,6 122,36 122,104 70,134 18,104 18,36"
                      stroke="#FFA116" strokeWidth="2" fill="none" />
                    {/* Hexagon inner */}
                    <polygon points="70,18 110,42 110,98 70,122 30,98 30,42"
                      stroke="#FFA116" strokeWidth="0.8" fill="#FFA116" fillOpacity="0.04" />
                    {/* Green fill bottom-right */}
                    <clipPath id="hexclip">
                      <polygon points="70,6 122,36 122,104 70,134 18,104 18,36" />
                    </clipPath>
                    <ellipse cx="105" cy="105" r="38" fill="#22c55e" fillOpacity="0.18" clipPath="url(#hexclip)" />
                    {/* 50 */}
                    <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle"
                      fontSize="38" fill="#FFA116" fontFamily="monospace" fontWeight="900"
                      style={{ letterSpacing: '-2px' }}>50</text>
                    {/* DAYS */}
                    <text x="50%" y="66%" textAnchor="middle" dominantBaseline="middle"
                      fontSize="13" fill="#FFA116" fontFamily="monospace" fontWeight="700" opacity="0.75"
                      letterSpacing="4">DAYS</text>
                    {/* sparkles */}
                    {[[20,20],[120,18],[125,118],[16,110]].map(([cx,cy],i) => (
                      <g key={i}>
                        <line x1={cx} y1={cy-5} x2={cx} y2={cy+5} stroke="#FFA116" strokeWidth="1.2" opacity="0.4" />
                        <line x1={cx-5} y1={cy} x2={cx+5} y2={cy} stroke="#FFA116" strokeWidth="1.2" opacity="0.4" />
                      </g>
                    ))}
                  </svg>
                  {/* pulse ring */}
                  <div className="absolute inset-0 rounded-full animate-ping opacity-[0.06]"
                    style={{ background: '#FFA116', animationDuration: '2.5s' }} />
                </div>

                <div className="text-center">
                  <p className="font-mono text-[0.6rem] tracking-[0.3em] uppercase text-zinc-600 mb-1">Most Recent Badge</p>
                  <p className="font-bold text-white text-lg tracking-tight">50 Days Badge 2026</p>
                  <p className="font-mono text-[0.6rem] text-[#FFA116] tracking-widest mt-1">LEETCODE · 2026</p>
                </div>
              </div>

              {/* ── RIGHT: Stats ── */}
              <div className="flex-1 p-8 lg:p-12 flex flex-col justify-between gap-8">

                {/* Top: title + sub */}
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-1 h-8 rounded-full" style={{ background: 'linear-gradient(to bottom, #FFA116, #22c55e)' }} />
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-white">Solving 50+ Days in 2026</h3>
                      <p className="font-mono text-[0.65rem] text-zinc-500 tracking-widest uppercase mt-0.5">138 submissions · past year</p>
                    </div>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Problems Solved', value: '126', sub: '/ 4124', color: '#FFA116' },
                    { label: 'Active Days', value: '75', sub: 'total', color: '#22c55e' },
                    { label: 'Max Streak', value: '22', sub: 'days', color: '#60a5fa' },
                  ].map(stat => (
                    <div key={stat.label} className="relative overflow-hidden p-4"
                      style={{ background: '#111', border: `1px solid ${stat.color}22` }}>
                      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: stat.color, opacity: 0.6 }} />
                      <div className="font-mono font-bold leading-none mb-1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: stat.color }}>
                        {stat.value}
                      </div>
                      <div className="font-mono text-[0.6rem] text-zinc-600 uppercase tracking-widest leading-tight">{stat.label}</div>
                      <div className="font-mono text-[0.6rem] mt-0.5" style={{ color: stat.color, opacity: 0.5 }}>{stat.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Difficulty bars */}
                <div className="space-y-3">
                  <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-zinc-600 mb-4">Difficulty Breakdown</p>
                  {[
                    { label: 'Easy', solved: 67, total: 978, color: '#22c55e' },
                    { label: 'Medium', solved: 53, total: 2152, color: '#FFA116' },
                    { label: 'Hard', solved: 6, total: 994, color: '#ef4444' },
                  ].map(d => (
                    <div key={d.label} className="flex items-center gap-4">
                      <span className="font-mono text-[0.65rem] w-14 flex-shrink-0" style={{ color: d.color }}>{d.label}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${(d.solved / d.total) * 100}%`, background: d.color, opacity: 0.85 }} />
                      </div>
                      <span className="font-mono text-[0.65rem] text-zinc-500 w-16 text-right flex-shrink-0">
                        {d.solved}<span className="text-zinc-700">/{d.total}</span>
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a href="https://leetcode.com/u/Raj0saw" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 self-start font-mono text-[0.72rem] tracking-wider uppercase px-5 py-2.5 transition-all duration-200 hover:gap-3"
                  style={{ border: '1px solid #FFA11640', color: '#FFA116', background: '#FFA11608' }}>
                  View Profile →
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Hackathons ── */}
        <RevealOnScroll>
          <div className="border-t-2 border-black pt-16 mb-12">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-400 mb-3">5x National Finalist · 2x Winner</p>
            <h2 className="font-bold leading-[1.0] tracking-tighter" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)' }}>
              Hackathon<br />Track Record
            </h2>
          </div>
        </RevealOnScroll>

        {/* ── SIH featured card ── */}
        <RevealOnScroll delay={60}>
          <div className="relative overflow-hidden mb-4 group"
            style={{ background: '#080c10', border: '1px solid #1e3a2f' }}>

            {/* Animated tri-colour top bar — saffron / white / green */}
            <div className="absolute top-0 left-0 right-0 h-[4px] flex">
              <div className="flex-1" style={{ background: '#FF9933' }} />
              <div className="flex-1" style={{ background: '#ffffff22' }} />
              <div className="flex-1" style={{ background: '#138808' }} />
            </div>

            {/* bg grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{ backgroundImage: 'linear-gradient(#138808 1px,transparent 1px),linear-gradient(90deg,#138808 1px,transparent 1px)', backgroundSize: '36px 36px' }} />

            {/* glow */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, #13880818 0%, transparent 70%)' }} />

            {/* Corner brackets */}
            <CornerBrackets color="#138808" size={16} />

            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-stretch gap-0">

              {/* Left — graphic + rank */}
              <div className="flex-shrink-0 flex flex-col items-center justify-center gap-4 px-10 py-10 md:border-r md:border-zinc-800">
                {/* SIH trophy */}
                <svg viewBox="0 0 100 120" fill="none" className="w-24 h-28">
                  {/* Ashoka-style wheel hint */}
                  <circle cx="50" cy="52" r="36" stroke="#138808" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
                  <circle cx="50" cy="52" r="28" fill="#138808" fillOpacity="0.06" />
                  {/* Cup body */}
                  <path d="M28 20 Q25 54 50 68 Q75 54 72 20 Z" stroke="#138808" strokeWidth="2" fill="#138808" fillOpacity="0.08" />
                  {/* Handles */}
                  <path d="M28 28 Q14 28 14 42 Q14 56 28 52" stroke="#138808" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  <path d="M72 28 Q86 28 86 42 Q86 56 72 52" stroke="#138808" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  {/* Stem + base */}
                  <line x1="50" y1="68" x2="50" y2="88" stroke="#138808" strokeWidth="2"/>
                  <rect x="36" y="88" width="28" height="5" rx="2" fill="#138808" fillOpacity="0.5" stroke="#138808" strokeWidth="1"/>
                  <rect x="32" y="93" width="36" height="4" rx="1.5" fill="#138808" fillOpacity="0.35" stroke="#138808" strokeWidth="1"/>
                  {/* 3rd label */}
                  <text x="50" y="58" textAnchor="middle" fontSize="13" fill="#138808" fontFamily="monospace" fontWeight="800">3RD</text>
                  {/* SIH badge */}
                  <rect x="30" y="98" width="40" height="14" rx="3" fill="#FF9933" fillOpacity="0.15" stroke="#FF9933" strokeWidth="0.8"/>
                  <text x="50" y="108" textAnchor="middle" fontSize="7" fill="#FF9933" fontFamily="monospace" fontWeight="700">SIH 2026</text>
                </svg>

                <div className="text-center">
                  <span className="font-mono font-black block leading-none"
                    style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', color: '#138808' }}>
                    3rd Place
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-zinc-500 mt-1 block">Internal Rounds</span>
                </div>
              </div>

              {/* Right — info */}
              <div className="flex-1 p-8 flex flex-col justify-center gap-4">
                {/* Title row */}
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="font-bold tracking-tight text-white" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>
                    Smart India Hackathon
                  </h4>
                  <span className="font-mono text-[0.6rem] px-2 py-1 tracking-widest uppercase"
                    style={{ background: '#FF993320', border: '1px solid #FF993360', color: '#FF9933' }}>
                    Govt. of India
                  </span>
                </div>

                <p className="font-medium text-zinc-400" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}>
                  Pillai HOC College of Engineering &amp; Technology — Internal Selection Round
                </p>

                {/* Detail tags */}
                <div className="flex flex-wrap gap-2">
                  {['SIH 2026', 'Internal Rounds', 'PHCET', 'National Initiative'].map(tag => (
                    <span key={tag} className="font-mono text-[0.6rem] px-2.5 py-1 rounded-[2px]"
                      style={{ border: '1px solid #13880840', color: '#22c55e', background: '#13880810' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-mono text-[0.65rem] text-zinc-600 tracking-wider uppercase">
                  Qualified through college internal selection · Competed against 50+ teams
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Other hackathon cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hackathons.map((h, i) => (
            <RevealOnScroll key={h.title} delay={i * 90}>
              <div className={`relative flex items-center gap-6 p-7 border ${h.borderColor} bg-gradient-to-br ${h.bgAccent} overflow-hidden group`}>
                {/* accent top */}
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
