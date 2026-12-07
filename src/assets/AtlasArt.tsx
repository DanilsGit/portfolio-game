import { destinations } from '../world/regions'
import { atlasRoute, ATLAS_HEIGHT, ATLAS_WIDTH } from '../world/atlas'

const groves = [[22,42],[48,31],[80,35],[114,23],[146,35],[179,27],[214,42],[251,34],[286,28],[321,42],[362,25],[400,40],[445,32],[493,40],[35,238],[65,254],[103,246],[140,258],[178,247],[215,260],[260,250],[297,257],[335,245],[370,255],[410,244],[450,258],[492,245],[111,108],[159,72],[239,207],[301,210],[353,127],[416,92],[473,206]]

export function AtlasArt() {
  return <svg className="atlas-art" width={ATLAS_WIDTH} height={ATLAS_HEIGHT} viewBox={`0 0 ${ATLAS_WIDTH} ${ATLAS_HEIGHT}`} aria-hidden="true">
    <rect width={ATLAS_WIDTH} height={ATLAS_HEIGHT} fill="#e7d9af"/>
    <g transform={`translate(${ATLAS_WIDTH} 0) rotate(90)`}>
      <rect x="0" y="0" width="530" height="285" fill="#a5b685"/>
      <path d="M0 95q70-35 132 0t135-6 130 4 133-8v103q-67 29-126 0t-132 4-136-1T0 199Z" fill="#baca96" opacity=".65"/>
      <g fill="none" stroke="#dce5bb" strokeWidth="1" opacity=".35"><path d="M0 65h530M0 130h530M0 195h530M66 0v285M132 0v285M198 0v285M264 0v285M330 0v285M396 0v285M462 0v285"/></g>
      {groves.map(([x,y],i) => <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
        <path d="M-2 8h4v7h-4Z" fill="#876a4f"/>
        <path d={i%2 ? 'M-12 7 0-13 12 7Z' : 'M-12 5q-4-9 4-12 2-10 10-7 9-4 12 5 7 5 2 13-4 7-12 4-8 4-16-3Z'} fill={i%3 ? '#64895e' : '#527c5b'} stroke="#e3e2b3" strokeWidth="1.4" strokeLinejoin="round"/>
      </g>)}
      <polyline points={atlasRoute} fill="none" stroke="#778465" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points={atlasRoute} fill="none" stroke="#f1dcb0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      {destinations.map(({ region }) => <rect key={region.id} x={region.map.x - 7} y={region.map.y - 7} width="14" height="14" rx="3" fill={region.color} stroke="#526a54" strokeWidth="2.4"/>)}
      <path d="M35 35v26M22 48h26m-22-9 18 18m0-18L26 57" stroke="#5b795b" strokeWidth="1.3"/>
      <path d="m35 32 4 15-4 17-4-17Z" fill="#f8edd0"/><path d="m35 32 4 15h-8Z" fill="#b66f5a"/>
      <text x="35" y="23" transform="rotate(-90 35 23)" fontFamily="monospace" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#496b50">N</text>
    </g>
  </svg>
}
