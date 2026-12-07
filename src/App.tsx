import { useEffect, useRef, useState } from 'react'
import { ForestAtmosphere, type ForestTheme } from './components/ForestAtmosphere'
import { Dialogue } from './components/Dialogue'
import { Icon } from './components/Icon'
import { WorldMap } from './components/Map'
import { PortfolioContent } from './components/PortfolioContent'
import { QuickMode } from './components/QuickMode'
import { World } from './components/World'
import { TouchControls } from './components/TouchControls'
import { contentHeading } from './data/presentation'
import { profile } from './data/portfolio'
import { LanguageContext, translate, type Language } from './data/language'
import { FastTravel } from './effects/FastTravel'
import { useWorld } from './hooks/useWorld'
import { regions } from './world/regions'

function RegionalMap({ active, onTravel }: { active: number; onTravel: (index: number) => void }) {
  const [selected, setSelected] = useState(active)
  return <WorldMap active={active} selected={selected} onSelect={setSelected} onFly={() => onTravel(selected)}/>
}

function App() {
  const { mobile, shellRef, viewportRef, sceneRef, playerRef, markerRef, curtainRef, notice, onGroundClick, onObjectClick, panel, flying, activating, targetObject, nearby, openPanel, closePanel, step, travel, visit, moveStick, interactNearby, presence, region: active } = useWorld()
  const mapRef = useRef<HTMLButtonElement>(null)
  const [theme, setTheme] = useState<ForestTheme>(() => {
    try { const saved = localStorage.getItem('paper-theme'); return saved === 'day' || saved === 'sunset' || saved === 'night' ? saved : 'cycle' } catch { return 'cycle' }
  })
  useEffect(() => { try { localStorage.setItem('paper-theme', theme) } catch { /* Storage can be unavailable. */ } }, [theme])
  const [highlight, setHighlight] = useState(false)
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('paper-language') === 'es' ? 'es' : 'en' } catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('paper-language', language) } catch { /* Storage can be unavailable. */ }
  }, [language])
  const t = (value: string) => translate(language, value)
  const region = regions[active]
  const busy = flying || Boolean(activating)
  const dismiss = () => {
    closePanel()
    if (panel?.type === 'welcome') {
      setHighlight(true)
      requestAnimationFrame(() => mapRef.current?.focus({ preventScroll: true }))
    }
  }
  const openMap = () => { setHighlight(false); openPanel({ type: 'map' }) }

  return <LanguageContext.Provider value={{ language, setLanguage }}><main className="fullscreen-game" ref={shellRef}>
    <div className="game-viewport" data-mobile-layout={mobile} ref={viewportRef} role="region" tabIndex={-1} aria-label={language === 'en' ? 'Explorable world' : 'Mundo explorable'}>
      <World active={active} presence={presence} busy={busy || Boolean(panel)} activating={activating} targetObject={targetObject} nearbyObject={!panel && !busy && nearby ? `${nearby.index}-${nearby.object.id}` : null} sceneRef={sceneRef} playerRef={playerRef} markerRef={markerRef} onGroundClick={onGroundClick} onObjectClick={onObjectClick}/>
      <ForestAtmosphere theme={theme} viewportRef={viewportRef}/>
      <nav className="game-tools" aria-label={language === 'en' ? 'Game tools' : 'Herramientas del juego'}>
        <a className="hud-button" href={profile.cv} download={profile.cvFilename}><Icon name="download" size={19}/> <span>{t('Descargar CV')}</span></a>
        <button className="hud-button" type="button" disabled={busy} onClick={() => openPanel({ type: 'settings' })}>🌐 {t('Idioma')}</button>
        <button className="hud-button" type="button" disabled={busy} onClick={() => openPanel({ type: 'theme' })}><Icon name="star" size={17}/> {language === 'en' ? 'Theme' : 'Tema'}</button>
        <button ref={mapRef} className="hud-button" type="button" data-highlight={highlight} disabled={busy} onClick={openMap}><Icon name="map" size={19}/> {t('Mapa')}</button>
      </nav>
      <div className="field-tools">
        <p className="field-hint"><Icon name="star" size={16}/>{presence === 'inside' ? (region.building === 'home' ? (language === 'en' ? 'Explore the house and meet my pets.' : 'Explora la casa y saluda a mis mascotas.') : (language === 'en' ? 'Explore the arcade machines.' : 'Explora las máquinas arcade.')) : t(region.description)}</p>
      </div>
      <nav className="route-tools" aria-label={language === 'en' ? 'Journey stops' : 'Paradas del recorrido'}>
        <span className="route-wheel"><Icon name="mouse" size={17}/> <span className="route-desktop">Scroll</span><span className="route-touch">{t('Desliza')}</span></span>
        <button className="hud-button route-arrow" type="button" aria-label={t('Parada anterior')} disabled={busy || (active === 0 && presence === 'inside')} onClick={() => step(-1)}><Icon name="arrow" size={18}/></button>
        <button className="hud-button route-arrow" type="button" aria-label={t('Siguiente parada')} disabled={busy || active === regions.length - 1} onClick={() => step(1)}><Icon name="arrow" size={18}/></button>
      </nav>
      {!panel && !busy ? <TouchControls onMove={moveStick} onInteract={interactNearby} canInteract={Boolean(nearby)}/> : null}
      <FastTravel curtainRef={curtainRef}/>
    </div>
    <p className="sr-only" role="status" aria-live="polite">{t(notice)}</p>
    {panel ? <Dialogue {...contentHeading(panel)} title={t(contentHeading(panel).title)} section={t(contentHeading(panel).section)} wide={['map', 'project', 'experience', 'index'].includes(panel.type)} project={panel.type === 'project' || panel.type === 'experience'} onClose={dismiss}>
      {panel.type === 'welcome' ? <div className="welcome-content">
        <p>{language === 'en' ? 'I’m Daniel, a systems engineer and full-stack developer. Welcome to my world!' : 'Soy Daniel, ingeniero de sistemas y desarrollador full stack. ¡Bienvenido a mi mundo!'}</p>
        <div className="welcome-controls" aria-label={language === 'en' ? 'How to explore' : 'Cómo explorar'}>
          <div className="welcome-control" aria-label={language === 'en' ? 'Scroll or swipe to fly' : 'Desplaza o desliza para volar'}><span className="welcome-control-icon"><Icon name="mouse" size={31}/><span className="welcome-scroll-arrows" aria-hidden="true">↕</span></span><span>{language === 'en' ? 'Fly' : 'Volar'}</span></div>
          <div className="welcome-control" aria-label={language === 'en' ? 'Use W A S D or arrow keys to walk' : 'Usa W A S D o las flechas para caminar'}><span className="welcome-keys" aria-hidden="true"><kbd>W</kbd><span><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span></span><span>{language === 'en' ? 'Walk' : 'Caminar'}</span></div>
          <div className="welcome-control" aria-label={language === 'en' ? 'Press Space near an object to interact' : 'Pulsa Espacio cerca de un objeto para interactuar'}><span className="welcome-control-icon"><kbd className="welcome-space">{language === 'en' ? 'SPACE' : 'ESPACIO'}</kbd></span><span>{language === 'en' ? 'Interact' : 'Interactuar'}</span></div>
        </div>
        <p className="welcome-mobile-hint">{language === 'en' ? 'On mobile, swipe to fly, use the joystick to walk, or tap an object.' : 'En celular, desliza para volar, usa el control para caminar o toca un objeto.'}</p>
        <div className="dialog-actions"><button className="primary-button" onClick={dismiss}><Icon name="compass" size={18}/> {t('Explorar')}</button><button className="secondary-button" onClick={openMap}><Icon name="map" size={18}/> {t('Modo rápido')}</button></div>
      </div> : panel.type === 'settings' ? <div className="dialog-content"><h3>{t('Idioma')}</h3><div className="dialog-actions"><button className="secondary-button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</button><button className="secondary-button" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>Español</button></div></div>
      : panel.type === 'theme' ? <div className="dialog-content"><p>{language === 'en' ? 'Choose a fixed light or let the forest change throughout the day.' : 'Elige una luz fija o deja que el bosque cambie a lo largo del día.'}</p><div className="dialog-actions theme-options">{([['cycle', language === 'en' ? 'Automatic' : 'Automático'], ['day', language === 'en' ? 'Day' : 'Día'], ['sunset', language === 'en' ? 'Sunset' : 'Atardecer'], ['night', language === 'en' ? 'Night' : 'Noche']] as const).map(([value, label]) => <button key={value} className="secondary-button" aria-pressed={theme === value} onClick={() => setTheme(value)}>{label}</button>)}</div></div>
      : panel.type === 'controls' ? <dl className="controls-list">
        <dt>{language === 'en' ? 'Fly on the cloud' : 'Volar en la nube'}</dt><dd>{language === 'en' ? 'Scroll, swipe, Page Up or Page Down' : 'Rueda, desliza, Re Pág o Av Pág'}</dd>
        <dt>{language === 'en' ? 'Walk' : 'Explorar a pie'}</dt><dd>{language === 'en' ? 'Click, tap, arrows or WASD' : 'Clic, toque, flechas o WASD'}</dd>
        <dt>{language === 'en' ? 'Interact' : 'Interactuar'}</dt><dd>{language === 'en' ? 'Click an object or press Space nearby' : 'Haz clic en un objeto o pulsa Espacio al acercarte'}</dd>
        <dt>{language === 'en' ? 'Run' : 'Correr'}</dt><dd>{language === 'en' ? 'Hold Shift while moving' : 'Mantén Mayús mientras te mueves'}</dd>
        <dt>{language === 'en' ? 'Open map' : 'Abrir mapa'}</dt><dd><kbd>M</kbd></dd><dt>{language === 'en' ? 'Close' : 'Cerrar'}</dt><dd><kbd>Esc</kbd></dd>
      </dl> : panel.type === 'map' || panel.type === 'index' ? <><QuickMode onVisit={visit}/><hr className="map-divider"/><RegionalMap active={active} onTravel={travel}/></> : <PortfolioContent panel={panel}/>}
    </Dialogue> : null}
  </main></LanguageContext.Provider>
}

export default App
