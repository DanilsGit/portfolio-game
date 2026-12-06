import type { Point, Polygon } from '../types/world'
import { regions, REGION_WIDTH, regionStarts, worldHeight, regionAt } from '../world/regions'

const step = 16
const columns = Math.ceil(REGION_WIDTH / step)
const rows = Math.ceil(worldHeight / step)
const cellStatus = new Uint8Array(columns * rows)
export const clearNavigationCache = () => cellStatus.fill(0)
const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]]
export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

function contains(polygon: Polygon, point: Point) {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i]
    const b = polygon[j]
    if ((a.y > point.y) !== (b.y > point.y) && point.x < (b.x - a.x) * (point.y - a.y) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

export function isWalkable(point: Point) {
  if (point.x < 0 || point.x >= REGION_WIDTH || point.y < 0 || point.y >= worldHeight) return false
  const index = regionAt(point.y)
  const region = regions[index]
  const local = { x: point.x, y: point.y - regionStarts[index] }
  return region.walkable.some(area => contains(area, local)) && !region.obstacles.some(area => contains(area, local))
}

function visible(a: Point, b: Point) {
  const samples = Math.max(1, Math.ceil(distance(a, b) / 6))
  for (let i = 1; i <= samples; i++) {
    const t = i / samples
    if (!isWalkable({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })) return false
  }
  return true
}

const cellPoint = (id: number): Point => ({ x: (id % columns + 0.5) * step, y: (Math.floor(id / columns) + 0.5) * step })

function walkableCell(id: number) {
  if (cellStatus[id] === 0) cellStatus[id] = isWalkable(cellPoint(id)) ? 1 : 2
  return cellStatus[id] === 1
}

function nearestCell(point: Point) {
  const x = Math.floor(point.x / step)
  const y = Math.floor(point.y / step)
  for (let radius = 0; radius <= 3; radius++) {
    let closest = -1
    let best = Infinity
    for (let row = Math.max(0, y - radius); row <= Math.min(rows - 1, y + radius); row++) {
      for (let col = Math.max(0, x - radius); col <= Math.min(columns - 1, x + radius); col++) {
        const id = row * columns + col
        if (!walkableCell(id)) continue
        const candidate = cellPoint(id)
        const length = distance(point, candidate)
        if (length < best && visible(point, candidate)) {
          closest = id
          best = length
        }
      }
    }
    if (closest >= 0) return closest
  }
  return -1
}

export function findPath(start: Point, end: Point): Point[] | null {
  if (!isWalkable(end)) return null
  if (visible(start, end)) return [end]
  const first = nearestCell(start)
  const last = nearestCell(end)
  if (first < 0 || last < 0) return null

  const open = new Map([[first, distance(cellPoint(first), end)]])
  const cost = new Map([[first, 0]])
  const parent = new Map<number, number>()
  while (open.size) {
    let current = first
    let best = Infinity
    for (const [id, score] of open) {
      if (score < best) { current = id; best = score }
    }
    if (current === last) {
      const path = [end, cellPoint(current)]
      while (current !== first) {
        current = parent.get(current)!
        path.push(cellPoint(current))
      }
      path.reverse()
      const reduced: Point[] = []
      let previous = start
      for (let i = 0; i < path.length; i++) {
        while (i + 1 < path.length && visible(previous, path[i + 1])) i++
        previous = path[i]
        reduced.push(previous)
      }
      return reduced
    }
    open.delete(current)
    const col = current % columns
    const row = Math.floor(current / columns)
    const point = cellPoint(current)
    for (const [dx, dy] of directions) {
      const x = col + dx
      const y = row + dy
      if (x < 0 || x >= columns || y < 0 || y >= rows) continue
      const next = y * columns + x
      const nextCost = cost.get(current)! + Math.hypot(dx, dy) * step
      if (!walkableCell(next) || nextCost >= (cost.get(next) ?? Infinity)) continue
      const candidate = cellPoint(next)
      if (!visible(point, candidate)) continue
      cost.set(next, nextCost)
      parent.set(next, current)
      open.set(next, nextCost + distance(candidate, end))
    }
  }
  return null
}

export function landingNear(target: Point): Point | null {
  if (isWalkable(target)) return target
  for (let radius = step; radius <= 480; radius += step) {
    let closest: Point | null = null
    let best = Infinity
    for (let dx = -radius; dx <= radius; dx += step) {
      for (const dy of [-radius, radius]) {
        const point = { x: target.x + dx, y: target.y + dy }
        const d = distance(point, target)
        if (d < best && isWalkable(point)) { best = d; closest = point }
      }
    }
    for (let dy = -radius + step; dy < radius; dy += step) {
      for (const dx of [-radius, radius]) {
        const point = { x: target.x + dx, y: target.y + dy }
        const d = distance(point, target)
        if (d < best && isWalkable(point)) { best = d; closest = point }
      }
    }
    if (closest) return closest
  }
  return null
}
