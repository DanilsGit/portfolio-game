import type { Point, Region } from '../types/world'
import { REGION_WIDTH, TRANSIT_WIDTH, WORLD_HEIGHT, regions } from '../world/regions'
import { useLanguage } from '../data/language'

const islandColors = {
  island: { land: '#a8bd77', rim: '#e9cf99', shadow: '#718f75' },
  village: { land: '#b7bf87', rim: '#ebd4a6', shadow: '#899d7c' },
  trail: { land: '#b6bd83', rim: '#e9d2a2', shadow: '#81977c' },
  arcade: { land: '#b5bb84', rim: '#e6cfa1', shadow: '#82967a' },
  shrine: { land: '#817b94', rim: '#b4a0a4', shadow: '#646c82' },
}

function roundedCoast(points: readonly Point[]) {
  const mid = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
  const start = mid(points[points.length - 1], points[0])
  return `M ${start.x} ${start.y} ` + points.map((point, i) => {
    const next = mid(point, points[(i + 1) % points.length])
    return `Q ${point.x} ${point.y} ${next.x} ${next.y}`
  }).join(' ') + ' Z'
}

export function SceneArt({ region, index }: { region: Region; index: number }) {
  const { language } = useLanguage()
  const palette = islandColors[region.theme]
  const coast = roundedCoast(region.walkable[0])
  const height = regions[index].height
  const factor = height / WORLD_HEIGHT
  const ritual = region.theme === 'shrine'
  const village = region.id === 'village'
  return <svg className="scene-art" width={REGION_WIDTH} height={height} viewBox={`0 0 ${REGION_WIDTH} ${height}`} aria-hidden="true">
    <defs>
      <linearGradient id="ritual-arrival" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#85c5ca"/><stop offset=".32" stopColor="#514d6e"/><stop offset="1" stopColor="#282339"/></linearGradient>
      <radialGradient id="ritual-glow"><stop stopColor="#bd98e1" stopOpacity=".55"/><stop offset="1" stopColor="#6b4d87" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="1440" height={height} fill={ritual ? 'url(#ritual-arrival)' : '#85c5ca'}/>
    {!ritual ? <g fill="none" stroke="#cbe6d8" strokeWidth="3" strokeLinecap="round" opacity=".55">
      {[70, 270, 470, 670].map(baseY => baseY * factor).map((y, i) => <g key={y}><path d={`M45 ${y}q30 6 65 0m-20 13q22 4 43 0`}/><path d={`M${1240 + (i % 2) * 50} ${y + 40}q35 6 72 0m-20 14q17 3 34 0`}/></g>)}
    </g> : <ellipse cx="720" cy="440" rx="720" ry="400" fill="url(#ritual-glow)"/>}
    {!ritual ? <g><path d={coast} fill={palette.shadow} transform="translate(0 18)"/><path d={coast} fill={palette.land} stroke={palette.rim} strokeWidth="23" strokeLinejoin="round"/><path d={coast} fill="none" stroke="#f4e5bd" strokeWidth="4" opacity=".8"/></g> : null}
    {ritual ? <g fill="none" stroke="#d5b8ee" opacity=".52"><circle cx="720" cy="425" r="270" strokeWidth="4" strokeDasharray="5 18"/><circle cx="720" cy="425" r="205" strokeWidth="3"/><circle cx="720" cy="425" r="155" strokeWidth="2" strokeDasharray="15 12"/><path d="M465 425h510M720 175v500m-180-430 360 360m0-360L540 605" strokeWidth="2"/></g> : <g fill="#e8d8a5" opacity=".25"><ellipse cx="360" cy="350" rx="110" ry="25"/><ellipse cx="1090" cy="480" rx="95" ry="22"/></g>}
    {regions[index].transit.map((path, i) => {
      const route = path.map(({ x, y }) => `${x},${y}`).join(' ')
      return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points={route} stroke={ritual ? '#5f526f' : '#a28268'} strokeWidth={TRANSIT_WIDTH + 12}/>
        <polyline points={route} stroke={ritual ? '#9985a6' : '#e5c99a'} strokeWidth={TRANSIT_WIDTH}/>
        <polyline points={route} stroke={ritual ? '#d9bfdf' : '#b89972'} strokeWidth="3" strokeDasharray="5 13"/>
      </g>
    })}
    {village ? <g fill="#5d5948" fontFamily="system-ui" fontWeight="800" fontSize="22" textAnchor="middle" letterSpacing="2"><text x="475" y="100">{language === 'en' ? 'TECH GARDEN' : 'JARDÍN DE TECNOLOGÍA'}</text><text x="1030" y="100">{language === 'en' ? 'LEARNING HOUSES' : 'CASAS DE APRENDIZAJE'}</text></g> : null}
    {ritual ? <g fill="#e8d6f1" opacity=".75">{[[100,190],[250,300],[420,155],[1120,200],[1220,390],[270,520],[1350,620]].map(([x,y]) => <path key={x} transform={`translate(${x} ${y})`} d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>)}</g> : null}
  </svg>
}
