import type { CSSProperties } from 'react'
import { AtlasArt } from '../assets/AtlasArt'
import { regionIcons } from '../data/presentation'
import { ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'
import { regions } from '../world/regions'
import { Icon } from './Icon'

export function MiniMap({ onOpen, disabled }: { onOpen: () => void; disabled: boolean }) {
  return <button className="minimap" type="button" onClick={onOpen} disabled={disabled} aria-label="Abrir mapa regional">
    <span className="minimap-title"><span><Icon name="map" size={15}/> Mapa regional</span><Icon name="expand" size={14}/></span>
    <span className="atlas minimap-art"><AtlasArt/><i className="atlas-player"/></span>
    <span className="minimap-command"><Icon name="wing" size={15}/> Viaje rápido <kbd>M</kbd></span>
  </button>
}

export function WorldMap({ active, selected, onSelect, onFly }: { active: number; selected: number; onSelect: (i: number) => void; onFly: () => void }) {
  const destination = regions[selected]
  return <>
    <div className="map-layout">
      <div className="map-chart">
        <div className="atlas atlas-large">
          <AtlasArt/>
          {regions.map((region, i) => <button key={region.id} type="button" className="map-pin" aria-label={region.name} aria-pressed={i === selected} title={region.name} onClick={() => onSelect(i)} style={{ left: `${region.map.x / ATLAS_WIDTH * 100}%`, top: `${region.map.y / ATLAS_HEIGHT * 100}%`, '--pin': region.color } as CSSProperties}><Icon name={regionIcons[region.theme]} size={17}/></button>)}
          <i className="atlas-player"/>
        </div>
        <p className="map-legend"><i/> Tu ubicación <span/> Ruta terrestre</p>
      </div>
      <div className="map-destinations" aria-label="Destinos disponibles">
        {regions.map((region, i) => <button type="button" key={region.id} aria-pressed={selected === i} onClick={() => onSelect(i)}>
          <span className="destination-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={16}/></span>
          <span><strong>{region.name}</strong><small>{active === i ? 'Ubicación actual' : region.section}</small></span>
        </button>)}
      </div>
    </div>
    <div className="map-travel"><div><strong>{destination.name}</strong><p>{destination.description}</p></div><button type="button" className="primary-button" disabled={selected === active} onClick={onFly}><Icon name="wing" size={19}/> Volar aquí</button></div>
  </>
}
