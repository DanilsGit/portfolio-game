import { useState, type CSSProperties, type ReactNode } from 'react'
import type { Graphic } from '../types/world'

export function Sprite({ graphic, fallback = null }: { graphic?: Graphic; fallback?: ReactNode }) {
  const [failed, setFailed] = useState<string | null>(null)
  if (!graphic || failed === graphic.src) return fallback
  const frames = Math.max(1, graphic.frames ?? 1)
  const style = { '--frames': frames, '--sprite-duration': `${graphic.duration ?? 0.8}s` } as CSSProperties
  return <span className={`sprite${frames > 1 ? ' sprite-sheet' : ''}`} style={style}>
    <img src={graphic.src} alt="" loading="lazy" decoding="async" onError={() => setFailed(graphic.src)}/>
  </span>
}
