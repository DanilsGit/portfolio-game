import { destinations } from '../world/regions'
import { atlasRoute, ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'

const mainland = 'M59 193 68 170 102 154 116 133 146 122 159 93 195 79 217 55 254 56 273 37 311 37 338 53 368 56 385 75 407 85 412 111 439 132 447 155 470 178 466 210 449 225 422 236 390 231 371 207 336 205 311 182 275 188 247 165 213 174 192 156 171 169 144 178 128 202 91 216 64 210Z'
const island = 'M72 223 88 209 121 206 143 218 145 242 128 252 103 256 79 246Z'

const woods = [[106, 173], [127, 157], [158, 153], [195, 100], [244, 70], [290, 50], [348, 70], [372, 104], [402, 131], [437, 169], [429, 192], [341, 178], [304, 161], [265, 143], [221, 150], [108, 241]]
const hills = [[225, 77], [315, 61], [346, 85], [418, 151], [386, 206], [248, 129], [294, 134]]

export function AtlasArt() {
  return <svg className="atlas-art" width={ATLAS_WIDTH} height={ATLAS_HEIGHT} viewBox={`0 0 ${ATLAS_WIDTH} ${ATLAS_HEIGHT}`} aria-hidden="true">
    <rect width={ATLAS_WIDTH} height={ATLAS_HEIGHT} fill="#8cbbc1"/>
    <g transform={`translate(${ATLAS_WIDTH} 0) rotate(90)`}>
    <path d="M0 32h530M0 65h530M0 98h530M0 131h530M0 164h530M0 197h530M0 230h530M0 263h530M16 0v285M49 0v285M82 0v285M115 0v285M148 0v285M181 0v285M214 0v285M247 0v285M280 0v285M313 0v285M346 0v285M379 0v285M412 0v285M445 0v285M478 0v285M511 0v285" stroke="#e6e4cb" opacity=".29"/>
    <path d="M0 189 20 169l31-4 8-23 28-14 7-27 48-13 13-19 40-15 12-26 39 1 20-16 53 1 27 15 39 4 24 25 27 11 4 34 24 20 12 29 21 25-2 43-29 27-43 13-44-8-20-23-34 3-29-24-40 9-28-24-34 8-25-14-15 14-23 7 7 34-13 21-36 11-35-8-32-17-4-27-22-4L0 212Z" fill="none" stroke="#deeadb" opacity=".63"/>
    <path d={mainland} fill="#6e9d92" stroke="#76a99c" strokeWidth="14" strokeLinejoin="round"/>
    <path d={mainland} fill="#b8c287" stroke="#eee2ac" strokeWidth="5.5" strokeLinejoin="round"/>
    <path d="m61 192 20-25 29-4 23-23 29-2 12-29 29-17 19-30 39 8 23-23 30 8 27 18 35 0 16 17-6 30 33 23 13 30 22 22-14 18-20 7-30-19-10-26-42 4-20-22-33 10-25-13-39 9-25-18-25 17-24 1-19 14-16 16-22-1-18 14Z" fill="#a5b77d"/>
    <path d="m164 115 13-18 28-10 14-26 41-1 18-18 34 5 31 16 30 1 18 26-25 9-28-11-33-6-32 13-33 5-20 18-28-5Z" fill="#cbb986"/>
    <path d="m172 114 30-10 21-26 36 2 21-19 36 3 25 13 24 2 13 13m-207 45 24-13 26 8 31-17 37-4 25-9 37 17 28 6 28 24 10 23 13 16" fill="none" stroke="#789e72" strokeWidth="2" opacity=".55"/>
    <path d="m261 139 11-21 18-5 13 13-9 25-19 7Z" fill="#7dadb1" stroke="#d5d5a1" strokeWidth="3"/>
    <path d={island} fill="#a9ba7d" stroke="#eee2ac" strokeWidth="4" strokeLinejoin="round"/>
    <path d="m79 228 14-13 31-1 12 9-12 13-35 4Z" fill="#c9c783"/>
    <path d="m472 86 10-10 16 3 6 13-13 10-13-5ZM21 125l8-17 18-1 7 8-11 14-17 3Zm181 116 10-6 13 4 1 8-11 9-15-5Z" fill="#a6b382" stroke="#e2ddad" strokeWidth="3"/>
    {woods.map(([x, y], index) => <g key={x} transform={`translate(${x} ${y})`} fill={index % 3 === 0 ? '#7d9866' : '#648f72'} opacity=".9"><path d="m-8 4 5-10 4 10Zm8-1 5-12 6 12Z"/><path d="m-4 3 1 4m8-5 1 4" stroke="#6f8d68" strokeWidth="1.3"/></g>)}
    {hills.map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="m-10 4 8-13 8 11 4-6 8 9Z" fill="#8e9a7f" stroke="#e5d7ae" strokeWidth="1.4" strokeLinejoin="round"/>)}
    <polyline points={atlasRoute} fill="none" stroke="#617b68" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points={atlasRoute} fill="none" stroke="#f5e4b2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    {destinations.map(({ region }) => <rect key={region.id} x={region.map.x - 7} y={region.map.y - 7} width="14" height="14" rx="3" fill={region.color} stroke="#4e655d" strokeWidth="2.4"/>)}
    <path d="M45 38v30M30 53h30m-26-10 22 22m0-22L34 65" stroke="#517f83" strokeWidth="1.3" opacity=".79"/>
    <path d="m45 36 4 16-4 17-4-17Z" fill="#f7edd1"/><path d="m45 36 4 16h-8Z" fill="#d37765"/>
    <text x="45" y="26" transform="rotate(-90 45 26)" fontFamily="monospace" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#3b6b72">N</text>
    <path d="M24 84h17m11 10h25m394 23h23m-9 14h19M26 241h26m138-27h23m236 54h43m-24-9h19" stroke="#e3ebd5" strokeWidth="1.5" opacity=".85" strokeLinecap="round"/>
    </g>
  </svg>
}
