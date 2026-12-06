import { useState } from 'react'
import { contacts, experiences, personal, profile, projects, skills, type Project } from '../data/portfolio'
import { PropArt } from '../assets/PropArt'
import type { Panel } from '../hooks/useWorld'
import { Icon } from './Icon'
import { translate, useLanguage } from '../data/language'

function Technologies({ items }: { items: string[] }) {
  return <ul className="tech-list" aria-label="Tecnologías">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function ProjectViewer({ project }: { project: Project }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const canEmbed = Boolean(project.demo && project.embed !== false)
  const [showDemo, setShowDemo] = useState(canEmbed)
  const [expanded, setExpanded] = useState(false)
  return <div className="project-content">
    <p>{t(project.description)}</p>
    <Technologies items={project.technologies}/>
    <div className={`arcade-bezel${expanded ? ' arcade-expanded' : ''}`}>
      {showDemo && project.demo ? <iframe title={`Demo – ${project.title}`} src={project.id === 'stars' ? `${project.demo}?lang=${language}` : project.demo} allowFullScreen onError={() => { setShowDemo(false); setExpanded(false) }}/> : <div className="project-fallback">
        {project.screenshots?.length ? <div className="project-screenshots">{project.screenshots.map(capture => <img key={capture.src} src={capture.src} alt={capture.alt} loading="lazy"/>)}</div> : <div className="project-presentation"><Icon name="game" size={34}/><strong>{project.title}</strong></div>}
        <p>{t(project.note)}</p>
      </div>}
    </div>
    <div className="dialog-actions">
      {canEmbed ? <button className="secondary-button" type="button" onClick={() => { setShowDemo(value => !value); setExpanded(false) }}>{showDemo ? t('Ver presentación') : t('Volver a la demo')}</button> : null}
      {showDemo ? <button className="secondary-button" type="button" aria-pressed={expanded} onClick={() => setExpanded(value => !value)}><Icon name="expand" size={16}/>{expanded ? t('Reducir demo') : t('Ampliar demo')}</button> : null}
      {project.demo ? <a className="secondary-button" href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/> Abrir demo</a> : null}
      {project.link ? <a className="secondary-button" href={project.link} target="_blank" rel="noopener noreferrer">{t('Sitio del proyecto')}</a> : null}
      {project.repository ? <a className="secondary-button" href={project.repository} target="_blank" rel="noopener noreferrer">{t('Repositorio')}</a> : null}
    </div>
  </div>
}

export function PortfolioContent({ panel }: { panel: Exclude<Panel, { type: 'map' | 'index' | 'welcome' | 'controls' | 'settings' }> }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  if (panel.type === 'profile') return <div className="dialog-content"><h3>{t(profile.role)}</h3><p>{t(profile.intro)}</p><a className="primary-button" href={profile.cv} download={profile.cvFilename}><Icon name="download" size={17}/> Descargar CV</a></div>
  if (panel.type === 'personal') {
    const item = personal[panel.id]
    return <div className="dialog-content">
      {item.kind !== 'sign' ? <div className="personal-illustration" role="img" aria-label={t(item.title)}><PropArt kind={item.kind}/></div> : null}
      <p>{t(item.text)}</p>
    </div>
  }
  if (panel.type === 'skill') {
    const item = skills.find(skill => skill.id === panel.id)
    return item ? <div className="dialog-content"><p>{t(item.summary)}</p><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'experience') {
    const item = experiences.find(experience => experience.id === panel.id)
    return item ? <div className="dialog-content"><h3>{t(item.role)}</h3><p className="period">{t(item.period)}</p><h4>{t('Responsabilidades')}</h4><ul>{item.responsibilities.map(value => <li key={value}>{t(value)}</li>)}</ul><h4>{t('Logros')}</h4><ul>{item.achievements.map(value => <li key={value}>{t(value)}</li>)}</ul><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'project') {
    const item = projects.find(project => project.id === panel.id)
    return item ? <ProjectViewer key={item.id} project={item}/> : null
  }
  const item = contacts.find(contact => contact.id === panel.id)
  return item ? <div className="dialog-content"><p>{t('Destino de la runa')}</p><p className="contact-destination">{t(item.destination)}</p><a className="primary-button" href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name="external" size={17}/>{language === 'en' ? ' Open ' : ' Abrir '}{item.platform}</a></div> : null
}

