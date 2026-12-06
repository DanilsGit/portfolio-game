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

const villageGate = object(scenery('south-sign', 'direction', 939, 663, 98, 76, '#f4c676', 'RUTA'), 'Sendero de intereses', 'Sigue el sendero hacia abajo', { type: 'route', region: 'interests' })

const skillPositions = [[322, 449], [490, 415], [654, 452], [817, 411], [984, 449], [1150, 467]] as const
const experiencePositions = [[367, 468], [717, 453], [1057, 469]] as const
const projectPositions = [[365, 440], [537, 417], [711, 399], [885, 417], [1057, 440]] as const
const runePositions = [[383, 479], [602, 431], [823, 431], [1047, 479]] as const
const plazaGround = rectangle(104, 360, 1232, 360)
const interestsPath = [[0, 511], [161, 511], [326, 397], [474, 392], [620, 489], [748, 610], [909, 602], [1072, 448], [1230, 431], [1380, 511], [1440, 511]] as const
const connectorGround = points([[0, 472], [142, 472], [291, 354], [483, 334], [664, 445], [775, 555], [893, 549], [1052, 394], [1262, 378], [1393, 467], [1440, 467], [1440, 553], [1362, 553], [1221, 480], [1103, 498], [933, 660], [721, 671], [587, 538], [454, 439], [346, 449], [185, 551], [0, 551]])

export const buildingBounds = { left: 225, right: 1215, top: 254, front: 546, doorLeft: 660, doorRight: 780 }
const { left, right, top, front, doorLeft, doorRight } = buildingBounds
const buildingFloor = rectangle(left, top, right - left, front - top + 1)
const buildingWalls = [
  rectangle(left, top, right - left, 15),
  rectangle(left, top, 20, front - top),
  rectangle(right - 20, top, 20, front - top),
  rectangle(left, front - 21, doorLeft - left, 25),
  rectangle(doorRight, front - 21, right - doorRight, 25),
]
const buildingEntry = rectangle(doorLeft, front - 12, doorRight - doorLeft, 120)
const homeObjects = [
  object({ ...scenery('about', 'sign', 521, 402, 104, 100), graphic: { src: `${import.meta.env.BASE_URL}portrait-frame.svg` } }, 'Sobre mí', 'Conoce a Daniel', { type: 'profile' }, 28),
  object(scenery('dog', 'dog', 351, 450, 151, 79), 'Mi perro', 'Descubre más', { type: 'personal', id: 'dog' }, 24),
  object(scenery('cat', 'cat', 741, 361, 80, 84), 'Mi gata', 'Conoce a la gata', { type: 'personal', id: 'cat' }, 29),
  object(scenery('kitchen', 'kitchen', 1021, 388, 254, 103), 'Mi cocina', 'Descubre qué me gusta preparar', { type: 'personal', id: 'kitchen' }, 26),
]

export function buildingPresence(local: Point): 'inside' | 'near' | 'outside' {
  if (local.x > left && local.x < right && local.y > top && local.y < front) return 'inside'
  if (local.x > doorLeft - 16 && local.x < doorRight + 16 && local.y >= front && local.y < front + 70) return 'near'
  return 'outside'
}

const maps: Region[] = [
  {
    id: 'island', name: 'Isla de bienvenida', section: 'Inicio', theme: 'island', color: '#f3a45f', map: { x: 116, y: 227 },
    description: 'Camina por la puerta de la casa o cruza el puente hacia el sendero.', landing: { x: 720, y: 626 }, building: 'home',
    path: points([[92, 612], [240, 595], [466, 599], [720, 626], [960, 615], [1162, 602], [1245, 511], [1440, 511]]),
    walkable: [coast, buildingFloor, buildingEntry, rectangle(924, 559, 360, 75), rectangle(1202, 491, 83, 114), rectangle(1170, 479, 270, 64)],
    obstacles: [...buildingWalls, rectangle(283, 328, 169, 87), rectangle(920, 288, 200, 78), rectangle(887, 444, 162, 49)],
    objects: [villageGate, ...homeObjects],
    props: [
      scenery('palm-west', 'palm', 190, 540, 150, 196), scenery('palm-north', 'palm', 1275, 469, 151, 190),
      scenery('palm-east', 'palm', 1156, 645, 170, 225, '#839a4d'), scenery('palm-right-small', 'palm', 1111, 619, 138, 161, '#b0b45e'), scenery('palm-south', 'palm', 59, 753, 256, 280, '#768b47'),
      scenery('rock-west', 'rock', 187, 613, 91, 56), scenery('rock-bend', 'rock', 937, 425, 71, 47), scenery('rock-shore', 'rock', 791, 679, 89, 64), scenery('rock-east', 'rock', 1107, 562, 47, 29),
      scenery('flowers-west', 'flowers', 309, 519, 64, 32, '#e9776c'), scenery('flowers-south', 'flowers', 434, 622, 87, 43, '#ffcf6d'), scenery('flowers-path', 'flowers', 651, 595, 80, 44, '#ffc774'), scenery('flowers-east', 'flowers', 949, 581, 66, 37, '#f58e74'), scenery('flowers-coast', 'flowers', 187, 673, 86, 35, '#ec8e76'),
    ],
  },
  {
    id: 'interests', name: 'Sendero de intereses', section: 'Intereses', theme: 'trail', color: '#dbb374', map: { x: 137, y: 181 },
    connector: true, description: 'Descubre mis intereses mientras recorres el sendero.', landing: { x: 619, y: 494 },
    path: points(interestsPath), walkable: [connectorGround], obstacles: [],
    objects: [
      ...(['anime', 'travel', 'food'] as const).map((id, i) => ({
        ...object(scenery(id, 'sign', [355, 845, 1015][i], [415, 572, 500][i], 170, 155), ['Anime', 'Viajes', 'Comida'][i], 'Descubre más', { type: 'personal', id }, 28),
        graphic: { src: `${import.meta.env.BASE_URL}interests/${id}.svg` },
      })),
    ],
    props: [
      scenery('friends', 'sign', 175, 506, 106, 78, '#e3bc83', 'AMIGOS'),
      scenery('gym', 'sign', 716, 573, 105, 78, '#dba893', 'GIMNASIO'),
      scenery('trips', 'sign', 1107, 449, 105, 78, '#e3bc83', 'VIAJES'),
      ...[[128, 443], [262, 412], [401, 364], [548, 418], [1037, 412], [1280, 447]].map(([x, y], i) => scenery(`c-pine-${i}`, 'pine', x, y, 136, 184, '#829362')),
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
    description: 'Camina por la puerta del arcade para ver las máquinas.', landing: { x: 720, y: 626 }, building: 'arcade',
    path: points([[0, 511], [148, 511], [278, 582], [492, 615], [720, 626], [1003, 608], [1220, 578], [1281, 511], [1440, 511]]),
    walkable: [plazaGround, buildingFloor, buildingEntry, rectangle(0, 479, 180, 64), rectangle(1250, 479, 190, 64)],
    obstacles: [...buildingWalls, ...projectPositions.map(([x, y]) => rectangle(x - 45, y - 60, 90, 56))],
    objects: projects.map((project, i) => object(scenery(project.id, 'cabinet', projectPositions[i][0], projectPositions[i][1], 145, 186, ['#e47b88', '#8ca9e9', '#8ec9bc', '#cfa0e2', '#eda976'][i], ['OXFOLIO', 'PARCHAT', 'RIPPIO', 'LIRYCA', 'ÓRBITA'][i]), project.title, 'Abre la máquina', { type: 'project', id: project.id })),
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
]

// Each pair shares an endpoint at the boundary between two stages.
const trails = [
  [[[820, 623], [887, 671], [920, 720]]],
  [[[920, 0], [851, 119], [741, 219], [655, 345], [619, 494]], [[748, 610], [613, 654], [510, 720]]],
  [[[510, 0], [462, 108], [429, 236], [397, 370], [385, 501]], [[842, 523], [936, 598], [1010, 655], [1030, 720]]],
  [[[1030, 0], [972, 114], [900, 202], [869, 367], [853, 529]], [[510, 567], [458, 632], [380, 720]]],
  [[[380, 0], [252, 96], [177, 215], [166, 379], [182, 496], [278, 582]], [[1003, 608], [1048, 654], [1120, 720]]],
  [[[1120, 0], [1059, 125], [1010, 227], [964, 381], [949, 537]]],
] as const

export const TRANSIT_WIDTH = 94
function transitAreas(path: readonly Point[]) {
  return path.slice(1).map((b, i) => {
    const a = path[i]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    const dx = (b.x - a.x) / length * TRANSIT_WIDTH / 2
    const dy = (b.y - a.y) / length * TRANSIT_WIDTH / 2
    return points([
      [a.x - dx - dy, a.y - dy + dx], [b.x + dx - dy, b.y + dy + dx],
      [b.x + dx + dy, b.y + dy - dx], [a.x - dx + dy, a.y - dy - dx],
    ])
  })
}

export const regions = maps.map((region, index) => {
  const transit = trails[index].map(points)
  return {
    ...region,
    transit,
    path: region.path.filter(point => point.x > 0 && point.x < REGION_WIDTH),
    walkable: [...region.walkable, ...transit.flatMap(transitAreas)],
  }
})

export const destinations = regions.flatMap((region, index) => region.connector ? [] : [{ region, index }])
export const worldHeight = WORLD_HEIGHT * regions.length
export const regionAt = (y: number) => Math.max(0, Math.min(regions.length - 1, Math.floor(y / WORLD_HEIGHT)))
export const toWorld = (point: Point, regionIndex: number): Point => ({ x: point.x, y: point.y + regionIndex * WORLD_HEIGHT })
export const spawn = toWorld({ x: 720, y: 480 }, 0)


