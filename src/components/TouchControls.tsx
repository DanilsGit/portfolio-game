import { useEffect, useRef, type PointerEvent } from 'react'
import { useLanguage } from '../data/language'

interface TouchControlsProps {
  onMove: (x: number, y: number) => void
  onInteract: () => void
  canInteract: boolean
}

export function TouchControls({ onMove, onInteract, canInteract }: TouchControlsProps) {
  const { language } = useLanguage()
  const activePointer = useRef<number | null>(null)
  const knobRef = useRef<HTMLSpanElement>(null)

  useEffect(() => () => onMove(0, 0), [onMove])

  function reset() {
    activePointer.current = null
    if (knobRef.current) knobRef.current.style.transform = 'translate(-50%, -50%)'
    onMove(0, 0)
  }

  function update(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const radius = rect.width * 0.32
    let x = (event.clientX - rect.left - rect.width / 2) / radius
    let y = (event.clientY - rect.top - rect.height / 2) / radius
    const magnitude = Math.hypot(x, y)
    if (magnitude > 1) { x /= magnitude; y /= magnitude }
    if (magnitude < 0.12) { x = 0; y = 0 }
    if (knobRef.current) knobRef.current.style.transform = `translate(calc(-50% + ${x * radius}px), calc(-50% + ${y * radius}px))`
    onMove(x, y)
  }

  return <div className="touch-controls" aria-label={language === 'en' ? 'Touch controls' : 'Controles táctiles'}>
    <button className="touch-interact" type="button" disabled={!canInteract} onClick={onInteract} aria-label={language === 'en' ? 'Interact with nearby object' : 'Interactuar con el objeto cercano'}>{language === 'en' ? 'Interact' : 'Interactuar'}</button>
    <div className="touch-joystick" role="img" aria-label={language === 'en' ? 'Drag to walk' : 'Arrastra para caminar'}
      onPointerDown={event => { if (activePointer.current !== null) return; event.preventDefault(); event.stopPropagation(); activePointer.current = event.pointerId; event.currentTarget.setPointerCapture(event.pointerId); update(event) }}
      onPointerMove={event => { if (activePointer.current === event.pointerId) { event.preventDefault(); update(event) } }}
      onPointerUp={event => { if (activePointer.current === event.pointerId) reset() }}
      onPointerCancel={event => { if (activePointer.current === event.pointerId) reset() }}
      onLostPointerCapture={event => { if (activePointer.current === event.pointerId) reset() }}>
      <span className="touch-joystick-knob" ref={knobRef} aria-hidden="true"/>
    </div>
  </div>
}
