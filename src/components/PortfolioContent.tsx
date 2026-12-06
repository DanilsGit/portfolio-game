import { useState } from 'react'
import { contacts, experiences, profile, projects, skills, type Project } from '../data/portfolio'
import { regionIcons } from '../data/presentation'
import type { Panel } from '../hooks/useWorld'
import { regions } from '../world/regions'
import { Icon } from './Icon'

function Technologies({ items }: { items: string[] }) {
  return <ul className="tech-list" aria-label="Tecnologías">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function ProjectViewer({ project }: { project: Project }) {
  const canEmbed = Boolean(project.demo && project.embed !== false)
  const [showDemo, setShowDemo] = useState(canEmbed)
  const [expanded, setExpanded] = useState(false)
  return <div className="project-content">
    <p>{project.description}</p>
    <Technologies items={project.technologies}/>
    <div className={`arcade-bezel${expanded ? ' arcade-expanded' : ''}`}>
      {showDemo && project.demo ? <iframe title={`Demo de ${project.title}`} src={project.demo} allowFullScreen onError={() => { setShowDemo(false); setExpanded(false) }}/> : <div className="project-fallback">
        {project.screenshots?.length ? <div className="project-screenshots">{project.screenshots.map(capture => <img key={capture.src} src={capture.src} alt={capture.alt} loading="lazy"/>)}</div> : <div className="project-presentation"><Icon name="game" size={34}/><strong>{project.title}</strong></div>}
        <p>{project.note}</p>
      </div>}
    </div>
    <div className="dialog-actions">
      {canEmbed ? <button className="secondary-button" type="button" onClick={() => { setShowDemo(value => !value); setExpanded(false) }}>{showDemo ? 'Ver presentación' : 'Volver a la demo'}</button> : null}
      {showDemo ? <button className="secondary-button" type="button" aria-pressed={expanded} onClick={() => setExpanded(value => !value)}><Icon name="expand" size={16}/>{expanded ? 'Reducir demo' : 'Ampliar demo'}</button> : null}
      {project.demo ? <a className="secondary-button" href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/> Abrir demo</a> : null}
      {project.link ? <a className="secondary-button" href={project.link} target="_blank" rel="noopener noreferrer">Sitio del proyecto</a> : null}
      {project.repository ? <a className="secondary-button" href={project.repository} target="_blank" rel="noopener noreferrer">Repositorio</a> : null}
    </div>
  </div>
}

export function PortfolioContent({ panel, onOpen }: { panel: Exclude<Panel, { type: 'map' }>; onOpen: (panel: Panel) => void }) {
  if (panel.type === 'index') return <nav className="portfolio-index" aria-label="Secciones del portafolio">
    {regions.map(region => <section key={region.id}>
      <h3><span className="destination-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={17}/></span>{region.section}</h3>
      <ul>{region.objects.flatMap(object => {
        const action = object.action
        return action.type === 'route' || object.id === 'welcome-sign' ? [] : [<li key={object.id}><button type="button" onClick={() => onOpen(action)}>{action.type === 'profile' ? 'Presentación profesional' : object.label}<Icon name="arrow" size={16}/></button></li>]
      })}</ul>
    </section>)}
  </nav>
  if (panel.type === 'profile') return <div className="dialog-content"><h3>{profile.role}</h3><p>{profile.intro}</p><a className="primary-button" href={profile.cv} download={profile.cvFilename}><Icon name="download" size={17}/> Descargar CV de ejemplo</a></div>
  if (panel.type === 'skill') {
    const item = skills.find(skill => skill.id === panel.id)
    return item ? <div className="dialog-content"><p>{item.summary}</p><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'experience') {
    const item = experiences.find(experience => experience.id === panel.id)
    return item ? <div className="dialog-content"><h3>{item.role}</h3><p className="period">{item.period}</p><h4>Responsabilidades</h4><ul>{item.responsibilities.map(value => <li key={value}>{value}</li>)}</ul><h4>Logros</h4><ul>{item.achievements.map(value => <li key={value}>{value}</li>)}</ul><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'project') {
    const item = projects.find(project => project.id === panel.id)
    return item ? <ProjectViewer key={item.id} project={item}/> : null
  }
  const item = contacts.find(contact => contact.id === panel.id)
  return item ? <div className="dialog-content"><p>Destino de la runa</p><p className="contact-destination">{item.destination}</p><a className="primary-button" href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name="external" size={17}/> Abrir {item.platform}</a></div> : null
}
