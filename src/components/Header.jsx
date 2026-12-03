import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import brandLogo from '../assets/logo-unified.png'
import { siteConfig } from '../config/siteConfig.js'
import { WhatsAppButton } from './WhatsAppButton.jsx'

const navigation = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#procedimentos', label: 'Procedimentos' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const instagramUrl = siteConfig.contact.instagramUrl

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-lockup" href="#inicio" onClick={closeMenu}>
          <img
            className="brand-logo"
            src={brandLogo}
            alt={`${siteConfig.professional.name} — Estética Avançada`}
          />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((isOpen) => !isOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`primary-navigation${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Navegação principal">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          {instagramUrl && <a className="nav-instagram" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Abrir Instagram em uma nova aba"><ArrowUpRight size={16} aria-hidden="true" />Instagram</a>}
          <WhatsAppButton label="Agendar pelo WhatsApp" className="button-small" />
        </nav>
      </div>
    </header>
  )
}