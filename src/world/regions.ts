import { contacts, experiences, personal, projects, skills } from '../data/portfolio'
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

const skillPositions = [[390, 250], [560, 250], [390, 420], [560, 420], [390, 590], [560, 590]] as const
const experiencePositions = [[900, 245], [900, 420], [900, 590]] as const
const projectPositions = [[520, 400], [920, 400], [520, 690], [920, 690], [520, 980], [920, 980]] as const
const runePositions = [[383, 479], [602, 431], [823, 431], [1047, 479]] as const
const islandGround = points([[180, 180], [340, 100], [615, 76], [850, 85], [1120, 115], [1260, 205], [1320, 390], [1240, 590], [1075, 655], [760, 670], [430, 650], [210, 575], [120, 395]])

export const buildingBounds = { left: 225, right: 1215, top: 180, front: 1050, doorLeft: 660, doorRight: 780 }
const { left, right, top, front, doorLeft, doorRight } = buildingBounds
const buildingFloor = rectangle(left, top, right - left, front - top + 1)
const buildingWalls = [
  rectangle(left, top, doorLeft - left, 15),
  rectangle(doorRight, top, right - doorRight, 15),
  rectangle(left, top, 20, front - top),
  rectangle(right - 20, top, 20, front - top),
  rectangle(left, front - 21, doorLeft - left, 25),
  rectangle(doorRight, front - 21, right - doorRight, 25),
]
const buildingEntry = rectangle(doorLeft, front - 12, doorRight - doorLeft, 120)
const homeObjects = [
  object({ ...scenery('about', 'sign', 450, 820, 104, 100), graphic: { src: `${import.meta.env.BASE_URL}memories/29.jpg` } }, 'Sobre mí', 'Conoce a Daniel', { type: 'profile' }, 28),
  object({ ...scenery('dog', 'dog', 450, 400, 151, 112), graphic: { src: `${import.meta.env.BASE_URL}memories/27.jpg` } }, 'Mi perro', 'Descubre más', { type: 'personal', id: 'dog' }, 24),
  object({ ...scenery('cat', 'cat', 900, 1480, 190, 225), graphic: { src: `${import.meta.env.BASE_URL}memories/cat-tree.jpg` } }, 'Mi gata', 'Conoce a la gata', { type: 'personal', id: 'cat' }, 40),
  { ...object(scenery('kitchen', 'kitchen', 990, 820, 254, 103), 'Mi cocina', 'Descubre qué me gusta preparar', { type: 'personal', id: 'kitchen' }, 26), hitArea: { x: 0, y: -20, width: 290, height: 125 } },
]

export function buildingPresence(point: Point, kind?: 'home' | 'arcade'): 'inside' | 'near' | 'outside' {
  const local = kind === 'home' ? { x: point.x, y: point.y / .5 } : point
  if (local.x > left && local.x < right && local.y > top && local.y < front) return 'inside'
  if (local.x > doorLeft - 16 && local.x < doorRight + 16 && ((local.y >= front && local.y < front + 70) || (local.y <= top && local.y > top - 70))) return 'near'
  return 'outside'
}

const maps: Region[] = [
  {
    id: 'island', name: 'Claro de bienvenida', section: 'Inicio', theme: 'island', color: '#f3a45f', map: { x: 116, y: 227 },
    description: 'Explora la casa y sigue el sendero del bosque.', landing: { x: 720, y: 1120 }, building: 'home',
    path: points([[92, 612], [240, 595], [466, 599], [720, 626], [960, 615], [1162, 602], [1245, 511], [1440, 511]]),
    walkable: [coast, buildingFloor, buildingEntry, rectangle(924, 559, 360, 75), rectangle(1202, 491, 83, 114), rectangle(1170, 479, 270, 64)],
    obstacles: [...buildingWalls],
    objects: homeObjects,
    props: [
      scenery('palm-west', 'palm', 190, 540, 150, 196), scenery('palm-north', 'palm', 1275, 469, 151, 190),
      scenery('palm-east', 'palm', 1156, 645, 170, 225, '#839a4d'), scenery('palm-right-small', 'palm', 1111, 619, 138, 161, '#b0b45e'), scenery('palm-south', 'palm', 59, 753, 256, 280, '#768b47'),
      scenery('rock-west', 'rock', 187, 613, 91, 56), scenery('rock-bend', 'rock', 937, 425, 71, 47), scenery('rock-shore', 'rock', 791, 679, 89, 64), scenery('rock-east', 'rock', 1107, 562, 47, 29),
      scenery('flowers-west', 'flowers', 309, 519, 64, 32, '#e9776c'), scenery('flowers-south', 'flowers', 434, 622, 87, 43, '#ffcf6d'), scenery('flowers-path', 'flowers', 651, 595, 80, 44, '#ffc774'), scenery('flowers-east', 'flowers', 949, 581, 66, 37, '#f58e74'), scenery('flowers-coast', 'flowers', 187, 673, 86, 35, '#ec8e76'),
    ],
  },
  {
    id: 'interests', name: 'Sendero de intereses', section: 'Intereses', theme: 'trail', color: '#dbb374', map: { x: 350, y: 180 },
    description: 'Descubre mis intereses mientras recorres el sendero.', landing: { x: 680, y: 480 },
    path: [], walkable: [islandGround], obstacles: [],
    objects: (['friends', 'food', 'travel', 'events', 'sports', 'anime'] as const).map((id, i) => ({
      ...object(scenery(id, 'sign', [420, 1020][i % 2], 190 + Math.floor(i / 2) * 205, 305, 225), personal[id].title, 'Descubre más', { type: 'personal', id }, 30),
      graphic: { src: import.meta.env.BASE_URL + 'memories/' + String(personal[id].photos[0]).padStart(2, '0') + '.jpg' },
    })),
    props: [
      scenery('palm-a', 'palm', 135, 330, 120, 150), scenery('palm-b', 'palm', 1320, 350, 125, 165),
      scenery('rock-a', 'rock', 245, 625, 80, 48), scenery('rock-b', 'rock', 1220, 625, 76, 45),
      scenery('flower-a', 'flowers', 260, 400, 80, 42, '#e99a89'), scenery('flower-b', 'flowers', 1180, 450, 80, 42, '#f8cf76'),
    ],
  },
  {
    id: 'village', name: 'Aldea de habilidades y experiencia', section: 'Habilidades y experiencia', theme: 'village', color: '#eb9b9f', map: { x: 186, y: 136 },
    description: 'Tecnologías y experiencias comparten un mismo camino.', landing: { x: 720, y: 390 },
    path: [], walkable: [islandGround], obstacles: [],
    objects: [
      ...skills.map((skill, i) => object(scenery(skill.id, 'garden', skillPositions[i][0], skillPositions[i][1], 135, 130, ['#c86165', '#af736f', '#cc835f', '#a6749f', '#c76b78', '#ad8263'][i], skill.id), skill.title, 'Ver tecnologías', { type: 'skill', id: skill.id }, 35)),
      object(scenery('cv-newspaper', 'newspaper', 990, 795, 145, 103), 'Descargar CV', 'Descarga mi CV', { type: 'download-cv' }, 25),
      ...experiences.map((experience, i) => object({ ...scenery(experience.id, 'station', experiencePositions[i][0], experiencePositions[i][1], 205, 160, ['#ba775b', '#a8746b', '#8b8662'][i]), screen: experience.image }, experience.company, 'Ver experiencia', { type: 'experience', id: experience.id }, 35)),
    ],
    props: [scenery('v-palm-left', 'palm', 170, 430, 120, 155), scenery('v-palm-right', 'palm', 1270, 470, 120, 155), scenery('v-flower-a', 'flowers', 230, 560, 75, 38, '#f2a892'), scenery('v-flower-b', 'flowers', 1180, 625, 75, 38, '#f4d48b'), scenery('v-rock', 'rock', 250, 650, 70, 43)],
  },
  {
    id: 'arcade', name: 'Campamento de inventos', section: 'Proyectos', theme: 'trail', color: '#ad9de4', map: { x: 275, y: 80 },
    description: 'Explora mis proyectos en un campamento de inventos entre los árboles.', landing: { x: 720, y: 1165 },
    path: points([[0, 511], [148, 511], [278, 582], [492, 615], [720, 626], [1003, 608], [1220, 578], [1281, 511], [1440, 511]]),
    walkable: [islandGround, buildingFloor, buildingEntry],
    obstacles: [rectangle(676, 1050, 88, 65), ...projectPositions.map(([x, y]) => rectangle(x - 45, y - 60, 90, 56))],
    objects: [...projects].sort((a, b) => Number(Boolean(b.demo)) - Number(Boolean(a.demo)) || Number(Boolean(b.demoComingSoon)) - Number(Boolean(a.demoComingSoon))).map((project, i) => object({ ...scenery(project.id, 'cabinet', projectPositions[i][0], projectPositions[i][1], 180, 215, ['#8ca9e9', '#e47b88', '#8ec9bc', '#cfa0e2', '#dba776', '#e5bb68'][i], project.title.toUpperCase()), screen: project.cover }, project.title, 'Ver proyecto', { type: 'project', id: project.id })),
    props: [scenery('a-west', 'palm', 125, 470, 145, 195), scenery('a-east', 'palm', 1320, 480, 145, 195), scenery('a-flowers', 'flowers', 215, 625, 80, 42, '#e99a89'), scenery('a-rock', 'rock', 1230, 650, 80, 48)],
  },
  {
    id: 'shrine', name: 'Santuario de runas', section: 'Contacto', theme: 'shrine', color: '#b4a6ed', map: { x: 414, y: 220 },
    description: 'Activa una runa para encontrar un canal de contacto.', landing: { x: 685, y: 551 },
    path: points([[0, 511], [158, 511], [381, 545], [685, 551], [1011, 545], [1160, 580], [1230, 598]]),
    walkable: [rectangle(0, 0, 1440, 720)],
    obstacles: runePositions.map(([x, y]) => rectangle(x - 35, y - 23, 70, 23)),
    objects: contacts.map((contact, i) => object(scenery(contact.id, 'rune', runePositions[i][0], runePositions[i][1], 128, 157, contact.color, contact.id), contact.platform, contact.destination, { type: 'contact', id: contact.id })),
    props: [scenery('s-west', 'pine', 230, 456, 158, 219, '#827aa6'), scenery('s-east', 'pine', 1209, 438, 169, 226, '#827aa6'), scenery('s-south', 'pine', 1049, 742, 228, 265, '#746490'), ...[258, 488, 901, 1170].map((x, i) => scenery(`s-lantern-${i}`, 'lantern', x, 566 + i % 2 * 39, 55, 87, '#cdb9ff'))],
  },
]

// Each pair shares an endpoint at the boundary between two stages.
const trails = [
  [[[720, 0], [720, 720]]],
  [[[720, 0], [720, 720]]],
  [[[720, 0], [720, 720]]],
  [[[720, 0], [720, 720]]],
  [[[720, 0], [720, 550]]],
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

const orderedMaps = [maps[0], maps[2], maps[3], maps[1], maps[4]]

function woodlandScenery(regionId: string) {
  const trees = [[72, 245], [158, 420], [70, 660], [1370, 235], [1275, 420], [1380, 650]] as const
  const shrubs = [[55, 340], [190, 570], [280, 690], [1380, 330], [1240, 570], [1150, 695]] as const
  return [
    ...trees.map(([x, y], i) => scenery('forest-tree-' + i, i % 3 === 0 ? 'pine' : 'tree', x, y, 155 + i % 2 * 35, 210 + i % 2 * 35, regionId === 'shrine' ? '#5d6c64' : i % 2 ? '#668e60' : '#527a55')),
    ...shrubs.map(([x, y], i) => scenery('forest-bush-' + i, 'bush', x, y, 115, 72, regionId === 'shrine' ? '#627361' : undefined)),
    ...(regionId === 'shrine' ? [
      scenery('shrine-deep-tree-left', 'pine', 270, 290, 210, 280, '#3f5149'),
      scenery('shrine-deep-tree-right', 'pine', 1170, 300, 210, 280, '#3f5149'),
      scenery('shrine-deep-bush-left', 'bush', 360, 405, 180, 95, '#435249'),
      scenery('shrine-deep-bush-right', 'bush', 1080, 415, 180, 95, '#435249'),
    ] : []),
    scenery('forest-mushrooms-a', 'mushrooms', 285, 480, 63, 55),
    scenery('forest-mushrooms-b', 'mushrooms', 1160, 610, 54, 48),
    scenery('forest-stump', 'stump', 195, 680, 80, 58),
    ...[560, 880].map((x, i) => scenery(`forest-lantern-${i}`, 'lantern', x, 665, 55, 87)),
  ]
}

const heights = [800, 1040, 1200, 1224, 1200] as const
export const regionStarts = heights.map((_, index) => heights.slice(0, index).reduce<number>((sum, height) => sum + height, 0))
const scalePoint = (point: Point, factor: number): Point => ({ x: point.x, y: point.y * factor })

const desktopRegions = orderedMaps.map((region, index) => {
  const factor = heights[index] / WORLD_HEIGHT
  const sceneryFactor = region.building === 'home' ? 840 / WORLD_HEIGHT : factor
  const objectFactor = region.id === 'village' ? 900 / WORLD_HEIGHT : factor
  const scalePolygon = (polygon: readonly Point[]) => polygon.map(point => scalePoint(point, factor))
  const transit = trails[index].map(points).map(scalePolygon)
  return {
    ...region,
    height: heights[index],
    landing: region.id === 'arcade' ? region.landing : region.building === 'home' ? scalePoint(region.landing, .5) : region.building ? region.landing : scalePoint(region.landing, factor),
    props: [...region.props.map(prop => ({ ...prop, kind: prop.kind === 'palm' ? 'tree' as const : prop.kind, at: scalePoint(prop.at, sceneryFactor) })), ...woodlandScenery(region.id).map(prop => ({ ...prop, at: scalePoint(prop.at, sceneryFactor) }))],
    objects: region.objects.map(item => region.id === 'arcade' ? item : ({ ...item, at: scalePoint(item.at, region.building === 'home' ? .5 : objectFactor), approach: scalePoint(item.approach, region.building === 'home' ? .5 : objectFactor), cameraFocus: item.cameraFocus ? scalePoint(item.cameraFocus, region.building === 'home' ? .5 : objectFactor) : undefined })),
    transit,
    path: [],
    walkable: [rectangle(0, 0, REGION_WIDTH, heights[index]), ...region.walkable.slice(1).map(polygon => region.building === 'home' ? polygon.map(point => scalePoint(point, .5)) : region.building ? polygon : scalePolygon(polygon)), ...transit.flatMap(transitAreas)],
    obstacles: region.id === 'arcade' ? region.obstacles : region.building === 'home' ? region.obstacles.map(polygon => polygon.map(point => scalePoint(point, .6))) : region.building ? region.obstacles : region.obstacles.map(scalePolygon),
  }
})

// Keep the world coordinates and navigation targets in sync when narrowing the layout.
const mobileRegions = desktopRegions.map(region => {
  if (region.id === 'interests') return {
    ...region,
    objects: region.objects.map((item, index) => {
      const x = index % 2 ? 850 : 590
      return { ...item, at: { ...item.at, x }, approach: { ...item.approach, x }, size: [190, 225] as const }
    }),
  }
  if (region.id === 'village') return {
    ...region,
    props: region.props.map(prop => prop.id === 'forest-lantern-1' ? { ...prop, at: { ...prop.at, y: 1020 } } : prop),
    objects: region.objects.map(item => {
      const x = item.action.type === 'download-cv' ? 850 : item.action.type === 'experience' ? 850 : item.at.x < 500 ? 515 : 625
      const offsetY = item.action.type === 'download-cv' ? 900 - item.at.y : 0
      return { ...item, at: { x, y: item.at.y + offsetY }, approach: { x, y: item.approach.y + offsetY }, size: item.action.type === 'download-cv' ? [140, 100] as const : item.action.type === 'experience' ? [160, 160] as const : [100, 110] as const }
    }),
  }
  if (region.id === 'island') return { ...region, objects: region.objects.map(item => {
    if (item.action.type === 'route') return item
    const x = item.id === 'cat' ? 850 : item.at.x < 720 ? 590 : 850
    return { ...item, at: { ...item.at, x }, approach: { ...item.approach, x } }
  }) }
  if (region.id === 'arcade') {
    const objects = region.objects.map((item, index) => {
      const x = index % 2 ? 850 : 590
      return { ...item, at: { ...item.at, x }, approach: { ...item.approach, x }, cameraFocus: item.cameraFocus ? { ...item.cameraFocus, x } : undefined, size: [150, 180] as const }
    })
    return { ...region, objects, obstacles: [rectangle(676, 1050, 88, 65), ...objects.map(item => rectangle(item.at.x - 32, item.at.y - 60, 64, 56))] }
  }
  if (region.id === 'shrine') {
    const objects = region.objects.map((item, index) => {
      const x = 540 + index * 120
      return { ...item, at: { ...item.at, x }, approach: { ...item.approach, x } }
    })
    return { ...region, objects, obstacles: objects.map(item => rectangle(item.at.x - 35, item.at.y - 23, 70, 23)) }
  }
  return region
})

export const regions = desktopRegions.slice()
let mobileLayout = false
export function setMobileLayout(mobile: boolean) {
  if (mobile === mobileLayout) return false
  mobileLayout = mobile
  const source = mobile ? mobileRegions : desktopRegions
  source.forEach((region, index) => { regions[index] = region })
  return true
}

export const destinations = regions.flatMap((region, index) => region.connector ? [] : [{ region, index }])
export const worldHeight = heights.reduce<number>((sum, height) => sum + height, 0)
export const regionAt = (y: number) => {
  for (let i = regionStarts.length - 1; i >= 0; i--) if (y >= regionStarts[i]) return i
  return 0
}
export const toWorld = (point: Point, regionIndex: number): Point => ({ x: point.x, y: point.y + regionStarts[regionIndex] })
export const spawn = toWorld({ x: 720, y: 240 }, 0)



