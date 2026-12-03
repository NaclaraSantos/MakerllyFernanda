import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material'
import { ChevronDown } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { WhatsAppButton } from './WhatsAppButton.jsx'

export function FAQ({ items }) {
  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="row g-5">
          <Reveal className="col-lg-4 faq-intro" variant="left">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 id="faq-title">Informação clara para decidir com tranquilidade.</h2>
            <p>Se sua dúvida for específica, converse diretamente com a profissional.</p>
            <WhatsAppButton label="Tire sua dúvida" className="button-outline" />
          </Reveal>
          <Reveal className="col-lg-8 faq-list" variant="right" delay={150}>
            {items.map((item) => (
              <Accordion key={item.id} disableGutters elevation={0} square>
                <AccordionSummary expandIcon={<ChevronDown size={19} aria-hidden="true" />} aria-controls={`faq-panel-${item.id}`} id={`faq-header-${item.id}`}>
                  <span>{item.question}</span>
                </AccordionSummary>
                <AccordionDetails>
                  <p>{item.answer}</p>
                  {item.whatsappMessageKey && <WhatsAppButton label="Consultar valores pelo WhatsApp" messageKey={item.whatsappMessageKey} className="button-small" />}
                </AccordionDetails>
              </Accordion>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}