import { buildingBounds } from '../world/regions'

const { left, right, top, front, doorLeft, doorRight } = buildingBounds

export function BuildingArt({ kind, layer }: { kind: 'home' | 'arcade'; layer: 'floor' | 'cover' }) {
  const home = kind === 'home'
  const wall = home ? '#ce9c70' : '#a89978'
  const trim = home ? '#a66b53' : '#6c6654'
  const roof = home ? '#c56854' : '#596d56'
  const roofLight = home ? '#e3866b' : '#829174'
  const roofShade = home ? '#9b4c48' : '#465947'
  const floor = home ? '#e2bf88' : '#aa9c7c'

  return <svg className={`building-art building-${layer}`} viewBox="0 0 1440 720" width="1440" height="720" aria-hidden="true">
    {layer === 'floor' ? <><g className="building-interior">
      <path d={`M${left - 16} ${front - 2}H${right + 12}l22 21-998 10-36-19Z`} fill={trim} opacity=".56"/>
      <path d={`M${left} ${top}H${right}V${front}H${left}Z`} fill={floor} stroke={trim} strokeWidth="4"/>
      <path d="M228 300h984m-984 43h984m-984 46h984m-984 48h984m-984 51h984M350 258l-22 287m162-287-18 287m151-287-9 287m146-287 2 287m128-287 15 287m123-287 28 287m112-287 35 287" stroke={trim} strokeWidth="2.5" fill="none" opacity=".47"/>
      <path d={`M${left} ${top - 69}h990v92H${left}z`} fill={wall} stroke={trim} strokeWidth="5"/>
      <path d={`M${left} ${top - 69}l20 25v${front - top + 15}l-20 10Z M${right} ${top - 69}l-20 25v${front - top + 15}l20 10Z`} fill={wall} stroke={trim} strokeWidth="4"/>
      {home ? <g>
        <path d="M286 207h145v59H286Zm362 0h176v59H648Z" fill="#7baca9" stroke="#9d6757" strokeWidth="5"/>
        <path d="M359 208v57m-73-29h145m307-28v57m-90-29h176" stroke="#fff0c6" strokeWidth="5"/>
        <path d="m914 214 232-7v52l-232 9Z" fill="#ab795c"/><path d="m924 225 209-7m-209 37 209-7m-162-25v34m59-37v35m58-37v35" stroke="#dbaf85" strokeWidth="4"/>
        <path d="m304 455 121-15 75 23-32 52-143 8-47-32Z" fill="#d89388" stroke="#f0d09f" strokeWidth="5"/>
        <path d="M283 357q0-30 32-31l111 5q26 0 26 28v47l-19 17-139-4-22-20Z" fill="#ab716a"/>
        <path d="M288 375q0-25 22-24l115 3q24 0 24 19v25l-146 3Z" fill="#df9b88"/>
        <path d="m812 463 213-34 96 23-38 66-215 9Z" fill="#99ad9a" stroke="#edd2a0" strokeWidth="5"/>
        <path d="m902 464 56-20 95 17-13 25-132 8Z" fill="#94684f"/><path d="m887 451 68-24 106 21-24 18-134 12Z" fill="#cd9669"/>
        <path d="M499 204h58v57h-58Z" fill="#996c57"/><path d="M505 211h46v43h-46Z" fill="#e0b18b"/><path d="m511 246 13-19 8 8 6-11 9 23Z" fill="#8da477"/>
      </g> : <g>
        <path d="M515 192h410l26 22-25 43H513l-25-27Z" fill="#443653" stroke="#cea3be" strokeWidth="4"/>
        <text x="720" y="236" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="31" letterSpacing="10" fill="#f8d9a8">SALA ARCADE</text>
        <path d="M235 237q35-16 46 14t32 11m606-45q14 23 38 18t29 26" fill="none" stroke="#638060" strokeWidth="5" strokeLinecap="round"/>
        <path d="m283 235-12-12m22 26 15-9m635-10 11-13m14 22 11-5" fill="none" stroke="#9cb481" strokeWidth="5" strokeLinecap="round"/>
        <path d="M303 216h102m632 0h102" stroke="#e6a39e" strokeWidth="5" strokeLinecap="round"/>
        <path d="m714 479 6-15 6 15 15 6-15 6-6 15-6-15-15-6Z" fill="#b991b8"/>
      </g>}
      <path d={`M${left} ${front}H${doorLeft}m${doorRight-doorLeft} 0H${right}`} fill="none" stroke={trim} strokeWidth="10"/>
    </g>
    <path d="M662 542h116l13 20-142 4Z" fill={home ? '#bd8c68' : '#907493'} stroke={trim} strokeWidth="2"/>
    </> : <>
    <g className="building-facade">
      <path d="M224 437 1216 437v101l-20 9H244l-20-11Z" fill={wall} stroke={trim} strokeWidth="5"/>
      <path d="M318 465h129v48H318Zm677 0h129v48H995Z" fill={home ? '#629595' : '#4e446a'} stroke={home ? '#edce9d' : '#d2a6b8'} strokeWidth="6"/>
      <path d="M382 465v48m677-48v48" stroke={home ? '#edce9d' : '#d2a6b8'} strokeWidth="4"/>
      <g className="building-roof">
        <path d="m202 429 145-225 759-17 133 233-23 37-989 14Z" fill={roofShade}/>
        <path d="m203 429 145-225 392-91-14 324Z" fill={roofLight}/>
        <path d="m740 113 366 74 133 233-513 17Z" fill={roof}/>
        <path d="m203 429 523 8 513-17-23 25-488 21-501 3Z" fill={roofShade}/>
        <path d="m327 238 406-88 390 75m-826 60 433-84 419 71m-879 64 458-82 451 67m-944 69 491-79 480 65" stroke={roofShade} strokeWidth="3" fill="none" opacity=".55"/>
        <path d="m740 113-14 324" stroke={roofLight} strokeWidth="5" fill="none"/>
        {!home ? <g fill="none" strokeLinecap="round"><path d="M329 247q30 6 35 34t31 32q24 4 22 34m571-127q-23 17-13 42t-7 43q-14 16-3 37" stroke="#4f7651" strokeWidth="7"/><path d="m357 273-16-10m27 28 17-9m-3 25 15-9m587-65 15-12m-21 35-16-8m6 32 16-8" stroke="#9ab77b" strokeWidth="7"/><path d="m824 282 24 9-8 14 25 9m-371-19 22 5-5 12" stroke="#d0c399" strokeWidth="3" opacity=".7"/></g> : null}
      </g>
      {home ? null : <g>
        <path d="m595 444 252-5 16 12-14 32H597l-14-18Z" fill="#483a5d" stroke="#dfabb8" strokeWidth="3"/>
        <text x="720" y="470" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="23" letterSpacing="6" fill="#ffe2ba">ARCADE</text>
      </g>}
    </g>
    <g className="building-gate">
      <path d="M660 546v-57q60-40 120 0v57Z" fill={home ? '#65443e' : '#3e3552'}/>
      <path className="building-door" d="M669 546v-51q51-31 102 0v51Z" fill={home ? '#af7056' : '#87749e'} stroke={trim} strokeWidth="3"/>
      <path className="building-door" d="M720 480v65m16-24h10" stroke="#f2cda0" strokeWidth="3" strokeLinecap="round"/>
    </g>
    </>}
  </svg>
}
