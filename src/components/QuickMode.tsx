import { contacts, experiences, personal, profile, projects, skills } from '../data/portfolio'
import { regionIcons } from '../data/presentation'
import type { Action, InteractiveObject } from '../types/world'
import { exteriorIndex, regions } from '../world/regions'
import { Icon } from './Icon'

function excerpt(action: Action) {
  switch (action.type) {
    case 'profile': return profile.role
    case 'personal': return personal[action.id].text
    case 'skill': return skills.find(item => item.id === action.id)?.technologies.join(' · ')
    case 'experience': return experiences.find(item => item.id === action.id)?.role
    case 'project': return projects.find(item => item.id === action.id)?.description
    case 'contact': return contacts.find(item => item.id === action.id)?.destination
    case 'door': return action.region === 'home' ? 'Visita la casa y conoce a mis mascotas.' : 'Entra para descubrir los proyectos en las máquinas.'
    case 'route': return undefined
  }
}

const stops = regions.map((region, index) => ({ region, index }))
  .sort((a, b) => exteriorIndex(a.index) - exteriorIndex(b.index) || Number(Boolean(b.region.roomOf)) - Number(Boolean(a.region.roomOf)))

export function QuickMode({ onVisit }: { onVisit: (object: InteractiveObject, index: number) => void }) {
  return <nav className="quick-scroll" aria-label="Contenido del portafolio">
    <p>Elige una tarjeta para ir directamente a su lugar en el mundo.</p>
    {stops.map(({ region, index }) => {
      const items = region.objects.filter(object => object.action.type !== 'route' && !object.id.endsWith('-exit'))
      if (!items.length) return null
      return <section key={region.id}>
        <h3><span className="destination-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={17}/></span>{region.name}</h3>
        <ul>{items.map(object => <li key={object.id}>
          <button type="button" onClick={() => onVisit(object, index)}>
            <span><strong>{object.label}</strong><small>{excerpt(object.action)}</small></span>
            <Icon name="arrow" size={17}/>
          </button>
        </li>)}</ul>
      </section>
    })}
  </nav>
}
