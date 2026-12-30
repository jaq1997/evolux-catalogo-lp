'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/site'
import { ContactLink } from './contact-link'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1100px)')
    const resize = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    desktop.addEventListener('change', resize)
    return () => {
      window.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
      desktop.removeEventListener('change', resize)
    }
  }, [open])

  return (
    <header ref={header} className="site-header">
      <div className="shell header-inner">
        <a href="#top" aria-label="Evolux360 — início" onClick={() => setOpen(false)}>
          <Image src="/logo-com-tagline.svg" alt="Evolux360" width={168} height={50} priority />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV_LINKS.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-contact"><ContactLink /></div>
        <button ref={toggle} className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav shell" aria-label="Navegação mobile" hidden={!open}>
        {NAV_LINKS.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <ContactLink />
      </nav>
    </header>
  )
}
