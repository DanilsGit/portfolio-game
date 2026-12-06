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

const local = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Daniel Esteban Márquez Upegui',
  role: 'Ingeniero de sistemas y desarrollador full stack',
  intro: 'Soy de Tuluá, Colombia. Desarrollo productos web de punta a punta, desde el diseño y la arquitectura hasta el despliegue. Me interesa integrar inteligencia artificial cuando ayuda a resolver un problema concreto. Fuera del código, disfruto el anime, los viajes y cocinar espaguetis o comida de mar.',
  cv: local('CV_Daniel_Marquez_Fullstack.pdf'),
  cvFilename: 'CV_Daniel_Marquez_Fullstack.pdf',
}

export const skills = [
  { id: 'frontend', title: 'Frontend', summary: 'Interfaces web y móviles, desde editores visuales hasta productos en producción.', technologies: ['JavaScript', 'TypeScript', 'Angular', 'React', 'Next.js', 'React Native'] },
  { id: 'backend', title: 'Backend', summary: 'Servicios web, autenticación y comunicación en tiempo real.', technologies: ['Spring Boot', 'NestJS', 'Express.js', 'GraphQL', 'WebSockets'] },
  { id: 'database', title: 'Datos', summary: 'Persistencia de aplicaciones y gestión de archivos.', technologies: ['SQL', 'Firebase'] },
  { id: 'ai', title: 'Inteligencia artificial', summary: 'Extracción de datos estructurados de CV para Oxfolio y generación de imágenes para Liryca.', technologies: ['DeepSeek', 'Firebase Genkit'] },
  { id: 'cloud', title: 'Cloud y DevOps', summary: 'Despliegues automatizados y gestión de infraestructura en la nube.', technologies: ['GCP', 'AWS', 'Docker', 'GitHub Actions', 'GitLab CI'] },
  { id: 'tools', title: 'Herramientas', summary: 'Control de versiones, pruebas y coordinación de entregas.', technologies: ['Git', 'Cypress', 'Azure DevOps', 'Jira', 'Scrum'] },
]

export const experiences = [
  { id: 'eduxperia', company: 'Eduxperia', role: 'Desarrollador full stack', period: 'Agosto de 2025 – presente', responsibilities: ['Diseñé la arquitectura frontend de Oxfolio y desarrollé editores de portafolio, CV y tarjeta de presentación.', 'Desarrollé servicios con Spring Boot e integré DeepSeek para estructurar el contenido de los CV.'], achievements: ['Llevé el MVP a producción y a sus primeros usuarios.', 'Automaticé los despliegues a los entornos de preproducción con GitLab CI.'], technologies: ['Angular', 'Spring Boot', 'DeepSeek', 'GitLab CI'] },
  { id: 'webcloster', company: 'Webcloster', role: 'Desarrollador full stack a tiempo parcial', period: 'Enero de 2024 – abril de 2026', responsibilities: ['Construí un sistema QR para validar certificados e implementé el acceso con Google.', 'Diseñé un editor de pósteres y desarrollé páginas dinámicas con integraciones sociales.'], achievements: ['El editor redujo el uso de papel en eventos presenciales en un 80 %.'], technologies: ['Angular', 'NestJS'] },
  { id: 'univalle', company: 'Universidad del Valle', role: 'Ingeniería de Sistemas', period: 'Junio de 2026', responsibilities: ['Formación en Ingeniería de Sistemas en Tuluá, Colombia.'], achievements: ['Beca por mérito académico en cinco semestres.'], technologies: [] },
]

export const projects: Project[] = [
  { id: 'oxfolio', title: 'Oxfolio', description: 'MVP para crear portafolios, hojas de vida y tarjetas de presentación personalizables. Diseñé la arquitectura frontend y contribuí a los servicios backend.', technologies: ['Angular', 'Spring Boot', 'DeepSeek'], note: 'Producto desarrollado para Eduxperia.', link: 'https://oxfolio.com/' },
  { id: 'parchat', title: 'Parchat', description: 'Salas de chat en tiempo real. Implementé la interfaz a partir de Figma y trabajé en la infraestructura y la entrega continua.', technologies: ['Next.js', 'Go', 'GCP', 'WebSockets'], note: 'Desarrollo frontend y DevOps.' },
  { id: 'rippio', title: 'Rippio Food', description: 'Aplicación para conectar usuarios con restaurantes. Lideré el carrito y el flujo de pago, y desarrollé un editor para organizar el menú.', technologies: ['React', 'Express.js', 'GraphQL', 'Firebase'], note: 'Desarrollo full stack y liderazgo del proyecto.', repository: 'https://github.com/DanilsGit/Rippio' },
  { id: 'liryca', title: 'Liryca', description: 'Aplicación móvil de música que combina reproducción, una red social interna e imágenes generadas para álbumes y listas.', technologies: ['React Native', 'Firebase', 'Firebase Genkit'], note: 'Desarrollo frontend y Scrum Master.' },
  { id: 'stars', title: 'Órbita de papel', description: 'Minijuego de este portafolio. Recoge cinco estrellas para completar una constelación.', technologies: ['HTML', 'CSS', 'JavaScript'], note: 'Juega con ratón, pantalla táctil o teclado.', demo: local('demos/orbita.html') },
]

export const contacts = [
  { id: 'gmail', platform: 'Gmail', destination: 'danielestebanmarquez12@gmail.com', href: 'mailto:danielestebanmarquez12@gmail.com', color: '#f68176' },
  { id: 'linkedin', platform: 'LinkedIn', destination: 'danielmarquez-danils', href: 'https://www.linkedin.com/in/danielmarquez-danils/', color: '#7ebcff' },
  { id: 'github', platform: 'GitHub', destination: 'DanilsGit', href: 'https://github.com/DanilsGit', color: '#d6b4ff' },
  { id: 'whatsapp', platform: 'WhatsApp', destination: 'Enviar mensaje a Daniel', href: 'https://wa.me/573167389719', color: '#87e4a7' },
]

export const personal = {
  dog: { title: 'Mi perro', text: 'Mi perro es de color beige y le encanta descansar en su rincón de la sala.', kind: 'dog' },
  cat: { title: 'Mi gata', text: 'Mi gata es negra y tiene el pecho blanco. En la casa de papel la encuentras junto a la ventana.', kind: 'cat' },
  kitchen: { title: 'Mi cocina', text: 'Me gusta cocinar espaguetis y preparar comida de mar.', kind: 'kitchen' },
  interests: { title: 'Mis intereses', text: 'Me gusta el anime, viajar y descubrir comida. El sendero reúne estos intereses junto a espacios para los amigos y el gimnasio.', kind: 'sign' },
  anime: { title: 'Anime', text: 'Me gusta disfrutar historias de anime y explorar sus mundos y personajes.', kind: 'sign' },
  travel: { title: 'Viajes', text: 'Me gusta viajar, descubrir lugares y conocer nuevas experiencias.', kind: 'sign' },
  food: { title: 'Comida', text: 'Me gusta conocer sabores nuevos y cocinar espaguetis y comida de mar.', kind: 'sign' },
} as const
