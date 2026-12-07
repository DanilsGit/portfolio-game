import { Icon, type IconName } from '../components/Icon'
import type { Scenery } from '../types/world'

const platforms: Record<string, IconName> = { gmail: 'gmail', linkedin: 'linkedin', github: 'github', whatsapp: 'whatsapp' }

export function PropArt({ kind, color, detail, screen }: Pick<Scenery, 'kind' | 'color' | 'detail' | 'screen'>) {
  switch (kind) {
    case 'newspaper': return <svg viewBox="0 0 150 105" aria-hidden="true">
      <ellipse cx="75" cy="97" rx="65" ry="7" fill="#554738" opacity=".25"/>
      <path d="M17 18 124 10l13 76-108 8Z" fill="#a77f5e" stroke="#f2dfb7" strokeWidth="4"/>
      <path d="M12 12 120 5l12 76-108 8Z" fill="#f6e8c8" stroke="#96725b" strokeWidth="4"/>
      <path d="m22 23 88-6 2 13-88 6Z" fill="#685348"/><text x="69" y="28" textAnchor="middle" transform="rotate(-4 69 28)" fill="#fff5df" fontFamily="serif" fontSize="10" fontWeight="bold">DANIEL'S CV</text>
      <path d="m26 43 31-2 3 29-31 2Z" fill="#c39d77"/><path d="m65 42 48-3m-47 9 48-3m-47 9 48-3m-47 9 48-3m-46 9 46-3" stroke="#a58a72" strokeWidth="3" strokeLinecap="round"/>
      <path d="M41 48v15m-7-6 7 7 7-7" fill="none" stroke="#fff4dc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    case 'dog': return <svg viewBox="0 0 165 92" aria-hidden="true">
      <ellipse cx="82" cy="73" rx="69" ry="12" fill="#9b7067" opacity=".3"/><path d="M122 59q23 0 32-17 3-4 5 1-4 22-32 26Z" fill="#bc8f65" stroke="#fff0d6" strokeWidth="3"/>
      <path d="M45 45q19-11 63-8 29 2 34 22 2 16-17 18l-56-3q-30 2-32-14Z" fill="#d7ac7d" stroke="#fff0d6" strokeWidth="4"/>
      <path d="M57 60q25-12 45-6m-40 17q12-5 27-3m16 3q11-8 24-5" stroke="#bd946b" fill="none" strokeWidth="4" strokeLinecap="round"/>
      <path d="M20 41q5-16 22-17 14-1 22 15 7 26-8 29l-36-1Q4 66 5 58l13-8Z" fill="#e4bf95" stroke="#fff0d6" strokeWidth="4"/>
      <path d="M46 29q15-8 26 18l-1 15q-12 14-18 3l-8-26Z" fill="#aa805c"/><path d="M10 56q7-2 9 4-3 6-10 4Z" fill="#4d3e3b"/><path d="M29 47q4 3 8-1" stroke="#594640" fill="none" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
    case 'kitchen': return <svg viewBox="0 0 295 124" aria-hidden="true">
      <path d="m10 52 269-17 12 19-9 59-266 6Z" fill="#8d695c"/>
      <path d="m12 40 264-16 15 29-275 15Z" fill="#f3d4a8" stroke="#b48a73" strokeWidth="3"/>
      <path d="m20 67 259-14-2 53-255 8Z" fill="#92aba0"/>
      <path d="m65 66 1 46m55-48 1 46m70-51v49m48-52v50" stroke="#5d7d75" strokeWidth="3"/>
      <path d="m27 51 83-6 6-13-78 4Z" fill="#655e66"/><path d="m52 31 38-2-4 13-29 1Z" fill="#c46c62"/><ellipse cx="71" cy="28" rx="21" ry="5" fill="#e18e74"/><path d="M56 28q13-6 32-1m-28 3 16-4" fill="none" stroke="#f4ce7c" strokeWidth="2"/>
      <ellipse cx="166" cy="44" rx="28" ry="9" fill="#fff0cc"/><path d="M144 44q13-14 32-4l13-6-4 10 4 7-13-5q-22 8-32-2Z" fill="#779e9e"/><circle cx="151" cy="43" r="1.7" fill="#413942"/><path d="m226 28 44-3-1 16-47 3Z" fill="#9db1ad"/><path d="M249 31v-9q0-8 8-7" stroke="#6d7e7d" strokeWidth="3" fill="none"/>
    </svg>
    case 'house': return <svg viewBox="0 0 250 215" aria-hidden="true">
      <path d="m34 168 139-27 69 39-24 21-145 10-55-17Z" fill="#677344" opacity=".36"/>
      <path d="m43 177 139-11 46 12-6 14-155 14-30-15Z" fill="#9c7855"/>
      <path d="m38 177 153-12 34 13-156 19Z" fill="#e4b37e"/>
      <path d="M54 86h134v88l-134 13Z" fill="#f3d39c"/>
      <path d="m188 86 33 7v70l-33 11Z" fill="#ce956b"/>
      <path d="M55 91 118 38l69 49v17L55 113Z" fill="#ffe2aa"/>
      <path d="M53 109 186 96" stroke="#ba8c62" strokeWidth="4" opacity=".55"/>
      <path d="m61 119 125-13m-125 24 125-13m-125 25 125-13m-125 25 125-13m-125 25 125-13" stroke="#d99774" opacity=".41" strokeWidth="2"/>
      <path d="m152 30 20-14 20 7v37l-20 12-20-10Z" fill="#ad6a59"/>
      <path d="m152 30 20-14 20 7-19 13Z" fill="#eb9a74"/><path d="m173 36 1 33 18-9V23Z" fill="#81544e"/>
      <path d="m39 103 80-72 113 37 12 26-53 14-72-56-68 65-21-4Z" fill="#8e4546"/>
      <path d="m29 101 88-81 103 37 22 31-52 10-73-58-68 67Z" fill="#e37b65"/>
      <path d="m117 20 103 37 22 31-52 10Z" fill="#c96056"/>
      <path d="m32 100 85-78 72 76" fill="none" stroke="#ffaf88" strokeWidth="4" strokeLinejoin="round"/>
      <path d="m58 76 127 10m-107-29 116 19m-93-42 106 29" fill="none" stroke="#ad4c48" strokeWidth="2" opacity=".5"/>
      <path d="m132 38 65 50m-46-45 59 46m-34-36 47 32" stroke="#ef9370" strokeWidth="2" opacity=".52"/>
      <circle cx="118" cy="82" r="12" fill="#a46458"/><circle cx="118" cy="81" r="8" fill="#6d9d9f"/><path d="M118 73v16m-8-8h16" stroke="#ffdead" strokeWidth="2"/>
      <path d="m70 125 30-4v32l-30 3Zm82-10 26-3v31l-26 3Z" fill="#9e634f"/>
      <path d="m74 129 22-3v22l-22 3Zm82-10 18-2v22l-18 2Z" fill="#529c9e"/>
      <path d="M85 128v22m-11-9 22-3m69-19v20m-9-9 18-2" stroke="#ffe0a8" strokeWidth="2"/>
      <path d="m111 174 2-40c0-18 28-21 31-4v43Z" fill="#80544a"/>
      <path d="m117 174 1-38c0-15 19-17 20-4v42Z" fill="#ab6b54"/><circle cx="132" cy="155" r="2.4" fill="#ffd185"/>
      <path d="m107 177 39-4 10 5-43 6Zm-2 7 51-6 9 7-55 7Z" fill="#be8663"/>
      <path d="m193 112 17-6v29l-17 6Z" fill="#876055"/><path d="m196 114 11-4v21l-11 4Z" fill="#78a5a0"/>
      <path d="M51 170h14l-2 13-9 1Z" fill="#b75e51"/><path d="m57 171-9-17 10 6 4-12 3 9 8-3-12 17Z" fill="#708f57"/>
      <path d="m76 157 24-3-2 7-20 3Z" fill="#ab6a57"/><path d="m78 156 1-5 5 3 4-5 2 4 7-4-1 5Z" fill="#789154"/>
    </svg>
    case 'tree': return <svg viewBox="0 0 190 240" aria-hidden="true">
      <ellipse cx="95" cy="220" rx="68" ry="13" fill="#405b40" opacity=".28"/>
      <path d="M78 218q12-37 10-101h25q-2 58 11 98l-10 10-13-8-12 9Z" fill="#78563e" stroke="#f1dfb9" strokeWidth="3"/>
      <path d="M99 206q-3-34 1-70m-13 35-17-15m37 0 18-16" fill="none" stroke="#a27b55" strokeWidth="4" strokeLinecap="round"/>
      <path d="M20 113q-9-22 12-35Q27 53 55 47q10-31 39-20 23-22 46 5 30-3 34 27 22 15 6 37 10 31-20 38-12 24-37 11-22 16-45 1-29 13-42-8-22-3-16-25Z" fill={color ?? '#577e58'} stroke="#e8dfb3" strokeWidth="4"/>
      <path d="M32 79q6-25 28-27 11-25 34-14 20-17 38 3 25-3 31 21-22-7-33 8-20-9-35 7-21-8-34 9-20-6-29-7Z" fill="#80a366"/>
      <path d="M24 112q18-10 31 3 13-13 31 0m22-19q17-12 31 0 12-8 26 3" fill="none" stroke="#aec48a" strokeWidth="3" strokeLinecap="round" opacity=".7"/>
      <circle cx="67" cy="61" r="4" fill="#c8cf8c"/><circle cx="143" cy="80" r="3" fill="#c8cf8c"/>
    </svg>
    case 'bush': return <svg viewBox="0 0 110 65" aria-hidden="true"><ellipse cx="55" cy="56" rx="51" ry="7" fill="#425d3b" opacity=".24"/><path d="M8 50Q2 33 18 28q-2-18 19-17Q48-3 60 13q22-10 28 10 20 2 15 23-4 12-22 11H27Q12 59 8 50Z" fill={color ?? '#638d5f'} stroke="#dce6b3" strokeWidth="3"/><path d="M17 33q10-8 19 0m12-11q10-7 18 1m6 13q10-7 19 0" fill="none" stroke="#9bbf7a" strokeWidth="3" strokeLinecap="round"/></svg>
    case 'mushrooms': return <svg viewBox="0 0 75 65" aria-hidden="true"><ellipse cx="38" cy="57" rx="33" ry="6" fill="#536e49" opacity=".25"/><path d="M22 31h12l-2 22H20Zm25 9h9v16H46Z" fill="#f2e5c8" stroke="#b59775" strokeWidth="2"/><path d="M7 33q4-23 22-23t21 23Z" fill="#bc6c60" stroke="#f4d3a8" strokeWidth="3"/><path d="M38 41q2-15 13-15t15 15Z" fill="#d19572" stroke="#f4d3a8" strokeWidth="2"/><circle cx="24" cy="19" r="3" fill="#fae8c9"/><circle cx="37" cy="26" r="2" fill="#fae8c9"/><circle cx="51" cy="33" r="2" fill="#fae8c9"/></svg>
    case 'stump': return <svg viewBox="0 0 95 65" aria-hidden="true"><ellipse cx="48" cy="55" rx="40" ry="7" fill="#405b40" opacity=".25"/><path d="M16 23h63l-4 29q-25 10-55 0Z" fill="#987052" stroke="#e8d3aa" strokeWidth="3"/><ellipse cx="47" cy="23" rx="32" ry="12" fill="#d2ae7d" stroke="#e8d3aa" strokeWidth="3"/><ellipse cx="47" cy="23" rx="18" ry="6" fill="none" stroke="#a27b58" strokeWidth="2"/><path d="M24 37v10m12-11v15m24-14v13m9-14v10" stroke="#755440" strokeWidth="2"/></svg>
    case 'palm': return <svg viewBox="0 0 180 230" aria-hidden="true">
      <ellipse cx="104" cy="216" rx="51" ry="10" fill="#4f6840" opacity=".28"/>
      <path d="M87 220c12-53 12-102-9-162l13-6c32 68 31 115 19 168l-11 5Z" fill="#a1704d"/><path d="M88 217c13-49 13-107-10-160l6-4c28 61 28 108 17 168Z" fill="#d5a371"/>
      <path d="m91 198 22 2m-18-19 21-1m-19-20 19-2m-20-18 19-3m-22-17 18-4m-22-15 18-5m-25-13 17-6" stroke="#81583f" strokeWidth="2" opacity=".55"/>
      <path d="M91 55 75 33 48 16 25 21l30 11 10 16ZM89 55l22-33 28-14 29 9-26 9-17 22-14 9Z" fill="#718d52"/>
      <path d="M97 56 69 34 44 31 18 41 4 65l25-9 18 1 9-9 3 11 16-3Z" fill={color ?? '#8ba75a'}/>
      <path d="m91 52 34-24 29 3 22 12 4 25-21-11-14-2-2-9-11 8-20-1Z" fill="#a8b967"/>
      <path d="m92 54-31 2-21 12-10 25 10 20 8-18 9-3 1-13 10 4 22-17Z" fill="#587f52"/>
      <path d="m94 52 27 5 24 11 11 17-1 25-14-14-13-4-2-10-11 3-18-18Z" fill={color ?? '#83a251'}/>
      <path d="M94 55Q44 37 18 55m74 1q47-31 76-1M93 59Q59 63 38 93m57-35q37 5 55 37" fill="none" stroke="#d0cc81" strokeWidth="2" opacity=".56"/>
      <circle cx="90" cy="63" r="9" fill="#795c47"/><circle cx="100" cy="66" r="7" fill="#a77c4d"/><circle cx="90" cy="61" r="3" fill="#c59158"/>
    </svg>
    case 'rock': return <svg viewBox="0 0 100 62" aria-hidden="true"><ellipse cx="52" cy="50" rx="46" ry="10" fill="#556e50" opacity=".3"/><path d="m7 42 14-24 24-11 28 5 21 23-8 15-38 7-31-5Z" fill="#8a9583"/><path d="m7 42 14-24 24-11 28 5 21 23-33 8-22-8-20 9Z" fill="#c5c3a5"/><path d="m45 7 15 20 34 8-33 8-22-8Z" fill="#a4ac93"/><path d="m23 18 14-6 15 1m16 36 15-2" stroke="#e5d7b2" strokeWidth="2" fill="none"/></svg>
    case 'flowers': return <svg viewBox="0 0 92 45" aria-hidden="true"><path d="M5 39q8-19 15-18l4 13q10-18 18-18l-2 19q9-14 23-14l-4 14 20-11-6 15Z" fill="#699251"/><path d="m23 35 3-17m21 19 7-26m12 27 10-13" stroke="#547b4b" strokeWidth="2.3"/>{[[27, 15], [54, 10], [76, 23]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><path d="M0-4C-11-11-12 1-5 2c-3 9 6 10 7 4C13 7 11-3 5-3 5-10-1-10 0-4Z" fill={i === 1 ? '#fff0b8' : color ?? '#f58e78'}/><circle r="2.7" fill="#c4824d"/></g>)}</svg>
    case 'sign':
    case 'direction': return <svg viewBox="0 0 110 100" aria-hidden="true"><ellipse cx="54" cy="93" rx="24" ry="5" fill="#586c42" opacity=".32"/><path d="m49 28 13 1-2 64-11-2Z" fill="#9a633f"/><path d="m49 30 5-2-1 63h-4Z" fill="#d2a36c"/><path d={kind === 'direction' ? 'M9 31 70 19 104 38 79 65 11 68Z' : 'M9 24 99 17 104 64 14 72Z'} fill="#79563d"/><path d={kind === 'direction' ? 'M7 26 69 15 103 34 77 59 9 62Z' : 'M8 18 98 12 102 58 12 66Z'} fill={color ?? '#e0ac71'}/><path d="m15 24 79-5m-78 41 81-6" stroke="#f9dc9e" strokeWidth="2" opacity=".7"/><circle cx="20" cy="37" r="2.3" fill="#996542"/><circle cx="87" cy="35" r="2.3" fill="#996542"/><text x="55" y="45" textAnchor="middle" fill="#5e4136" fontSize={kind === 'direction' ? 12 : 16} fontWeight="900" fontFamily="system-ui" transform="rotate(-4 55 39)">{detail}</text></svg>
    case 'pine': return <svg viewBox="0 0 165 225" aria-hidden="true"><ellipse cx="89" cy="211" rx="58" ry="12" fill="#3e4240" opacity=".2"/><path d="m73 118 19-2 9 94-32 4Z" fill="#936955"/><path d="m85 11 45 60-17 3 37 49-19 7 31 38-74 15-83-12 31-43-16-2 33-51-16 4Z" fill={color ?? '#799368'}/><path d="m85 11 10 61 35-1-17 3 37 49-48 7 29 0 31 38-74 15 4-50-30 2 23-57-31-3Z" fill="#33314d" opacity=".21"/><path d="m54 75-17 4 48-68-9 47Zm-18 53-16-2 33-51 11 18ZM5 171l31-43 22 7-25 33Z" fill="#f2daaa" opacity=".19"/></svg>
    case 'pagoda': return <svg viewBox="0 0 150 176" aria-hidden="true"><ellipse cx="78" cy="161" rx="62" ry="11" fill="#5b5245" opacity=".29"/><path d="M29 84h94v71l-91 7Z" fill="#eed8ad"/><path d="m106 89 17-5v71l-17 2Z" fill="#b28573"/><path d="m17 151 109-4 14 9-116 12Z" fill="#a07b66"/><path d="M43 99h10v51H43Zm55-4h8v51h-8ZM62 104h24v47H62Z" fill="#69505b"/><path d="M66 108h16v33H66Z" fill="#aa7877"/><path d="m23 82 15-10 12-22 48-3 15 23 26 7-17 13-88 10-24-7Z" fill="#73555b"/><path d="m12 85 30-22 9-15 48-4 16 19 28 8-22 12-85 10Z" fill={color}/><path d="m33 51 18-11 22-32 24 26 25 11-22 9-50 8Z" fill="#765361"/><path d="m31 45 17-10 24-29 27 23 26 9-25 10-50 8Z" fill={color}/><path d="m34 44 33-11m-58 52 54-12m36-28 23-6" stroke="#f8c6a0" strokeWidth="2"/><circle cx="57" cy="120" r="5" fill="#ed9974"/><circle cx="91" cy="117" r="5" fill="#ed9974"/></svg>
    case 'garden': {
      const logos: Record<string, string[]> = {
        frontend: ['javascript', 'flutter', 'react'], backend: ['springboot', 'nestjs', 'graphql'],
        database: ['postgresql', 'redis', 'firebase'], ai: [], cloud: ['docker', 'googlecloud', 'githubactions'], tools: ['git', 'jira'],
      }
      return <svg viewBox="0 0 150 145" aria-hidden="true">
        <ellipse cx="75" cy="132" rx="68" ry="10" fill="#59794e" opacity=".25"/>
        <path d="M11 111q9-20 23-11 7-22 23-8 9-19 24-5 14-12 23 3 16-11 26 13l10 15q-50 23-129 0Z" fill="#83a65e" stroke="#e5e4b9" strokeWidth="4"/>
        <path d="M34 102 38 55m36 48V42m33 62-2-48" stroke="#5d8a53" strokeWidth="5"/>
        <path d="M35 84q-23-22-27-5 4 17 26 17m43-13q19-26 26-10-3 18-26 23" fill="#70a15e" stroke="#5d8a53" strokeWidth="3"/>
        {(logos[detail ?? ''] ?? []).length ? (logos[detail ?? ''] ?? []).map((logo, i, all) => <g key={logo} transform={'translate(' + (all.length === 2 ? 42 + i * 60 : 35 + i * 40) + ' ' + (i === 1 ? 40 : 53) + ')'}><circle r="20" fill="#fff9e9" stroke="#e6d3ae" strokeWidth="3"/><image href={import.meta.env.BASE_URL + 'tech/' + logo + '.svg'} x="-13" y="-13" width="26" height="26"/></g>) : <g><circle cx="75" cy="43" r="21" fill="#f9e8f1" stroke="#e5d1ad" strokeWidth="3"/><text x="75" y="50" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#895b89">AI</text></g>}
        <circle cx="20" cy="107" r="5" fill="#f5bbaf"/><circle cx="129" cy="108" r="6" fill="#f5d986"/>
      </svg>
    }
    case 'chest': return <svg viewBox="0 0 130 110" aria-hidden="true"><ellipse cx="65" cy="99" rx="58" ry="8" fill="#4e6047" opacity=".25"/><path d="M15 52h100v42H15z" fill="#925f46" stroke="#f4d5a5" strokeWidth="5"/><path d="M15 52Q16 16 65 16t50 36Z" fill="#d99a5f" stroke="#f4d5a5" strokeWidth="5"/><path d="M27 36h76M15 58h100M33 24v67M97 24v67" stroke="#684d47" strokeWidth="5"/><rect x="55" y="50" width="20" height="25" rx="3" fill="#f4d37d" stroke="#78543d" strokeWidth="3"/><circle cx="65" cy="61" r="3" fill="#684d47"/></svg>
    case 'station': return <svg viewBox="0 0 250 180" aria-hidden="true">
      <ellipse cx="125" cy="166" rx="97" ry="10" fill="#344f3c" opacity=".25"/>
      <ellipse cx="125" cy="145" rx="77" ry="20" fill="#c4bc92" stroke="#f6e6c1" strokeWidth="4"/>
      <path d="M62 140h126l-10 19H72Z" fill="#9b8e73" stroke="#f4e1b9" strokeWidth="4"/>
      <path d="M78 130h94l-6 13H84Z" fill="#d6c5a0" stroke="#f4e1b9" strokeWidth="3"/>
      <path d="M105 130v-13q20-11 40 0v13" fill="#a9997e" stroke="#f3e0bb" strokeWidth="3"/>
      <ellipse cx="125" cy="117" rx="39" ry="8" fill={color ?? '#bb9278'} stroke="#f5e4bd" strokeWidth="3"/>
      <path d="M45 155q4-17 13-20m-7 17q-6-12-13-10m166 13q-4-17-13-20m7 17q6-12 13-10" fill="none" stroke="#6f965d" strokeWidth="5" strokeLinecap="round"/>
      <g className="altar-floating-image">
        <rect x="55" y="13" width="140" height="91" rx="8" fill={color ?? '#a67970'} stroke="#fff1d2" strokeWidth="5"/>
        <rect x="61" y="19" width="128" height="79" rx="4" fill="#ede3cc"/>
        {screen ? <image href={screen} x="63" y="21" width="124" height="75" preserveAspectRatio="xMidYMid slice"/> : null}
        <path d="M40 38l2-6 2 6 6 2-6 2-2 6-2-6-6-2Zm169 36 2-6 2 6 6 2-6 2-2 6-2-6-6-2Z" fill="#ffe6a3"/>
      </g>
    </svg>
    case 'cabinet': return <svg viewBox="0 0 170 220" aria-hidden="true">
      <ellipse cx="85" cy="204" rx="69" ry="10" fill="#405d42" opacity=".3"/>
      <path d="M26 137h118v54H26Z" fill="#ad7958" stroke="#f3deba" strokeWidth="4"/>
      <path d="M18 132h134v15H18Z M30 190h110v11H30Z" fill="#805c48" stroke="#f3deba" strokeWidth="3"/>
      <path d="M34 23h102v104H34Z" fill="#be946f" stroke="#745641" strokeWidth="6"/>
      <path d="M40 29h90v18H40Z" fill={color ?? "#906c55"}/>
      <text x="85" y="42" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="11" fill="#fff4d7">{detail}</text>
      <rect x="40" y="52" width="90" height="67" rx="3" fill="#343740"/>
      {screen ? <image href={screen} x="44" y="56" width="82" height="59" preserveAspectRatio="xMidYMid slice"/> : <rect x="44" y="56" width="82" height="59" fill="#d8bb97"/>}
      <path d="M35 130h100M20 137h130M31 193h108" fill="none" stroke="#f4d9ab" strokeWidth="3"/><path d="M31 60h-8v55h8m108-55h8v55h-8" fill="none" stroke="#886448" strokeWidth="4"/><circle cx="26" cy="77" r="3" fill="#f5d698"/><circle cx="144" cy="100" r="3" fill="#f5d698"/>
      <path d="M30 166h110m-94 13h24m32 0h22" fill="none" stroke="#d9b58c" strokeWidth="3"/>
      {detail?.includes('ARIMAA') ? <g transform="translate(43 154)"><rect width="28" height="24" fill="#e5c795" stroke="#795b41" strokeWidth="2"/><path d="M9 0v24m10-24v24M0 8h28M0 16h28" stroke="#8b6d50" strokeWidth="1.5"/><circle cx="5" cy="4" r="2" fill="#715a49"/><circle cx="24" cy="20" r="2" fill="#715a49"/></g> : detail?.includes('ZIBBOX') ? <g transform="translate(43 151)"><path d="m0 7 14-6 15 6v19l-15 6L0 26Z" fill="#e5be80" stroke="#795b41" strokeWidth="2"/><path d="m0 7 14 6 15-6m-15 6v19" fill="none" stroke="#795b41" strokeWidth="2"/></g> : detail?.includes('RIPPIO') ? <g transform="translate(43 155)"><path d="M0 18h31M4 17q0-15 12-15t12 15M16 2v-3" fill="none" stroke="#f9e4bb" strokeWidth="3" strokeLinecap="round"/></g> : detail?.includes('LIRYCA') ? <g transform="translate(45 152)"><path d="M12 20V2l13-3v17M12 20q-8 5-9 0t9-5m13 1q-8 5-9 0t9-5" fill="none" stroke="#f9e4bb" strokeWidth="3"/></g> : detail?.includes('GYM') ? <g transform="translate(44 156)"><path d="M3 8h27M3 3v10m27-10v10M0 5v6m33-6v6" stroke="#f9e4bb" strokeWidth="3" strokeLinecap="round"/></g> : <g transform="translate(43 153)"><path d="M0 2h30v19H13l-7 6v-6H0Z" fill="#f5e5c2"/><path d="M5 8h20M5 14h14" stroke="#a37a5a" strokeWidth="2"/></g>}
      <path d="M99 161h24m-18-5 8 10m-8 0 8-10" stroke="#f4d9ab" strokeWidth="3" strokeLinecap="round"/>
    </svg>
    case 'rune': return <svg viewBox="0 0 128 158" aria-hidden="true"><ellipse cx="65" cy="142" rx="52" ry="12" fill="#342951" opacity=".55"/><ellipse className="rune-ring" cx="64" cy="134" rx="56" ry="16" fill="none" stroke={color} strokeWidth="2" strokeDasharray="5 3"/><path d="m22 123 31-15 42 5 16 17-27 14-46-4Z" fill="#50436f"/><path d="m22 123 31-15 42 5 16 17-34 4-43-3Z" fill="#8c7aaa"/><path className="rune-gem" d="m63 9 39 33-8 42-31 23-32-23-8-42Z" fill={color} stroke="#fbe3ff" strokeWidth="2"/><path d="m63 9 39 33-8 42-31 23 11-42Z" fill="#302646" opacity=".21"/><g transform="translate(46 41) scale(1.45)" color="#302845"><Icon name={platforms[detail ?? ''] ?? 'gem'} size={24}/></g><path d="m21 63-6 8-4-8 4-9Zm92 13-5 6-4-6 4-7ZM105 27l-5 5-4-5 4-7Z" className="rune-sparks" fill={color}/></svg>
    case 'lantern': return <svg viewBox="0 0 55 85" aria-hidden="true"><ellipse cx="27" cy="78" rx="23" ry="6" fill="#55465c" opacity=".35"/><path d="M22 45h12v33H22Z" fill="#755a59"/><path d="m11 19 6-10 24 1 6 10-7 31H16Z" fill={color ?? '#e59a83'}/><ellipse className="lantern-glow" cx="27" cy="32" rx="25" ry="27" fill="#ffdf84"/><path d="m16 23 24-1-4 22H19Z" fill="#8d8879"/><path className="lantern-light" d="m16 23 24-1-4 22H19Z" fill="#ffdfac"/><path d="M27 24v20m-16 6 33-1M9 20l38-1-7-9-11-5-12 5Z" stroke="#6d5362" strokeWidth="3" fill="none"/></svg>
  }
}

