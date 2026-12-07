import type { Point, Region } from '../types/world'
import { REGION_WIDTH, TRANSIT_WIDTH, WORLD_HEIGHT, regions } from '../world/regions'

// A shared ground color at both ends keeps neighboring clearings seamless.
const forestFloor = '#8fa778'
const grass = Array.from({ length: 70 }, (_, i) => ({
  x: 35 + ((i * 271 + 83) % 1360),
  y: 22 + ((i * 179 + 47) % 680),
  size: 0.65 + (i % 4) * 0.18,
  light: i % 5 === 0,
}))

function trailDetails(path: readonly Point[]) {
  return path.slice(1).flatMap((end, segment) => {
    const start = path[segment]
    const dx = end.x - start.x, dy = end.y - start.y
    const length = Math.hypot(dx, dy)
    const count = Math.max(1, Math.floor(length / 42))
    const normal = { x: -dy / length, y: dx / length }
    return Array.from({ length: count }, (_, i) => {
      const t = (i + .5) / count
      const x = start.x + dx * t, y = start.y + dy * t
      const offset = 34 + ((i * 11 + segment * 7) % 17)
      return { x, y, normal, offset, seed: i + segment * 31 }
    })
  })
}

export function SceneArt({ region, index }: { region: Region; index: number }) {
  const height = regions[index].height
  const factor = height / WORLD_HEIGHT
  const shrine = region.theme === 'shrine'
  return <svg className="scene-art" width={REGION_WIDTH} height={height} viewBox={`0 0 ${REGION_WIDTH} ${height}`} aria-hidden="true">
    <defs>
      <linearGradient id="forest-to-shrine" x1="0" y1="0" x2="0" y2="1"><stop stopColor={forestFloor}/><stop offset=".28" stopColor="#65745e"/><stop offset=".65" stopColor="#364943"/><stop offset="1" stopColor="#202b30"/></linearGradient>
      <radialGradient id="forest-magic"><stop stopColor="#b89bdb" stopOpacity=".38"/><stop offset="1" stopColor="#665875" stopOpacity="0"/></radialGradient>
      <linearGradient id="shrine-mist" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#c9bbdf" stopOpacity="0"/><stop offset=".5" stopColor="#c9bbdf" stopOpacity=".15"/><stop offset="1" stopColor="#c9bbdf" stopOpacity="0"/></linearGradient>
    </defs>
    <rect width={REGION_WIDTH} height={height} fill={shrine ? 'url(#forest-to-shrine)' : forestFloor}/>
    {!shrine ? <g fill="#a7b88b" opacity=".37">
      <path d={`M0 ${height * .21} Q280 ${height * .13} 520 ${height * .24}T1020 ${height * .21}T1440 ${height * .19}v${height * .16}Q1180 ${height * .31} 970 ${height * .36}T470 ${height * .34}T0 ${height * .39}Z`}/>
      <path d={`M0 ${height * .72} Q250 ${height * .62} 430 ${height * .72}T930 ${height * .71}T1440 ${height * .7}v${height * .12}Q1120 ${height * .76} 900 ${height * .83}T400 ${height * .8}T0 ${height * .84}Z`}/>
    </g> : <g><ellipse cx="720" cy={height * .68} rx="720" ry="400" fill="url(#forest-magic)"/><path d={`M0 ${height*.38} Q240 ${height*.31} 440 ${height*.39}T850 ${height*.39}T1440 ${height*.38}v100Q1120 ${height*.42} 850 ${height*.46}T400 ${height*.45}T0 ${height*.46}Z`} fill="url(#shrine-mist)"/><path d={`M0 ${height*.65} Q260 ${height*.59} 500 ${height*.66}T1000 ${height*.65}T1440 ${height*.62}v95H0Z`} fill="url(#shrine-mist)"/></g>}
    <g opacity={shrine ? '.25' : '.46'}>{grass.map((tuft, i) => <g key={i} transform={`translate(${tuft.x} ${tuft.y * factor}) scale(${tuft.size})`} fill="none" stroke={tuft.light ? '#d6c995' : '#607f5a'} strokeWidth="2" strokeLinecap="round"><path d="M-8 3q2-7 5-8m3 9q-1-8 2-12m2 12q1-6 6-9"/>{i % 4 === 0 ? <circle cx="10" cy="-4" r="2" fill="#dfc67c" stroke="none"/> : null}</g>)}</g>
    {regions[index].transit.map((path, i) => {
      const route = path.map(({ x, y }) => `${x},${y}`).join(' ')
      const details = trailDetails(path)
      return <g key={i}>
        <polyline points={route} fill="none" stroke={shrine ? "#756f60" : "#aa906d"} strokeWidth={TRANSIT_WIDTH * .92} strokeLinecap="round" strokeLinejoin="round"/>
        {details.map(({ x, y, normal, offset, seed }) => <g key={seed}>
          <ellipse cx={x + normal.x * (seed % 2 ? 14 : -17)} cy={y + normal.y * (seed % 2 ? 14 : -17)} rx={5 + seed % 5} ry={3 + seed % 3} fill={seed % 2 ? '#c5aa80' : '#907958'} opacity=".5"/>
          {[-1, 1].map(side => <g key={side} transform={'translate(' + (x + normal.x * offset * side) + ' ' + (y + normal.y * offset * side) + ')'}>
            <circle r={5 + seed % 4} fill={seed % 2 ? '#91a976' : '#9aad78'} opacity=".9"/>
            <path d="M-5 3q1-5 3-7M0 3q0-6 2-9m1 9q1-4 4-6" fill="none" stroke="#648257" strokeWidth="1.7" strokeLinecap="round"/>
          </g>)}
        </g>)}
      </g>
    })}
    {shrine ? <g transform={`translate(0 ${425 * (factor - 1)})`} fill="none" stroke="#dac4e9" opacity=".46"><circle cx="720" cy="425" r="270" strokeWidth="4" strokeDasharray="5 18"/><circle cx="720" cy="425" r="205" strokeWidth="3"/><circle cx="720" cy="425" r="155" strokeWidth="2" strokeDasharray="15 12"/><path d="M465 425h510M720 175v500m-180-430 360 360m0-360L540 605" strokeWidth="2"/></g> : null}
    {shrine ? <g fill="#e8d6f1" opacity=".75">{[[100,190],[250,300],[420,155],[1120,200],[1220,390],[270,520],[1350,620]].map(([x,y]) => <path key={x} transform={`translate(${x} ${y * factor})`} d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>)}</g> : null}
  </svg>
}
