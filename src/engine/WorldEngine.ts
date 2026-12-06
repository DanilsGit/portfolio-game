import { distance, findPath, isWalkable, landingNear } from './navigation'
import { WorldCamera } from './camera'
import type { Facing, PlayerState, Point } from '../types/world'
import { regionAt, spawn, worldHeight, REGION_WIDTH } from '../world/regions'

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
  private stick: Point = { x: 0, y: 0 }
  private path: Point[] = []
  private onArrival: (() => void) | undefined
  private frame = 0
  private last = 0
  private jumpTime = 0
  private jumpDirection: Point = { x: 0, y: 0 }
  cloud = false
  private cloudY = 0
  private cloudDestination: { from: Point; to: Point; elapsed: number; duration: number; onArrival?: () => void } | null = null
  private fastWalk = false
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
    if (paused && this.cloud) this.land()
    this.cancelMovement()
    if (this.state === 'jumping') { this.height = 0; this.state = 'idle' }
    this.wake()
  }

  cancelMovement() {
    this.path = []
    this.onArrival = undefined
    this.fastWalk = false
    this.keys.clear()
    this.stick = { x: 0, y: 0 }
    this.cloudDestination = null
    if (this.state === 'walking' || this.state === 'running') this.state = 'idle'
  }

  walk(point: Point, onArrival?: () => void, fast = false) {
    if (this.paused || this.locked) return false
    if (this.cloud) return this.moveCloudTo(point, onArrival, fast)
    const route = findPath(this.player, point)
    if (!route) return false
    this.keys.clear()
    this.path = route
    this.onArrival = onArrival
    this.fastWalk = fast
    this.wake()
    return true
  }

  get locked() { return this.state === 'flying' || this.state === 'landing' || this.state === 'interacting' }

  private moveCloudTo(point: Point, onArrival?: () => void, direct = false) {
    const destination = direct ? (isWalkable(point) ? point : null) : landingNear(point)
    if (!destination) return false
    this.cancelMovement()
    const length = distance(this.player, destination)
    this.cloudDestination = {
      from: this.player,
      to: destination,
      elapsed: 0,
      duration: this.reduced ? 0 : direct ? Math.max(0.18, Math.min(0.5, length / 1300)) : Math.max(0.35, Math.min(1.5, length / 420)),
      onArrival,
    }
    this.facing = Math.abs(destination.x - this.player.x) > Math.abs(destination.y - this.player.y)
      ? destination.x < this.player.x ? 'left' : 'right'
      : destination.y < this.player.y ? 'up' : 'down'
    this.wake()
    return true
  }

  scroll(delta: number) {
    if (this.paused || this.locked || !delta) return false
    if (!this.cloud || this.cloudDestination) {
      this.cloud = true
      this.cloudY = this.player.y
    }
    this.cancelMovement()
    this.camera.focus = null
    this.cloudY = Math.min(worldHeight - 80, Math.max(80, this.cloudY + delta))
    this.facing = delta > 0 ? 'down' : 'up'
    this.wake()
    return true
  }

  land(target: Point = this.player) {
    if (!this.cloud) return true
    const landing = landingNear(target)
    if (!landing) return false
    this.cloud = false
    this.cloudDestination = null
    this.player = landing
    this.cloudY = landing.y
    this.camera.pageY = null
    this.height = 0
    this.state = 'idle'
    this.checkRegion()
    this.wake()
    return true
  }

  setKey(key: string, held: boolean) {
    if (held && (this.paused || this.locked)) return
    if (held && key !== 'shift' && this.cloud && !this.land()) return
    if (held) this.keys.add(key)
    else this.keys.delete(key)
    this.wake()
  }

  setStick(x: number, y: number) {
    const length = Math.hypot(x, y)
    if (length && (this.paused || this.locked)) return
    if (length && this.cloud && !this.land()) return
    const divisor = Math.max(1, length)
    this.stick = { x: x / divisor, y: y / divisor }
    if (length) { this.path = []; this.onArrival = undefined; this.fastWalk = false }
    this.wake()
  }

  jump() {
    if (this.paused || this.locked || this.state === 'jumping') return
    if (this.cloud && !this.land()) return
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
    this.cloudDestination = null
    this.cloud = false
    this.camera.pageY = null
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
    const x = Number(this.keys.has('right')) - Number(this.keys.has('left')) + this.stick.x
    const y = Number(this.keys.has('down')) - Number(this.keys.has('up')) + this.stick.y
    const length = Math.max(1, Math.hypot(x, y))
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
    if (this.cloud && !this.paused) {
      const destination = this.cloudDestination
      if (destination) {
        destination.elapsed += delta
        const progress = destination.duration === 0 ? 1 : Math.min(1, destination.elapsed / destination.duration)
        const t = progress * progress * (3 - 2 * progress)
        this.player = {
          x: destination.from.x + (destination.to.x - destination.from.x) * t,
          y: destination.from.y + (destination.to.y - destination.from.y) * t,
        }
        this.height = this.reduced ? 0 : 32 * (1 - t)
        this.camera.pageY = this.player.y - this.camera.height / this.camera.scale / 2
        if (progress === 1) {
          this.cloudDestination = null
          this.cloud = false
          this.height = 0
          this.camera.pageY = null
          this.cloudY = this.player.y
          this.checkRegion()
          destination.onArrival?.()
        }
        return
      }
      const ease = this.reduced ? 1 : 1 - Math.exp(-delta * 13)
      const y = this.player.y + (this.cloudY - this.player.y) * ease
      this.player = { x: this.player.x + (REGION_WIDTH / 2 - this.player.x) * ease, y: Math.abs(this.cloudY - y) < 0.1 ? this.cloudY : y }
      this.height = this.reduced ? 20 : 32
      this.camera.pageY = this.player.y - this.camera.height / this.camera.scale / 2
      return
    }
    if (this.paused || this.locked) return
    const input = this.inputDirection()
    const running = this.keys.has('shift') || this.fastWalk
    const speed = (this.fastWalk ? 900 : running ? 420 : 245) * delta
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
        this.fastWalk = false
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
    const moving = this.cloud && (Boolean(this.cloudDestination) || Math.abs(this.cloudY - this.player.y) > 0.1) || this.state === 'walking' || this.state === 'running' || this.state === 'jumping' || this.path.length > 0
    this.frame = following || moving ? requestAnimationFrame(this.tick) : 0
  }
}
