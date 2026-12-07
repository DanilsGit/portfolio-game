import { memo, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { PropArt } from '../assets/PropArt'
import { SceneArt } from '../assets/SceneArt'
import { CampArt } from '../assets/CampArt'
import { BuildingArt } from '../assets/RoomArt'
import { Player } from '../characters/Player'
import type { InteractiveObject as ObjectDefinition, Region, Scenery } from '../types/world'
import { buildingPresence, REGION_WIDTH, regionStarts, regions } from '../world/regions'
import { Sprite } from './Sprite'
import { translate, useLanguage } from '../data/language'
import { experiences, personal, projects, skills } from '../data/portfolio'

interface WorldProps {
  active: number
  presence: ReturnType<typeof buildingPresence>
  busy: boolean
  activating: string | null
  targetObject: string | null
  nearbyObject: string | null
  sceneRef: RefObject<HTMLDivElement | null>
  playerRef: RefObject<HTMLDivElement | null>
  markerRef: RefObject<HTMLDivElement | null>
  onGroundClick: (event: MouseEvent<HTMLDivElement>) => void
  onObjectClick: (object: ObjectDefinition, index: number) => void
}

const propStyle = (prop: Scenery, index: number) => ({ left: prop.at.x, top: prop.at.y, width: prop.size[0], height: prop.size[1], zIndex: regionStarts[index] + Math.round(prop.depth ?? prop.at.y), '--prop-color': prop.color }) as CSSProperties
const englishSigns: Record<string, string> = { 'SOBRE MÍ': 'ABOUT', AFICIONES: 'INTERESTS', RUTA: 'TRAIL', AMIGOS: 'FRIENDS', GIMNASIO: 'GYM', VIAJES: 'TRAVEL' }

function InteractiveObject({ object, index, enabled, activating, targeted, nearby, onChoose }: { object: ObjectDefinition; index: number; enabled: boolean; activating: boolean; targeted: boolean; nearby: boolean; onChoose: WorldProps['onObjectClick'] }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const action = object.action
  const group = action.type === 'skill' ? skills.find(skill => skill.id === action.id) : undefined
  const project = action.type === 'project' ? projects.find(item => item.id === action.id) : undefined
  const experience = action.type === 'experience' ? experiences.find(item => item.id === action.id) : undefined
  const personalItem = action.type === 'personal' ? personal[action.id] : null
  const interest = personalItem && 'photos' in personalItem ? personalItem : null
  const id = `${index}-${object.id}`
  const hitArea = object.hitArea
  const hitStyle = hitArea ? { left: hitArea.x, top: hitArea.y, width: hitArea.width, height: hitArea.height, right: 'auto', bottom: 'auto' } : undefined
  return <div className={`prop object object-${object.kind} object-id-${object.id}`} data-activation={activating} data-targeted={targeted} data-nearby={nearby} data-demo={project?.demo ? 'available' : project?.demoComingSoon ? 'soon' : undefined} data-hover={object.hover ?? 'lift'} style={propStyle(object, index)}>
    <div className="prop-visual">{object.id === 'cat' ? <div className="cat-tree"><PropArt kind="tree"/><img src={object.graphic?.src} alt=""/></div> : interest ? <div className="interest-display" aria-hidden="true"><div className="interest-photos">{interest.photos.slice(0, 4).map(photo => <img key={photo} src={import.meta.env.BASE_URL + 'memories/' + String(photo).padStart(2, '0') + '.jpg'} alt="" loading="lazy" decoding="async"/>)}</div><div className="interest-board"><strong>{t(interest.title)}</strong><span>{t(interest.text)}</span></div></div> : <Sprite graphic={object.graphic} fallback={<PropArt {...object} detail={language === 'en' ? englishSigns[object.detail ?? ''] ?? object.detail : object.detail}/>}/>} {action.type === 'personal' && action.id === 'kitchen' ? <img className="kitchen-memory" src={personal.kitchen.image} alt="" aria-hidden="true"/> : null}</div>
    <button className="object-hit" type="button" style={interest || object.id === 'cat' ? { inset: 0 } : hitStyle} data-object={object.id} tabIndex={-1} data-enabled={enabled} aria-label={t(object.label)} aria-describedby={`hint-${id}`} onClick={event => { event.stopPropagation(); onChoose(object, index) }}/>
    <span className="object-dot" aria-hidden="true"><i/></span>
    <span className="object-tip" id={`hint-${id}`}><strong>{t(object.label)}</strong><small>{t(object.hint)}</small></span>
    {experience ? <div className="experience-sign"><strong>{experience.company}{experience.product ? ' · ' + experience.product : ''}</strong><span className="experience-sign-period">{t(experience.period)}</span><span className="experience-sign-location">{t(experience.location)}</span><span>{t(experience.achievements[0])}</span></div> : null}
    {project?.demo || project?.demoComingSoon ? <span className="arcade-demo-sign" aria-hidden="true">{project.demo ? (language === 'en' ? 'DEMO AVAILABLE' : 'DEMO DISPONIBLE') : (language === 'en' ? 'DEMO COMING SOON' : 'DEMO PRÓXIMAMENTE')}</span> : null}
    {group ? <div className="skill-sign" aria-hidden="true"><strong>{t(group.title)}</strong><span>{group.technologies.slice(0, 3).map(t).join(' · ')}</span></div> : null}
    {object.kind === 'rune' ? <div className="magic-particles" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div> : null}
  </div>
}

function ForestFireflies({ region, index }: { region: Region; index: number }) {
  const count = region.building ? 8 : 14
  return <div className="forest-fireflies" aria-hidden="true">{Array.from({ length: count }, (_, i) => {
    const x = 460 + ((i * 137 + index * 71) % 520)
    // Keep the fireflies outdoors when the buildings are uncovered.
    const y = region.building ? (i % 2 ? regions[index].height - 55 - (i % 3) * 18 : 55 + (i % 3) * 25) : 60 + ((i * 173 + index * 43) % Math.max(1, regions[index].height - 120))
    const style = { left: x, top: y, animationDelay: (i * -.37) + 's', animationDuration: (3 + i % 4) + 's' } as CSSProperties
    return <i key={i} style={style}/>
  })}</div>
}

const WorldRegion = memo(function WorldRegion({ region, index, enabled, presence, activating, targetObject, nearbyObject, onChoose }: { region: Region; index: number; enabled: boolean; presence: WorldProps['presence']; activating: string | null; targetObject: string | null; nearbyObject: string | null; onChoose: WorldProps['onObjectClick'] }) {
  const { language } = useLanguage()
  const start = regionStarts[index]
  return <div className="world-region" style={{ top: start, width: REGION_WIDTH, height: regions[index].height, '--region-depth': start, '--building-front': region.building === 'home' ? 525 : 1050, '--region-height': regions[index].height, '--region-start': `${start}px` } as CSSProperties} data-region={region.id} data-active={enabled} data-building-presence={region.building ? presence : undefined}>
    <div className="scene-background"><Sprite graphic={region.background} fallback={<SceneArt region={region} index={index}/>}/></div>
    {region.layers?.map((layer, layerIndex) => <div key={layerIndex} className="scene-layer" style={{ zIndex: layer.foreground ? 900 : 1, '--parallax': layer.parallax ?? 0 } as CSSProperties}><Sprite graphic={layer.graphic}/></div>)}
    {region.id === 'arcade' ? <CampArt/> : null}
    {region.building ? <BuildingArt kind={region.building} layer="floor"/> : null}
    {region.props.filter(prop => !region.building || buildingPresence(prop.at, region.building) !== 'inside').map(prop => <div className={`prop scenery scenery-${prop.kind}`} style={propStyle(prop, index)} key={prop.id}><div className="prop-visual"><Sprite graphic={prop.graphic} fallback={<PropArt {...prop} detail={language === 'en' ? englishSigns[prop.detail ?? ''] ?? prop.detail : prop.detail}/>}/></div></div>)}
    {region.objects.filter(object => !region.building || presence === 'inside' || buildingPresence(object.approach, region.building) !== 'inside').map(object => <InteractiveObject key={object.id} object={object} index={index} enabled={enabled} activating={activating === `${index}-${object.id}`} targeted={targetObject === `${index}-${object.id}`} nearby={nearbyObject === `${index}-${object.id}`} onChoose={onChoose}/>)}
    {region.building ? <BuildingArt kind={region.building} layer="cover"/> : null}
    <ForestFireflies region={region} index={index}/>
  </div>
})

export function World({ active, presence, busy, activating, targetObject, nearbyObject, sceneRef, playerRef, markerRef, onGroundClick, onObjectClick }: WorldProps) {
  return <div className="world-input" onClick={onGroundClick}>
    <div className="world-camera" ref={sceneRef}>
      {regions.map((region, index) => Math.abs(index - active) <= 1 ? <WorldRegion key={region.id} region={region} index={index} enabled={index === active && !busy} presence={index === active ? presence : 'outside'} activating={activating} targetObject={targetObject} nearbyObject={nearbyObject} onChoose={onObjectClick}/> : null)}
      <div className="ground-marker" ref={markerRef} aria-hidden="true"/>
      <Player playerRef={playerRef}/>
    </div>
    <div className="world-grain" aria-hidden="true"/>
  </div>
}

