import type { Region } from '../types/world'
import { REGION_WIDTH, TRANSIT_WIDTH, WORLD_HEIGHT, regions } from '../world/regions'

// A shared ground color at both ends keeps neighboring clearings seamless.
const forestFloor = '#8fa778'
const grass = Array.from({ length: 70 }, (_, i) => ({
  x: 35 + ((i * 271 + 83) % 1360),
  y: 22 + ((i * 179 + 47) % 680),
  size: 0.65 + (i % 4) * 0.18,
  light: i % 5 === 0,
}))

export function SceneArt({ region, index }: { region: Region; index: number }) {
  const height = regions[index].height
  const factor = height / WORLD_HEIGHT
  const shrine = region.theme === 'shrine'
  return <svg className="scene-art" width={REGION_WIDTH} height={height} viewBox={`0 0 ${REGION_WIDTH} ${height}`} aria-hidden="true">
    <defs>
      <linearGradient id="forest-to-shrine" x1="0" y1="0" x2="0" y2="1"><stop stopColor={forestFloor}/><stop offset=".42" stopColor="#59685c"/><stop offset="1" stopColor="#343c3e"/></linearGradient>
      <radialGradient id="forest-magic"><stop stopColor="#af92cf" stopOpacity=".42"/><stop offset="1" stopColor="#665875" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width={REGION_WIDTH} height={height} fill={shrine ? 'url(#forest-to-shrine)' : forestFloor}/>
    {!shrine ? <g fill="#a7b88b" opacity=".37">
      <path d={`M0 ${height * .21} Q280 ${height * .13} 520 ${height * .24}T1020 ${height * .21}T1440 ${height * .19}v${height * .16}Q1180 ${height * .31} 970 ${height * .36}T470 ${height * .34}T0 ${height * .39}Z`}/>
      <path d={`M0 ${height * .72} Q250 ${height * .62} 430 ${height * .72}T930 ${height * .71}T1440 ${height * .7}v${height * .12}Q1120 ${height * .76} 900 ${height * .83}T400 ${height * .8}T0 ${height * .84}Z`}/>
    </g> : <ellipse cx="720" cy="440" rx="720" ry="400" fill="url(#forest-magic)"/>}
    <g opacity={shrine ? '.25' : '.46'}>{grass.map((tuft, i) => <g key={i} transform={`translate(${tuft.x} ${tuft.y * factor}) scale(${tuft.size})`} fill="none" stroke={tuft.light ? '#d6c995' : '#607f5a'} strokeWidth="2" strokeLinecap="round"><path d="M-8 3q2-7 5-8m3 9q-1-8 2-12m2 12q1-6 6-9"/>{i % 4 === 0 ? <circle cx="10" cy="-4" r="2" fill="#dfc67c" stroke="none"/> : null}</g>)}</g>
    {regions[index].transit.map((path, i) => {
      const route = path.map(({ x, y }) => `${x},${y}`).join(' ')
      return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points={route} stroke="#788965" strokeWidth={TRANSIT_WIDTH + 18}/>
        <polyline points={route} stroke="#c5ad83" strokeWidth={TRANSIT_WIDTH}/>
        <polyline points={route} stroke="#e3cda1" strokeWidth={TRANSIT_WIDTH - 18} opacity=".54"/>
        <polyline points={route} stroke="#a28d6c" strokeWidth="3" strokeDasharray="5 13"/>
      </g>
    })}
    {shrine ? <g fill="none" stroke="#dac4e9" opacity=".46"><circle cx="720" cy="425" r="270" strokeWidth="4" strokeDasharray="5 18"/><circle cx="720" cy="425" r="205" strokeWidth="3"/><circle cx="720" cy="425" r="155" strokeWidth="2" strokeDasharray="15 12"/><path d="M465 425h510M720 175v500m-180-430 360 360m0-360L540 605" strokeWidth="2"/></g> : null}
    {shrine ? <g fill="#e8d6f1" opacity=".75">{[[100,190],[250,300],[420,155],[1120,200],[1220,390],[270,520],[1350,620]].map(([x,y]) => <path key={x} transform={`translate(${x} ${y})`} d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>)}</g> : null}
  </svg>
}
