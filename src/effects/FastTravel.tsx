import type { RefObject } from 'react'
import { Icon } from '../components/Icon'

export function FastTravel({ curtainRef }: { curtainRef: RefObject<HTMLDivElement | null> }) {
  return <div className="flight-curtain" ref={curtainRef} aria-hidden="true">
    <div className="flight-cloud flight-cloud-top"/>
    <div className="flight-cloud flight-cloud-bottom"/>
    <span className="flight-message"><Icon name="wing" size={28}/> En vuelo</span>
  </div>
}
