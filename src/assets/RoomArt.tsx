import { useLanguage } from '../data/language'
import { buildingBounds } from '../world/regions'

const { left, right, top, front, doorLeft, doorRight } = buildingBounds

export function BuildingArt({ kind, layer }: { kind: 'home' | 'arcade'; layer: 'floor' | 'cover' }) {
  const { language } = useLanguage()
  const home = kind === 'home'
  const wall = home ? '#ce9c70' : '#c2d1ae'
  const trim = home ? '#a66b53' : '#637c61'
  const roof = home ? '#c56854' : '#86b3a0'
  const roofLight = home ? '#e3866b' : '#b7d6c0'
  const roofShade = home ? '#9b4c48' : '#527b68'
  return <svg className={`building-art building-${layer}`} viewBox="0 0 1440 1200" preserveAspectRatio="none" width="1440" height={home ? 600 : 1200} aria-hidden="true">
    {layer === 'floor' ? <g className="building-interior">
      <path d={`M${left} ${top}H${right}V${front}H${left}Z`} fill={home ? '#e2bf88' : '#d2c39a'} stroke={trim} strokeWidth="5"/>
      <path d={`M${left} ${top}H${doorLeft}v36H${left}Z M${doorRight} ${top}H${right}v36H${doorRight}Z`} fill={wall} stroke={trim} strokeWidth="4"/>
      <path d={`M${left} ${top}h18v${front-top}h-18Z M${right-18} ${top}h18v${front-top}h-18Z`} fill={wall} stroke={trim} strokeWidth="3"/>
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${left} ${top + 55 * (i + 1)}H${right}`} stroke={trim} strokeWidth="2" opacity=".3"/>)}
      <path d={`M${left} ${top}H${doorLeft}m${doorRight-doorLeft} 0H${right}M${left} ${front}H${doorLeft}m${doorRight-doorLeft} 0H${right}M${left} ${top}V${front}M${right} ${top}V${front}`} fill="none" stroke={wall} strokeWidth="18"/>
      <path d="M642 235h156v750H642Z" fill={home ? '#d8ab7e' : '#8b806c'} opacity=".25"/>
      {home ? <g>
        <path d="M306 255h245v140H306Z M888 255h245v140H888Z M306 665h245v140H306Z M888 665h245v140H888Z" fill="#d39383" opacity=".35" stroke="#f5d9ae" strokeWidth="6"/>
        <path d="M282 225h132v55H282Zm744 0h132v55h-132Z" fill="#7baca9" stroke="#9d6757" strokeWidth="6"/><path d="M348 225v55m-66-28h132m678-27v55m-66-28h132" stroke="#fff0c6" strokeWidth="4"/>
        <path d="M275 485q0-40 40-40h205q35 0 35 40v38H275Z" fill="#ba8070"/><path d="M300 482q0-23 25-23h178q25 0 25 23v25H300Z" fill="#e3a18d"/>
        <path d="M880 920h220l30 30-30 36H880l-30-36Z" fill="#9caf98" stroke="#f2d3a5" strokeWidth="5"/>
        <path d="M290 930h210v50H290Z" fill="#ad765e"/><path d="M310 916h170v20H310Z" fill="#e5b88d"/>
      </g> : <g>
        <path d="M395 238h650l20 22-20 40H395l-20-20Z" fill="#54795f" stroke="#dceac1" strokeWidth="4"/>
        <text x="720" y="280" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="27" letterSpacing="3" fill="#f8d9a8">{language === 'en' ? 'PROJECT GREENHOUSE' : 'INVERNADERO DE PROYECTOS'}</text>
        {[400, 690, 980].map(y => <g key={y}><path d={`M300 ${y+70}h300m440 0h-300`} stroke="#d2bca5" strokeWidth="3" strokeDasharray="10 12" opacity=".4"/></g>)}
        <path d="M242 210q40 5 48 40t50 40m860-80q-40 5-48 40t-50 40" fill="none" stroke="#67805c" strokeWidth="8"/>
      </g>}
    </g> : <>
      <g className="building-facade">
        <path d={`M${left} ${top}H${right}V${front}H${left}Z`} fill={wall} stroke={trim} strokeWidth="5"/>
        <path d={`M${left} ${front-130}H${right}V${front}H${left}Z`} fill={wall} stroke={trim} strokeWidth="5"/>
        <path d={`M${left+80} ${front-100}h130v60h-130Z M${right-210} ${front-100}h130v60h-130Z`} fill={home ? '#7da5a1' : '#615b70'} stroke="#efdbb6" strokeWidth="6"/>
        <path d={`M${left+145} ${front-100}v60 M${right-145} ${front-100}v60`} fill="none" stroke="#efdbb6" strokeWidth="4"/>
        <g className="building-roof">
          <path d={`M${left-25} ${front-130}L${left+100} ${top+25} 720 ${top-80} ${right-100} ${top+25} ${right+25} ${front-130} ${right} ${front-105} ${left} ${front-105}Z`} fill={roofShade}/>
          <path d={`M${left-25} ${front-130}L${left+100} ${top+25} 720 ${top-80} 720 ${front-115}Z`} fill={roofLight}/>
          <path d={`M720 ${top-80} ${right-100} ${top+25} ${right+25} ${front-130} 720 ${front-115}Z`} fill={roof}/>
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${left+18} ${top+80+i*72} Q720 ${top+45+i*72} ${right-18} ${top+80+i*72}`} fill="none" stroke={roofShade} strokeWidth="3" opacity=".45"/>)}
          {!home && <path d="M340 245q35 15 40 60t45 50m560-110q-35 15-40 60t-45 50" fill="none" stroke="#9ab77b" strokeWidth="8"/>}
        </g>
        {!home && <g><path d="M530 970h380l15 15-15 40H530l-15-15Z" fill="#54795f" stroke="#dceac1" strokeWidth="3"/><text x="720" y="1006" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="18" letterSpacing="1" fill="#ffe2ba">{language === 'en' ? 'PROJECT GREENHOUSE' : 'INVERNADERO'}</text></g>}
      </g>
      <g className="building-gate">
        {[front].map(y => <g key={y}><path d={`M660 ${y}v-56q60-40 120 0v56Z`} fill={home ? '#65443e' : '#3e3552'}/><path className="building-door" d={`M669 ${y}v-50q51-31 102 0v50Z`} fill={home ? '#af7056' : '#87749e'} stroke={trim} strokeWidth="3"/><path className="building-door" d={`M720 ${y-65}v64m16-23h10`} stroke="#f2cda0" strokeWidth="3" strokeLinecap="round"/><path d={`M660 ${y+2}h120`} stroke="#e4c69c" strokeWidth="6"/></g>)}
      </g>
    </>}
  </svg>
}
