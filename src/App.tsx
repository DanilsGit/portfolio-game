import { useState } from 'react'
import { Dialogue } from './components/Dialogue'
import { Icon } from './components/Icon'
import { MiniMap, WorldMap } from './components/Map'
import { PortfolioContent } from './components/PortfolioContent'
import { World } from './components/World'
import { contentHeading, regionIcons } from './data/presentation'
import { profile } from './data/portfolio'
import { FastTravel } from './effects/FastTravel'
import { useWorld } from './hooks/useWorld'
import { regions } from './world/regions'

function RegionalMap({ active, onTravel }: { active: number; onTravel: (index: number) => void }) {
  const [selected, setSelected] = useState(active)
  return <WorldMap active={active} selected={selected} onSelect={setSelected} onFly={() => onTravel(selected)}/>
}

function App() {
  const { shellRef, viewportRef, sceneRef, playerRef, markerRef, curtainRef, notice, onGroundClick, onObjectClick, panel, flying, activating, targetObject, openPanel, closePanel, travel, region: active } = useWorld()
  const region = regions[active]
  const busy = flying || Boolean(activating)
  const wide = panel?.type === 'map' || panel?.type === 'project' || panel?.type === 'index'

  return <div className="app-shell" ref={shellRef}>
    <header className="site-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 44 44" width="44" height="44"><path d="M3 5 39 3l3 35-8 4-30-2Z" fill="#b46555"/><path d="m1 2 37-1 3 35-7 4-32-2Z" fill="#e88b72"/><path d="m8 16 26-7-9 24-5-10-12-7Z" fill="#fff0ce"/><path d="m20 23 14-14-10 16 1 8Z" fill="#d7ad83"/><path d="m16 30-3 4m0-10-5 4" stroke="#ffebc8" strokeWidth="1.5" strokeLinecap="round"/></svg></span>
        <div><h1>Paper Trails</h1><span>PORTAFOLIO INTERACTIVO</span></div>
      </div>
      <nav className="header-actions" aria-label="Accesos del portafolio">
        <button className="secondary-button index-button" type="button" onClick={() => openPanel({ type: 'index' })} disabled={busy}><Icon name="book" size={17}/> <span>Índice</span></button>
        <a href={profile.cv} download={profile.cvFilename} className="primary-button" aria-label="Descargar CV"><Icon name="download" size={17}/> <span><span className="download-label">Descargar </span>CV</span></a>
      </nav>
    </header>
    <main className="game">
      <div className="game-header">
        <span><Icon name="compass" size={18}/> MUNDO DE PAPEL</span>
        <span className="game-region-count"><i/>{String(active + 1).padStart(2, '0')} / {String(regions.length).padStart(2, '0')} REGIONES</span>
      </div>
      <div className="game-frame">
        <div className="game-viewport" ref={viewportRef} role="region" tabIndex={-1} aria-label={`Mundo explorable. ${region.name}.`}>
          <World active={active} busy={busy || Boolean(panel)} activating={activating} targetObject={targetObject} sceneRef={sceneRef} playerRef={playerRef} markerRef={markerRef} onGroundClick={onGroundClick} onObjectClick={onObjectClick}/>
          <div className="region-label">
            <span className="region-label-icon" style={{ backgroundColor: region.color }}><Icon name={regionIcons[region.theme]} size={23}/></span>
            <div><span className="eyebrow">{region.section}</span><h2>{region.name}</h2></div>
          </div>
          <MiniMap onOpen={() => openPanel({ type: 'map' })} disabled={busy}/>
          <div className="field-note"><Icon name={active === 0 ? 'star' : regionIcons[region.theme]} size={17}/><span>{active === 0 ? 'Acércate a la casa para empezar.' : region.description}</span></div>
          <FastTravel curtainRef={curtainRef}/>
        </div>
        <div className="control-strip" aria-label="Controles del mundo">
          <div className="control-hints">
            <span><Icon name="mouse" size={17}/><span>Clic o toque para moverte</span></span>
            <span className="key-controls"><Icon name="arrows" size={16}/><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> o flechas</span></span>
            <span className="optional-control"><kbd>Shift</kbd><span>Correr</span></span>
            <span className="optional-control"><kbd>Espacio</kbd><span>Saltar</span></span>
          </div>
          <button type="button" className="text-button world-map-shortcut" onClick={() => openPanel({ type: 'map' })} disabled={busy}><Icon name="map" size={17}/> Abrir mapa <Icon name="arrow" size={15}/></button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{notice || region.name}</p>
    </main>
    {panel ? <Dialogue {...contentHeading(panel)} wide={wide} onClose={closePanel}>
      {panel.type === 'map' ? <RegionalMap active={active} onTravel={travel}/> : <PortfolioContent panel={panel} onOpen={openPanel}/>}
    </Dialogue> : null}
  </div>
}

export default App
