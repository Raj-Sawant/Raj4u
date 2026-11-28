'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Work' },
    { href: '#projects', label: 'Projects' },
    { href: '#certifications', label: 'Certs' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-zinc-800' : ''}`}>
      <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center gap-8">
        {/* Logo */}
        <a href="#" className="font-mono font-bold tracking-tight flex-shrink-0 flex items-center gap-3" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)' }}>
          <Image src="/eagle-icon.jpeg" alt="Eagle" width={44} height={44} className="object-cover rounded-full flex-shrink-0" />
          RKS<span className="text-[#FF4500]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 flex-1 justify-center">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="font-mono text-[1rem] font-bold tracking-[0.12em] uppercase text-zinc-400 hover:text-white transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="mailto:raajsawant200@gmail.com"
          className="hidden md:inline-flex items-center gap-2 bg-white text-black text-sm font-semibold px-5 py-2.5 rounded-[2px] hover:bg-[#FF4500] hover:text-white transition-colors flex-shrink-0">
          Hire Me <span>→</span>
        </a>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden ml-auto flex flex-col gap-[5px] p-1" aria-label="Menu">
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/98 border-b border-zinc-800 px-6 pb-6">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="block py-3 font-mono text-base font-bold tracking-widest uppercase text-zinc-300 hover:text-white border-b border-zinc-900">
              {l.label}
            </a>
          ))}
          <a href="mailto:raajsawant200@gmail.com"
            className="mt-4 inline-flex items-center gap-2 bg-[#FF4500] text-white text-sm font-semibold px-5 py-2.5 rounded-[2px]">
            Hire Me →
          </a>
        </div>
      )}
    </nav>
  )
}
