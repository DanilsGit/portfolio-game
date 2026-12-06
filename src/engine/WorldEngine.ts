import { distance, findPath, isWalkable } from './navigation'
import { WorldCamera } from './camera'
import type { Facing, PlayerState, Point } from '../types/world'
import { buildingPresence, regionAt, regions, spawn, toWorld, WORLD_HEIGHT } from '../world/regions'

interface EngineEvents {
  frame: (engine: WorldEngine) => void
  region: (index: number) => void
}

export class WorldEngine {
  player: Point = spawn
  state: PlayerState = 'idle'
  facing: Facing = 'down'
  height = 0
  region = 0
  reduced = false
  readonly camera = new WorldCamera()
  readonly keys = new Set<string>()
  private path: Point[] = []
  private onArrival: (() => void) | undefined
  private frame = 0
  private last = 0
  private jumpTime = 0
  private jumpDirection: Point = { x: 0, y: 0 }
  private pageHop: { from: Point; to: Point; fromCameraY: number; elapsed: number } | null = null
  private paused = false
  private events: EngineEvents

  constructor(events: EngineEvents) { this.events = events }

  resize(width: number, height: number) {
    this.camera.width = width
    this.camera.height = height
    this.camera.follow(this.player, 0, true)
    this.events.frame(this)
  }

  setPaused(paused: boolean) {
    this.paused = paused
    this.cancelMovement()
    if (this.state === 'jumping') { this.height = 0; this.state = 'idle' }
    this.wake()
  }

  cancelMovement() {
    this.path = []
    this.onArrival = undefined
    this.keys.clear()
    if (this.state === 'walking' || this.state === 'running') this.state = 'idle'
  }

  walk(point: Point, onArrival?: () => void) {
    if (this.paused || this.locked) return false
    const route = findPath(this.player, point)
    if (!route) return false
    this.keys.clear()
    this.path = route
    this.onArrival = onArrival
    this.wake()
    return true
  }

  get hopping() { return Boolean(this.pageHop) }
  get locked() { return this.hopping || this.state === 'flying' || this.state === 'landing' || this.state === 'interacting' }

  hop(direction: -1 | 1) {
    const local = { x: this.player.x, y: this.player.y - this.region * WORLD_HEIGHT }
    const inside = regions[this.region].building && buildingPresence(local) === 'inside'
    const enter = direction < 0 && regions[this.region].building && !inside
    const exit = direction > 0 && inside
    const index = enter || exit ? this.region : this.region + direction
    if (this.paused || this.locked || !regions[index]) return false
    const enteringNext = index !== this.region && regions[index].building && direction > 0
    const destination = toWorld(enter || enteringNext ? { x: 720, y: 480 } : regions[index].landing, index)
    this.cancelMovement()
    this.camera.focus = null
    this.height = 0
    if (this.reduced) {
      this.stage('idle')
      this.teleport(destination)
      return true
    }
    this.pageHop = { from: this.player, to: destination, fromCameraY: this.camera.y, elapsed: 0 }
    this.facing = direction > 0 ? 'down' : 'up'
    this.stage('jumping')
    return true
  }

  setKey(key: string, held: boolean) {
    if (held && (this.paused || this.locked)) return
    if (held) this.keys.add(key)
    else this.keys.delete(key)
    this.wake()
  }

  jump() {
    if (this.paused || this.locked || this.state === 'jumping') return
    this.jumpDirection = this.inputDirection()
    this.path = []
    this.onArrival = undefined
    this.jumpTime = 0
    this.state = 'jumping'
    this.wake()
  }

  stage(state: PlayerState, height = 0) {
    this.state = state
    this.height = height
    this.wake()
  }

  teleport(point: Point) {
    this.player = point
    this.facing = 'down'
    this.camera.focus = null
    this.camera.follow(point, 0, true)
    this.checkRegion()
    this.events.frame(this)
  }

  wake() {
    if (this.frame) return
    this.last = performance.now()
    this.frame = requestAnimationFrame(this.tick)
  }

  destroy() { cancelAnimationFrame(this.frame) }

  private inputDirection(): Point {
    const x = Number(this.keys.has('right')) - Number(this.keys.has('left'))
    const y = Number(this.keys.has('down')) - Number(this.keys.has('up'))
    const length = Math.hypot(x, y) || 1
    return { x: x / length, y: y / length }
  }

  private move(dx: number, dy: number) {
    if (!dx && !dy) return
    this.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down')
    const next = { x: this.player.x + dx, y: this.player.y + dy }
    if (isWalkable(next)) this.player = next
    else if (dx && isWalkable({ x: next.x, y: this.player.y })) this.player = { x: next.x, y: this.player.y }
    else if (dy && isWalkable({ x: this.player.x, y: next.y })) this.player = { x: this.player.x, y: next.y }
  }

  private checkRegion() {
    const next = regionAt(this.player.y)
    if (this.region !== next) {
      this.region = next
      this.events.region(next)
    }
  }

  private updatePlayer(delta: number) {
    const hop = this.pageHop
    if (hop) {
      hop.elapsed += delta
      const t = Math.min(hop.elapsed / 0.64, 1)
      const eased = t * t * (3 - 2 * t)
      const viewHeight = this.camera.height / this.camera.scale
      const targetPage = regionAt(hop.to.y) * WORLD_HEIGHT + (WORLD_HEIGHT - viewHeight) / 2
      this.camera.pageY = hop.fromCameraY + (targetPage - hop.fromCameraY) * eased
      this.player = { x: hop.from.x + (hop.to.x - hop.from.x) * eased, y: hop.from.y + (hop.to.y - hop.from.y) * eased }
      this.height = Math.sin(t * Math.PI) * 65
      if (t === 1) {
        this.player = hop.to
        this.pageHop = null
        this.height = 0
        this.camera.pageY = null
        this.state = 'idle'
      }
      return
    }
    if (this.paused || this.locked) return
    const input = this.inputDirection()
    const running = this.keys.has('shift')
    const speed = (running ? 420 : 245) * delta
    if (this.state === 'jumping') {
      this.jumpTime += delta
      this.height = this.reduced ? 0 : Math.max(0, Math.sin(Math.PI * this.jumpTime / 0.42)) * 39
      this.move(this.jumpDirection.x * speed, this.jumpDirection.y * speed)
      if (this.jumpTime >= 0.42) { this.height = 0; this.state = 'idle' }
      return
    }
    if (input.x || input.y) {
      this.path = []
      this.onArrival = undefined
      this.move(input.x * speed, input.y * speed)
      this.state = running ? 'running' : 'walking'
      return
    }
    const next = this.path[0]
    if (!next) { this.state = 'idle'; return }
    const length = distance(this.player, next)
    if (length <= speed) {
      this.player = next
      this.path.shift()
      if (!this.path.length) {
        this.state = 'idle'
        const action = this.onArrival
        this.onArrival = undefined
        action?.()
      }
    } else {
      this.move((next.x - this.player.x) / length * speed, (next.y - this.player.y) / length * speed)
      this.state = running ? 'running' : 'walking'
    }
  }

  private tick = (now: number) => {
    const delta = Math.min((now - this.last) / 1000, 0.034)
    this.last = now
    this.updatePlayer(delta)
    this.checkRegion()
    const following = this.camera.follow(this.player, delta, this.reduced)
    this.events.frame(this)
    const moving = this.state === 'walking' || this.state === 'running' || this.state === 'jumping' || this.path.length > 0
    this.frame = following || moving ? requestAnimationFrame(this.tick) : 0
  }
}
