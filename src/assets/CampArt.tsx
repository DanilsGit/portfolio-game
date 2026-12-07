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
    {[270,1160].map((x,i) => <g key={x} transform={`translate(${x} ${i ? 810 : 770})`}><ellipse cx="28" cy="33" rx="33" ry="8" fill="#526a47" opacity=".3"/><path d="M0 10h57l-8 25H8Z" fill="#b8845c" stroke="#f5deba" strokeWidth="3"/><path d="M8 6h41v7H8Z" fill="#e1bf8a"/><path d="M25 7q-2-25 12-33M25 2Q8-20 4-7m25 10q18-18 25-9" fill="none" stroke="#658e55" strokeWidth="4"/><circle cx="38" cy="-25" r="5" fill="#eaaa8d"/><circle cx="5" cy="-8" r="5" fill="#f5d17e"/></g>)}
  </svg>
}
