import type { Point } from '../types/world'
import { destinations, regions, toWorld } from './regions'

export const ATLAS_WIDTH = 285
export const ATLAS_HEIGHT = 530
export const atlasCoordinates = (point: Point): Point => ({ x: ATLAS_WIDTH - point.y, y: point.x })

// Cartographic bends between settlement markers, in the order travelled on foot.
const bends: Record<string, Point[]> = {
  island: [{ x: 135, y: 195 }, { x: 162, y: 174 }, { x: 166, y: 149 }],
  village: [{ x: 215, y: 126 }, { x: 245, y: 95 }],
  arcade: [{ x: 305, y: 92 }, { x: 325, y: 135 }],
  interests: [{ x: 370, y: 188 }, { x: 395, y: 204 }],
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

const anchors = destinations.map(({ region, index }) => toWorld(region.landing, index).y)

export function atlasPosition(worldY: number): Point {
  const end = anchors.findIndex(anchor => anchor > worldY)
  if (end === 0) return atlasCoordinates(stops[0].map)
  if (end === -1) return atlasCoordinates(stops[stops.length - 1].map)
  const connection = connections[end - 1]
  let remaining = connection.length * (worldY - anchors[end - 1]) / (anchors[end] - anchors[end - 1])
  for (const { a, b, length } of connection.segments) {
    if (remaining <= length && length > 0) {
      const t = remaining / length
      return atlasCoordinates({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
    remaining -= length
  }
  return atlasCoordinates(stops[end].map)
}
