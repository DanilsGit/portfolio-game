import type { Facing, PlayerState } from '../types/world'

export function setPlayerPose(element: HTMLElement, state: PlayerState, facing: Facing) {
  if (element.dataset.state === state && element.dataset.facing === facing) return
  element.dataset.state = state
  element.dataset.facing = facing
  const current = element.querySelector('[data-pose-current]')
  const next = element.querySelector(`[data-animation="${state}"][data-direction="${facing}"]`)
    ?? element.querySelector(`[data-animation="${state}"][data-direction="default"]`)
    ?? element.querySelector('[data-player-fallback]')
  if (current !== next) {
    current?.removeAttribute('data-pose-current')
    next?.setAttribute('data-pose-current', '')
  }
}
