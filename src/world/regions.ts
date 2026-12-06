import { contacts, experiences, projects, skills } from '../data/portfolio'
import type { InteractiveObject, Point, Region, Scenery } from '../types/world'

export const REGION_WIDTH = 1440
export const WORLD_HEIGHT = 720
const points = (pairs: readonly (readonly [number, number])[]) => pairs.map(([x, y]) => ({ x, y }))
const rectangle = (x: number, y: number, width: number, height: number) => points([[x, y], [x + width, y], [x + width, y + height], [x, y + height]])

function scenery(id: string, kind: Scenery['kind'], x: number, y: number, width: number, height: number, color?: string, detail?: string): Scenery {
  return { id, kind, at: { x, y }, size: [width, height], color, detail }
}

function object(prop: Scenery, label: string, hint: string, action: InteractiveObject['action'], offset = 34): InteractiveObject {
  return {
    ...prop, label, hint, action,
    approach: { x: prop.at.x, y: prop.at.y + offset },
    hover: prop.kind === 'rune' ? 'glow' : 'lift',
    activationMs: prop.kind === 'rune' ? 630 : prop.kind === 'cabinet' ? 380 : 180,
    cameraFocus: prop.kind === 'cabinet' ? { x: prop.at.x, y: prop.at.y - 48 } : undefined,
  }
}

const coast = points([[45, 544], [137, 462], [285, 401], [408, 353], [599, 364], [752, 393], [905, 380], [1036, 427], [1138, 495], [1124, 571], [1064, 659], [1000, 720], [55, 720], [23, 625]])
const villageGround = points([[100, 468], [234, 366], [387, 314], [904, 323], [1100, 369], [1330, 450], [1390, 589], [1250, 720], [229, 720], [104, 621]])
const trailGround = points([[93, 456], [251, 375], [561, 346], [740, 376], [986, 335], [1208, 379], [1354, 454], [1375, 591], [1300, 720], [173, 720], [79, 595]])
const arcadeGround = rectangle(66, 350, 1308, 370)
const shrineGround = points([[103, 461], [279, 348], [564, 339], [729, 366], [928, 334], [1117, 368], [1295, 428], [1350, 538], [1279, 677], [1050, 720], [267, 720], [119, 634]])

const house = object(scenery('welcome-house', 'house', 469, 479, 255, 221), 'Casa de la costa', 'Conoce a Alex', { type: 'profile' }, 42)
const welcome = object(scenery('welcome-sign', 'sign', 791, 482, 112, 102, '#d28d50', '¡HOLA!'), 'Cartel de bienvenida', 'Lee la presentación', { type: 'profile' }, 35)
const villageGate = object(scenery('east-sign', 'direction', 1268, 477, 98, 76, '#f4c676', 'ALDEA'), 'Sendero a la aldea', 'Cruza el puente', { type: 'route', region: 'village' })

const skillPositions = [[322, 449], [490, 415], [654, 452], [817, 411], [984, 449], [1150, 467]] as const
const experiencePositions = [[367, 468], [717, 453], [1057, 469]] as const
const projectPositions = [[372, 461], [711, 443], [1049, 461]] as const
const runePositions = [[383, 479], [602, 431], [823, 431], [1047, 479]] as const

export const regions: Region[] = [
  {
    id: 'island', name: 'Isla de bienvenida', section: 'Inicio', theme: 'island', color: '#f3a45f', map: { x: 116, y: 227 },
    description: 'Una casa frente al mar y el comienzo de la aventura.', landing: { x: 674, y: 528 },
    path: points([[92, 612], [213, 550], [370, 526], [469, 521], [674, 528], [791, 517], [945, 473], [1073, 487], [1189, 511], [1440, 511]]),
    walkable: [coast, rectangle(1064, 479, 376, 64)],
    obstacles: [rectangle(371, 408, 198, 61), rectangle(759, 420, 63, 62), rectangle(263, 448, 32, 28), rectangle(1019, 589, 40, 27), rectangle(163, 580, 55, 34)],
    objects: [house, welcome, villageGate],
    props: [
      scenery('palm-west', 'palm', 279, 477, 183, 234), scenery('palm-house', 'palm', 567, 419, 139, 172, '#8da356'), scenery('palm-north', 'palm', 887, 416, 165, 194),
      scenery('palm-east', 'palm', 1039, 613, 226, 284, '#839a4d'), scenery('palm-right-small', 'palm', 1111, 619, 138, 161, '#b0b45e'), scenery('palm-south', 'palm', 59, 753, 256, 280, '#768b47'),
      scenery('rock-west', 'rock', 187, 613, 91, 56), scenery('rock-bend', 'rock', 937, 425, 71, 47), scenery('rock-shore', 'rock', 791, 679, 89, 64), scenery('rock-east', 'rock', 1107, 562, 47, 29),
      scenery('flowers-west', 'flowers', 309, 519, 64, 32, '#e9776c'), scenery('flowers-south', 'flowers', 434, 622, 87, 43, '#ffcf6d'), scenery('flowers-path', 'flowers', 717, 577, 80, 44, '#ffc774'), scenery('flowers-east', 'flowers', 949, 581, 66, 37, '#f58e74'), scenery('flowers-hill', 'flowers', 677, 453, 60, 34, '#ffce70'), scenery('flowers-coast', 'flowers', 187, 673, 86, 35, '#ec8e76'),
    ],
  },
  {
    id: 'village', name: 'Aldea de habilidades', section: 'Habilidades', theme: 'village', color: '#eb9b9f', map: { x: 186, y: 136 },
    description: 'Seis talleres guardan los pergaminos de tecnologías.', landing: { x: 685, y: 553 },
    path: points([[0, 511], [180, 511], [335, 542], [566, 524], [685, 553], [842, 523], [1117, 532], [1298, 511], [1440, 511]]),
    walkable: [villageGround, rectangle(0, 479, 193, 64), rectangle(1290, 479, 150, 64)],
    obstacles: skillPositions.map(([x, y]) => rectangle(x - 48, y - 57, 96, 54)),
    objects: skills.map((skill, i) => object(scenery(skill.id, 'pagoda', skillPositions[i][0], skillPositions[i][1], 145, 169, ['#c86165', '#af736f', '#cc835f', '#a6749f', '#c76b78', '#ad8263'][i]), skill.title, 'Abre el pergamino', { type: 'skill', id: skill.id })),
    props: [scenery('v-pine-west', 'pine', 186, 453, 171, 219, '#868c6c'), scenery('v-pine-east', 'pine', 1250, 475, 142, 188, '#868c6c'), scenery('v-pine-south', 'pine', 144, 708, 227, 231, '#a67c86'), scenery('v-pine-southeast', 'pine', 1268, 710, 242, 250, '#a67c86'), ...[290, 470, 660, 862, 1030, 1170].map((x, i) => scenery(`v-lantern-${i}`, 'lantern', x, 590 + i % 2 * 37, 52, 82, '#ee8e7d'))],
  },
  {
    id: 'trail', name: 'Camino de aventuras', section: 'Experiencia', theme: 'trail', color: '#efbb67', map: { x: 282, y: 75 },
    description: 'Tres estaciones cuentan el recorrido profesional.', landing: { x: 685, y: 548 },
    path: points([[0, 511], [161, 511], [341, 547], [510, 567], [685, 548], [853, 529], [1057, 535], [1270, 511], [1440, 511]]),
    walkable: [trailGround, rectangle(0, 479, 195, 64), rectangle(1270, 479, 170, 64)],
    obstacles: experiencePositions.map(([x, y]) => rectangle(x - 50, y - 45, 100, 41)),
    objects: experiences.map((experience, i) => object(scenery(experience.id, 'station', experiencePositions[i][0], experiencePositions[i][1], 159, 169, ['#ba775b', '#a8746b', '#8b8662'][i], String(i + 1).padStart(2, '0')), experience.company, 'Lee la bitácora', { type: 'experience', id: experience.id })),
    props: [scenery('t-west', 'pine', 191, 448, 157, 235, '#788859'), scenery('t-north', 'pine', 535, 413, 101, 149, '#779362'), scenery('t-east', 'pine', 1186, 443, 170, 243, '#788859'), scenery('t-south', 'pine', 927, 730, 215, 271, '#6f7751'), ...[278, 460, 645, 1080, 1240].map((x, i) => scenery(`t-flower-${i}`, 'flowers', x, 619 + i % 2 * 45, 86, 45, '#f8b65e'))],
  },
  {
    id: 'arcade', name: 'Sala arcade', section: 'Proyectos', theme: 'arcade', color: '#ad9de4', map: { x: 357, y: 147 },
    description: 'Cada máquina guarda un proyecto para descubrir o jugar.', landing: { x: 685, y: 550 },
    path: points([[0, 511], [164, 511], [369, 550], [685, 550], [1054, 550], [1267, 511], [1440, 511]]),
    walkable: [arcadeGround, rectangle(0, 479, 180, 64), rectangle(1250, 479, 190, 64)],
    obstacles: projectPositions.map(([x, y]) => rectangle(x - 53, y - 78, 106, 74)),
    objects: projects.map((project, i) => object(scenery(project.id, 'cabinet', projectPositions[i][0], projectPositions[i][1], 166, 218, ['#e47b88', '#8ca9e9', '#8ec9bc'][i], ['ÓRBITA', 'FLORA', 'MAREAS'][i]), project.title, 'Juega o consulta el proyecto', { type: 'project', id: project.id })),
    props: [scenery('a-west', 'lantern', 171, 461, 68, 107, '#f99bac'), scenery('a-east', 'lantern', 1268, 455, 68, 107, '#adbefa')],
  },
  {
    id: 'shrine', name: 'Santuario de runas', section: 'Contacto', theme: 'shrine', color: '#b4a6ed', map: { x: 414, y: 220 },
    description: 'Activa una runa para encontrar un canal de contacto.', landing: { x: 685, y: 551 },
    path: points([[0, 511], [158, 511], [381, 545], [685, 551], [1011, 545], [1160, 580], [1230, 598]]),
    walkable: [shrineGround, rectangle(0, 479, 194, 64)],
    obstacles: runePositions.map(([x, y]) => rectangle(x - 35, y - 23, 70, 23)),
    objects: contacts.map((contact, i) => object(scenery(contact.id, 'rune', runePositions[i][0], runePositions[i][1], 128, 157, contact.color, contact.id), contact.platform, contact.destination, { type: 'contact', id: contact.id })),
    props: [scenery('s-west', 'pine', 230, 456, 158, 219, '#827aa6'), scenery('s-east', 'pine', 1209, 438, 169, 226, '#827aa6'), scenery('s-south', 'pine', 1049, 742, 228, 265, '#746490'), ...[258, 488, 901, 1170].map((x, i) => scenery(`s-lantern-${i}`, 'lantern', x, 566 + i % 2 * 39, 55, 87, '#cdb9ff'))],
  },
]

export const worldWidth = REGION_WIDTH * regions.length
export const regionAt = (x: number) => Math.max(0, Math.min(regions.length - 1, Math.floor(x / REGION_WIDTH)))
export const toWorld = (point: Point, regionIndex: number): Point => ({ x: point.x + regionIndex * REGION_WIDTH, y: point.y })
export const spawn = toWorld(regions[0].landing, 0)
