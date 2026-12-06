import { gsap } from 'gsap'

export function playFlight(curtain: HTMLElement, callbacks: { height: (value: number) => void; relocate: () => void; finish: () => void }) {
  const clouds = curtain.querySelectorAll<HTMLElement>('.flight-cloud')
  const message = curtain.querySelector<HTMLElement>('.flight-message')
  const altitude = { value: 0 }
  let relocated = false
  let finished = false
  const media = gsap.matchMedia()
  const relocate = () => {
    if (!relocated) { relocated = true; callbacks.relocate() }
  }
  const finish = () => {
    if (!finished) { finished = true; callbacks.finish() }
  }
  media.add({ motion: '(prefers-reduced-motion: no-preference)', reduced: '(prefers-reduced-motion: reduce)' }, context => {
    if (finished) return
    if (context.conditions?.reduced || clouds.length !== 2 || !message) {
      relocate()
      finish()
      return
    }
    const timeline = gsap.timeline({ onComplete: finish })
    timeline.set(curtain, { autoAlpha: 1 })
      .set(message, { autoAlpha: 0 })
      .fromTo(clouds[0], { yPercent: -112 }, { yPercent: 0, duration: 0.51, ease: 'power2.inOut' }, 0.19)
      .fromTo(clouds[1], { yPercent: 112 }, { yPercent: 0, duration: 0.51, ease: 'power2.inOut' }, 0.19)
      .to(altitude, { value: 170, duration: 0.7, ease: 'power2.in', onUpdate: () => callbacks.height(altitude.value) }, 0)
      .call(relocate, [], 0.71)
      .to(message, { autoAlpha: 1, duration: 0.17 }, 0.71)
      .to(message, { autoAlpha: 0, duration: 0.16 }, 1.04)
      .to(clouds[0], { yPercent: -112, duration: 0.53, ease: 'power2.inOut' }, 1.16)
      .to(clouds[1], { yPercent: 112, duration: 0.53, ease: 'power2.inOut' }, 1.16)
      .to(altitude, { value: 0, duration: 0.54, ease: 'power2.out', onUpdate: () => callbacks.height(altitude.value) }, 1.17)
      .set(curtain, { autoAlpha: 0 })
  }, curtain)
  return () => media.revert()
}
