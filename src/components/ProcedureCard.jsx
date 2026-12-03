import { ArrowUpRight } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton.jsx'

export function ProcedureCard({ procedure, number, Icon }) {
  return (
    <article className="procedure-card">
      <div className="procedure-art">
        <span className="procedure-number">{number}</span>
        {procedure.image ? <img src={procedure.image} alt={procedure.imageAlt} loading="lazy" /> : (
          <div className="procedure-image-placeholder" aria-hidden="true">
            <Icon size={38} strokeWidth={1.3} />
          </div>
        )}
      </div>
      <div className="procedure-content">
        <h3>{procedure.name}</h3>
        <p>{procedure.description}</p>
        <div className="procedure-actions">
          <a className="text-link" href="#faq">Saiba mais <ArrowUpRight size={16} aria-hidden="true" /></a>
          <WhatsAppButton label="Consultar informações e valores" messageKey={procedure.whatsappMessageKey} className="button-small" />
        </div>
      </div>
    </article>
  )
}