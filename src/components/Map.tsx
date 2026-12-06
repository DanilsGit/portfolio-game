import type { CSSProperties } from 'react'
import { AtlasArt } from '../assets/AtlasArt'
import { regionIcons } from '../data/presentation'
import { atlasCoordinates, ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'
import { destinations, regions } from '../world/regions'
import { Icon } from './Icon'
import { translate, useLanguage } from '../data/language'

export function WorldMap({ active, selected, onSelect, onFly }: { active: number; selected: number; onSelect: (i: number) => void; onFly: () => void }) {
  const { language } = useLanguage()
  const t = (value: string) => translate(language, value)
  const destination = regions[selected]
  return <>
    <div className="map-layout">
      <div className="map-chart">
        <div className="atlas atlas-large">
          <AtlasArt/>
          {destinations.map(({ region, index: i }) => {
            const { x, y } = atlasCoordinates(region.map)
            return <button key={region.id} type="button" className="map-pin" aria-label={t(region.name)} aria-pressed={i === selected} title={t(region.name)} onClick={() => onSelect(i)} style={{ left: `${x / ATLAS_WIDTH * 100}%`, top: `${y / ATLAS_HEIGHT * 100}%`, '--pin': region.color } as CSSProperties}><Icon name={region.id === 'arcade' ? 'game' : regionIcons[region.theme]} size={17}/></button>
          })}
          <i className="atlas-player"/>
        </div>
        <p className="map-legend"><i/> {t('Tu ubicación')} <span/> {t('Ruta terrestre')}</p>
      </div>
      <div className="map-destinations" aria-label="Destinos disponibles">
        {destinations.map(({ region, index: i }) => <button type="button" key={region.id} aria-pressed={selected === i} onClick={() => onSelect(i)}>
          <span className="destination-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={16}/></span>
          <span><strong>{t(region.name)}</strong><small>{active === i ? t('Ubicación actual') : t(region.section)}</small></span>
        </button>)}
      </div>
    </div>
    <div className="map-travel"><div><strong>{t(destination.name)}</strong><p>{t(destination.description)}</p></div><button type="button" className="primary-button" disabled={selected === active} onClick={onFly}><Icon name="wing" size={19}/> {t('Volar aquí')}</button></div>
  </>
}

