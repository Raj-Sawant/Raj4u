'use client'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 py-8 px-6">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xl font-bold">
          RKS<span className="text-[#FF4500]">.</span>
        </span>
        <span className="text-sm text-zinc-500">© 2026 Raj Kisan Sawant — Mumbai, India</span>
        <span className="font-mono text-[0.65rem] tracking-widest text-zinc-700">Built with intention.</span>
      </div>

      {/* Scroll to top — fixed circular button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#FF4500] text-white flex items-center justify-center shadow-lg hover:bg-[#cc3700] hover:scale-110 active:scale-95 transition-all duration-200">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
    </footer>
  )
}
