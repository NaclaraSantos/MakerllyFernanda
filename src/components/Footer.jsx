import { ArrowUpRight, Camera } from 'lucide-react'
import brandLogo from '../assets/logo-unified.png'
import { getInstagramUrl, siteConfig } from '../config/siteConfig.js'
import { WhatsAppButton } from './WhatsAppButton.jsx'

const footerLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#procedimentos', label: 'Procedimentos' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#faq', label: 'Perguntas frequentes' },
  { href: '#contato', label: 'Contato' },
]
const currentYear = new Date().getFullYear()

export function Footer() {
  const instagramUrl = getInstagramUrl()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a className="footer-brand" href="#inicio">
            <img
              className="brand-logo"
              src={brandLogo}
              alt={`${siteConfig.professional.name} — Estética Avançada`}
            />
          </a>
          <nav className="footer-links" aria-label="Navegação do rodapé">
            {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <div className="footer-social">
            {instagramUrl ? <a href={instagramUrl} target="_blank" rel="noreferrer"><Camera size={17} aria-hidden="true" />Instagram<ArrowUpRight size={14} aria-hidden="true" /></a> : <span>Instagram pendente de configuração</span>}
            <WhatsAppButton label="WhatsApp" className="button-small footer-whatsapp" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} {siteConfig.professional.name}{siteConfig.professional.registration && ` · ${siteConfig.professional.registration}`}</span>
          <span>Informações do site não substituem avaliação profissional individual.</span>
        </div>
      </div>
    </footer>
  )
}