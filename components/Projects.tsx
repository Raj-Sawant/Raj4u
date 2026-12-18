'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

function RevealOnScroll({ children, className = '', delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity='1'; el.style.transform='translateY(0)'; obs.unobserve(el) }
    }, { threshold: 0.1 })
    el.style.opacity='0'; el.style.transform='translateY(32px)'
    el.style.transition=`opacity 0.6s cubic-bezier(.16,1,.3,1) ${delay}ms,transform 0.6s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

const LANG_COLOR: Record<string, string> = {
  HTML: '#E44D26', CSS: '#264de4', Python: '#3776AB',
  JavaScript: '#F7DF1E', TypeScript: '#3178C6', Java: '#f89820',
  'Jupyter Notebook': '#DA5B0B', React: '#61DAFB',
  FastAPI: '#009688', PyTorch: '#EE4C2C', ONNX: '#717272',
}

function LangTag({ lang }: { lang: string }) {
  const col = LANG_COLOR[lang] ?? '#aaaaaa'
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] text-zinc-500">
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: col }} />
      {lang}
    </span>
  )
}

/* ── Themed animated SVG icons ───────────────────────────────────────── */

// PhishLens — shield with scanning line
function IconPhishLens() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!ref.current) return
    // Pulsing scan line
    gsap.to(ref.current.querySelector('.scan'), {
      y: 48, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut',
    })
    gsap.to(ref.current.querySelector('.shield'), {
      opacity: 0.5, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut',
    })
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 80 96" fill="none" className="w-full h-full">
      <path className="shield" d="M40 4 L72 18 L72 52 Q72 76 40 88 Q8 76 8 52 L8 18 Z"
        stroke="#FF4500" strokeWidth="1.5" fill="#FF4500" fillOpacity="0.06"/>
      <path d="M40 14 L62 24 L62 50 Q62 68 40 78 Q18 68 18 50 L18 24 Z"
        stroke="#FF4500" strokeWidth="0.6" fill="none" opacity="0.3"/>
      {/* Checkmark */}
      <path d="M28 46 L36 54 L52 38" stroke="#FF4500" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"/>
      {/* Scan line */}
      <line className="scan" x1="12" y1="30" x2="68" y2="30"
        stroke="#FF4500" strokeWidth="1" opacity="0.6" strokeDasharray="4 3"/>
    </svg>
  )
}

// IgniteX — terrain grid with rising pillars
function IconIgniteX() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const pillars = ref.current.querySelectorAll('.pillar')
    pillars.forEach((p, i) => {
      gsap.to(p, {
        scaleY: 1.4 + Math.random() * 0.8,
        duration: 0.8 + i * 0.1,
        repeat: -1, yoyo: true, ease: 'sine.inOut',
        delay: i * 0.12,
        transformOrigin: 'bottom',
      })
    })
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 80 80" fill="none" className="w-full h-full">
      {[0,1,2,3,4].map(col =>
        [0,1,2,3].map(row => {
          const h = 6 + (col === 2 && row === 1 ? 14 : col === 1 && row === 2 ? 10 : col === 3 && row === 2 ? 8 : Math.random() * 6)
          const x = 10 + col * 13, y = 60 - row * 12
          return (
            <rect key={`${col}-${row}`} className="pillar"
              x={x} y={y - h} width="8" height={h}
              fill="#FF4500" fillOpacity={0.15 + row * 0.08}
              stroke="#FF4500" strokeWidth="0.5"/>
          )
        })
      )}
      {/* Ground line */}
      <line x1="8" y1="62" x2="72" y2="62" stroke="#FF4500" strokeWidth="0.8" opacity="0.4"/>
    </svg>
  )
}

// Student2Job — network/portal nodes
function IconStudent2Job() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const nodes = ref.current.querySelectorAll('.node')
    nodes.forEach((n, i) => {
      gsap.to(n, {
        opacity: 0.3,
        duration: 1 + i * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.2,
      })
    })
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 80 80" fill="none" className="w-full h-full">
      {/* Centre */}
      <circle cx="40" cy="40" r="8" stroke="#FF4500" strokeWidth="1.5" fill="#FF4500" fillOpacity="0.12"/>
      {/* Satellites */}
      {[[40,12],[66,28],[66,52],[40,68],[14,52],[14,28]].map(([x,y],i) => (
        <g key={i}>
          <circle className="node" cx={x} cy={y} r="5" stroke="#FF4500" strokeWidth="1" fill="none" opacity="0.7"/>
          <line x1="40" y1="40" x2={x} y2={y} stroke="#FF4500" strokeWidth="0.6" opacity="0.3"/>
        </g>
      ))}
      <text x="34" y="44" fontSize="6" fill="#FF4500" fontFamily="monospace" fontWeight="700">AI</text>
    </svg>
  )
}

// Cognifyz — MERN flow pipes
function IconCognifyz() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!ref.current) return
    // Flow dot animation
    gsap.to(ref.current.querySelector('.dot'), {
      x: 44, duration: 1.4, repeat: -1, ease: 'none',
    })
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 80 56" fill="none" className="w-full h-full">
      {/* Pipe */}
      <line x1="8" y1="28" x2="72" y2="28" stroke="#FF4500" strokeWidth="1.5" opacity="0.4"/>
      {/* Nodes */}
      {[8, 30, 52, 72].map((x, i) => (
        <circle key={i} cx={x} cy="28" r="5" stroke="#FF4500" strokeWidth="1.2"
          fill="#FF4500" fillOpacity={i === 0 || i === 3 ? 0.2 : 0.08}/>
      ))}
      {/* Labels */}
      {[['R',8],['E',30],['M',52],['N',72]].map(([l,x],i) => (
        <text key={i} x={Number(x)-3} y="32" fontSize="5" fill="#FF4500"
          fontFamily="monospace" fontWeight="700" opacity="0.8">{l}</text>
      ))}
      {/* Flow dot */}
      <circle className="dot" cx="8" cy="28" r="2.5" fill="#FF4500"/>
      {/* Return arrow */}
      <path d="M68 20 Q40 8 12 20" stroke="#FF4500" strokeWidth="0.6"
        strokeDasharray="3 2" fill="none" opacity="0.3"/>
    </svg>
  )
}

// Quizzy Wizzy — quiz card
function IconQuizzy() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.to(ref.current.querySelector('.qmark'), {
      scale: 1.15, duration: 1.2, repeat: -1, yoyo: true,
      ease: 'sine.inOut', transformOrigin: '50% 50%',
    })
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 80 80" fill="none" className="w-full h-full">
      <rect x="8" y="8" width="64" height="64" rx="4" stroke="#f89820" strokeWidth="1.2" fill="#f89820" fillOpacity="0.04"/>
      <text className="qmark" x="24" y="58" fontSize="42" fill="#f89820"
        fontFamily="monospace" fontWeight="800" opacity="0.18">?</text>
      {/* MCQ bars */}
      {[0,1,2,3].map(i => (
        <rect key={i} x="14" y={18+i*12} width={i===0?44:28} height="7" rx="2"
          fill={i===0?'#f89820':'transparent'} fillOpacity="0.15"
          stroke="#f89820" strokeWidth={i===0?'1':'0.5'} strokeOpacity={i===0?'0.8':'0.3'}/>
      ))}
      {/* Checkmark on first */}
      <path d="M50 20 L53 23 L58 18" stroke="#f89820" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const projects = [
  {
    title: 'PhishLens',
    context: 'National Top 10 · Aarohan 26',
    desc: 'Chrome extension that detects phishing emails in Gmail. DistilBERT runs entirely in-browser via ONNX Runtime WASM — no data leaves the device.',
    perf: 'ONNX quantisation shrinks the model 4× and keeps inference under 80ms on a mid-range machine.',
    langs: ['JavaScript', 'ONNX', 'Python'],
    url: 'https://github.com/csiraitofficial/Aarohan-26-CSI-RAIT-IgniteX',
    Icon: IconPhishLens,
  },
  {
    title: 'IgniteX — Sim2TerrainAI',
    context: 'Hackathon · Top 8 Asperia',
    desc: 'Semantic segmentation platform for autonomous off-road terrain. DeepLabV3+ on ResNet50 with CUDA inference, FastAPI backend, React + TypeScript frontend.',
    perf: 'ResNet50 reduces inference latency 40% over ResNet101 with under 2% mIoU loss.',
    langs: ['PyTorch', 'FastAPI', 'TypeScript'],
    url: 'https://github.com/Raj-Sawant/IgniteX',
    Icon: IconIgniteX,
  },
  {
    title: 'Student2Job',
    context: 'AI Web App · GDG Tech Sprint 2nd',
    desc: 'Placement portal that matches students to job listings using AI. Python backend, SQLite, deployed on Vercel.',
    perf: 'Single dashboard replaces browsing five separate portals — reduces average search time significantly.',
    langs: ['HTML', 'Python', 'CSS'],
    url: 'https://github.com/Raj-Sawant/Student2Job',
    Icon: IconStudent2Job,
  },
  {
    title: 'Cognifyz Internship',
    context: 'Internship · MERN Stack',
    desc: 'Production-grade REST APIs and React frontend built during the Cognifyz Technologies internship.',
    perf: 'Indexed MongoDB queries dropped average API response time from ~320ms to ~45ms.',
    langs: ['JavaScript', 'React', 'Python'],
    url: 'https://github.com/Raj-Sawant/Cognify_Internship',
    Icon: IconCognifyz,
  },
  {
    title: 'Quizzy Wizzy',
    context: 'Java Desktop App',
    desc: 'Multi-subject quiz app with timed MCQs, live scoring, and a final score dashboard — built in pure Java Swing.',
    perf: 'No external dependencies — runs offline on any JRE 8+ machine.',
    langs: ['Java'],
    url: 'https://github.com/Raj-Sawant/quizzy_wizzy',
    Icon: IconQuizzy,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-24 px-6">
      <div className="max-w-[1100px] mx-auto">

        <RevealOnScroll>
          <h2 className="font-bold tracking-tight mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Projects
          </h2>
          <div className="h-px bg-zinc-800 mb-14" />
        </RevealOnScroll>

        <div className="space-y-0">
          {projects.map((p, i) => (
            <RevealOnScroll key={p.title} delay={i * 60}>
              <div className="group border-b border-zinc-800/60 py-8 grid grid-cols-[1fr_80px] md:grid-cols-[1fr_112px] gap-4 md:gap-6 items-start hover:border-zinc-700 transition-colors">

                {/* Left — text */}
                <div>
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <h3 className="text-2xl font-bold tracking-tight text-white">{p.title}</h3>
                    <span className="font-mono text-[0.7rem] text-zinc-400">{p.context}</span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-2 max-w-2xl">{p.desc}</p>
                  <p className="text-sm text-[#FF4500] mb-4 max-w-2xl">{p.perf}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-4 mb-3">
                    {p.langs.map(l => <LangTag key={l} lang={l} />)}
                  </div>

                  {/* GitHub link — below tech stack */}
                  <a href={p.url} target="_blank" rel="noreferrer"
                    className="font-mono text-[0.65rem] text-zinc-600 hover:text-[#FF4500] transition-colors">
                    GitHub →
                  </a>
                </div>

                {/* Right — themed SVG icon: visible on all screens */}
                <div className="flex md:flex items-center justify-center w-20 h-20 md:w-28 md:h-28 mt-1 opacity-30 group-hover:opacity-80 transition-opacity duration-500 ml-auto md:ml-0">
                  <p.Icon />
                </div>

              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={350}>
          <div className="pt-10">
            <a href="https://github.com/Raj-Sawant" target="_blank" rel="noreferrer"
              className="font-mono text-[0.72rem] text-zinc-500 hover:text-white transition-colors">
              All 30+ repos on GitHub →
            </a>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  )
}
