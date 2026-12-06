import type { Point } from '../types/world'
import { destinations, exteriorIndex, regions, regionAt, toWorld } from './regions'

export const ATLAS_WIDTH = 530
export const ATLAS_HEIGHT = 285

// Cartographic bends between settlement markers, in the order travelled on foot.
const bends: Record<string, Point[]> = {
  island: [{ x: 125, y: 201 }, { x: 135, y: 181 }, { x: 162, y: 174 }, { x: 166, y: 149 }],
  village: [{ x: 205, y: 132 }, { x: 215, y: 107 }, { x: 235, y: 101 }, { x: 252, y: 84 }],
  trail: [{ x: 309, y: 84 }, { x: 334, y: 103 }, { x: 334, y: 129 }],
  arcade: [{ x: 389, y: 154 }, { x: 398, y: 174 }, { x: 388, y: 194 }],
}

const stops = destinations.map(({ region }) => region)
const connections = stops.slice(1).map((region, i) => {
  const previous = stops[i]
  const points = [previous.map, ...(bends[previous.id] ?? []), region.map]
  const segments = points.slice(1).map((b, j) => {
    const a = points[j]
    return { a, b, length: Math.hypot(b.x - a.x, b.y - a.y) }
  })
  return { points, segments, length: segments.reduce((sum, segment) => sum + segment.length, 0) }
})

export const atlasRoute = [regions[0].map, ...connections.flatMap(connection => connection.points.slice(1))]
  .map(point => `${point.x},${point.y}`).join(' ')

const anchors = destinations.map(({ region, index }) => toWorld(region.landing, index).x)

export function atlasPosition(worldX: number): Point {
  const current = regionAt(worldX)
  if (regions[current].roomOf) return regions[exteriorIndex(current)].map
  const end = anchors.findIndex(anchor => anchor > worldX)
  if (end === 0) return stops[0].map
  if (end === -1) return stops[stops.length - 1].map
  const connection = connections[end - 1]
  let remaining = connection.length * (worldX - anchors[end - 1]) / (anchors[end] - anchors[end - 1])
  for (const { a, b, length } of connection.segments) {
    if (remaining <= length && length > 0) {
      const t = remaining / length
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }
    remaining -= length
  }
  return stops[end].map
}
