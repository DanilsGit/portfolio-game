import type { Point } from '../types/world'
import { REGION_WIDTH, WORLD_HEIGHT, regionAt, regionStarts, regions, worldHeight } from '../world/regions'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max))

export class WorldCamera {
  x = 0
  y = 0
  scale = 1
  width = 0
  height = 0
  focus: Point | null = null
  pageY: number | null = null

  follow(player: Point, delta: number, snap: boolean) {
    const scale = (this.width <= 600 ? this.width / 540 : Math.max(this.height / WORLD_HEIGHT, this.width / REGION_WIDTH)) * (this.focus ? 1.15 : 1)
    const p = this.focus ?? player
    const x = clamp(p.x - this.width / scale / 2, 0, REGION_WIDTH - this.width / scale)
    const viewHeight = this.height / scale
    const regionIndex = regionAt(player.y)
    const page = regionStarts[regionIndex]
    const trackY = this.focus ? p.y - viewHeight * 0.7
      : clamp(page + (regions[regionIndex].height - viewHeight) / 2, player.y - viewHeight * 0.91, player.y - viewHeight * 0.22)
    const y = clamp(this.pageY ?? trackY, 0, worldHeight - viewHeight)
    const ease = snap ? 1 : 1 - Math.exp(-delta * 7)
    const active = Math.abs(x - this.x) + Math.abs(y - this.y) > 0.25 || Math.abs(scale - this.scale) > 0.001
    this.x = active ? this.x + (x - this.x) * ease : x
    this.y = active && this.pageY === null ? this.y + (y - this.y) * ease : y
    this.scale = active ? this.scale + (scale - this.scale) * ease : scale
    return active && !snap
  }

  toWorld(point: Point): Point {
    return { x: this.x + point.x / this.scale, y: this.y + point.y / this.scale }
  }
}
