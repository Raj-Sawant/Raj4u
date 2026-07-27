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
    el.style.transition=`opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms,transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

/* ── Lang dot colours ─────────────────────────────────────────────────── */
const LANG_COLOR: Record<string, string> = {
  HTML:            '#E44D26',
  CSS:             '#264de4',
  Python:          '#3776AB',
  JavaScript:      '#F7DF1E',
  TypeScript:      '#3178C6',
  Java:            '#f89820',
  'Jupyter Notebook': '#DA5B0B',
  React:           '#61DAFB',
  Flask:           '#ffffff',
  FastAPI:         '#009688',
  PyTorch:         '#EE4C2C',
  Tailwind:        '#38bdf8',
  Vite:            '#646CFF',
  ONNX:            '#717272',
}

function LangTag({ lang }: { lang: string }) {
  const col = LANG_COLOR[lang] ?? '#aaaaaa'
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] border border-zinc-700 text-zinc-400 px-2 py-0.5 rounded-[2px]">
      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: col }} />
      {lang}
    </span>
  )
}

/* ── Project SVGs — unique per project ──────────────────────────────── */

// Student2Job — portal / browser with AI brain
const SVG1 = () => (
  <svg viewBox="0 0 160 120" className="w-full h-full" fill="none">
    <rect x="8" y="18" width="144" height="90" rx="5" stroke="#FF4500" strokeWidth="1"/>
    <line x1="8" y1="33" x2="152" y2="33" stroke="#FF4500" strokeWidth="0.6"/>
    <circle cx="20" cy="25" r="3" fill="#FF4500" opacity="0.5"/>
    <circle cx="31" cy="25" r="3" fill="#FF4500" opacity="0.35"/>
    <circle cx="42" cy="25" r="3" fill="#FF4500" opacity="0.2"/>
    <rect x="56" y="21" width="60" height="6" rx="3" stroke="#FF4500" strokeWidth="0.6" opacity="0.3"/>
    {/* AI brain nodes */}
    <circle cx="50" cy="72" r="6" stroke="#FF4500" strokeWidth="1" fill="#FF4500" fillOpacity="0.08"/>
    <circle cx="80" cy="58" r="8" stroke="#FF4500" strokeWidth="1" fill="#FF4500" fillOpacity="0.12"/>
    <circle cx="110" cy="72" r="6" stroke="#FF4500" strokeWidth="1" fill="#FF4500" fillOpacity="0.08"/>
    <circle cx="80" cy="90" r="6" stroke="#FF4500" strokeWidth="1" fill="#FF4500" fillOpacity="0.08"/>
    <line x1="56" y1="72" x2="72" y2="62" stroke="#FF4500" strokeWidth="0.7" opacity="0.5"/>
    <line x1="88" y1="62" x2="104" y2="70" stroke="#FF4500" strokeWidth="0.7" opacity="0.5"/>
    <line x1="80" y1="66" x2="80" y2="84" stroke="#FF4500" strokeWidth="0.7" opacity="0.5"/>
    <line x1="56" y1="74" x2="74" y2="86" stroke="#FF4500" strokeWidth="0.5" opacity="0.3"/>
    <line x1="86" y1="86" x2="104" y2="74" stroke="#FF4500" strokeWidth="0.5" opacity="0.3"/>
    <text x="74" y="62" fontSize="8" fill="#FF4500" opacity="0.7" fontFamily="monospace">AI</text>
  </svg>
)

// IgniteX — terrain segmentation / heatmap grid
const SVG2 = () => (
  <svg viewBox="0 0 160 120" className="w-full h-full" fill="none">
    {/* Segmentation grid */}
    {[0,1,2,3].map(row => [0,1,2,3,4].map(col => {
      const opacity = [0.6,0.3,0.5,0.2,0.4,0.15,0.5,0.35,0.25,0.4,0.3,0.5,0.2,0.45,0.35,0.6,0.25,0.4,0.3,0.5][row*5+col]
      return <rect key={`${row}-${col}`} x={20+col*25} y={15+row*24} width="22" height="21" rx="1"
        fill="#FF4500" opacity={opacity} stroke="#FF4500" strokeWidth="0.3" strokeOpacity="0.4"/>
    }))}
    {/* PyTorch label */}
    <rect x="20" y="112" width="120" height="5" rx="1" fill="#EE4C2C" opacity="0.25"/>
    <text x="55" y="116" fontSize="5.5" fill="#EE4C2C" fontFamily="monospace">DeepLabV3+ · ResNet50</text>
  </svg>
)

// Cognifyz Internship — MERN stack flow diagram
const SVG3 = () => (
  <svg viewBox="0 0 160 120" className="w-full h-full" fill="none">
    {/* React box */}
    <rect x="12" y="20" width="38" height="22" rx="2" stroke="#61DAFB" strokeWidth="1" fill="#61DAFB" fillOpacity="0.07"/>
    <text x="18" y="35" fontSize="8" fill="#61DAFB" fontFamily="monospace">React</text>
    {/* Arrow */}
    <path d="M50 31 L62 31" stroke="#FF4500" strokeWidth="0.8" markerEnd="url(#arr)"/>
    {/* Express box */}
    <rect x="62" y="20" width="38" height="22" rx="2" stroke="#aaa" strokeWidth="1" fill="#aaa" fillOpacity="0.05"/>
    <text x="65" y="35" fontSize="7.5" fill="#aaa" fontFamily="monospace">Express</text>
    {/* Arrow */}
    <path d="M100 31 L112 31" stroke="#FF4500" strokeWidth="0.8"/>
    {/* MongoDB box */}
    <rect x="112" y="20" width="38" height="22" rx="2" stroke="#47A248" strokeWidth="1" fill="#47A248" fillOpacity="0.07"/>
    <text x="114" y="35" fontSize="7" fill="#47A248" fontFamily="monospace">Mongo</text>
    {/* Down arrows */}
    <path d="M31 42 L31 58" stroke="#FF4500" strokeWidth="0.7" strokeDasharray="2 2"/>
    <path d="M81 42 L81 58" stroke="#FF4500" strokeWidth="0.7" strokeDasharray="2 2"/>
    <path d="M131 42 L131 58" stroke="#FF4500" strokeWidth="0.7" strokeDasharray="2 2"/>
    {/* Node box */}
    <rect x="55" y="58" width="50" height="22" rx="2" stroke="#68A063" strokeWidth="1" fill="#68A063" fillOpacity="0.08"/>
    <text x="63" y="73" fontSize="8" fill="#68A063" fontFamily="monospace">Node.js</text>
    {/* REST label */}
    <text x="35" y="95" fontSize="7" fill="#FF4500" fontFamily="monospace" opacity="0.6">REST API</text>
    <path d="M20 82 L140 82" stroke="#FF4500" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3"/>
    <defs>
      <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#FF4500"/>
      </marker>
    </defs>
  </svg>
)

// Aarohan / PhishLens — Chrome extension shield + email scan
const SVG4 = () => (
  <svg viewBox="0 0 160 120" className="w-full h-full" fill="none">
    {/* Shield */}
    <path d="M80 10 L130 30 L130 70 Q130 100 80 115 Q30 100 30 70 L30 30 Z"
      stroke="#FF4500" strokeWidth="1.2" fill="#FF4500" fillOpacity="0.06"/>
    <path d="M80 22 L118 38 L118 68 Q118 90 80 103 Q42 90 42 68 L42 38 Z"
      stroke="#FF4500" strokeWidth="0.5" opacity="0.3" fill="none"/>
    {/* Checkmark */}
    <path d="M60 65 L73 78 L100 52" stroke="#FF4500" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
    {/* DistilBERT label */}
    <text x="42" y="112" fontSize="6" fill="#FF4500" fontFamily="monospace" opacity="0.6">DistilBERT · ONNX · Chrome</text>
  </svg>
)

// quizzy_wizzy — quiz UI with score
const SVG5 = () => (
  <svg viewBox="0 0 160 120" className="w-full h-full" fill="none">
    <rect x="15" y="12" width="130" height="96" rx="4" stroke="#f89820" strokeWidth="1" fill="#f89820" fillOpacity="0.04"/>
    {/* Question mark big */}
    <text x="55" y="72" fontSize="52" fill="#f89820" opacity="0.12" fontFamily="monospace" fontWeight="bold">?</text>
    {/* MCQ options */}
    {['A', 'B', 'C', 'D'].map((opt, i) => (
      <g key={opt}>
        <rect x="25" y={28 + i*18} width="110" height="13" rx="2"
          fill={i===0 ? '#f89820' : 'transparent'} fillOpacity="0.15"
          stroke="#f89820" strokeWidth={i===0 ? '1' : '0.4'} strokeOpacity={i===0 ? '0.8' : '0.3'}/>
        <text x="32" y={38 + i*18} fontSize="7" fill={i===0 ? '#f89820' : '#666'} fontFamily="monospace">{opt}</text>
        {i === 0 && <text x="120" y={38} fontSize="7" fill="#f89820" fontFamily="monospace">✓</text>}
      </g>
    ))}
    {/* Score pill */}
    <rect x="48" y="104" width="64" height="12" rx="6" fill="#f89820" fillOpacity="0.15" stroke="#f89820" strokeWidth="0.8"/>
    <text x="60" y="113" fontSize="6.5" fill="#f89820" fontFamily="monospace">Score: 87%</text>
  </svg>
)

/* ── Project data ────────────────────────────────────────────────────── */
const projects = [
  {
    num: '01',
    title: 'Student2Job',
    desc: 'AI-powered placement portal connecting students with job opportunities. Multi-page HTML/CSS frontend with Python backend and SQLite database, deployed on Vercel.',
    langs: ['HTML', 'Python', 'CSS'],
    url: 'https://github.com/Raj-Sawant/Student2Job',
    svg: <SVG1 />,
    badge: 'AI · Web App',
  },
  {
    num: '02',
    title: 'IgniteX — Sim2TerrainAI',
    desc: 'Off-road semantic segmentation platform for autonomous terrain understanding. DeepLabV3+ / ResNet50, FastAPI backend, React + TypeScript + Tailwind frontend with CUDA GPU inference.',
    langs: ['Jupyter Notebook', 'PyTorch', 'React', 'FastAPI', 'TypeScript'],
    url: 'https://github.com/Raj-Sawant/IgniteX',
    svg: <SVG2 />,
    badge: 'Hackathon · AI/ML',
  },
  {
    num: '03',
    title: 'Cognifyz Internship',
    desc: 'Full-stack MERN projects built during internship at Cognifyz Technologies. Production-grade REST APIs, React frontend, MongoDB data layer, and clean Express middleware.',
    langs: ['JavaScript', 'React', 'Python'],
    url: 'https://github.com/Raj-Sawant/Cognify_Internship',
    svg: <SVG3 />,
    badge: 'Internship · MERN',
  },
  {
    num: '04',
    title: 'PhishLens — Aarohan 26',
    desc: 'AI-powered phishing detection Chrome extension for Gmail. Runs entirely in-browser — DistilBERT via ONNX Runtime Web (WASM), zero network calls, full privacy.',
    langs: ['Jupyter Notebook', 'JavaScript', 'ONNX', 'HTML'],
    url: 'https://github.com/csiraitofficial/Aarohan-26-CSI-RAIT-IgniteX',
    svg: <SVG4 />,
    badge: 'National Top 10 · AI',
  },
  {
    num: '05',
    title: 'Quizzy Wizzy',
    desc: 'Multi-subject quiz app covering HTML, CSS, Java, Python, and JavaScript. Timed MCQs, live scoring engine, and a final score dashboard — built in pure Java.',
    langs: ['Java'],
    url: 'https://github.com/Raj-Sawant/quizzy_wizzy',
    svg: <SVG5 />,
    badge: 'Java · Desktop App',
  },
]

/* ── Component ───────────────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-28 px-6">
      <div className="max-w-[1280px] mx-auto">

        <RevealOnScroll>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-600 mb-6">/ 04 — Projects</p>
          <h2 className="font-bold leading-[0.95] tracking-tighter mb-16"
            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
            Things I&apos;ve<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>built</span>
          </h2>
        </RevealOnScroll>

        {/* ── Featured card (project 1) ── */}
        <RevealOnScroll delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-zinc-800 mb-px group hover:border-[#FF4500]/40 transition-colors">
            <div className="p-10 border-b lg:border-b-0 lg:border-r border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[0.65rem] text-[#FF4500] tracking-[0.15em]">{projects[0].num}</span>
                <span className="font-mono text-[0.6rem] bg-[#FF4500]/10 text-[#FF4500] border border-[#FF4500]/30 px-2 py-0.5 rounded-[2px]">
                  {projects[0].badge}
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-4">{projects[0].title}</h3>
              <p className="text-zinc-400 leading-relaxed mb-6">{projects[0].desc}</p>
              {/* Language tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {projects[0].langs.map(l => <LangTag key={l} lang={l} />)}
              </div>
              <a href={projects[0].url} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#FF4500] font-semibold text-sm hover:text-white transition-colors">
                View on GitHub →
              </a>
            </div>
            <div className="h-64 lg:h-auto flex items-center justify-center p-10 opacity-40 group-hover:opacity-70 transition-opacity bg-zinc-950">
              {projects[0].svg}
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Grid (projects 2–5) + CTA ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-t-0 border-zinc-800">
          {projects.slice(1).map((p, i) => (
            <RevealOnScroll key={p.num} delay={i * 80 + 200}
              className={`group p-8 bg-zinc-950 hover:bg-zinc-900 transition-colors relative overflow-hidden
                ${i < 2 ? 'border-r border-zinc-800' : ''}
                border-b border-zinc-800 lg:border-b-0
                ${i === 3 ? 'lg:border-r-0' : ''}`}>

              {/* SVG art — top-right corner */}
              <div className="absolute top-0 right-0 w-28 h-28 opacity-12 group-hover:opacity-28 transition-opacity pointer-events-none">
                {p.svg}
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono text-[0.65rem] text-[#FF4500] tracking-[0.15em]">{p.num}</span>
                  <span className="font-mono text-[0.55rem] bg-zinc-800 text-zinc-400 border border-zinc-700 px-1.5 py-0.5 rounded-[2px]">
                    {p.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-3 leading-snug">{p.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{p.desc}</p>

                {/* Language tags with coloured dots */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.langs.map(l => <LangTag key={l} lang={l} />)}
                </div>

                <a href={p.url} target="_blank" rel="noreferrer"
                  className="text-[#FF4500] text-sm font-semibold hover:text-white transition-colors inline-flex items-center gap-1">
                  GitHub →
                </a>
              </div>
            </RevealOnScroll>
          ))}

          {/* GitHub CTA card */}
          <RevealOnScroll delay={500}
            className="p-8 bg-zinc-800/60 border-t border-zinc-800 lg:border-t-0 flex flex-col justify-center items-start gap-4">
            <p className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-zinc-400">Explore all repos</p>
            <a href="https://github.com/Raj-Sawant" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF4500] text-white font-semibold px-5 py-3 rounded-[2px] hover:bg-[#cc3700] transition-colors text-sm">
              GitHub →
            </a>
          </RevealOnScroll>
        </div>

      </div>
    </section>
  )
}
