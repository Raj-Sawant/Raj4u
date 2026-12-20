'use client'
import { useEffect, useRef, useState, useCallback } from 'react'

/* ── Shatter + Rebuild for "Break." ──────────────────────────────────── */
const BREAK_CHARS = ['B', 'r', 'e', 'a', 'k', '.']

function BreakWord({ triggered }: { triggered: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'scatter' | 'rebuild'>('idle')
  const [offsets] = useState(() =>
    BREAK_CHARS.map(() => ({
      x: (Math.random() - 0.5) * 360,
      y: (Math.random() - 0.5) * 200,
      r: (Math.random() - 0.5) * 70,
      s: 0.2 + Math.random() * 0.5,
    }))
  )
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)

  const runCycle = useCallback(() => {
    setPhase('scatter')
    t.current = setTimeout(() => {
      setPhase('rebuild')
      t.current = setTimeout(() => {
        setPhase('idle')
        t.current = setTimeout(runCycle, 5200)
      }, 750)
    }, 520)
  }, [])

  useEffect(() => {
    if (!triggered) return
    t.current = setTimeout(runCycle, 500)
    return () => { if (t.current) clearTimeout(t.current) }
  }, [triggered, runCycle])

  return (
    <span className="relative inline-flex" aria-label="Break.">
      {BREAK_CHARS.map((ch, i) => {
        const o = offsets[i]
        const isS = phase === 'scatter'
        const isR = phase === 'rebuild'
        return (
          <span key={i} className="inline-block" style={{
            color: '#FF4500',
            transform: isS ? `translate(${o.x}px,${o.y}px) rotate(${o.r}deg) scale(${o.s})` : 'translate(0,0) rotate(0deg) scale(1)',
            opacity: isS ? 0 : 1,
            transition: isS
              ? `transform ${300 + i * 35}ms cubic-bezier(.55,0,.1,1), opacity ${250 + i * 35}ms ease`
              : isR
              ? `transform ${420 + i * 45}ms cubic-bezier(.16,1,.3,1) ${i * 50}ms, opacity ${320 + i * 45}ms ease ${i * 50}ms`
              : 'none',
          }}>{ch}</span>
        )
      })}
      <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#FF4500] opacity-25 blur-[3px]" />
    </span>
  )
}

/* ── Dark animated hero SVG rings ─────────────────────────────────────── */
function HeroRingSVG() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.32 }}>

      {/* ── Outer dashed ring — slow CW ── */}
      <g style={{ transformOrigin: '500px 350px', animation: 'spin-cw 55s linear infinite' }}>
        <circle cx="500" cy="350" r="430" stroke="#FF4500" strokeWidth="0.6" strokeDasharray="10 18" opacity="0.6"/>
        <circle cx="500" cy="-80"  r="4" fill="#FF4500" opacity="0.5"/>
        <circle cx="500" cy="780" r="4" fill="#FF4500" opacity="0.5"/>
      </g>
      {/* ── Second ring ── */}
      <g style={{ transformOrigin: '500px 350px', animation: 'spin-cw 38s linear infinite' }}>
        <circle cx="500" cy="350" r="330" stroke="#FF4500" strokeWidth="1" strokeDasharray="14 9" />
        <circle cx="500" cy="20" r="5" fill="#FF4500" />
        <circle cx="500" cy="680" r="5" fill="#FF4500" />
      </g>

      {/* ── Mid ring — CCW, dashed-flow ── */}
      <g style={{ transformOrigin: '500px 350px', animation: 'spin-ccw 22s linear infinite' }}>
        <circle cx="500" cy="350" r="230"
          stroke="#FF4500" strokeWidth="1.2" strokeDasharray="8 14"
          style={{ animation: 'dash-flow 2s linear infinite' }} />
        <circle cx="500" cy="120" r="5" fill="#FF4500" opacity="0.7" />
        <circle cx="500" cy="580" r="4" fill="#FF4500" opacity="0.5" />
      </g>

      {/* ── Inner ring — CW fast ── */}
      <g style={{ transformOrigin: '500px 350px', animation: 'spin-cw 14s linear infinite' }}>
        <circle cx="500" cy="350" r="130" stroke="#FF4500" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="500" cy="220" r="4" fill="#FF4500" />
        <circle cx="500" cy="480" r="4" fill="#FF4500" />
        <circle cx="370" cy="350" r="3" fill="#FF4500" opacity="0.6" />
        <circle cx="630" cy="350" r="3" fill="#FF4500" opacity="0.6" />
      </g>

      {/* ── Static crosshair lines ── */}
      <line x1="500" y1="0" x2="500" y2="700" stroke="#FF4500" strokeWidth="0.4" opacity="0.35" />
      <line x1="100" y1="350" x2="900" y2="350" stroke="#FF4500" strokeWidth="0.4" opacity="0.35" />

      {/* ── Corner bracket decorations ── */}
      <path d="M60,40 L60,80 M60,40 L100,40" stroke="#FF4500" strokeWidth="1.5" strokeLinecap="square" opacity="0.5" />
      <path d="M940,40 L940,80 M940,40 L900,40" stroke="#FF4500" strokeWidth="1.5" strokeLinecap="square" opacity="0.5" />
      <path d="M60,660 L60,620 M60,660 L100,660" stroke="#FF4500" strokeWidth="1.5" strokeLinecap="square" opacity="0.5" />
      <path d="M940,660 L940,620 M940,660 L900,660" stroke="#FF4500" strokeWidth="1.5" strokeLinecap="square" opacity="0.5" />

      {/* ── Scanning horizontal line ── */}
      <line x1="120" y1="350" x2="880" y2="350" stroke="#FF4500" strokeWidth="0.6" opacity="0.15"
        style={{ animation: 'pulse-ring 3s ease-in-out infinite' }} />

      <style>{`
        @keyframes spin-cw  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes spin-ccw { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
        @keyframes dash-flow { to { stroke-dashoffset: -40; } }
        @keyframes pulse-ring { 0%,100%{opacity:0.12} 50%{opacity:0.35} }
      `}</style>
    </svg>
  )
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tagVisible, setTagVisible] = useState(false)
  const [line0, setLine0] = useState(false)
  const [line1, setLine1] = useState(false)
  const [line2, setLine2] = useState(false)
  const [subVisible, setSubVisible] = useState(false)
  const [bottomVisible, setBottomVisible] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setTagVisible(true),  300),
      setTimeout(() => setLine0(true),        750),
      setTimeout(() => setLine1(true),       1100),
      setTimeout(() => setLine2(true),       1440),
      setTimeout(() => setSubVisible(true),  1750),
      setTimeout(() => setBottomVisible(true),2050),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const mouse = { x: null as number | null, y: null as number | null }
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    const onMM = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMM)

    class P {
      x=Math.random()*W; y=Math.random()*H
      sz=Math.random()*1.5+0.3; vx=(Math.random()-.5)*.35; vy=(Math.random()-.5)*.35
      a=Math.random()*.5+0.1; c=Math.random()>.85?'#FF4500':'#ffffff'
      reset(){this.x=Math.random()*W;this.y=Math.random()*H;this.sz=Math.random()*1.5+0.3;this.vx=(Math.random()-.5)*.35;this.vy=(Math.random()-.5)*.35;this.a=Math.random()*.5+0.1;this.c=Math.random()>.85?'#FF4500':'#ffffff'}
      update(){this.x+=this.vx;this.y+=this.vy;if(mouse.x&&mouse.y){const dx=this.x-mouse.x,dy=this.y-mouse.y,d=Math.sqrt(dx*dx+dy*dy);if(d<120){this.x+=dx/d*.6;this.y+=dy/d*.6}}if(this.x<0||this.x>W||this.y<0||this.y>H)this.reset()}
      draw(){ctx.globalAlpha=this.a;ctx.fillStyle=this.c;ctx.beginPath();ctx.arc(this.x,this.y,this.sz,0,Math.PI*2);ctx.fill()}
    }
    const pts = Array.from({length:130},()=>new P())
    let raf: number
    const loop=()=>{
      ctx.clearRect(0,0,W,H)
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<100){ctx.globalAlpha=(1-d/100)*.07;ctx.strokeStyle='#FF4500';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke()}}
      pts.forEach(p=>{p.update();p.draw()})
      raf=requestAnimationFrame(loop)
    }
    loop()
    return ()=>{window.removeEventListener('resize',onResize);window.removeEventListener('mousemove',onMM);cancelAnimationFrame(raf)}
  }, [])

  const fu = 'transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]'

  return (
    <section id="hero" className="relative bg-black overflow-hidden flex flex-col"
      style={{ height: '100dvh', minHeight: '600px' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" />
      <HeroRingSVG />
      {/* Mobile-only rings */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-[1] md:hidden"
        viewBox="0 0 400 700" fill="none" preserveAspectRatio="xMidYMid meet" style={{ opacity: 0.3 }}>
        {/* Extra outer ring — bleeds off screen */}
        <g style={{ transformOrigin: '200px 350px', animation: 'spin-cw 55s linear infinite' }}>
          <circle cx="200" cy="350" r="280" stroke="#FF4500" strokeWidth="1" strokeDasharray="8 16" />
        </g>
        {/* Main rings */}
        <g style={{ transformOrigin: '200px 350px', animation: 'spin-cw 38s linear infinite' }}>
          <circle cx="200" cy="350" r="180" stroke="#FF4500" strokeWidth="1.2" strokeDasharray="10 7" />
          <circle cx="200" cy="170" r="4" fill="#FF4500" />
        </g>
        <g style={{ transformOrigin: '200px 350px', animation: 'spin-ccw 22s linear infinite' }}>
          <circle cx="200" cy="350" r="115" stroke="#FF4500" strokeWidth="1.4" strokeDasharray="6 10" />
          <circle cx="200" cy="235" r="3" fill="#FF4500" opacity="0.7" />
        </g>
        <g style={{ transformOrigin: '200px 350px', animation: 'spin-cw 14s linear infinite' }}>
          <circle cx="200" cy="350" r="60" stroke="#FF4500" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="200" cy="290" r="2.5" fill="#FF4500" />
        </g>
        <line x1="200" y1="100" x2="200" y2="600" stroke="#FF4500" strokeWidth="0.5" opacity="0.25" />
        <line x1="-80" y1="350" x2="480" y2="350" stroke="#FF4500" strokeWidth="0.5" opacity="0.25" />
      </svg>

      {/* grid overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.022]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)',backgroundSize:'80px 80px'}}/>

      {/* ── centre content — flex-1 so it fills available space between nav and bottom bar ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 select-none pt-[72px]">

        {/* TAG LINE */}
        <div className={`${fu} mb-4 ${tagVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex flex-col items-center gap-2">
            {/* AI Engineer — bracket-framed label like reference */}
            <div className="relative inline-flex items-center px-4 py-1.5">
              {/* Corner brackets */}
              <svg className="absolute top-0 left-0 w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d="M0,0 L0,12 M0,0 L12,0" stroke="#FF4500" strokeWidth="1.5"/>
              </svg>
              <svg className="absolute top-0 right-0 w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d="M12,0 L12,12 M12,0 L0,0" stroke="#FF4500" strokeWidth="1.5"/>
              </svg>
              <svg className="absolute bottom-0 left-0 w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d="M0,12 L0,0 M0,12 L12,12" stroke="#FF4500" strokeWidth="1.5"/>
              </svg>
              <svg className="absolute bottom-0 right-0 w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d="M12,12 L12,0 M12,12 L0,12" stroke="#FF4500" strokeWidth="1.5"/>
              </svg>
              <span className="font-mono font-bold uppercase tracking-[0.25em] text-[#FF4500]"
                style={{ fontSize: 'clamp(0.65rem, 2vw, 1rem)' }}>
                AI Engineer
              </span>
            </div>
            <span className="font-mono font-bold uppercase tracking-[0.2em] text-zinc-400"
              style={{ fontSize: 'clamp(0.62rem, 1.8vw, 0.9rem)' }}>
              Full Stack Developer
            </span>
          </div>
        </div>

        {/* HEADLINE */}
        <h1 className="font-mono font-bold tracking-tighter mb-6"
          style={{ fontSize: 'clamp(4rem, 20vw, 7.5rem)', lineHeight: '0.92' }}>
          <span className={`block text-white ${fu} ${line0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Build.</span>
          <span className={`block ${fu} ${line1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <BreakWord triggered={line1} />
          </span>
          <span className={`block text-white ${fu} ${line2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>Repeat.</span>
        </h1>
      </div>

      {/* ── bottom bar ── */}
      <div className={`relative z-10 flex border-t border-zinc-800/80 flex-shrink-0 ${fu} ${bottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex-1 px-5 md:px-8 py-4 border-r border-zinc-800/80 flex flex-col justify-center min-w-0">
          <span className="font-bold text-white leading-none tracking-tight" style={{ fontSize: 'clamp(1.1rem, 3vw, 2rem)' }}>Raj Sawant</span>
          <span className="font-mono text-[#FF4500] tracking-wide mt-1 whitespace-nowrap" style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)' }}>3x Winner · 5x Finalist</span>
          <span className="font-mono text-zinc-500 tracking-wide whitespace-nowrap mt-0.5" style={{ fontSize: 'clamp(0.6rem, 1vw, 0.68rem)' }}>Kharghar, Navi Mumbai</span>
        </div>
        <div className="px-5 md:px-8 py-4 flex items-center flex-shrink-0">
          <a href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF4500] text-white font-semibold text-sm px-5 py-3 rounded-[2px] hover:bg-[#cc3700] transition-colors whitespace-nowrap tracking-wide">
            Request a Chat →
          </a>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-2">
        <span className="font-mono text-[0.55rem] tracking-[0.25em] text-zinc-700 [writing-mode:vertical-rl]">SCROLL</span>
        <div className="w-px h-16 bg-gradient-to-b from-[#FF4500] to-transparent animate-pulse" />
      </div>
    </section>
  )
}
