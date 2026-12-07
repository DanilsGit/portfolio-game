import { useLanguage } from '../data/language'

/** Decorative ground-level details; the central trail stays open for movement. */
export function CampArt() {
  const { language } = useLanguage()
  return <svg className="camp-art" viewBox="0 0 1440 1200" width="1440" height="1200" aria-hidden="true">
    <g fill="none" strokeLinecap="round">
      <path d="M212 195v795M1228 195v795" stroke="#755638" strokeWidth="12" strokeDasharray="87 45"/>
      <path d="M200 205v80m0 50v80m0 50v80m0 50v80m0 50v80m0 50v80M1240 205v80m0 50v80m0 50v80m0 50v80m0 50v80m0 50v80" stroke="#e3bc84" strokeWidth="11"/>
      <path d="M200 205v80m0 50v80m0 50v80m0 50v80m0 50v80m0 50v80M1240 205v80m0 50v80m0 50v80m0 50v80m0 50v80m0 50v80" stroke="#9b714d" strokeWidth="5"/>
    </g>
    <path d="M303 180q410-125 834 0" fill="none" stroke="#80694b" strokeWidth="4"/>
    {[380,470,560,650,790,880,970,1060].map((x,i) => <g key={x} transform={`translate(${x} ${i < 4 ? 150 - i * 8 : 118 + (i-4)*8})`}><path d="M0 0v12" stroke="#735d44" strokeWidth="3"/><circle cy="16" r="6" fill={i%2 ? '#f8d38c' : '#f4c0a3'} stroke="#fff2c9" strokeWidth="2"/></g>)}
    <path d="M608 82h224l10 11-10 36H608l-10-11Z" fill="#805d45" stroke="#f6dfb7" strokeWidth="4"/>
    <text x="720" y="112" textAnchor="middle" fill="#fff1d2" fontFamily="system-ui" fontSize="18" fontWeight="800">{language === 'en' ? 'INVENTION CAMP' : 'CAMPAMENTO DE INVENTOS'}</text>
    <g transform="translate(278 545)"><path d="m0 37 46-36 46 36Z" fill="#c77f5d" stroke="#f9dfb2" strokeWidth="4"/><path d="m46 1 16 36H30Z" fill="#6e6b51"/><path d="M-4 38h100" stroke="#86684a" strokeWidth="5"/></g>
    <g transform="translate(1058 540)"><path d="m0 37 46-36 46 36Z" fill="#d6a16d" stroke="#f9dfb2" strokeWidth="4"/><path d="m46 1 16 36H30Z" fill="#657b59"/><path d="M-4 38h100" stroke="#86684a" strokeWidth="5"/></g>
    <g transform="translate(315 1080)"><ellipse cx="50" cy="28" rx="52" ry="12" fill="#62754d" opacity=".4"/><path d="m12 33 70-22M17 11l68 22" stroke="#806045" strokeWidth="10" strokeLinecap="round"/><path d="M28 28q-7-20 10-31-1 12 9 14 2-14 15-18-3 13 8 20 8 14-9 19Z" fill="#efab55" stroke="#f8d796" strokeWidth="3"/><path d="M43 30q-2-10 8-17 0 8 9 12l-1 6Z" fill="#ffecae"/></g>
    <g transform="translate(1065 1030) rotate(5)"><rect width="68" height="50" rx="4" fill="#b47f55" stroke="#f8ddb0" strokeWidth="4"/><path d="m7 7 54 36M61 7 7 43" stroke="#805b43" strokeWidth="4"/><path d="M13-14h34l8 13H5Z" fill="#e5c58e" stroke="#92734f" strokeWidth="3"/></g>
    {/* Small camp objects are positioned beside the trail and between workstations. */}
    <g transform="translate(480 115)">
      <ellipse cx="52" cy="80" rx="61" ry="11" fill="#506b46" opacity=".3"/>
      <path d="M0 72 50 0l57 72Z" fill="#d49365" stroke="#f9dfb5" strokeWidth="5"/>
      <path d="M50 2 75 72H28Z" fill="#765d4c"/><path d="M50 2v70M-4 73h115" stroke="#f7d5a5" strokeWidth="4"/>
      <path d="M8 64 0 77m98-13 12 13" stroke="#765c45" strokeWidth="3"/>
    </g>
    <g transform="translate(864 115)">
      <ellipse cx="52" cy="80" rx="61" ry="11" fill="#506b46" opacity=".3"/>
      <path d="M0 72 50 0l57 72Z" fill="#9ba777" stroke="#f9dfb5" strokeWidth="5"/>
      <path d="M50 2 75 72H28Z" fill="#685b4b"/><path d="M50 2v70M-4 73h115" stroke="#f7d5a5" strokeWidth="4"/>
    </g>
    <g transform="translate(470 1080)">
      <ellipse cx="53" cy="35" rx="62" ry="14" fill="#5c7048" opacity=".34"/>
      <path d="m12 38 76-25M17 13l72 25" stroke="#79583f" strokeWidth="12" strokeLinecap="round"/>
      <path d="M27 31q-6-24 11-37 0 16 10 17 4-18 17-22-3 16 10 25 7 18-11 23Z" fill="#ef9650" stroke="#ffe0a0" strokeWidth="4"/>
      <path d="M43 35q-2-13 10-22 0 10 10 14v8Z" fill="#ffe6a1"/>
      <circle cx="12" cy="41" r="7" fill="#c9bba1"/><circle cx="96" cy="41" r="7" fill="#c9bba1"/>
    </g>
    <g transform="translate(466 424) rotate(-6)">
      <path d="M13 15q0-14 16-14h17q16 0 16 14v41H13Z" fill="#ba7654" stroke="#f8dfb8" strokeWidth="4"/>
      <path d="M22 18q1-11 15-11t15 11M19 29h37v22H19Z" fill="none" stroke="#f4d3a8" strokeWidth="3"/><path d="M30 29v22m15-22v22" stroke="#8d5d43" strokeWidth="2"/>
    </g>
    <g transform="translate(930 720) rotate(7)">
      <path d="M13 15q0-14 16-14h17q16 0 16 14v41H13Z" fill="#7586a0" stroke="#f8dfb8" strokeWidth="4"/>
      <path d="M22 18q1-11 15-11t15 11M19 29h37v22H19Z" fill="none" stroke="#f4d3a8" strokeWidth="3"/>
    </g>
    <g fill="none" strokeLinecap="round" stroke="#a77950" strokeWidth="7">
      <path d="M464 250v142m0 149v142m0 149v142 M976 250v142m0 149v142m0 149v142"/>
      <path d="M454 272h21m-21 68h21m-21 223h21m-21 68h21m-21 223h21m-21 68h21M966 272h21m-21 68h21m-21 223h21m-21 68h21m-21 223h21m-21 68h21" stroke="#edc997" strokeWidth="10"/>
    </g>
    <g transform="translate(923 1030) rotate(5)"><rect width="52" height="43" rx="4" fill="#b47f55" stroke="#f8ddb0" strokeWidth="4"/><path d="m7 7 38 29M45 7 7 36" stroke="#805b43" strokeWidth="4"/></g>
  </svg>
}
