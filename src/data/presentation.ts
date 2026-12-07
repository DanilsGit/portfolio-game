import type { IconName } from '../components/Icon'
import type { Panel } from '../hooks/useWorld'
import type { RegionTheme } from '../types/world'
import { contacts, experiences, personal, profile, projects, skills } from './portfolio'

export const regionIcons: Record<RegionTheme, IconName> = { island: 'house', village: 'pagoda', trail: 'flag', arcade: 'game', shrine: 'gem' }

export function contentHeading(panel: Panel): { title: string; section: string; icon: IconName } {
  switch (panel.type) {
    case 'map': return { title: 'Mapa regional', section: 'Atlas de Paper Trails', icon: 'map' }
    case 'index': return { title: 'Modo rápido', section: 'Acceso rápido', icon: 'book' }
    case 'welcome': return { title: 'Bienvenido a mi mundo', section: 'Paper Trails', icon: 'compass' }
    case 'theme': return { title: 'Tema', section: 'Paper Trails', icon: 'star' }
    case 'settings': return { title: 'Idioma', section: 'Paper Trails', icon: 'compass' }
    case 'controls': return { title: 'Controles', section: 'Paper Trails', icon: 'game' }
    case 'personal': return { title: personal[panel.id].title, section: ['interests', 'anime', 'travel', 'food', 'friends', 'events', 'sports'].includes(panel.id) ? 'Sendero de intereses' : 'Casa del bosque', icon: 'house' }
    case 'profile': return { title: profile.name, section: 'Claro de bienvenida', icon: 'house' }
    case 'skill': return { title: skills.find(skill => skill.id === panel.id)?.title ?? 'Habilidades', section: 'Jardín de tecnologías', icon: 'pagoda' }
    case 'experience': return { title: experiences.find(experience => experience.id === panel.id)?.company ?? 'Experiencia', section: 'Experiencia profesional', icon: 'flag' }
    case 'project': return { title: projects.find(project => project.id === panel.id)?.title ?? 'Proyectos', section: 'Invernadero de proyectos', icon: 'house' }
    case 'contact': return { title: contacts.find(contact => contact.id === panel.id)?.platform ?? 'Contacto', section: 'Runa de contacto', icon: 'gem' }
  }
}
