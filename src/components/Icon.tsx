import type { ReactNode } from 'react'

export type IconName = 'compass' | 'map' | 'download' | 'book' | 'pin' | 'expand' | 'mouse' | 'arrows' | 'wing' | 'close' | 'arrow' | 'external' | 'star' | 'house' | 'pagoda' | 'flag' | 'game' | 'gem' | 'gmail' | 'linkedin' | 'github' | 'whatsapp'

const shapes: Record<IconName, ReactNode> = {
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" fill="currentColor"/></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15"/></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/></>,
  book: <><path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/><path d="M6 8h2m-2 4h3m7-4h2m-3 4h3"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  mouse: <><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/></>,
  arrows: <><path d="M12 3v18M3 12h18M9 6l3-3 3 3m-6 12 3 3 3-3m3-9 3 3-3 3M6 9l-3 3 3 3"/></>,
  wing: <path d="M3 17c6-1 6-11 18-13-1 4-3 6-7 7l5-1c-1 3-3 4-7 5l4-1c-1 3-4 4-8 4l-3 3-2-4Z"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6"/>,
  external: <><path d="M14 4h6v6m0-6-9 9m9 0v6H5V4h6"/></>,
  star: <path d="m12 2 2.8 6.8L22 10l-5.5 4.6L18 22l-6-3.8L6 22l1.5-7.4L2 10l7.2-1.2L12 2Z"/>,
  house: <><path d="M3 11 12 4l9 7M6 10v10h12V10M10 20v-6h4v6"/></>,
  pagoda: <><path d="m4 10 3-2 2-5 3 2 3-2 2 5 3 2H4Zm2 0v4h12v-4M3 17l3-3h12l3 3H3Zm3 0v4m12-4v4m-7-4v4"/></>,
  flag: <><path d="M5 21V4c5-4 9 5 15 1v10c-6 4-10-5-15-1"/></>,
  game: <><rect x="3" y="7" width="18" height="12" rx="4"/><path d="M8 10v6m-3-3h6m4-2h.1m3 4h.1m-7-8V4h5"/></>,
  gem: <path d="m12 2 7 9-7 11-7-11 7-9Zm0 0v20m-7-11h14"/>,
  gmail: <path d="M3 19V6l9 7 9-7v13M3 6l4 3v10m14-13-4 3v10" strokeWidth="2.6"/>,
  linkedin: <><path d="M5 10v9m5-9v9m0-5c0-5 8-5 8 0v5" strokeWidth="3"/><circle cx="5" cy="5" r="1.75" fill="currentColor" stroke="none"/></>,
  github: <path d="M9 20c-4 1-4-2-6-2m14 3v-3c0-1-.5-1.7-1-2 4-.5 5-2 5-5 0-1.3-.5-2.3-1.5-3.3.3-1 .3-2.3-.3-3.4-1.2 0-2.2.5-3.1 1.2a13 13 0 0 0-8 0C7.2 4.8 6.2 4.3 5 4.3 4.4 5.4 4.4 6.7 4.7 7.7 3.7 8.7 3.2 9.7 3.2 11c0 3 1 4.5 5 5-.7.6-1 1.3-1 2v3"/>,
  whatsapp: <><path d="M5 18l-2 4 5-2a9 9 0 1 0-3-2Z"/><path d="M8 8c-2 2 2 7 5 8 2 .7 4-1 3-2l-2-1-1 1c-2-1-3-2-3-3l1-1-1-2H8Z" fill="currentColor" stroke="none"/></>,
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}
