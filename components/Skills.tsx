'use client'
import { useEffect, useRef } from 'react'

function RevealOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el) } }, { threshold: 0.12 })
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)'; el.style.transition = `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}

export default function Skills() {
  const skills = [
    { num: '01', title: 'Frontend', items: ['React.js', 'HTML / CSS', 'JavaScript', 'Web Design', 'Next.js'] },
    { num: '02', title: 'Backend & DB', items: ['Node.js / Express', 'MongoDB', 'MySQL', 'Java', 'Python'], featured: true },
    { num: '03', title: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'Gen AI / LLMs', 'Prompt Engineering', 'AI Ethics'] },
    { num: '04', title: 'Cloud & Tools', items: ['Oracle Cloud', 'AWS', 'Git / GitHub', 'Microsoft Copilot', 'Forward Deployed Engineer'] },
    { num: '05', title: 'Creative AI', items: ['Image Generation', 'Voice Generation', 'IDE Automation', 'ML Foundations', 'AI Foundation'] },
  ]

  return (
    <section id="skills" className="bg-zinc-950 text-white py-28 px-6">
      <div className="max-w-[1280px] mx-auto">
        <RevealOnScroll>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-600 mb-6">/ 02 — Arsenal</p>
          <h2 className="font-bold leading-[0.95] tracking-tighter mb-16" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
            What I
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>work with</span>
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border border-zinc-800">
          {skills.map((s, i) => (
            <RevealOnScroll
              key={s.num}
              delay={i * 70}
              className={`relative p-8 border-zinc-800 ${i % 2 === 0 && i < 4 ? 'md:border-r' : ''} ${i < skills.length - 1 ? 'border-b md:border-b-0' : ''} ${i < 3 ? 'lg:border-r' : ''} ${i === 2 ? 'lg:border-r-0' : ''} ${s.featured ? 'bg-[#FF4500] text-white' : 'bg-zinc-900'}`}>
              
              {/* SVG Background Pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id={`dots-${i}`} width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill={s.featured ? 'white' : '#FF4500'} />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#dots-${i})`} />
              </svg>

              {/* SVG Corner decoration */}
              <svg className="absolute top-0 right-0 w-16 h-16" viewBox="0 0 64 64">
                <path d="M64,0 L64,20 Q64,20 60,20 L20,20 Q20,20 20,24 L20,64 L16,64 L16,20 Q16,16 20,16 L60,16 Q64,16 64,12 Z" fill={s.featured ? 'rgba(255,255,255,0.15)' : 'rgba(255,69,0,0.15)'} />
              </svg>

              <span className={`font-mono text-[0.65rem] tracking-[0.15em] block mb-3 ${s.featured ? 'text-white/60' : 'text-[#FF4500]'}`}>{s.num}</span>
              <h3 className={`text-base font-semibold mb-5 pb-3 border-b ${s.featured ? 'border-white/30' : 'border-zinc-800'}`}>{s.title}</h3>
              <ul className="space-y-2 relative z-10">
                {s.items.map(item => (
                  <li key={item} className={`text-[0.82rem] leading-relaxed ${s.featured ? 'text-white' : 'text-zinc-300'}`}>{item}</li>
                ))}
              </ul>
              {s.featured && <div className="absolute bottom-6 left-8 font-mono text-[0.58rem] tracking-[0.15em] text-white/50">CORE STACK</div>}
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
