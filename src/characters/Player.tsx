import type { Ref } from 'react'
import type { Facing, Graphic, PlayerState } from '../types/world'
import { Sprite } from '../components/Sprite'
import front from '../assets/front-daniel.webp'
import back from '../assets/back-daniel.webp'

type Animations = Partial<Record<PlayerState, Partial<Record<Facing, Graphic>> & { default?: Graphic }>>
const playerAnimations: Animations = {}

function Placeholder() {
  return <svg className="player-placeholder" viewBox="0 0 74 113" width="74" height="113" aria-hidden="true">
    <g stroke="#fff0d2" strokeWidth="3.8" strokeLinejoin="round" paintOrder="stroke">
      <path className="player-leg left" d="m25 77 13 1-2 25-11 5-7-4 6-8Z" fill="#44495d"/>
      <path className="player-leg right" d="m40 77 13-2 3 24 5 5-4 5-14-2Z" fill="#3d4153"/>
      <path d="m23 46 17-3 15 5 7 15-5 8-6-4 2 14-29 2-4-18-5 8-6-8Z" fill="#292831"/>
      <path d="m13 66 7 3-1 10-5 4-4-4Zm44 2 5-4 5 13-3 6-5-3Z" fill="#c79170"/>
      <path d="m28 57 2 20 12 4-17 2-4-18Z" stroke="none" fill="#41404a"/>
      <path d="m19 105 10 1 6-3m11 2 12 2" stroke="#f2e5cf" strokeWidth="2"/>
    </g>
    <g className="player-back">
      <path d="M34 58q4-4 7 1l1 6 4 5-2 5-6-1-5 1-3-5 4-5Z" fill="#db4d55"/>
      <path d="m33 65-7-5-2-6m9 14-8-2-4-4m13 9-9 2-3 5m18-13 6-5 2-6m-7 14 8-2 4-4m-12 9 8 2 4 5" stroke="#ed545e" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    </g>
    <image className="player-front" href={front} x="9" y="0" width="62" height="60"/>
    <image className="player-back" href={back} x="8" y="0" width="61" height="59"/>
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
