'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const ASCII_CHARS = ['@', '#', 'S', '%', '?', '*', '+', ';', ':', ',', '.', ' ']

export default function PixelPhoto() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRef    = useRef<HTMLImageElement | null>(null)
  const stateRef  = useRef({ progress: 0 }) // 0 = full ASCII, 1 = full photo

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const W = 320, H = 400
    canvas.width  = W
    canvas.height = H

    // Load photo
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = '/WhatsApp Image 2026-12-18 at 11.24.24 PM.jpeg'
    imgRef.current = img

    // ── off-screen canvas for pixel sampling ──
    const offscreen = document.createElement('canvas')
    offscreen.width  = W
    offscreen.height = H
    const offCtx = offscreen.getContext('2d')!

    const CELL = 8   // pixel block / char cell size
    const COLS = Math.floor(W / CELL)
    const ROWS = Math.floor(H / CELL)

    function draw(progress: number) {
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, W, H)

      if (!img.complete) return

      // Draw source onto offscreen at full size
      offCtx.drawImage(img, 0, 0, W, H)
      const data = offCtx.getImageData(0, 0, W, H).data

      // progress: 0→0.5 = ASCII mode, 0.5→1 = pixelate→photo
      const asciiPhase  = Math.max(0, Math.min(1, progress * 2))         // 0→1 during first half
      const pixelPhase  = Math.max(0, Math.min(1, (progress - 0.5) * 2)) // 0→1 during second half

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const px = col * CELL + CELL / 2
          const py = row * CELL + CELL / 2
          const idx = (Math.floor(py) * W + Math.floor(px)) * 4
          const r = data[idx], g = data[idx+1], b = data[idx+2]
          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255

          if (progress < 0.5) {
            // ── PHASE 1: ASCII characters, orange tinted ──
            const charIdx = Math.floor((1 - brightness) * (ASCII_CHARS.length - 1))
            const char    = ASCII_CHARS[charIdx]
            const alpha   = 0.3 + brightness * 0.7
            ctx.fillStyle = `rgba(255, ${Math.floor(69 + brightness * 60)}, 0, ${alpha})`
            ctx.font = `${CELL - 1}px "JetBrains Mono", monospace`
            ctx.textBaseline = 'top'
            ctx.fillText(char, col * CELL, row * CELL)
          } else if (progress < 0.85) {
            // ── PHASE 2: pixel blocks, fading from orange to real colour ──
            const blockSize = Math.max(1, Math.round(CELL * (1 - pixelPhase)))
            const tintR = r + (255 - r) * (1 - pixelPhase) * 0.6
            const tintG = g + (69  - g) * (1 - pixelPhase) * 0.6
            const tintB = b + (0   - b) * (1 - pixelPhase) * 0.6
            ctx.fillStyle = `rgb(${Math.round(tintR)},${Math.round(tintG)},${Math.round(tintB)})`
            ctx.fillRect(col * CELL, row * CELL, blockSize, blockSize)
          } else {
            // ── PHASE 3: real photo (draw once below) ──
          }
        }
      }

      // Phase 3 — draw real photo with fade-in
      if (progress >= 0.85) {
        const alpha = Math.min(1, (progress - 0.85) / 0.15)
        ctx.globalAlpha = alpha
        ctx.drawImage(img, 0, 0, W, H)
        ctx.globalAlpha = 1
      }
    }

    img.onload = () => {
      draw(0) // initial ASCII state

      // ScrollTrigger to drive progress
      ScrollTrigger.create({
        trigger: canvas,
        start: 'top 80%',
        end: 'top 20%',
        scrub: 1.2,
        onUpdate: (self) => {
          stateRef.current.progress = self.progress
          draw(self.progress)
        },
        onEnter: () => {
          // Also run a timed reveal if scroll doesn't reach
          gsap.to(stateRef.current, {
            progress: 1,
            duration: 2.8,
            ease: 'power2.inOut',
            onUpdate: () => draw(stateRef.current.progress),
          })
        },
      })
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="w-full block"
        style={{
          imageRendering: 'pixelated',
          borderRadius: '4px',
          maxWidth: '320px',
        }}
      />
      {/* Scan-line overlay for effect depth */}
      <div className="absolute inset-0 pointer-events-none rounded"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
        }} />
      {/* Corner brackets */}
      <svg className="absolute top-0 left-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M0,0 L24,0 L24,3 L3,3 L3,24 L0,24 Z" fill="#FF4500" opacity="0.7"/>
      </svg>
      <svg className="absolute bottom-0 right-0 w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M24,24 L0,24 L0,21 L21,21 L21,0 L24,0 Z" fill="#FF4500" opacity="0.7"/>
      </svg>
    </div>
  )
}
