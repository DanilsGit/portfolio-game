import { useCallback, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { setPlayerPose } from '../characters/playerPose'
import { WorldEngine } from '../engine/WorldEngine'
import type { Action, InteractiveObject } from '../types/world'
import { atlasPosition, ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'
import { buildingPresence, regions, toWorld, WORLD_HEIGHT, worldHeight } from '../world/regions'

export type Panel = { type: 'map' } | { type: 'index' } | { type: 'welcome' } | { type: 'controls' } | Exclude<Action, { type: 'route' }>

const movementKeys: Record<string, string> = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', shift: 'shift' }

export function useWorld() {
  const shellRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLDivElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<WorldEngine | null>(null)
  const panelRef = useRef<Panel | null>({ type: 'welcome' })
  const flightCleanup = useRef<(() => void) | undefined>(undefined)
  const interactionTimer = useRef<number | undefined>(undefined)
  const [region, setRegion] = useState(0)
  const [presence, setPresence] = useState<ReturnType<typeof buildingPresence>>('outside')
  const [panel, setPanel] = useState<Panel | null>({ type: 'welcome' })
  const [flying, setFlying] = useState(false)
  const [activating, setActivating] = useState<string | null>(null)
  const [targetObject, setTargetObject] = useState<string | null>(null)
  const [notice, setNotice] = useState('')

  const openPanel = useCallback((next: Panel) => {
    const engine = engineRef.current
    if (!engine || engine.hopping || engine.state === 'flying' || engine.state === 'landing') return
    if (next.type === 'map' || next.type === 'index') {
      window.clearTimeout(interactionTimer.current)
      engine.camera.focus = null
      engine.stage('idle')
      setActivating(null)
    }
    setTargetObject(null)
    panelRef.current = next
    engine.setPaused(true)
    setPanel(next)
  }, [])

  const closePanel = useCallback(() => {
    panelRef.current = null
    setPanel(null)
    const engine = engineRef.current
    if (!engine) return
    engine.camera.focus = null
    engine.stage('idle')
    engine.setPaused(false)
  }, [])

  const step = useCallback((direction: -1 | 1) => {
    const engine = engineRef.current
    if (!engine || panelRef.current) return false
    const destination = regions[engine.region + direction]
    if (!destination || !engine.hop(direction)) return false
    setTargetObject(null)
    setNotice(destination.name)
    return true
  }, [])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const scene = sceneRef.current
    const player = playerRef.current
    const shell = shellRef.current
    if (!viewport || !scene || !player || !shell) return
    const prefs = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lastMapY = NaN
    let lastPresence: ReturnType<typeof buildingPresence> = 'outside'
    const engine = new WorldEngine({
      region: setRegion,
      frame: ({ camera, player: point, state, facing, height, region: index, hopping }) => {
        const nextPresence = regions[index].building && state !== 'flying' && !hopping
          ? buildingPresence({ x: point.x, y: point.y - index * WORLD_HEIGHT })
          : 'outside'
        if (nextPresence !== lastPresence) {
          lastPresence = nextPresence
          setPresence(nextPresence)
        }
        scene.style.transform = `translate3d(${-camera.x * camera.scale}px, ${-camera.y * camera.scale}px, 0) scale(${camera.scale})`
        scene.style.setProperty('--camera-y', `${camera.y}px`)
        player.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
        player.style.zIndex = String(hopping ? worldHeight + 100 : Math.round(point.y))
        player.style.setProperty('--lift', `${-height}px`)
        setPlayerPose(player, state, facing)
        if (Math.abs(point.y - lastMapY) > 3 || Number.isNaN(lastMapY)) {
          lastMapY = point.y
          const pos = atlasPosition(point.y)
          shell.style.setProperty('--atlas-x', `${pos.x / ATLAS_WIDTH * 100}%`)
          shell.style.setProperty('--atlas-y', `${pos.y / ATLAS_HEIGHT * 100}%`)
        }
      },
    })
    engineRef.current = engine
    engine.setPaused(Boolean(panelRef.current))
    const motion = () => { engine.reduced = prefs.matches; engine.wake() }
    motion()
    const resize = () => engine.resize(viewport.clientWidth, viewport.clientHeight)
    const observer = new ResizeObserver(resize)
    observer.observe(viewport)
    resize()
    prefs.addEventListener('change', motion)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || panelRef.current || engine.locked) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select, iframe'))) return
      const key = event.key.toLowerCase()
      if (key === 'pagedown' || key === 'pageup') { event.preventDefault(); if (!event.repeat) step(key === 'pagedown' ? 1 : -1); return }
      if (key === 'm') { event.preventDefault(); openPanel({ type: 'map' }); return }
      if (key === ' ' && !event.repeat && !(target instanceof HTMLElement && target.closest('button, a'))) { event.preventDefault(); setTargetObject(null); engine.jump(); return }
      const direction = movementKeys[key]
      if (direction) {
        event.preventDefault()
        if (direction !== 'shift' && !event.repeat) { setTargetObject(null); setNotice('') }
        engine.setKey(direction, true)
      }
    }
    const onKeyUp = (event: KeyboardEvent) => {
      const direction = movementKeys[event.key.toLowerCase()]
      if (direction) engine.setKey(direction, false)
    }
    const blur = () => { engine.keys.clear(); engine.wake() }
    let wheelDistance = 0
    let wheelDirection = 0
    let wheelTime = -Infinity
    let wheelUsed = false
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || panelRef.current || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()
      const direction = event.deltaY > 0 ? 1 : -1
      if (event.timeStamp - wheelTime > 240 || direction !== wheelDirection) {
        wheelDistance = 0
        wheelUsed = false
      }
      wheelTime = event.timeStamp
      wheelDirection = direction
      if (wheelUsed) return
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? viewport.clientHeight : 1
      wheelDistance += Math.abs(event.deltaY) * unit
      if (wheelDistance >= 35) {
        wheelUsed = engine.hopping || step(direction)
        wheelDistance = 0
      }
    }
    let touch: { id: number; x: number; y: number } | null = null
    let suppressTapUntil = -Infinity
    const pointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !event.isPrimary || !(event.target instanceof Element) || !event.target.closest('.world-input')) return
      touch = { id: event.pointerId, x: event.clientX, y: event.clientY }
      suppressTapUntil = -Infinity
    }
    const pointerEnd = (event: PointerEvent) => {
      if (touch?.id !== event.pointerId) return
      const dy = touch.y - event.clientY
      const dx = touch.x - event.clientX
      touch = null
      if (event.type === 'pointercancel' || Math.abs(dy) < 46 || Math.abs(dx) > Math.abs(dy)) return
      suppressTapUntil = performance.now() + 350
      step(dy > 0 ? 1 : -1)
    }
    const suppressTap = (event: Event) => {
      if (performance.now() > suppressTapUntil) return
      event.stopPropagation()
      event.preventDefault()
      suppressTapUntil = -Infinity
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', blur)
    viewport.addEventListener('wheel', wheel, { passive: false })
    viewport.addEventListener('pointerdown', pointerDown)
    viewport.addEventListener('pointerup', pointerEnd)
    viewport.addEventListener('pointercancel', pointerEnd)
    viewport.addEventListener('click', suppressTap, true)
    return () => {
      observer.disconnect()
      prefs.removeEventListener('change', motion)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', blur)
      viewport.removeEventListener('wheel', wheel)
      viewport.removeEventListener('pointerdown', pointerDown)
      viewport.removeEventListener('pointerup', pointerEnd)
      viewport.removeEventListener('pointercancel', pointerEnd)
      viewport.removeEventListener('click', suppressTap, true)
      window.clearTimeout(interactionTimer.current)
      flightCleanup.current?.()
      engine.destroy()
      engineRef.current = null
    }
  }, [openPanel, step])

  const onGroundClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const engine = engineRef.current
    if (!engine || panelRef.current || engine.locked) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const point = engine.camera.toWorld({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
    const marker = markerRef.current
    if (!engine.walk(point) || !marker) return
    setTargetObject(null)
    setNotice('')
    marker.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
    marker.getAnimations().forEach(animation => animation.cancel())
    if (!engine.reduced) marker.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 680 })
    if (document.activeElement instanceof HTMLElement && document.activeElement.closest('.object')) document.activeElement.blur()
  }, [])

  const onObjectClick = useCallback((object: InteractiveObject, index: number) => {
    const engine = engineRef.current
    if (!engine || panelRef.current || engine.locked) return
    const target = toWorld(object.approach, index)
    const { action } = object
    const objectKey = `${index}-${object.id}`
    if (!engine.walk(target, () => {
      setTargetObject(null)
      if (action.type === 'route') {
        const next = regions.findIndex(region => region.id === action.region)
        if (next !== -1) engine.walk(toWorld(regions[next].landing, next))
        return
      }
      engine.stage('interacting')
      setActivating(objectKey)
      if (object.cameraFocus) engine.camera.focus = toWorld(object.cameraFocus, index)
      const delay = engine.reduced ? 0 : object.activationMs ?? 180
      interactionTimer.current = window.setTimeout(() => {
        setActivating(null)
        openPanel(action)
      }, delay)
    })) setNotice('No hay un camino transitable hasta este punto.')
    else { setTargetObject(objectKey); setNotice('') }
  }, [openPanel])

  const visit = useCallback((object: InteractiveObject, index: number) => {
    const engine = engineRef.current
    const action = object.action
    if (!engine || engine.locked || action.type === 'route') return
    closePanel()
    engine.teleport(toWorld(object.approach, index))
    openPanel(action)
  }, [closePanel, openPanel])

  const travel = useCallback((index: number) => {
    const engine = engineRef.current
    const curtain = curtainRef.current
    if (!engine || !curtain || engine.locked || index === engine.region) return
    flightCleanup.current?.()
    setFlying(true)
    setNotice(`En vuelo hacia ${regions[index].name}.`)
    setPanel(null)
    panelRef.current = null
    engine.setPaused(true)
    engine.stage('flying')
    const relocate = () => { engine.stage('landing', engine.reduced ? 0 : 170); engine.teleport(toWorld(regions[index].landing, index)) }
    const finish = () => {
      engine.stage('idle')
      engine.setPaused(false)
      setFlying(false)
      setNotice(`Llegaste a ${regions[index].name}.`)
      viewportRef.current?.focus({ preventScroll: true })
    }
    void import('../effects/flightAnimation').then(({ playFlight }) => {
      if (engineRef.current !== engine) return
      flightCleanup.current = playFlight(curtain, { height: value => engine.stage(engine.state, value), relocate, finish })
    }).catch(() => {
      if (engineRef.current === engine) { relocate(); finish() }
    })
  }, [])

  return { shellRef, viewportRef, sceneRef, playerRef, markerRef, curtainRef, region, presence, panel, flying, activating, targetObject, notice, openPanel, closePanel, step, travel, visit, onGroundClick, onObjectClick }
}

