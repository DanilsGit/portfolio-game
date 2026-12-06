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
    <image className="player-front" href={front} x="9" y="0" width="62" height="60"/>
    <image className="player-back" href={back} x="8" y="0" width="61" height="59"/>
  </svg>
}

function SeatedPlayer() {
  return <svg className="player-placeholder" viewBox="0 0 74 113" width="74" height="113" aria-hidden="true">
    <g stroke="#fff0d2" strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke">
      <path d="M27 75q-7 3-11 12l7 7 15-8 2-10Z" fill="#44495d"/>
      <path d="M41 76q10-1 15 6l7 10-6 5-13-9-11-2Z" fill="#3d4153"/>
      <path d="m16 88 8 4m30-2 7 4" fill="none" stroke="#f2e5cf" strokeWidth="2"/>
      <path d="m23 46 17-3 15 5 7 15-5 8-6-4 2 13q-13 6-30 0l-3-15-5 8-6-8Z" fill="#292831"/>
      <path d="m13 66 7 3-1 10-5 4-4-4Zm44 2 5-4 5 13-3 6-5-3Z" fill="#c79170"/>
      <path d="m28 57 2 20 12 4-17 2-4-18Z" stroke="none" fill="#41404a"/>
    </g>
    <image className="player-front" href={front} x="9" y="0" width="62" height="60"/>
    <image className="player-back" href={back} x="8" y="0" width="61" height="59"/>
  </svg>
}

export function Player({ playerRef }: { playerRef: Ref<HTMLDivElement> }) {
  return <div className="player" ref={playerRef} aria-hidden="true">
    <i className="player-shadow"/>
    <div className="cloud-rider">
    <div className="flying-cloud"><svg viewBox="0 0 120 52" aria-hidden="true"><path d="M16 38q-15-2-10-13 4-8 16-7 2-13 17-14 12 0 18 9 9-13 24-9 11 2 14 13 17-1 19 10 3 12-16 14H26Z" fill="#d99c3e" stroke="#fff3cd" strokeWidth="4"/><path d="M12 28q3-9 15-7 3-13 16-13 9 0 14 9 8-13 22-9 11 3 12 12 16-1 18 9-1 5-8 6H24q-12 0-12-7Z" fill="#f8d767"/><path d="M20 33q12 4 23 0m20-7q10-5 18 0m5 9q10 3 18-1" fill="none" stroke="#e5b84b" strokeWidth="2.5" strokeLinecap="round"/></svg></div>
    <div className="player-lift">
      <div className="player-art">
        <div className="seated-player"><SeatedPlayer/></div>
        {Object.entries(playerAnimations).flatMap(([state, assets]) => Object.entries(assets ?? {}).map(([facing, graphic]) =>
          <div className="player-sprite" key={`${state}-${facing}`} data-animation={state} data-direction={facing}><Sprite graphic={graphic} fallback={<Placeholder/>}/></div>))}
        <div className="player-sprite" data-player-fallback="" data-pose-current=""><Placeholder/></div>
      </div>
    </div>
    </div>
  </div>
}
