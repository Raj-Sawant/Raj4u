'use client'
import { useEffect, useRef, useState } from 'react'

// 12×10 pixel heart grid
const HEART: number[][] = [
  [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
]

const ROWS = HEART.length

export default function PixelHeart({ inView }: { inView: boolean }) {
  // litRows: how many full rows are revealed (0..ROWS)
  const [litRows, setLitRows] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true

    let row = 0
    // Each row drops in one at a time, 110ms apart
    const iv = setInterval(() => {
      row++
      setLitRows(row)
      if (row >= ROWS) clearInterval(iv)
    }, 110)
    return () => clearInterval(iv)
  }, [inView])

  const PIXEL = 14
  const GAP = 2

  return (
    <div style={{ lineHeight: 0 }}>
      {HEART.map((row, r) => (
        <div key={r} className="flex" style={{ gap: `${GAP}px`, marginBottom: `${GAP}px` }}>
          {row.map((v, c) => {
            const isRevealed = r < litRows
            return (
              <div
                key={c}
                style={{
                  width: PIXEL,
                  height: PIXEL,
                  borderRadius: 2,
                  // empty cells: invisible
                  // filled cells: outline until revealed, then lit
                  backgroundColor: v
                    ? isRevealed ? '#FF4500' : 'transparent'
                    : 'transparent',
                  border: v
                    ? isRevealed
                      ? '1px solid #FF4500'
                      : '1px solid rgba(255,69,0,0.18)'
                    : '1px solid transparent',
                  boxShadow: v && isRevealed ? '0 0 8px rgba(255,69,0,0.55)' : 'none',
                  // Row transitions: whole row pops in together
                  transition: isRevealed ? 'background-color 0.12s ease, box-shadow 0.12s ease' : 'none',
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
