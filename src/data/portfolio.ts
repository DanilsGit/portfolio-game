export interface SkillGroup {
  id: string
  title: string
  summary: string
  technologies: string[]
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  responsibilities: string[]
  achievements: string[]
  technologies: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  note: string
  demo?: string
  embed?: boolean
  screenshots?: { src: string; alt: string }[]
  repository?: string
  link?: string
}

export interface Contact {
  id: string
  platform: string
  destination: string
  href: string
  color: string
}

const local = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Alex Rivera',
  role: 'Desarrollador de software',
  intro: 'Creo productos web y experiencias interactivas. Me interesa cómo el diseño y la ingeniería pueden hacer que una idea sea más fácil de entender, usar y recordar.',
  cv: local('cv-ejemplo.html'),
  cvFilename: 'CV-Alex-Rivera.html',
}

export const skills: SkillGroup[] = [
  { id: 'frontend', title: 'Frontend', summary: 'Interfaces de producto accesibles, adaptables y fáciles de mantener.', technologies: ['React', 'TypeScript', 'CSS', 'Vite'] },
  { id: 'backend', title: 'Backend', summary: 'APIs para conectar productos, servicios y datos.', technologies: ['Node.js', 'Python', 'REST'] },
  { id: 'database', title: 'Bases de datos', summary: 'Modelado, consultas y almacenamiento para aplicaciones web.', technologies: ['PostgreSQL', 'SQLite', 'Redis'] },
  { id: 'ai', title: 'Inteligencia artificial', summary: 'Prototipos que integran modelos y evalúan la calidad de sus respuestas.', technologies: ['Python', 'LLM', 'Evaluaciones'] },
  { id: 'cloud', title: 'Cloud y DevOps', summary: 'Entornos reproducibles y despliegues automatizados.', technologies: ['Docker', 'GitHub Actions', 'AWS'] },
  { id: 'tools', title: 'Herramientas', summary: 'Flujos de trabajo compartidos para diseñar, probar y depurar software.', technologies: ['Git', 'Figma', 'Playwright'] },
]

export const experiences: Experience[] = [
  { id: 'studio', company: 'Estudio Horizonte', role: 'Desarrollador frontend', period: '2024–presente', responsibilities: ['Desarrollar flujos de producto y mantener componentes compartidos.', 'Colaborar con diseño en accesibilidad y rendimiento.'], achievements: ['Unificó interacciones recurrentes en una biblioteca de componentes.'], technologies: ['React', 'TypeScript', 'CSS'] },
  { id: 'lab', company: 'Laboratorio Delta', role: 'Desarrollador full stack', period: '2022–2024', responsibilities: ['Implementar interfaces y servicios para gestionar datos operativos.'], achievements: ['Automatizó la validación y publicación de entregas.'], technologies: ['Node.js', 'PostgreSQL', 'Docker'] },
  { id: 'indie', company: 'Proyectos independientes', role: 'Desarrollador web', period: '2020–2022', responsibilities: ['Diseñar y publicar sitios para proyectos pequeños.'], achievements: ['Entregó sitios editables con documentación de uso.'], technologies: ['JavaScript', 'HTML', 'CSS'] },
]

export const projects: Project[] = [
  { id: 'stars', title: 'Órbita de papel', description: 'Un minijuego en el que debes recoger cinco estrellas para completar una constelación.', technologies: ['HTML', 'CSS', 'JavaScript'], note: 'Demo local. Puedes jugar con ratón, pantalla táctil o teclado.', demo: local('demos/orbita.html') },
  { id: 'flora', title: 'Herbario digital', description: 'Un concepto de diario para guardar y organizar observaciones botánicas.', technologies: ['React', 'TypeScript', 'IndexedDB'], note: 'La presentación describe el flujo de observación, clasificación y búsqueda.' },
  { id: 'tide', title: 'Bitácora de mareas', description: 'Un prototipo de visualización de condiciones costeras por fecha y lugar.', technologies: ['TypeScript', 'SVG', 'REST'], note: 'El proyecto explora cómo representar ciclos y comparaciones en una sola vista.' },
]

export const contacts: Contact[] = [
  { id: 'gmail', platform: 'Gmail', destination: 'hola@example.com', href: 'mailto:hola@example.com', color: '#f68176' },
  { id: 'linkedin', platform: 'LinkedIn', destination: 'linkedin.com', href: 'https://www.linkedin.com/', color: '#7ebcff' },
  { id: 'github', platform: 'GitHub', destination: 'github.com', href: 'https://github.com/', color: '#d6b4ff' },
  { id: 'whatsapp', platform: 'WhatsApp', destination: 'whatsapp.com', href: 'https://www.whatsapp.com/', color: '#87e4a7' },
]
