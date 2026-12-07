import { useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { contacts, experiences, personal, profile, projects, skills, type Project } from '../data/portfolio'
import { PropArt } from '../assets/PropArt'
import type { Panel } from '../hooks/useWorld'
import { Icon } from './Icon'
import { translate, useLanguage } from '../data/language'

function Technologies({ items }: { items: string[] }) {
  const { language } = useLanguage()
  return <ul className="tech-list" aria-label={translate(language, 'Tecnologías')}>{items.map(item => <li key={item}>{translate(language, item)}</li>)}</ul>
}

function ProjectViewer({ project }: { project: Project }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const [tab, setTab] = useState<'overview' | 'demo'>('overview')
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const selectTab = (value: 'overview' | 'demo') => {
    setTab(value)
  }
  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!project.demo || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 'overview' : event.key === 'End' ? 'demo' : tab === 'overview' ? 'demo' : 'overview'
    selectTab(next)
    tabsRef.current?.querySelector<HTMLButtonElement>(`#project-tab-${next}`)?.focus()
  }
  if (selectedImage) return <PhotoViewer {...selectedImage} onBack={() => setSelectedImage(null)}/>
  return <div className="project-content">
    <div className="project-tabs" role="tablist" aria-label={language === 'en' ? 'Project content' : 'Contenido del proyecto'} ref={tabsRef} onKeyDown={onTabKeyDown}>
      <button type="button" role="tab" id="project-tab-overview" aria-selected={tab === 'overview'} aria-controls="project-panel-overview" tabIndex={tab === 'overview' ? 0 : -1} onClick={() => selectTab('overview')}>{language === 'en' ? 'Overview' : 'Presentación'}</button>
      {project.demo ? <button type="button" role="tab" id="project-tab-demo" aria-selected={tab === 'demo'} aria-controls="project-panel-demo" tabIndex={tab === 'demo' ? 0 : -1} onClick={() => selectTab('demo')}>Demo</button> : null}
    </div>
    <div className="project-links project-actions">
      {project.repository ? <a href={project.repository} target="_blank" rel="noopener noreferrer"><Icon name="github" size={16}/>{t('Repositorio')} <Icon name="external" size={14}/></a> : null}
      {project.demo ? <a href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/>{t('Abrir demo')}</a> : null}
    </div>
    {tab === 'overview' ? <section role="tabpanel" id="project-panel-overview" aria-labelledby="project-tab-overview" tabIndex={0} className="project-overview">
      <Technologies items={project.technologies}/><p>{t(project.description)}</p>
      {project.id === 'rippio' ? <div className="readme-copy">
        <h3>{language === 'en' ? 'How it works' : 'Cómo funciona'}</h3>
        <p>{language === 'en' ? 'Rippio has experiences for customers and restaurants. Both can create an account, sign in and manage their profile.' : 'Rippio ofrece experiencias para clientes y restaurantes. Ambos pueden crear una cuenta, iniciar sesión y gestionar su perfil.'}</p>
        <h4>{language === 'en' ? 'For customers' : 'Para clientes'}</h4>
        <p>{language === 'en' ? 'Discover restaurants and dishes, save items in a cart, place orders and review order history.' : 'Descubrir restaurantes y platos, guardar productos en el carrito, hacer pedidos y consultar el historial.'}</p>
        <h4>{language === 'en' ? 'For restaurants' : 'Para restaurantes'}</h4>
        <p>{language === 'en' ? 'Manage restaurant details, build menus with categories and products, and follow incoming orders.' : 'Gestionar los datos del restaurante, crear menús con categorías y productos, y hacer seguimiento a los pedidos.'}</p>
        <h4>{language === 'en' ? 'My contribution' : 'Mi aporte'}</h4>
        <p>{language === 'en' ? 'I led the cart and checkout flow and developed a menu editor. I also worked on order feedback, image handling and real-time communication.' : 'Lideré el carrito y el flujo de pago y desarrollé un editor de menús. También trabajé en la gestión de pedidos, las imágenes y la comunicación en tiempo real.'}</p>
      </div> : project.id === 'liryca' ? <div className="readme-copy">
        <h3>{language === 'en' ? 'Music and community' : 'Música y comunidad'}</h3>
        <p>{language === 'en' ? 'Liryca is a mobile music app in development. Listeners can play songs, create playlists and save albums, while a built-in social network connects people around music.' : 'Liryca es una aplicación móvil de música en desarrollo. Los usuarios pueden reproducir canciones, crear listas y guardar álbumes, mientras una red social interna conecta a las personas alrededor de la música.'}</p>
        <h4>{language === 'en' ? 'For listeners and artists' : 'Para oyentes y artistas'}</h4>
        <p>{language === 'en' ? 'Users can share posts and discover music trends. Artists can register and publish their own albums.' : 'Los usuarios pueden compartir publicaciones y descubrir tendencias musicales. Los artistas pueden registrarse y publicar sus propios álbumes.'}</p>
        <h4>{language === 'en' ? 'My contribution' : 'Mi aporte'}</h4>
        <p>{language === 'en' ? 'I worked on the mobile interfaces and Firebase integration, helped build the social features, and coordinated tasks as Scrum Master. The project also explored AI-generated artwork for playlists and albums.' : 'Trabajé en las interfaces móviles y la integración con Firebase, colaboré en las funciones sociales y coordiné tareas como Scrum Master. El proyecto también exploró imágenes generadas con IA para listas y álbumes.'}</p>
      </div> : project.id === 'arimaa' ? <div className="readme-copy">
        <h3>{language === 'en' ? 'How to play' : 'Cómo se juega'}</h3>
        <p>{language === 'en' ? 'Face an AI opponent on an eight-by-eight board. Each turn gives you up to four steps to move your pieces and set up a strategy around the four trap squares.' : 'Enfréntate a una IA en un tablero de ocho por ocho. Cada turno dispone de hasta cuatro movimientos para desplazar tus piezas y crear una estrategia alrededor de las cuatro casillas trampa.'}</p>
        <h4>{language === 'en' ? 'Push and pull' : 'Empujar y jalar'}</h4>
        <p>{language === 'en' ? 'A stronger piece can push or pull an adjacent weaker enemy piece. Red squares indicate a push and blue squares indicate a pull. Each action uses two steps, so the remaining steps can be used to prepare a trap.' : 'Una pieza más fuerte puede empujar o jalar a una pieza enemiga más débil que esté a su lado. Las casillas rojas indican empuje y las azules, jalón. Cada acción consume dos movimientos, por lo que los restantes pueden servir para preparar una trampa.'}</p>
        <h4>{language === 'en' ? 'The AI opponent' : 'El rival de IA'}</h4>
        <p>{language === 'en' ? 'The opponent explores possible turns with minimax and alpha-beta pruning, then evaluates the board using a heuristic that considers pieces, position and proximity to traps.' : 'El rival explora turnos posibles con minimax y poda alfa-beta. Después evalúa el tablero mediante una heurística que considera las piezas, la posición y la cercanía a las trampas.'}</p>
        <p>{t(project.note)}</p>
      </div> : <p>{t(project.note)}</p>}
      {project.video ? <div className="project-video"><h3>{language === 'en' ? 'Product walkthrough' : 'Recorrido del producto'}</h3><video controls autoPlay muted loop playsInline preload="metadata" poster={project.cover}><source src={project.video} type="video/mp4"/></video></div> : null}
      {project.screenshots?.length ? <div className={`readme-gallery${project.id === 'liryca' ? ' mobile-screens' : ''}`}><h3>{language === 'en' ? 'Screenshots' : 'Capturas de pantalla'}</h3>{project.id === 'liryca' ? <p>{language === 'en' ? 'Select an image to see the mobile screens at full size.' : 'Selecciona una imagen para ver las pantallas móviles a tamaño completo.'}</p> : null}{project.screenshots.map(capture => <figure key={capture.src}><button className="image-button" type="button" onClick={() => setSelectedImage({ src: capture.src, alt: t(capture.alt) })} aria-label={t(capture.alt)}><img src={capture.src} alt="" loading="lazy" decoding="async"/></button><figcaption>{t(capture.alt)}</figcaption></figure>)}</div> : null}
    </section> : <section role="tabpanel" id="project-panel-demo" aria-labelledby="project-tab-demo" tabIndex={0} className="project-demo">
      {project.demo && project.embed !== false ? <iframe title={`Demo – ${project.title}`} src={project.demo} allowFullScreen/> : null}
      <p className="demo-fallback">{language === 'en' ? 'If the demo cannot load here, open it in a new tab.' : 'Si la demo no carga aquí, ábrela en una pestaña nueva.'}</p>
    </section>}
  </div>
}

function PhotoViewer({ src, alt, onBack }: { src: string; alt: string; onBack: () => void }) {
  const { language } = useLanguage()
  const actions = document.getElementById('dialog-head-actions')
  return <div className="memory-viewer">{actions ? createPortal(<button className="secondary-button photo-back" type="button" onClick={onBack}>← {language === 'en' ? 'Back' : 'Volver'}</button>, actions) : null}<img src={src} alt={alt}/></div>
}
function MemoryGallery({ title, photos, onSelect }: { title: string; photos: readonly number[]; onSelect: (src: string) => void }) {
  const src = (photo: number) => import.meta.env.BASE_URL + 'memories/' + String(photo).padStart(2, '0') + '.jpg'
  return <div className="memory-gallery">{photos.map((photo, index) => <button key={photo} type="button" onClick={() => onSelect(src(photo))} aria-label={title + ' ' + (index + 1)}><img src={src(photo)} loading="lazy" decoding="async" alt=""/></button>)}</div>
}

export function PortfolioContent({ panel }: { panel: Exclude<Panel, { type: 'map' | 'index' | 'welcome' | 'controls' | 'settings' | 'theme' }> }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  if (selectedImage) return <PhotoViewer src={selectedImage} alt={panel.type === 'personal' ? t(personal[panel.id].title) : panel.type === 'experience' ? (experiences.find(item => item.id === panel.id)?.company ?? '') : ''} onBack={() => setSelectedImage(null)}/>
  if (panel.type === 'profile') return <div className="dialog-content"><img className="profile-photo" src={`${import.meta.env.BASE_URL}memories/29.jpg`} alt={profile.name}/><h3>{t(profile.role)}</h3><p>{t(profile.intro)}</p><a className="primary-button" href={profile.cv} download={profile.cvFilename}><Icon name="download" size={17}/> {t('Descargar CV')}</a></div>
  if (panel.type === 'personal') {
    const item = personal[panel.id]
    return <div className="dialog-content">
      {'image' in item ? <img className={panel.id === 'kitchen' ? 'kitchen-dialog-photo' : 'profile-photo'} src={item.image} alt={t(item.title)}/> : item.kind !== 'sign' ? <div className="personal-illustration" role="img" aria-label={t(item.title)}><PropArt kind={item.kind}/></div> : null}
      <p>{t(item.text)}</p>
      {'images' in item ? <div className="memory-gallery">{item.images.map((src, index) => <button key={src} type="button" onClick={() => setSelectedImage(src)} aria-label={t(item.title) + ' ' + (index + 1)}><img src={src} alt="" loading="lazy" decoding="async"/></button>)}</div> : null}
      {'photos' in item ? <MemoryGallery key={panel.id} title={t(item.title)} photos={item.photos} onSelect={setSelectedImage}/> : null}
    </div>
  }
  if (panel.type === 'skill') {
    const item = skills.find(skill => skill.id === panel.id)
    return item ? <div className="dialog-content"><p>{t(item.summary)}</p><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'experience') {
    const item = experiences.find(experience => experience.id === panel.id)
    return item ? <div className="dialog-content experience-content"><h3>{t(item.role)}</h3><p className="period">{t(item.period)} · {t(item.location)}</p><button className="experience-image image-button" type="button" onClick={() => setSelectedImage(item.image)} aria-label={item.product || item.company}><img src={item.image} alt=""/></button><p><a className="experience-link" href={item.link} target="_blank" rel="noopener noreferrer">{item.product || item.company} <Icon name="external" size={14}/></a></p><h4>{t('Responsabilidades')}</h4><ul>{item.responsibilities.map(value => <li key={value}>{t(value)}</li>)}</ul><h4>{t('Logros')}</h4><ul>{item.achievements.map(value => <li key={value}>{t(value)}</li>)}</ul><Technologies items={item.technologies}/></div> : null
  }
  if (panel.type === 'project') {
    const item = projects.find(project => project.id === panel.id)
    return item ? <ProjectViewer key={item.id} project={item}/> : null
  }
  const item = contacts.find(contact => contact.id === panel.id)
  return item ? <div className="dialog-content"><p>{t('Destino de la runa')}</p><p className="contact-destination">{t(item.destination)}</p><a className="primary-button" href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><Icon name="external" size={17}/>{language === 'en' ? ' Open ' : ' Abrir '}{item.platform}</a></div> : null
}


