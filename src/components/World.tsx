import { memo, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { PropArt } from '../assets/PropArt'
import { SceneArt } from '../assets/SceneArt'
import { BuildingArt } from '../assets/RoomArt'
import { Player } from '../characters/Player'
import type { InteractiveObject as ObjectDefinition, Region, Scenery } from '../types/world'
import { buildingPresence, REGION_WIDTH, WORLD_HEIGHT, regions } from '../world/regions'
import { Sprite } from './Sprite'

interface WorldProps {
  active: number
  presence: ReturnType<typeof buildingPresence>
  busy: boolean
  activating: string | null
  targetObject: string | null
  sceneRef: RefObject<HTMLDivElement | null>
  playerRef: RefObject<HTMLDivElement | null>
  markerRef: RefObject<HTMLDivElement | null>
  onGroundClick: (event: MouseEvent<HTMLDivElement>) => void
  onObjectClick: (object: ObjectDefinition, index: number) => void
}

const propStyle = (prop: Scenery, index: number) => ({ left: prop.at.x, top: prop.at.y, width: prop.size[0], height: prop.size[1], zIndex: index * WORLD_HEIGHT + Math.round(prop.depth ?? prop.at.y), '--prop-color': prop.color }) as CSSProperties

function InteractiveObject({ object, index, enabled, activating, targeted, onChoose }: { object: ObjectDefinition; index: number; enabled: boolean; activating: boolean; targeted: boolean; onChoose: WorldProps['onObjectClick'] }) {
  const id = `${index}-${object.id}`
  const hitArea = object.hitArea
  const hitStyle = hitArea ? { left: hitArea.x, top: hitArea.y, width: hitArea.width, height: hitArea.height, right: 'auto', bottom: 'auto' } : undefined
  return <div className={`prop object object-${object.kind}`} data-activation={activating} data-targeted={targeted} data-hover={object.hover ?? 'lift'} style={propStyle(object, index)}>
    <div className="prop-visual"><Sprite graphic={object.graphic} fallback={<PropArt {...object}/>}/></div>
    <button className="object-hit" type="button" style={hitStyle} data-object={object.id} tabIndex={enabled ? 0 : -1} aria-label={object.label} aria-describedby={`hint-${id}`} onClick={event => { event.stopPropagation(); onChoose(object, index) }}/>
    <span className="object-dot" aria-hidden="true"><i/></span>
    <span className="object-tip" id={`hint-${id}`}><strong>{object.label}</strong><small>{object.hint}</small></span>
    {object.kind === 'rune' ? <div className="magic-particles" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div> : null}
  </div>
}

const WorldRegion = memo(function WorldRegion({ region, index, enabled, presence, activating, targetObject, onChoose }: { region: Region; index: number; enabled: boolean; presence: WorldProps['presence']; activating: string | null; targetObject: string | null; onChoose: WorldProps['onObjectClick'] }) {
  const start = index * WORLD_HEIGHT
  return <div className="world-region" style={{ top: start, width: REGION_WIDTH, height: WORLD_HEIGHT, '--region-depth': start, '--region-start': `${start}px` } as CSSProperties} data-region={region.id} data-building-presence={region.building ? presence : undefined}>
    <div className="scene-background"><Sprite graphic={region.background} fallback={<SceneArt region={region} index={index}/>}/></div>
    {region.layers?.map((layer, layerIndex) => <div key={layerIndex} className="scene-layer" style={{ zIndex: layer.foreground ? 900 : 1, '--parallax': layer.parallax ?? 0 } as CSSProperties}><Sprite graphic={layer.graphic}/></div>)}
    {region.building ? <BuildingArt kind={region.building} layer="floor"/> : null}
    {region.props.filter(prop => !region.building || buildingPresence(prop.at) !== 'inside').map(prop => <div className={`prop scenery scenery-${prop.kind}`} style={propStyle(prop, index)} key={prop.id}><div className="prop-visual"><Sprite graphic={prop.graphic} fallback={<PropArt {...prop}/>}/></div></div>)}
    {region.objects.filter(object => !region.building || presence === 'inside' || buildingPresence(object.approach) !== 'inside').map(object => <InteractiveObject key={object.id} object={object} index={index} enabled={enabled} activating={activating === `${index}-${object.id}`} targeted={targetObject === `${index}-${object.id}`} onChoose={onChoose}/>)}
    {region.building ? <BuildingArt kind={region.building} layer="cover"/> : null}
  </div>
})

export function World({ active, presence, busy, activating, targetObject, sceneRef, playerRef, markerRef, onGroundClick, onObjectClick }: WorldProps) {
  return <div className="world-input" onClick={onGroundClick}>
    <div className="world-camera" ref={sceneRef}>
      {regions.map((region, index) => Math.abs(index - active) <= 1 ? <WorldRegion key={region.id} region={region} index={index} enabled={index === active && !busy} presence={index === active ? presence : 'outside'} activating={activating} targetObject={targetObject} onChoose={onObjectClick}/> : null)}
      <div className="ground-marker" ref={markerRef} aria-hidden="true"/>
      <Player playerRef={playerRef}/>
    </div>
    <div className="world-grain" aria-hidden="true"/>
  </div>
}

