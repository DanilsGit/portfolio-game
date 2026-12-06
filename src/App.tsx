import { useRef, useState } from 'react'
import { Dialogue } from './components/Dialogue'
import { Icon } from './components/Icon'
import { WorldMap } from './components/Map'
import { PortfolioContent } from './components/PortfolioContent'
import { QuickMode } from './components/QuickMode'
import { World } from './components/World'
import { contentHeading } from './data/presentation'
import { profile } from './data/portfolio'
import { FastTravel } from './effects/FastTravel'
import { useWorld } from './hooks/useWorld'
import { regions } from './world/regions'

function RegionalMap({ active, onTravel }: { active: number; onTravel: (index: number) => void }) {
  const [selected, setSelected] = useState(active)
  return <WorldMap active={active} selected={selected} onSelect={setSelected} onFly={() => onTravel(selected)}/>
}

function App() {
  const { shellRef, viewportRef, sceneRef, playerRef, markerRef, curtainRef, notice, onGroundClick, onObjectClick, panel, flying, activating, targetObject, openPanel, closePanel, step, travel, visit, presence, region: active } = useWorld()
  const quickRef = useRef<HTMLButtonElement>(null)
  const [highlightQuick, setHighlightQuick] = useState(false)
  const region = regions[active]
  const busy = flying || Boolean(activating)
  const dismiss = () => {
    closePanel()
    if (panel?.type === 'welcome') {
      setHighlightQuick(true)
      requestAnimationFrame(() => quickRef.current?.focus({ preventScroll: true }))
    }
  }
  const openQuick = () => {
    setHighlightQuick(false)
    openPanel({ type: 'index' })
  }

  return <main className="fullscreen-game" ref={shellRef}>
    <div className="game-viewport" ref={viewportRef} role="region" tabIndex={-1} aria-label="Mundo explorable">
      <World active={active} presence={presence} busy={busy || Boolean(panel)} activating={activating} targetObject={targetObject} sceneRef={sceneRef} playerRef={playerRef} markerRef={markerRef} onGroundClick={onGroundClick} onObjectClick={onObjectClick}/>
      <nav className="game-tools" aria-label="Herramientas del juego">
        <a className="hud-button" href={profile.cv} download={profile.cvFilename} aria-label="Descargar CV"><Icon name="download" size={19}/> <span>Descargar CV</span></a>
        <button className="hud-button" type="button" disabled={busy} onClick={() => openPanel({ type: 'controls' })}><Icon name="game" size={19}/> Controles</button>
        <button className="hud-button" type="button" disabled={busy} onClick={() => openPanel({ type: 'map' })}><Icon name="map" size={19}/> Mapa</button>
      </nav>
      <div className="field-tools">
        <p className="field-hint"><Icon name="star" size={16}/>{presence === 'inside' ? (region.building === 'home' ? 'Explora la casa y saluda a mis mascotas.' : 'Camina hasta una máquina para descubrir el proyecto.') : region.description}</p>
        <button ref={quickRef} className="quick-button" type="button" data-highlight={highlightQuick} disabled={busy} onClick={openQuick}><Icon name="book" size={23}/><span>Modo rápido</span><Icon name="arrow" size={17}/></button>
      </div>
      <nav className="route-tools" aria-label="Paradas del recorrido">
        <span className="route-wheel"><Icon name="mouse" size={17}/> <span className="route-desktop">Scroll</span><span className="route-touch">Desliza</span></span>
        <button className="hud-button route-arrow" type="button" aria-label="Parada anterior" title="Parada anterior" disabled={busy || active === 0} onClick={() => step(-1)}><Icon name="arrow" size={18}/></button>
        <button className="hud-button route-arrow" type="button" aria-label="Siguiente parada" title="Siguiente parada" disabled={busy || active === regions.length - 1} onClick={() => step(1)}><Icon name="arrow" size={18}/></button>
      </nav>
      <FastTravel curtainRef={curtainRef}/>
    </div>
    <p className="sr-only" role="status" aria-live="polite">{notice}</p>
    {panel ? <Dialogue {...contentHeading(panel)} wide={['map', 'project', 'index'].includes(panel.type)} onClose={dismiss}>
      {panel.type === 'welcome' ? <div className="welcome-content">
        <p>Soy Daniel, ingeniero de sistemas y desarrollador full stack. Usa la rueda o desliza para pasar de una región a otra. Haz clic para explorar cada parada.</p>
        <div className="dialog-actions">
          <button className="primary-button" type="button" onClick={dismiss}><Icon name="compass" size={18}/> Explorar</button>
          <button className="secondary-button" type="button" onClick={openQuick}><Icon name="book" size={18}/> Modo rápido</button>
        </div>
      </div> : panel.type === 'controls' ? <dl className="controls-list">
        <dt>Cambiar de parada</dt><dd>Rueda, deslizamiento vertical o <kbd>Re Pág</kbd> y <kbd>Av Pág</kbd></dd>
        <dt>Explorar a pie</dt><dd>Clic, toque, flechas o <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></dd>
        <dt>Interactuar y entrar</dt><dd>Toca un objeto o elige con <kbd>Tab</kbd> y pulsa <kbd>Intro</kbd></dd>
        <dt>Correr o saltar</dt><dd><kbd>Mayús</kbd> para correr y <kbd>Espacio</kbd> para saltar</dd>
        <dt>Abrir el mapa</dt><dd><kbd>M</kbd></dd>
        <dt>Cerrar un diálogo</dt><dd><kbd>Esc</kbd></dd>
      </dl> : panel.type === 'map' ? <RegionalMap active={active} onTravel={travel}/> : panel.type === 'index' ? <QuickMode onVisit={visit}/> : <PortfolioContent panel={panel}/>}
    </Dialogue> : null}
  </main>
}

export default App

