import type { Ref } from 'react'
import type { Facing, Graphic, PlayerState } from '../types/world'
import { Sprite } from '../components/Sprite'

type Animations = Partial<Record<PlayerState, Partial<Record<Facing, Graphic>> & { default?: Graphic }>>

// Supply a facing-specific image or an evenly divided horizontal sprite sheet.
const playerAnimations: Animations = {}

function Placeholder() {
  return <svg className="player-placeholder" viewBox="0 0 64 84" width="64" height="84" aria-hidden="true">
          <g stroke="#fff3d4" strokeWidth="5.5" strokeLinejoin="round" paintOrder="stroke">
            <path className="player-leg left" d="m21 63 12 1-2 11-12 3-4-4Z" fill="#4d4a5e"/>
            <path className="player-leg right" d="m34 64 11-3 5 11-2 5-14-2Z" fill="#4d4a5e"/>
            <path d="m21 37 24-1 9 11-4 13-5-3-1 13-24-1-1-11-6-1-3-10Z" fill="#e78856"/>
            <path d="m21 43 9 4 1 19-12 1-1-12Z" fill="#e5a672"/>
            <path className="player-pack" d="m20 43 7-6 16 2 6 8-1 16-23 2-5-7Z" fill="#44676a"/>
            <path className="player-pack" d="m24 46 6-3 13 2 2 7-18 3Z" fill="#6a8d83" stroke="none"/>
            <path d="m15 22 7-11 23-1 7 15-4 14-15 6-14-7Z" fill="#efbb88"/>
            <path d="m13 26 1-12L29 5l16 4 9 11-6 8-12 1-6-5-9 5Z" fill="#4e4650"/>
            <path d="M11 19 21 7l12-3 13 5 10 12-20 4-15-2-11 3Z" fill="#df7459"/>
            <path d="m23 8 9-4 14 5 9 11-18 2-5-10Z" fill="#f09370" stroke="none"/>
            <path d="m15 20 22 2 15-3 7 5-6 4-19 2-17-3Z" fill="#a95a53" stroke="none"/>
          </g>
          <g className="player-face" fill="#423845"><circle cx="28" cy="33" r="1.75"/><circle cx="42" cy="32" r="1.75"/><path d="M32 38q4 3 7-1" fill="none" stroke="#955e52" strokeWidth="1.6" strokeLinecap="round"/></g>
  </svg>
}

export function Player({ playerRef }: { playerRef: Ref<HTMLDivElement> }) {
  return <div className="player" ref={playerRef} aria-hidden="true">
    <i className="player-shadow"/>
    <div className="player-lift">
      <div className="player-art">
        {Object.entries(playerAnimations).flatMap(([state, assets]) => Object.entries(assets ?? {}).map(([facing, graphic]) =>
          <div className="player-sprite" key={`${state}-${facing}`} data-animation={state} data-direction={facing}><Sprite graphic={graphic} fallback={<Placeholder/>}/></div>))}
        <div className="player-sprite" data-player-fallback="" data-pose-current=""><Placeholder/></div>
      </div>
    </div>
  </div>
}
