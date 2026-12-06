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
const shrineGround = points([[103, 461], [279, 348], [564, 339], [729, 366], [928, 334], [1117, 368], [1295, 428], [1350, 538], [1279, 677], [1050, 720], [267, 720], [119, 634]])

const house = object(scenery('welcome-house', 'house', 469, 479, 255, 221), 'Casa de la costa', 'Entra en la casa', { type: 'door', region: 'home' }, 42)
const villageGate = object(scenery('east-sign', 'direction', 1268, 477, 98, 76, '#f4c676', 'RUTA'), 'Sendero de intereses', 'Cruza el puente', { type: 'route', region: 'interests' })

const skillPositions = [[322, 449], [490, 415], [654, 452], [817, 411], [984, 449], [1150, 467]] as const
const experiencePositions = [[367, 468], [717, 453], [1057, 469]] as const
const projectPositions = [[365, 440], [537, 417], [711, 399], [885, 417], [1057, 440]] as const
const runePositions = [[383, 479], [602, 431], [823, 431], [1047, 479]] as const
const plazaGround = rectangle(104, 360, 1232, 360)
const roomGround = rectangle(214, 315, 1012, 388)
const interestsPath = [[0, 511], [161, 511], [326, 397], [474, 392], [620, 489], [748, 610], [909, 602], [1072, 448], [1230, 431], [1380, 511], [1440, 511]] as const
const connectorGround = points([[0, 472], [142, 472], [291, 354], [483, 334], [664, 445], [775, 555], [893, 549], [1052, 394], [1262, 378], [1393, 467], [1440, 467], [1440, 553], [1362, 553], [1221, 480], [1103, 498], [933, 660], [721, 671], [587, 538], [454, 439], [346, 449], [185, 551], [0, 551]])

export const regions: Region[] = [
  {
    id: 'island', name: 'Isla de bienvenida', section: 'Inicio', theme: 'island', color: '#f3a45f', map: { x: 116, y: 227 },
    description: 'Toca la casa para entrar o cruza el puente hacia el sendero.', landing: { x: 674, y: 528 },
    path: points([[92, 612], [213, 550], [370, 526], [469, 521], [674, 528], [791, 517], [945, 473], [1073, 487], [1189, 511], [1440, 511]]),
    walkable: [coast, rectangle(1064, 479, 376, 64)],
    obstacles: [rectangle(371, 408, 198, 61), rectangle(759, 420, 63, 62), rectangle(263, 448, 32, 28), rectangle(1019, 589, 40, 27), rectangle(163, 580, 55, 34)],
    objects: [house, villageGate],
    props: [
      scenery('palm-west', 'palm', 279, 477, 183, 234), scenery('palm-house', 'palm', 567, 419, 139, 172, '#8da356'), scenery('palm-north', 'palm', 887, 416, 165, 194),
      scenery('palm-east', 'palm', 1039, 613, 226, 284, '#839a4d'), scenery('palm-right-small', 'palm', 1111, 619, 138, 161, '#b0b45e'), scenery('palm-south', 'palm', 59, 753, 256, 280, '#768b47'),
      scenery('rock-west', 'rock', 187, 613, 91, 56), scenery('rock-bend', 'rock', 937, 425, 71, 47), scenery('rock-shore', 'rock', 791, 679, 89, 64), scenery('rock-east', 'rock', 1107, 562, 47, 29),
      scenery('flowers-west', 'flowers', 309, 519, 64, 32, '#e9776c'), scenery('flowers-south', 'flowers', 434, 622, 87, 43, '#ffcf6d'), scenery('flowers-path', 'flowers', 717, 577, 80, 44, '#ffc774'), scenery('flowers-east', 'flowers', 949, 581, 66, 37, '#f58e74'), scenery('flowers-hill', 'flowers', 677, 453, 60, 34, '#ffce70'), scenery('flowers-coast', 'flowers', 187, 673, 86, 35, '#ec8e76'),
    ],
  },
  {
    id: 'interests', name: 'Sendero de intereses', section: 'Intereses', theme: 'trail', color: '#dbb374', map: { x: 137, y: 181 },
    connector: true, description: 'Sigue las curvas hacia la aldea. Busca el cartel de intereses.', landing: { x: 619, y: 494 },
    path: points(interestsPath), walkable: [connectorGround], obstacles: [],
    objects: [object(scenery('interests-board', 'sign', 469, 385, 120, 98, '#e9bc78', 'AFICIONES'), 'Mis intereses', 'Lee el cartel del sendero', { type: 'personal', id: 'interests' }, 24)],
    props: [
      scenery('friends', 'sign', 175, 506, 106, 78, '#e3bc83', 'AMIGOS'),
      scenery('gym', 'sign', 716, 573, 105, 78, '#dba893', 'GIMNASIO'),
      scenery('trips', 'sign', 1107, 449, 105, 78, '#e3bc83', 'VIAJES'),
      ...[[128, 443], [262, 412], [401, 364], [548, 418], [714, 543], [874, 541], [1037, 412], [1280, 447]].map(([x, y], i) => scenery(`c-pine-${i}`, 'pine', x, y, 136, 184, '#829362')),
      ...[[300, 486], [544, 518], [806, 664], [1007, 589], [1222, 501]].map(([x, y], i) => scenery(`c-flowers-${i}`, 'flowers', x, y, 91, 48, '#ed9e75')),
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
    id: 'arcade', name: 'Arcade', section: 'Proyectos', theme: 'trail', color: '#ad9de4', map: { x: 357, y: 147 },
    description: 'Acércate a la puerta del arcade para entrar.', landing: { x: 720, y: 608 },
    path: points([[0, 511], [164, 511], [369, 550], [685, 550], [1054, 550], [1267, 511], [1440, 511]]),
    walkable: [plazaGround, rectangle(0, 479, 180, 64), rectangle(1250, 479, 190, 64)],
    obstacles: [rectangle(230, 310, 980, 216)],
    objects: [{ ...object(scenery('arcade-door', 'arcade-door', 720, 553, 1000, 455, '#ad9de4'), 'Entrar al arcade', 'Abre la puerta', { type: 'door', region: 'arcade-room' }, 52), hitArea: { x: 400, y: 285, width: 200, height: 159 } }],
    props: [scenery('a-west', 'pine', 139, 478, 170, 225, '#858d64'), scenery('a-east', 'pine', 1306, 474, 165, 215, '#858d64')],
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
  {
    id: 'home', roomOf: 'island', name: 'Casa de la costa', section: 'Sobre mí', theme: 'island', color: '#f3a45f', map: { x: 116, y: 227 },
    description: 'Explora la casa, saluda a mis mascotas y visita la cocina.', landing: { x: 675, y: 568 },
    path: [], walkable: [roomGround], obstacles: [rectangle(835, 324, 317, 119), rectangle(283, 353, 158, 93), rectangle(866, 552, 194, 49)],
    objects: [
      object(scenery('about', 'sign', 578, 448, 117, 104, '#edbe87', 'SOBRE MÍ'), 'Sobre mí', 'Conoce a Daniel', { type: 'profile' }),
      object(scenery('dog', 'dog', 336, 507, 161, 90), 'Mi perro salchicha', 'Conoce al salchicha', { type: 'personal', id: 'dog' }),
      object(scenery('cat', 'cat', 746, 430, 88, 94), 'Mi gata', 'Conoce a la gata', { type: 'personal', id: 'cat' }),
      object(scenery('kitchen', 'kitchen', 990, 453, 295, 124), 'Mi cocina', 'Descubre qué me gusta preparar', { type: 'personal', id: 'kitchen' }),
      object(scenery('home-exit', 'exit', 675, 670, 110, 59, '#d8b08c', 'SALIR'), 'Salir de la casa', 'Regresa a la isla', { type: 'door', region: 'island', arrival: { x: 469, y: 526 } }, 10),
    ], props: [],
  },
  {
    id: 'arcade-room', roomOf: 'arcade', name: 'Sala arcade', section: 'Proyectos', theme: 'arcade', color: '#ad9de4', map: { x: 357, y: 147 },
    description: 'Acércate a una máquina para descubrir el proyecto.', landing: { x: 720, y: 605 },
    path: [], walkable: [roomGround],
    obstacles: projectPositions.map(([x, y]) => rectangle(x - 45, y - 60, 90, 56)),
    objects: [
      ...projects.map((project, i) => object(scenery(project.id, 'cabinet', projectPositions[i][0], projectPositions[i][1], 145, 186, ['#e47b88', '#8ca9e9', '#8ec9bc', '#cfa0e2', '#eda976'][i], ['OXFOLIO', 'PARCHAT', 'RIPPIO', 'LIRYCA', 'ÓRBITA'][i]), project.title, 'Abre la máquina', { type: 'project', id: project.id })),
      object(scenery('arcade-exit', 'exit', 720, 667, 120, 58, '#bb95c5', 'SALIR'), 'Salir del arcade', 'Regresa a la plaza', { type: 'door', region: 'arcade' }, 10),
    ], props: [],
  },
]

export const destinations = regions.flatMap((region, index) => region.roomOf || region.connector ? [] : [{ region, index }])
export const exteriorIndex = (index: number) => {
  const parent = regions[index].roomOf
  return parent ? regions.findIndex(region => region.id === parent) : index
}
export const worldWidth = REGION_WIDTH * regions.length
export const exteriorWidth = REGION_WIDTH * regions.filter(region => !region.roomOf).length
export const regionAt = (x: number) => Math.max(0, Math.min(regions.length - 1, Math.floor(x / REGION_WIDTH)))
export const toWorld = (point: Point, regionIndex: number): Point => ({ x: point.x + regionIndex * REGION_WIDTH, y: point.y })
export const spawn = toWorld(regions[0].landing, 0)
