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
    </footer>
  )
}
