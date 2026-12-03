import { MessageCircle } from 'lucide-react'
import { createWhatsAppUrl } from '../config/siteConfig.js'

export function WhatsAppButton({ label = 'Fale pelo WhatsApp', messageKey = 'general', className = '' }) {
  const url = createWhatsAppUrl(messageKey)
  const classes = `button button-whatsapp ${className}`.trim()

  if (!url) {
    return <span className={`${classes} button-disabled`} aria-disabled="true"><MessageCircle size={18} aria-hidden="true" />WhatsApp pendente</span>
  }

  return (
    <a className={classes} href={url} target="_blank" rel="noreferrer" aria-label={`${label}, abre uma nova conversa no WhatsApp`}>
      <MessageCircle size={18} aria-hidden="true" />{label}
    </a>
  )
}