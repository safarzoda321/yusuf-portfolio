import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import type { Copy, Locale } from '../content'
import { locales, profile } from '../content'
const anchors = ['about', 'stack', 'projects', 'contact']
export function Header({ t, locale, onLocale, theme, onTheme }: { t: Copy; locale: Locale; onLocale: (locale: Locale) => void; theme: string; onTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const controls = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [])
    controls()[0]?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
      if (event.key === 'Tab') {
        const items = controls(); const first = items[0]; const last = items.at(-1)
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    const media = window.matchMedia('(min-width: 801px)')
    const onResize = () => { if (media.matches) setOpen(false) }
    media.addEventListener('change', onResize)
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = original; document.removeEventListener('keydown', onKey); media.removeEventListener('change', onResize) }
  }, [open])
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="header">
      <div className="container nav-shell">
        <a href="#top" className="brand"><span className="brand-mark">y<span>.</span></span><span className="brand-text">yusuf<span className="muted"> / dev</span></span><span className="sr-only">Yusuf Safarzoda</span></a>
        <nav className="desktop-nav" aria-label={t.menu}>{t.nav.map((name, i) => <a key={name} href={`#${anchors[i]}`}>{name}</a>)}</nav>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label={t.language}>{locales.map(l => <button key={l} type="button" lang={l === 'tj' ? 'tg' : l} aria-pressed={l === locale} onClick={() => onLocale(l)}>{l.toUpperCase()}</button>)}</div>
          <button className="icon-button theme-toggle" type="button" onClick={onTheme} aria-label={theme === 'dark' ? t.themeLight : t.themeDark}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button ref={trigger} type="button" className="icon-button menu-toggle" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><Menu size={21} /></button>
        </div>
      </div>
    </header>
    {open && <div ref={menuRef} className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label={t.menu}>
      <div className="mobile-menu-top"><span className="eyebrow">YUSUF / NAVIGATION</span><button type="button" className="icon-button" aria-label={t.close} onClick={() => { setOpen(false); trigger.current?.focus() }}><X /></button></div>
      <nav>{t.nav.map((name, i) => <a key={name} href={`#${anchors[i]}`} onClick={() => { setOpen(false); window.setTimeout(() => document.getElementById(anchors[i])?.focus({ preventScroll: true }), 0) }}><span className="mono">0{i + 1}</span>{name}<ArrowUpRight /></a>)}</nav>
      <a className="mobile-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18} /></a>
    </div>}
  </>
}
