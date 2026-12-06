import type { Point } from '../types/world'
import { REGION_WIDTH, WORLD_HEIGHT, exteriorWidth, regions, regionAt } from '../world/regions'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max))

export class WorldCamera {
  x = 0
  y = 0
  scale = 1
  width = 0
  height = 0
  focus: Point | null = null

  follow(player: Point, delta: number, snap: boolean) {
    const scale = Math.max(this.height / WORLD_HEIGHT, this.width / REGION_WIDTH) * (this.focus ? 1.15 : 1)
    const p = this.focus ?? player
    const horizontalAnchor = this.width < 550 && p.x < REGION_WIDTH && !this.focus ? 0.59 : 0.5
    const index = regionAt(player.x)
    const isolated = regions[index].roomOf
    const start = isolated ? index * REGION_WIDTH : 0
    const end = isolated ? start + REGION_WIDTH : exteriorWidth
    const x = clamp(p.x - this.width * horizontalAnchor / scale, start, end - this.width / scale)
    const y = clamp(p.y - this.height * (this.focus ? 0.7 : 0.73) / scale, 0, WORLD_HEIGHT - this.height / scale)
    const ease = snap ? 1 : 1 - Math.exp(-delta * 7)
    const active = Math.abs(x - this.x) + Math.abs(y - this.y) > 0.25 || Math.abs(scale - this.scale) > 0.001
    this.x = active ? this.x + (x - this.x) * ease : x
    this.y = active ? this.y + (y - this.y) * ease : y
    this.scale = active ? this.scale + (scale - this.scale) * ease : scale
    return active && !snap
  }

  toWorld(point: Point): Point {
    return { x: this.x + point.x / this.scale, y: this.y + point.y / this.scale }
  }
}
