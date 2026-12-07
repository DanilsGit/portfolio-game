import { useEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'

export type ForestTheme = 'cycle' | 'day' | 'sunset' | 'night'

export function ForestAtmosphere({ theme, viewportRef }: { theme: ForestTheme; viewportRef: RefObject<HTMLDivElement | null> }) {
  const light = useRef({ dusk: 0, night: 0 })
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const state = light.current
    const update = () => {
      viewport.style.setProperty('--dusk', String(state.dusk))
      viewport.style.setProperty('--night', String(state.night))
    }
    update()
    const animation = theme === 'cycle'
      ? gsap.timeline({ repeat: -1, onUpdate: update, defaults: { ease: 'sine.inOut' } })
        .to(state, { dusk: 0, night: 0, duration: 2 })
        .to(state, { dusk: 0, night: 0, duration: 19 })
        .to(state, { dusk: .65, night: .1, duration: 6 })
        .to(state, { dusk: .04, night: 1, duration: 6 })
        .to(state, { dusk: .04, night: 1, duration: 16 })
        .to(state, { dusk: .25, night: .2, duration: 5 })
        .to(state, { dusk: 0, night: 0, duration: 6 })
      : gsap.to(state, { ...({ day: { dusk: 0, night: 0 }, sunset: { dusk: .65, night: .1 }, night: { dusk: .04, night: 1 } }[theme]), duration: 1.5, ease: 'sine.inOut', onUpdate: update })
    return () => { animation.kill() }
  }, [theme, viewportRef])
  return <div className="forest-atmosphere" aria-hidden="true"><div className="forest-sunset"/><div className="forest-night"/></div>
}
