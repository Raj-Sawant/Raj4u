'use client'
import { useEffect, useRef } from 'react'
import { Keyboard, Terminal, Laptop } from '@lucasmarkes/hairline/react'

function RevealOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el) } }, { threshold: 0.1 })
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)'; el.style.transition = `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

/* ── Reusable entry layout: content on top, hairline below on mobile ── */
function EntryRow({ children, hairline, border = true }: {
  children: React.ReactNode
  hairline: React.ReactNode
  border?: boolean
}) {
  return (
    <div className={`py-12 group ${border ? 'border-b border-zinc-200' : ''}`}>
      {/* Content row */}
      <div className="flex gap-8">
        {children}
        {/* Hairline desktop — beside content */}
        <div className="hidden lg:flex flex-shrink-0 w-72 items-center justify-center opacity-20 group-hover:opacity-60 transition-opacity duration-500">
          {hairline}
        </div>
      </div>
      {/* Hairline mobile — full width below */}
      <div className="lg:hidden flex justify-center mt-6 opacity-25 pl-11">
        <div style={{ width: '220px' }}>{hairline}</div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="bg-white text-black py-28 px-6">
      <div className="max-w-[900px] mx-auto">
        <RevealOnScroll>
          <p className="sr-only">Experience</p>

          {/* Headline + laptop */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-10 mb-28">
            <h2 className="font-bold leading-[1.05] tracking-tighter whitespace-nowrap"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}>
              Where I&apos;ve worked
            </h2>
            <div className="flex justify-center md:justify-end md:items-end flex-shrink-0 w-full md:w-56 h-32 md:h-44">
              <svg viewBox="0 0 220 175" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <style>{`
                  @keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }
                  @keyframes screenGlow { 0%,100%{opacity:0.7} 50%{opacity:1} }
                  @keyframes floatLaptop { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
                  @keyframes dashSpin { to{stroke-dashoffset:-20} }
                `}</style>
                <g style={{ animation: 'floatLaptop 3.5s ease-in-out infinite' }}>
                  <rect x="20" y="130" width="180" height="14" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1.2"/>
                  {[0,1,2].map(row => [0,1,2,3,4,5,6,7].map(col => (
                    <rect key={`${row}-${col}`} x={30+col*20} y={133+row*3.5} width="16" height="2.5" rx="0.5" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="0.3"/>
                  )))}
                  <rect x="88" y="144" width="44" height="7" rx="2" fill="#222" stroke="#3a3a3a" strokeWidth="0.8"/>
                  <rect x="20" y="127" width="180" height="4" rx="1.5" fill="#111" stroke="#2a2a2a" strokeWidth="0.8"/>
                  <rect x="22" y="20" width="176" height="109" rx="5" fill="#111" stroke="#2a2a2a" strokeWidth="1.5"/>
                  <rect x="28" y="26" width="164" height="97" rx="3" fill="#0a0a0a" stroke="#1a1a1a" strokeWidth="1"/>
                  <rect x="30" y="28" width="160" height="93" rx="2" fill="#0d1117" style={{ animation: 'screenGlow 4s ease-in-out infinite' }}/>
                  <text x="40" y="48" fontFamily="monospace" fontSize="7.5" fill="#FF4500">const</text>
                  <text x="67" y="48" fontFamily="monospace" fontSize="7.5" fill="#61DAFB"> raj =</text>
                  <text x="48" y="60" fontFamily="monospace" fontSize="7" fill="#98c379">&quot;AI Engineer&quot;</text>
                  <text x="40" y="72" fontFamily="monospace" fontSize="7.5" fill="#FF4500">function</text>
                  <text x="83" y="72" fontFamily="monospace" fontSize="7.5" fill="#e5c07b"> build()</text>
                  <text x="121" y="72" fontFamily="monospace" fontSize="7.5" fill="#abb2bf"> {'{'}</text>
                  <text x="48" y="84" fontFamily="monospace" fontSize="7" fill="#56b6c2">  return</text>
                  <text x="82" y="84" fontFamily="monospace" fontSize="7" fill="#98c379"> &quot;ship it&quot;</text>
                  <text x="40" y="96" fontFamily="monospace" fontSize="7.5" fill="#abb2bf">{'}'}</text>
                  <text x="40" y="108" fontFamily="monospace" fontSize="6.5" fill="#5c6370">// powered by coffee</text>
                  <rect x="40" y="112" width="6" height="8" rx="0.5" fill="#FF4500" opacity="0.9" style={{ animation: 'cursorBlink 1s step-end infinite' }}/>
                  <rect x="30" y="117" width="160" height="4" rx="0" fill="#161b22"/>
                  <rect x="30" y="117" width="50" height="4" fill="#FF4500" fillOpacity="0.15"/>
                  <text x="33" y="120.5" fontFamily="monospace" fontSize="3.5" fill="#FF4500">MAIN</text>
                  <circle cx="110" cy="75" r="68" stroke="#FF4500" strokeWidth="0.6" strokeDasharray="6 10" fill="none" opacity="0.18" style={{ transformOrigin:'110px 75px', animation:'dashSpin 8s linear infinite' }}/>
                  <circle cx="110" cy="29" r="2" fill="#222" stroke="#333" strokeWidth="0.5"/>
                  <circle cx="110" cy="29" r="0.8" fill="#FF4500" opacity="0.6" style={{ animation: 'cursorBlink 2s ease-in-out infinite' }}/>
                </g>
              </svg>
            </div>
          </div>
        </RevealOnScroll>

        {/* FlyRank AI */}
        <RevealOnScroll delay={100}>
          <EntryRow hairline={<Keyboard style={{ width: '100%' }} />}>
            <div className="flex-shrink-0 w-3 mt-2">
              <div className="w-3 h-3 rounded-full bg-[#FF4500] shadow-[0_0_0_4px_rgba(255,69,0,0.15)]" />
              <div className="w-px h-full bg-zinc-200 ml-[5px] mt-2" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono text-[0.7rem] text-[#FF4500] tracking-wider">Jul 2026 — Sep 2026</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-[2px]">Internship · Remote</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-1">Backend AI Engineering Intern</h3>
              <h4 className="text-lg font-medium text-zinc-400 mb-4">FlyRank AI · FlyRank Corp.</h4>
              <p className="text-zinc-600 leading-relaxed text-base mb-6">
                Completed the Backend AI Engineering Internship Program at FlyRank.ai, demonstrating excellence in technical competency, professional conduct, and collaborative contribution to the FlyRank team. Worked on AI-driven backend systems and production-grade pipelines.
              </p>
              <div className="flex flex-wrap gap-2">
                {['AI Engineering', 'Backend Dev', 'Python', 'API Design', 'LLMs'].map(t => (
                  <span key={t} className="font-mono text-[0.7rem] border border-zinc-200 text-zinc-500 px-3 py-1 rounded-[2px]">{t}</span>
                ))}
              </div>
            </div>
          </EntryRow>
        </RevealOnScroll>

        {/* Cognifyz */}
        <RevealOnScroll delay={100}>
          <EntryRow hairline={<Terminal style={{ width: '100%' }} />}>
            <div className="flex-shrink-0 w-3 mt-2">
              <div className="w-3 h-3 rounded-full bg-[#FF4500] shadow-[0_0_0_4px_rgba(255,69,0,0.15)]" />
              <div className="w-px h-full bg-zinc-200 ml-[5px] mt-2" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono text-[0.7rem] text-[#FF4500] tracking-wider">Jan 2026 — Feb 2026</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-[2px]">Internship · Remote</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-1">Full Stack Development Intern</h3>
              <h4 className="text-lg font-medium text-zinc-400 mb-4">Cognifyz Technologies</h4>
              <p className="text-zinc-600 leading-relaxed text-base mb-6">
                Worked on full-stack projects leveraging the MERN stack. Contributed to production-grade codebases, API integration, and frontend development with a focus on clean, scalable architecture.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'].map(t => (
                  <span key={t} className="font-mono text-[0.7rem] border border-zinc-200 text-zinc-500 px-3 py-1 rounded-[2px]">{t}</span>
                ))}
              </div>
            </div>
          </EntryRow>
        </RevealOnScroll>

        {/* Education */}
        <RevealOnScroll delay={200}>
          <EntryRow hairline={<Laptop style={{ width: '100%' }} />} border={false}>
            <div className="flex-shrink-0 w-3 mt-2">
              <div className="w-3 h-3 rounded-full bg-zinc-300" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono text-[0.7rem] text-[#FF4500] tracking-wider">2024 — Present</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-[2px]">Education</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-1">B.E. Computer Engineering</h3>
              <h4 className="text-lg font-medium text-zinc-400 mb-4">Pillai HOC College of Engineering and Technology</h4>
              <p className="text-zinc-600 leading-relaxed text-base mb-6">
                Pursuing Bachelor&apos;s in Computer Engineering with focus on AI, web development, and cloud computing. Active participant in technical competitions and national hackathons.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="font-mono text-[0.72rem] border-2 border-[#FF4500] text-[#FF4500] px-3 py-1 rounded-[2px] font-bold">SGPA 9.6</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Web Dev', 'AI/ML', 'Cloud'].map(t => (
                  <span key={t} className="font-mono text-[0.7rem] border border-zinc-200 text-zinc-500 px-3 py-1 rounded-[2px]">{t}</span>
                ))}
              </div>
            </div>
          </EntryRow>
        </RevealOnScroll>
      </div>
    </section>
  )
}
