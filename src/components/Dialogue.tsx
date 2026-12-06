import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import { translate, useLanguage } from '../data/language'

export function Dialogue({ title, section, icon, wide, onClose, children }: { title: string; section: string; icon: IconName; wide?: boolean; onClose: () => void; children: ReactNode }) {
  const { language } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const previous = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [title])

  return <dialog ref={ref} className={`dialogue${wide ? ' dialogue-wide' : ''}`} aria-labelledby="dialogue-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-paper">
      <header className="dialog-head">
        <span className="dialog-icon"><Icon name={icon} size={24}/></span>
        <div><span className="eyebrow">{section}</span><h2 id="dialogue-title" ref={titleRef} tabIndex={-1}>{title}</h2></div>
        <button type="button" className="icon-button close-dialog" aria-label={translate(language, 'Cerrar')} onClick={onClose}><Icon name="close" size={21}/></button>
      </header>
      {children}
    </div>
  </dialog>
}
