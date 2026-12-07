import { contacts, experiences, personal, profile, projects, skills } from '../data/portfolio'
import { regionIcons } from '../data/presentation'
import type { Action, InteractiveObject } from '../types/world'
import { regions } from '../world/regions'
import { Icon } from './Icon'
import { translate, useLanguage } from '../data/language'

function excerpt(action: Action) {
  switch (action.type) {
    case 'download-cv': return ''
    case 'profile': return profile.role
    case 'personal': return personal[action.id].text
    case 'skill': return skills.find(item => item.id === action.id)?.technologies.join(' · ')
    case 'experience': return experiences.find(item => item.id === action.id)?.role
    case 'project': return projects.find(item => item.id === action.id)?.description
    case 'contact': return contacts.find(item => item.id === action.id)?.destination
    case 'route': return undefined
  }
}

export function QuickMode({ onVisit }: { onVisit: (object: InteractiveObject, index: number) => void }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const stops = regions.map((region, index) => ({ region, index }))
  return <nav className="quick-scroll" aria-label="Contenido del portafolio">
    <p>{t('Elige una tarjeta para ir directamente a su lugar en el mundo.')}</p>
    {stops.map(({ region, index }) => {
      const items = [{ region, index }].flatMap(entry => entry.region.objects.filter(object => object.action.type !== 'route' && object.action.type !== 'download-cv' && !object.id.endsWith('-exit')).map(object => ({ object, index: entry.index })))
      if (!items.length) return null
      return <section key={region.id}>
        <h3><span className="destination-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={17}/></span>{t(region.name)}</h3>
        <ul>{items.map(({ object, index }) => <li key={object.id}>
          <button type="button" onClick={() => onVisit(object, index)}>
            <span><strong>{t(object.label)}</strong><small>{t(excerpt(object.action) ?? '')}</small></span>
            <Icon name="arrow" size={17}/>
          </button>
        </li>)}</ul>
      </section>
    })}
  </nav>
}

