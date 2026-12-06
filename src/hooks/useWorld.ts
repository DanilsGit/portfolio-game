import { useCallback, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { setPlayerPose } from '../characters/playerPose'
import { WorldEngine } from '../engine/WorldEngine'
import type { Action, InteractiveObject } from '../types/world'
import { atlasPosition, ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'
import { regions, toWorld } from '../world/regions'

export type Panel = { type: 'map' } | { type: 'index' } | { type: 'welcome' } | { type: 'controls' } | Exclude<Action, { type: 'route' | 'door' }>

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
  const [panel, setPanel] = useState<Panel | null>({ type: 'welcome' })
  const [flying, setFlying] = useState(false)
  const [activating, setActivating] = useState<string | null>(null)
  const [targetObject, setTargetObject] = useState<string | null>(null)
  const [notice, setNotice] = useState('')

  const openPanel = useCallback((next: Panel) => {
    const engine = engineRef.current
    if (!engine || engine.state === 'flying' || engine.state === 'landing') return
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

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const scene = sceneRef.current
    const player = playerRef.current
    const shell = shellRef.current
    if (!viewport || !scene || !player || !shell) return
    const prefs = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lastMapX = NaN
    const engine = new WorldEngine({
      region: setRegion,
      frame: ({ camera, player: point, state, facing, height }) => {
        scene.style.transform = `translate3d(${-camera.x * camera.scale}px, ${-camera.y * camera.scale}px, 0) scale(${camera.scale})`
        scene.style.setProperty('--camera-x', `${camera.x}px`)
        player.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
        player.style.zIndex = String(Math.round(point.y))
        player.style.setProperty('--lift', `${-height}px`)
        setPlayerPose(player, state, facing)
        if (Math.abs(point.x - lastMapX) > 3 || Number.isNaN(lastMapX)) {
          lastMapX = point.x
          const pos = atlasPosition(point.x)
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
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', blur)
    return () => {
      observer.disconnect()
      prefs.removeEventListener('change', motion)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', blur)
      window.clearTimeout(interactionTimer.current)
      flightCleanup.current?.()
      engine.destroy()
      engineRef.current = null
    }
  }, [openPanel])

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
      if (action.type === 'door') {
        const next = regions.findIndex(region => region.id === action.region)
        if (next < 0) return
        engine.stage('interacting')
        setActivating(objectKey)
        interactionTimer.current = window.setTimeout(() => {
          engine.teleport(toWorld(action.arrival ?? regions[next].landing, next))
          engine.stage('idle')
          setActivating(null)
          viewportRef.current?.focus({ preventScroll: true })
        }, engine.reduced ? 0 : 310)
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
    if (action.type !== 'door') openPanel(action)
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

  return { shellRef, viewportRef, sceneRef, playerRef, markerRef, curtainRef, region, panel, flying, activating, targetObject, notice, openPanel, closePanel, travel, visit, onGroundClick, onObjectClick }
}
