import type { RefObject } from 'react'
import { Icon } from '../components/Icon'
import { translate, useLanguage } from '../data/language'

export function FastTravel({ curtainRef }: { curtainRef: RefObject<HTMLDivElement | null> }) {
  const { language } = useLanguage()
  return <div className="flight-curtain" ref={curtainRef} aria-hidden="true">
    <div className="flight-cloud flight-cloud-top"/>
    <div className="flight-cloud flight-cloud-bottom"/>
    <span className="flight-message"><Icon name="wing" size={28}/> {translate(language, 'En vuelo')}</span>
  </div>
}
