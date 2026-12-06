import type { Region } from '../types/world'
import { HomeArt } from './RoomArt'
import { regions, REGION_WIDTH, WORLD_HEIGHT } from '../world/regions'

const palettes = {
  island: { sky: '#a1d5df', far: '#83bdc2', middle: '#6bacae', near: '#509a9e', ground: '#a5b86b', edge: '#b38961', road: '#f0d497', dash: '#bdaa76' },
  village: { sky: '#e6b8b7', far: '#bd939f', middle: '#a58196', near: '#997786', ground: '#ad9b77', edge: '#8f6e69', road: '#edc99f', dash: '#bf9b85' },
  trail: { sky: '#efd3a4', far: '#d6aa82', middle: '#c39772', near: '#ac8368', ground: '#b5a073', edge: '#8d7054', road: '#edc995', dash: '#bb9772' },
  arcade: { sky: '#50446b', far: '#5b4d78', middle: '#6e557e', near: '#755780', ground: '#5d5375', edge: '#443b5d', road: '#807098', dash: '#b795b5' },
  shrine: { sky: '#8d82b4', far: '#746994', middle: '#675783', near: '#5d4f79', ground: '#8e7da7', edge: '#635574', road: '#a999bd', dash: '#d8bfe1' },
}

const cloud = 'M0 45Q-1 32 14 28q8-15 25-14C46-9 81-7 90 12q20-7 31 11 22-3 26 14l1 10-148 2Z'

function Cloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d={cloud} fill="#74aab7" opacity=".26" transform="translate(4 8)"/>
    <path d={cloud} fill="#e4ebe0"/>
    <path d="M0 43q2-13 14-15 10-15 25-14C46-9 80-7 90 12q20-7 31 11 22-3 26 14l-89 3Z" fill="#ffffe9"/>
    <path d="m33 44 31-17 24 9 33-13 26 14-1 11Z" fill="#d9e6de" opacity=".8"/>
  </g>
}

const waves = [
  [20, 280, 84], [170, 306, 114], [327, 285, 55], [510, 324, 59], [608, 265, 72], [703, 303, 111], [835, 279, 65], [950, 339, 89], [1050, 301, 69], [1229, 276, 110], [1282, 344, 90], [5, 364, 141], [118, 405, 54], [10, 447, 83], [1100, 405, 67], [1265, 425, 89], [1305, 565, 124], [1199, 611, 63], [1220, 665, 105], [1374, 688, 65], [1142, 704, 62], [9, 664, 56], [919, 331, 24], [403, 319, 58], [688, 346, 45], [951, 377, 72],
] as const

function CoastBackground() {
  return <>
    <g className="distant-art">
      <circle cx="967" cy="112" r="55" fill="#fcdf9e" opacity=".88"/>
      <circle cx="967" cy="112" r="65" fill="none" stroke="#fff0ba" opacity=".43" strokeWidth="2"/>
      <Cloud x={36} y={75} scale={1.75}/><Cloud x={332} y={111} scale={0.91}/><Cloud x={607} y={47} scale={1.61}/><Cloud x={1057} y={129} scale={0.88}/><Cloud x={1255} y={62} scale={1.4}/>
    </g>
    <path d="M0 234q133-15 267 3t285-5 315-1 295 1 278-2v490H0Z" fill="#70bfc6"/>
    <path d="M0 280q112-22 298-2t256-3 268 5 327-3 291-3v446H0Z" fill="#64b6bf"/>
    <path d="M0 378q149-12 265 1t265-3 338 6 293-9 279 10v337H0Z" fill="#73bec1"/>
    <path d="M0 232c82 9 189 8 266 2M671 234q155 11 329-1m164 0q145 8 276-3" fill="none" stroke="#e6ead5" strokeWidth="3" opacity=".65"/>
    <g>
      <path d="m63 241 41-16 15-29 46-24 66 8 36 20 26 31 49 10-66 16H120Z" fill="#5d9d9d"/>
      <path d="m63 241 41-16 15-29 46-24 66 8 36 20 18 20-61 10-29-13-45 13Z" fill="#8caa83"/>
      <path d="m117 199 48-27 66 8 36 20-50-4-23 12-41-7-32 14Z" fill="#afbf8e"/>
      <path d="m195 182 6-54 16-2 5 58Z" fill="#f5d9a4"/>
      <path d="m198 144 20-5 1 11-22 5Zm-2 23 24-5 1 10-26 5Z" fill="#d48775"/>
      <path d="m199 128 2-10 14-2 3 11-7 5Z" fill="#626876"/><path d="m195 119 11-12 14 10-12 3Z" fill="#bf705f"/><path d="m203 120 10-2 1 7-11 2Z" fill="#fbe2a5"/>
      <path d="m1070 244 37-20 29-45 61-11 44 21 25 34 42 14-50 15-112 3Z" fill="#609b9e"/>
      <path d="m1070 244 37-20 29-45 61-11 44 21 25 34-50-12-36 8-44 7Z" fill="#88a784"/>
      <path d="m1136 179 61-11 44 21-51 13-35-3-34 17Z" fill="#a6b483"/>
      <path d="m548 250 20-16 40-4 35 10 10 11-56 6Z" fill="#7caea2"/>
    </g>
    <g className="sea-waves" fill="none" stroke="#d3e9da" strokeLinecap="round" strokeWidth="2.4" opacity=".7">{waves.map(([x, y, width]) => <path key={x} d={`M${x} ${y}q${width / 2} 6 ${width} 0m${-width * 0.66} 8q${width / 5} 2 ${width / 3} -1`}/>)}</g>
    <g transform="translate(1106 291)"><path d="M-9 42q35 5 73-1m-54 10q20 3 38-1" stroke="#d7eade" strokeWidth="2.3" fill="none"/><path d="m0 35 64-1-10 12-40 2Z" fill="#9b6259"/><path d="m31-21 1 54H4Z" fill="#ffedc5"/><path d="m37-11 24 42-24 2Z" fill="#efb37f"/><path d="M32-21v58" stroke="#925e52" strokeWidth="2"/><path d="m32-23 23 6-23 7Z" fill="#e68168"/></g>
    <path d="m400 172 9-5 9 5m-4-19 7-4 7 4m349 33 9-6 11 5" fill="none" stroke="#5e8b8f" strokeWidth="2" strokeLinecap="round"/>
  </>
}

function CoastGround() {
  return <>
    <path d="m8 565 110-104 161-73 135-45 175 7 171 35 158-14 126 48 112 73 14 75-61 102-41 51H0Z" fill="#4b9ea6"/>
    <path d="m12 552 121-100 148-70 135-43 174 10 166 32 152-14 132 45 109 72 15 66-60 110-49 60H0Z" fill="none" stroke="#dbefdb" strokeWidth="5" opacity=".9"/>
    <path d="m28 546 105-94 151-63 132-40 176 10 165 31 153-12 123 42 106 70 13 63-54 108-43 59H0Z" fill="#ebcb8d"/>
    <path d="m48 538 90-76 146-61 124-48 191 11 153 29 153-13 131 47 102 68-14 76-60 88-64 61H55l-32-95Z" fill="#a4b76c"/>
    <path d="m48 538 90-76 146-61 124-48 191 11 153 29 153-13 131 47 102 68-28 5-112-59-99-30-147 9-150-25-184-13-128 45-145 52-62 49Z" fill="#c1c681"/>
    <path d="m39 606 68-51 98-42 75 13-68 58-77 12-55 71-42-12Z" fill="#96aa62"/><path d="m123 660 129-22 106-65 114 34 158 41 108-42 154-21 102 57-26 78H91Z" fill="#95ab60"/>
    <path d="m824 433 77-22 99 30 40 48-104-56-80 22-75 3Z" fill="#8fa961"/><path d="m192 537 92-81 119-50 57 18-94 13-71 42-35 38Z" fill="#97ae65"/>
    <path d="M83 693 152 656l57 18 142-51 67 16 81 55-89 26H93Zm576 27 66-54 98-9 67-35 109 35-63 63Z" fill="#afbb71" opacity=".78"/>
    <path d="m447 373 53 7 67 3m-262 31 52-19m643 43 32 16m14 184-23 33-36 32" fill="none" stroke="#e0d39a" strokeWidth="3" strokeLinecap="round" opacity=".73"/>
  </>
}

function Hills({ palette, village, shrine }: { palette: typeof palettes.island; village: boolean; shrine: boolean }) {
  return <>
    <circle className="distant-art" cx={shrine ? 720 : 1050} cy="120" r={shrine ? 72 : 53} fill={shrine ? '#e3d7eb' : '#ffdfaa'} opacity=".78"/>
    <path d="m0 243 160-104 107 27 156 85 181-79 109-21 130 72 130-97 117-23 155 55 195 109v453H0Z" fill={palette.far}/>
    <path d="m0 280 136-44 141 11 138 41 134-67 146 30 97-18 141 52 118-75 134 24 114-23 141 53v456H0Z" fill={palette.middle}/>
    <path d="m0 364 209-97 141 40 153 10 138-39 175 54 205-51 197 23 222 55v361H0Z" fill={palette.near}/>
    {village ? <g fill="#e69fa8" opacity=".66">{[120, 262, 451, 564, 903, 1028, 1220, 1352].map((x, i) => <path key={x} transform={`translate(${x} ${252 + i % 3 * 19})`} d="M-30 28q-13-17 8-28-2-19 18-16 21-13 29 10 21-4 24 21-1 18-23 16-19 15-34 0Z"/>)}</g> : null}
    {shrine ? <g fill="#fff0d3" opacity=".75">{[[272, 117], [350, 75], [560, 167], [868, 110], [943, 64], [1070, 167], [1260, 123], [1330, 175]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="M0-6 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z"/>)}</g> : null}
  </>
}

function ArcadeRoom() {
  return <>
    <path d="M0 13h1440v383H0Z" fill="#645474"/><path d="M0 37h1440v301H0Z" fill="#4b4263"/>
    <path d="M0 54h1440M0 313h1440" stroke="#8d7292" strokeWidth="7"/>
    <path d="M93 64v258m156-258v258m156-258v258m156-258v258m156-258v258m156-258v258m156-258v258m156-258v258m156-258v258" stroke="#594b70" strokeWidth="13"/>
    <path d="M0 345h1440v375H0Z" fill="#665774"/>
    <path d="M0 430h1440M0 489h1440M0 564h1440M0 656h1440M716 350 624 720M821 350l126 370M590 350 311 720m629-370 320 370M429 350 0 701m1094-351 346 227" stroke="#9e7e9a" opacity=".53" strokeWidth="3"/>
    <path d="M213 147v99m1014-99v99" stroke="#f18da1" strokeWidth="6" strokeLinecap="round"/>
    <path d="M237 138v118m966-118v118" stroke="#a9b9ff" strokeWidth="3" strokeLinecap="round"/>
    <path d="m463 112 492 5 36 37-34 67-480 5-29-36Z" fill="#352e4d" stroke="#a87da4" strokeWidth="4"/>
    <path d="m473 124 475 6 28 27-27 49-466 5-24-26Z" fill="none" stroke="#f1a691" strokeWidth="3"/>
    <text x="720" y="184" textAnchor="middle" fill="#ffe3bb" fontFamily="monospace" fontWeight="bold" fontSize="43" letterSpacing="12">SALA ARCADE</text>
    <path d="m390 141 5 13 13 5-13 4-5 14-4-14-14-4 14-5Zm662 34 5 13 13 5-13 4-5 14-4-14-14-4 14-5Z" fill="#ffb89a"/>
  </>
}

function RenderBridge({ side, wooden }: { side: 'left' | 'right'; wooden: boolean }) {
  const start = side === 'left' ? 0 : 1124
  const end = side === 'left' ? 183 : 1440
  const planks = Array.from({ length: Math.floor((end - start) / 19) }, (_, i) => start + 12 + i * 19)
  return <g>
    <path d={`M${start} 480H${end}v68H${start}Z`} fill={wooden ? '#875d4d' : '#847466'}/>
    <path d={`M${start} 480H${end}v58H${start}Z`} fill={wooden ? '#d6a174' : '#c6a489'}/>
    {planks.map((x, i) => <path key={x} d={`M${x} 481v55`} stroke={i % 3 ? '#ab815f' : '#f2cd9c'} strokeWidth="2" opacity=".78"/>)}
    <path d={`M${start} 481H${end}M${start} 537H${end}`} stroke="#e6bd86" strokeWidth="3"/>
    {wooden ? planks.filter((_, i) => i % 4 === 1).map(x => <path key={x} d={`M${x - 3} 482v-17h8v18m-8 55v10h8v-13`} fill="#8b644d" stroke="#c99264" strokeWidth="2"/>) : null}
  </g>
}

function RegionSeam({ index }: { index: number }) {
  const previous = regions[index - 1].theme
  const palette = palettes[previous]
  const colors = previous === 'island' ? ['#a1d5df', '#70bfc6', '#73bec1'] : [palette.sky, palette.middle, palette.near]
  const fill = `seam-colors-${index}`
  const fade = `seam-fade-${index}`
  const mask = `seam-mask-${index}`
  return <>
    <defs>
      <linearGradient id={fill} x2="0" y2="1">
        <stop stopColor={colors[0]}/><stop offset=".32" stopColor={colors[0]}/>
        <stop offset=".36" stopColor={colors[1]}/><stop offset=".52" stopColor={colors[1]}/>
        <stop offset=".55" stopColor={colors[2]}/><stop offset="1" stopColor={colors[2]}/>
      </linearGradient>
      <linearGradient id={fade}><stop stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      <mask id={mask}><rect width="154" height={WORLD_HEIGHT} fill={`url(#${fade})`}/></mask>
    </defs>
    <rect width="154" height={WORLD_HEIGHT} fill={`url(#${fill})`} mask={`url(#${mask})`}/>
  </>
}

export function SceneArt({ region, index, last }: { region: Region; index: number; last: boolean }) {
  if (region.id === 'home') return <HomeArt/>
  const palette = palettes[region.theme]
  const polygon = region.walkable[0].map(({ x, y }) => `${x},${y}`).join(' ')
  const route = region.path.map(({ x, y }) => `${x},${y}`).join(' ')
  const island = region.theme === 'island'
  const arcade = region.theme === 'arcade'
  return <svg className="scene-art" width={REGION_WIDTH} height={WORLD_HEIGHT} viewBox={`0 0 ${REGION_WIDTH} ${WORLD_HEIGHT}`} aria-hidden="true">
    <rect width={REGION_WIDTH} height={WORLD_HEIGHT} fill={palette.sky}/>
    {island ? <CoastBackground/> : arcade ? <ArcadeRoom/> : <Hills palette={palette} village={region.theme === 'village'} shrine={region.theme === 'shrine'}/>}
    {island ? <CoastGround/> : arcade ? null : <g>
      <polygon points={polygon} fill={palette.edge} transform="translate(0 15)"/>
      <polygon points={polygon} fill={palette.ground} stroke={palette.edge} strokeWidth="3"/>
      <path d="m201 490 211-127 102 33-135 15-160 93Zm697-104 216 0 138 109-150-66-121-16Z" fill="#efdab3" opacity=".17"/>
      <path d="m220 630 145-39 184 56 126-13 78 86H249Zm678-16 140-35 192 39-77 102H853Z" fill="#3a3450" opacity=".12"/>
    </g>}
    {index > 0 && !region.roomOf ? <RegionSeam index={index}/> : null}
    <polyline points={route} fill="none" stroke={palette.edge} strokeWidth={arcade ? 68 : 78} opacity=".44" strokeLinejoin="round" strokeLinecap="round"/>
    <polyline points={route} fill="none" stroke={palette.road} strokeWidth={arcade ? 61 : 68} strokeLinejoin="round" strokeLinecap="round"/>
    <polyline points={route} fill="none" stroke={palette.dash} strokeWidth="2.6" strokeLinejoin="round" strokeDasharray="5 11" opacity=".64"/>
    {index > 0 && !region.roomOf ? <RenderBridge side="left" wooden={index === 1}/> : null}
    {!last && island ? <RenderBridge side="right" wooden/> : null}
    {!island && !last ? <path d="M1408 480h32v62h-32" fill="none" stroke={palette.road} strokeWidth="2"/> : null}
  </svg>
}
