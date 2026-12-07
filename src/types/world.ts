export type Point = Readonly<{ x: number; y: number }>
export type Polygon = readonly Point[]
export type RegionTheme = 'island' | 'village' | 'trail' | 'arcade' | 'shrine'
export type PropKind = 'house' | 'garden' | 'chest' | 'sign' | 'pagoda' | 'station' | 'cabinet' | 'rune' | 'palm' | 'pine' | 'tree' | 'bush' | 'mushrooms' | 'stump' | 'rock' | 'lantern' | 'flowers' | 'direction' | 'dog' | 'cat' | 'kitchen' | 'newspaper'
export type PlayerState = 'idle' | 'walking' | 'running' | 'jumping' | 'interacting' | 'flying' | 'landing'
export type Facing = 'left' | 'right' | 'up' | 'down'

export interface Graphic {
  src: string
  frames?: number
  duration?: number
}

export interface Scenery {
  id: string
  kind: PropKind
  at: Point
  size: readonly [width: number, height: number]
  color?: string
  detail?: string
  screen?: string
  graphic?: Graphic
  depth?: number
}

export type Action =
  | { type: 'download-cv' }
  | { type: 'profile' }
  | { type: 'skill'; id: string }
  | { type: 'experience'; id: string }
  | { type: 'project'; id: string }
  | { type: 'contact'; id: string }
  | { type: 'personal'; id: 'dog' | 'cat' | 'kitchen' | 'interests' | 'anime' | 'travel' | 'food' | 'friends' | 'events' | 'sports' }
  | { type: 'route'; region: string }

export interface InteractiveObject extends Scenery {
  label: string
  hint: string
  approach: Point
  action: Action
  hitArea?: { x: number; y: number; width: number; height: number }
  hover?: 'lift' | 'glow'
  activationMs?: number
  cameraFocus?: Point
}

export interface Region {
  id: string
  name: string
  section: string
  description: string
  theme: RegionTheme
  color: string
  map: Point
  landing: Point
  path: readonly Point[]
  walkable: readonly Polygon[]
  obstacles: readonly Polygon[]
  props: readonly Scenery[]
  objects: readonly InteractiveObject[]
  background?: Graphic
  building?: 'home' | 'arcade'
  connector?: boolean
  layers?: readonly { graphic: Graphic; parallax?: number; foreground?: boolean }[]
}
