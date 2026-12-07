import catTree from '../assets/photos/cat-tree.jpg'
import catHome from '../assets/photos/cat-home.jpg'

﻿export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  note: string
  demo?: string
  demoComingSoon?: boolean
  video?: string
  embed?: boolean
  screenshots?: { src: string; alt: string }[]
  repository?: string
  link?: string
  cover?: string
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
  { id: 'frontend', title: 'Frontend', summary: 'Interfaces web y móviles, desde editores visuales hasta productos en producción.', technologies: ['JavaScript', 'TypeScript', 'Angular', 'React', 'Next.js', 'React Native', 'Flutter'] },
  { id: 'backend', title: 'Backend', summary: 'Servicios web, autenticación y comunicación en tiempo real.', technologies: ['Spring Boot', 'NestJS', 'Express.js', 'GraphQL', 'WebSockets'] },
  { id: 'database', title: 'Datos', summary: 'Persistencia de aplicaciones y gestión de archivos.', technologies: ['SQL', 'PostgreSQL', 'Redis', 'Firebase'] },
  { id: 'ai', title: 'Inteligencia artificial', summary: 'Extracción de datos estructurados de CV para Oxfolio y generación de imágenes para Liryca.', technologies: ['LLMs', 'Embeddings', 'Agentes', 'Codex', 'Claude', 'OpenAI', 'Ollama', 'DeepSeek', 'Firebase Genkit'] },
  { id: 'cloud', title: 'Cloud y DevOps', summary: 'Despliegues automatizados y gestión de infraestructura en la nube.', technologies: ['GCP', 'AWS', 'Docker', 'GitHub Actions', 'GitLab CI'] },
  { id: 'tools', title: 'Herramientas', summary: 'Control de versiones, pruebas y coordinación de entregas.', technologies: ['Git', 'Cypress', 'Azure DevOps', 'Jira', 'Scrum'] },
]

export const experiences = [
  { image: local('experiences/eduxperia.png'), link: 'https://oxfolio.com/', product: 'Oxfolio', id: 'eduxperia', location: 'Canadá · Remoto', company: 'Eduxperia', role: 'Desarrollador full stack', period: 'Agosto de 2025 – presente', responsibilities: ['Diseñé la arquitectura frontend de Oxfolio y desarrollé editores de portafolio, CV y tarjeta de presentación.', 'Desarrollé servicios con Spring Boot e integré DeepSeek para estructurar el contenido de los CV.'], achievements: ['Llevé el MVP a producción y a sus primeros usuarios.', 'Automaticé los despliegues a los entornos de preproducción con GitLab CI.'], technologies: ['Angular', 'Spring Boot', 'DeepSeek', 'GitLab CI'] },
  { image: local('experiences/webcloster.png'), link: 'https://invessoft.app/', product: 'Invessoft', id: 'webcloster', location: 'Colombia · Remoto', company: 'Webcloster', role: 'Desarrollador full stack a tiempo parcial', period: 'Enero de 2024 – abril de 2026', responsibilities: ['Construí un sistema QR para validar certificados e implementé el acceso con Google.', 'Diseñé un editor de pósteres y desarrollé páginas dinámicas con integraciones sociales.'], achievements: ['El editor redujo el uso de papel en eventos presenciales en un 80 %.'], technologies: ['Angular', 'NestJS'] },
  { image: local('experiences/univalle.png'), link: 'https://www.univalle.edu.co/', product: '', id: 'univalle', location: 'Tuluá, Colombia', company: 'Universidad del Valle', role: 'Ingeniería de Sistemas', period: 'Junio de 2026', responsibilities: ['Formación en Ingeniería de Sistemas en Tuluá, Colombia.'], achievements: ['Beca por mérito académico en cinco semestres.'], technologies: [] },
]

export const projects: Project[] = [
  { id: 'zibbox', title: 'Zibbox', description: 'Una plataforma de domicilios para conectar comercios locales con domiciliarios disponibles. El comerciante propone un precio y los conductores pueden aceptarlo o hacer una contraoferta.', technologies: ['Flutter', 'Next.js', 'PostgreSQL', 'Redis'], note: 'Proyecto concebido para producción; repositorio privado.', cover: local('projects/zibbox/offers.png'), video: local('projects/zibbox/walkthrough.mp4'), screenshots: [
    { src: local('projects/zibbox/offers.png'), alt: 'Ofertas de domicilio en Zibbox' },
    { src: local('projects/zibbox/pickup.png'), alt: 'Recogida del pedido en Zibbox' },
    { src: local('projects/zibbox/delivery.png'), alt: 'Seguimiento de la entrega en Zibbox' },
    { src: local('projects/zibbox/complete.png'), alt: 'Pedido entregado en Zibbox' },
  ] },
  { cover: local('projects/parchat/home.png'), screenshots: [{ src: local('projects/parchat/home.png'), alt: 'Página de inicio de Parchat' }, { src: local('projects/parchat/chats.png'), alt: 'Conversaciones y salas grupales de Parchat' }], repository: 'https://github.com/Parchat/frontend', id: 'parchat', title: 'Parchat', description: 'Salas de chat en tiempo real. Implementé la interfaz a partir de Figma y trabajé en la infraestructura y la entrega continua.', technologies: ['Next.js', 'Go', 'GCP', 'WebSockets'], note: 'Desarrollo frontend y DevOps.' },
  { id: 'gym-stats', title: 'GymStats', description: 'Una aplicación web para registrar el progreso en el gimnasio y crear y guardar rutinas de entrenamiento.', technologies: ['Vue.js', 'Go', 'PostgreSQL', 'Docker', 'AWS'], note: 'Permite personalizar ejercicios, series y notas, y explorar rutinas de la comunidad.', repository: 'https://github.com/DanilsGit/gym-stats', cover: local('projects/gym-stats/preview.png'), screenshots: [{ src: local('projects/gym-stats/preview.png'), alt: 'Vista de GymStats' }] },
  { cover: local('projects/rippio/a1.png'), id: 'rippio', title: 'Rippio Food', description: 'Una aplicación web que conecta personas con restaurantes y reúne sus comidas favoritas en un solo lugar.', technologies: ['React', 'Express.js', 'GraphQL', 'Firebase'], note: 'Desarrollo full stack y liderazgo del proyecto.', repository: 'https://github.com/DanilsGit/Rippio', demo: 'https://rippio.joanmj.com/', screenshots: [
    { src: local('projects/rippio/a1.png'), alt: 'Búsqueda de restaurantes y platos en Rippio' },
    { src: local('projects/rippio/a2.png'), alt: 'Listado de restaurantes' },
    { src: local('projects/rippio/c1.png'), alt: 'Carrito y pago' },
    { src: local('projects/rippio/c2.png'), alt: 'Perfil de cliente' },
    { src: local('projects/rippio/r1.png'), alt: 'Gestión del menú de un restaurante' },
    { src: local('projects/rippio/r2.png'), alt: 'Gestión de pedidos de un restaurante' },
    { src: local('projects/rippio/a3.png'), alt: 'Proceso de compra' },
  ] },
  { cover: local('projects/liryca/social.png'), id: 'liryca', title: 'Liryca', description: 'Aplicación móvil de música que combina reproducción, listas personalizadas y una red social para descubrir y compartir música.', technologies: ['React Native', 'Laravel', 'MySQL', 'Firebase', 'Azure DevOps'], note: 'Desarrollo frontend y Scrum Master.', repository: 'https://github.com/DanilsGit/liryca', screenshots: [
    { src: local('projects/liryca/auth.png'), alt: 'Pantallas de bienvenida, inicio de sesión y registro de Liryca' },
    { src: local('projects/liryca/social.png'), alt: 'Publicaciones e interacciones de la comunidad de Liryca' },
    { src: local('projects/liryca/profiles.png'), alt: 'Perfiles de usuario y artista en Liryca' },
  ] },
  { cover: local('projects/arimaa/board.png'), id: 'arimaa', demo: 'https://arimaa.danmarquez.dev/', title: 'Arimaa AI', description: 'Juego de estrategia de tablero en Python para enfrentarse a una IA que evalúa jugadas posibles mediante un árbol de juego.', technologies: ['Python', 'Pygame', 'NumPy', 'Minimax'], note: 'La demo interactiva está disponible para jugar contra la IA.', repository: 'https://github.com/DanilsGit/Arimaa-ai', screenshots: [
    { src: local('projects/arimaa/board.png'), alt: 'Tablero inicial de Arimaa con las piezas y las cuatro casillas trampa' },
    { src: local('projects/arimaa/ai-turn.png'), alt: 'Mensaje mientras la inteligencia artificial calcula su turno' },
    { src: local('projects/arimaa/push-pull.png'), alt: 'Casillas rojas para empujar y azules para jalar una pieza rival' },
  ] },
]

export const contacts = [
  { id: 'gmail', platform: 'Gmail', destination: 'danielestebanmarquez12@gmail.com', href: 'mailto:danielestebanmarquez12@gmail.com', color: '#f68176' },
  { id: 'linkedin', platform: 'LinkedIn', destination: 'danielmarquez-danils', href: 'https://www.linkedin.com/in/danielmarquez-danils/', color: '#7ebcff' },
  { id: 'github', platform: 'GitHub', destination: 'DanilsGit', href: 'https://github.com/DanilsGit', color: '#d6b4ff' },
  { id: 'whatsapp', platform: 'WhatsApp', destination: 'Enviar mensaje a Daniel', href: 'https://wa.me/573167389719', color: '#87e4a7' },
]

export const personal = {
  dog: { image: local('memories/27.jpg'), title: 'Mi perro', text: 'Mi perro es de color beige y le encanta descansar en su rincón de la sala.', kind: 'dog' },
  cat: { title: 'Mi gata', text: 'Mi gata es negra con el pecho blanco y le gusta explorar los árboles.', kind: 'cat', images: [catTree, catHome] },
  kitchen: { title: 'Mi cocina', text: 'Me gusta cocinar en general: desde empanadas hasta espaguetis y comida de mar.', kind: 'kitchen', image: local('memories/01.jpg') },
  interests: { title: 'Mis intereses', text: 'Me gusta el anime, viajar y descubrir comida. El sendero reúne estos intereses junto a espacios para los amigos y el gimnasio.', kind: 'sign' },
  friends: { title: 'Amigos', text: 'Momentos compartidos con amigos y personas importantes.', kind: 'sign', photos: [3, 9, 14, 20] },
  events: { title: 'Encuentros', text: 'Encuentros académicos y profesionales, proyectos y comunidad.', kind: 'sign', photos: [2, 5, 15, 19] },
  sports: { title: 'Deporte', text: 'Carreras, entrenamiento y tiempo en el gimnasio.', kind: 'sign', photos: [10, 11, 12, 28] },
  anime: { photos: [0, 4, 21, 30], title: 'Anime', text: 'Me gusta disfrutar historias de anime y explorar sus mundos y personajes.', kind: 'sign' },
  travel: { photos: [16, 17, 18, 25], title: 'Viajes', text: 'Me gusta viajar, descubrir lugares y conocer nuevas experiencias.', kind: 'sign' },
  food: { photos: [1, 6, 7, 8, 13, 22, 23, 24, 26], title: 'Comida', text: 'Me gusta conocer sabores nuevos y cocinar espaguetis y comida de mar.', kind: 'sign' },
} as const
