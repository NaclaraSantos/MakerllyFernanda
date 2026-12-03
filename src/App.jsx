import { Fragment, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Quote,
  ScanFace,
  Sparkles,
} from 'lucide-react'
import heroPortrait from './assets/WhatsApp Image 2026-12-02 at 17.17.24 (1).jpeg'
import aboutPortrait from './assets/WhatsApp Image 2026-12-02 at 17.18.08.jpeg'
import aboutDetailPortrait from './assets/WhatsApp Image 2026-12-02 at 17.17.24.jpeg'
import { FAQ } from './components/FAQ.jsx'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { ProcedureCard } from './components/ProcedureCard.jsx'
import { Reveal } from './components/Reveal.jsx'
import { WhatsAppButton } from './components/WhatsAppButton.jsx'
import { siteConfig } from './config/siteConfig.js'
import { faqItems } from './data/faq.js'
import { procedures } from './data/procedures.js'
import { resultCases } from './data/results.js'
import './App.css'
import './animations.css'

const procedureIcons = {
  'toxina-botulinica': Sparkles,
  'harmonizacao-facial': ScanFace,
  'aplicacao-de-vasinhos': HeartHandshake,
}

const heroTitleParts = [
  { text: 'Cuidado estético com' },
  { text: 'informação', emphasis: true },
  { text: 'e acolhimento.' },
]

// Divide o título em palavras para animar uma a uma (efeito de entrada do hero)
function AnimatedTitle({ parts }) {
  let index = 0
  return parts.map((part) => {
    const words = part.text.split(' ').map((word) => {
      const current = index++
      return (
        <Fragment key={current}>
          <span className="word">
            <span className="word-inner" style={{ '--i': current }}>{word}</span>
          </span>{' '}
        </Fragment>
      )
    })
    return part.emphasis ? <em key={part.text}>{words}</em> : <Fragment key={part.text}>{words}</Fragment>
  })
}

function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  )
}

function App() {
  const { professional, contact } = siteConfig
  const [activeResultIndex, setActiveResultIndex] = useState(0)
  const activeResult = resultCases[activeResultIndex]

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 hero-copy">
                <p className="eyebrow"><span className="eyebrow-mark" /> Enfermagem e estética</p>
                <h1 id="hero-title" className="hero-title"><AnimatedTitle parts={heroTitleParts} /></h1>
                <p className="hero-intro">
                  Um espaço para conversar sobre procedimentos com atenção individual,
                  expectativas realistas e clareza em cada etapa.
                </p>
                <div className="hero-actions">
                  <WhatsAppButton label="Converse comigo" />
                  <a className="button button-outline" href="#procedimentos">
                    Conheça os procedimentos <ArrowDown size={17} aria-hidden="true" />
                  </a>
                </div>
                <p className="hero-note">
                  <BadgeCheck size={18} aria-hidden="true" />
                  Cada indicação depende de avaliação individual.
                </p>
                <ul className="hero-facts" aria-label="Destaques">
                  <li>{professional.title} · Pós-graduada em estética</li>
                  <li>Atendimento em Nova Lima, MG</li>
                  <li>Avaliação individual antes de qualquer procedimento</li>
                </ul>
              </div>
              <div className="col-lg-6">
                <figure className="portrait-stage">
                  <img
                    className="hero-portrait"
                    src={heroPortrait}
                    alt={`Retrato profissional de ${professional.name}`}
                    fetchPriority="high"
                  />
                  <figcaption className="portrait-caption">
                    <span className="portrait-caption-name">{professional.name}</span>
                    <span>{professional.title} · Estética</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="sobre" aria-labelledby="about-title">
          <div className="container">
            <div className="row align-items-center g-5">
              <Reveal className="col-lg-5" variant="left">
                <figure className="about-portrait-wrap">
                  <img
                    className="about-portrait"
                    src={aboutPortrait}
                    alt={`Retrato de ${professional.name}`}
                    loading="lazy"
                  />
                  <img
                    className="about-detail-portrait"
                    src={aboutDetailPortrait}
                    alt={`Outro retrato de ${professional.name}`}
                    loading="lazy"
                  />
                  <figcaption className="about-age">{professional.age} anos</figcaption>
                </figure>
              </Reveal>
              <Reveal className="col-lg-7 about-copy" variant="right" delay={150}>
                <p className="eyebrow">Sobre mim</p>
                <h2 id="about-title">Prazer, sou {professional.name}.</h2>
                <p className="about-lead">
                  Sou {professional.title.toLowerCase()} e acredito que cuidado estético
                  também começa com escuta, informação e respeito à individualidade.
                </p>
                <p>
                  Meu objetivo é conversar com você sobre possibilidades, esclarecer
                  dúvidas e construir uma experiência responsável, sem promessas prontas.
                </p>
                <div className="qualification-block">
                  <h3>Formação</h3>
                  <ul className="qualification-list">
                    {professional.qualifications.map((qualification) => (
                      <li key={qualification}>
                        <BadgeCheck size={19} aria-hidden="true" />
                        <span>{qualification}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {contact.serviceRegion && (
                  <p className="region-note">Atendimento em {contact.serviceRegion}</p>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        <section className="procedures-section section-pad" id="procedimentos" aria-labelledby="procedures-title">
          <div className="container">
            <SectionHeading
              id="procedures-title"
              eyebrow="Procedimentos"
              title="Informação antes de qualquer escolha."
              description="Conheça as áreas de atendimento e converse comigo para esclarecer dúvidas sobre cada procedimento."
            />
            <div className="row g-4 procedure-grid">
              {procedures.map((procedure, index) => (
                <Reveal className="col-md-6 col-lg-4" key={procedure.id} delay={index * 130}>
                  <ProcedureCard
                    procedure={procedure}
                    number={`0${index + 1}`}
                    Icon={procedureIcons[procedure.id] ?? Sparkles}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="results-section section-pad" id="resultados" aria-labelledby="results-title">
          <div className="container">
            <div className="row align-items-center g-5 results-layout">
              <div className="col-lg-5 results-copy">
                <SectionHeading
                  id="results-title"
                  eyebrow="Resultados e depoimentos"
                  title="Um registro real, com cuidado e transparência."
                  description="Cada pessoa responde de forma única e os resultados podem variar. Os registros são divulgados somente com autorização."
                />
                <Reveal delay={200}>
                  <article className="testimonial-placeholder">
                    <Quote size={28} aria-hidden="true" />
                    <p className="placeholder-label">Depoimentos</p>
                    <p>Relatos reais serão incluídos aqui somente após confirmação e autorização para divulgação.</p>
                    <span className="testimonial-rule" aria-hidden="true" />
                  </article>
                </Reveal>
              </div>
              <Reveal className="col-lg-7 results-card-column" variant="right" delay={150}>
                {activeResult ? (
                  <div
                    className="result-carousel"
                    role="region"
                    aria-label="Resultados de antes e depois"
                    aria-roledescription="carrossel"
                  >
                    <article
                      className="result-case"
                      aria-label={`${activeResult.label}, registro ${activeResultIndex + 1} de ${resultCases.length}`}
                      key={activeResult.id}
                    >
                      <div className="result-case-heading">
                        <div>
                          <p className="placeholder-label">Resultados reais</p>
                          <h3>{activeResult.label}</h3>
                        </div>
                        <span>Antes e depois</span>
                      </div>
                      <div className="comparison-placeholders" role="group" aria-label={activeResult.label}>
                        <figure className="comparison-frame">
                          <img src={activeResult.before} alt={activeResult.beforeAlt} loading="lazy" />
                          <figcaption>Antes</figcaption>
                        </figure>
                        <figure className="comparison-frame">
                          <img src={activeResult.after} alt={activeResult.afterAlt} loading="lazy" />
                          <figcaption>Depois</figcaption>
                        </figure>
                      </div>
                      <div className="result-case-footer">
                        <p aria-live="polite" aria-atomic="true">
                          <span>{String(activeResultIndex + 1).padStart(2, '0')}</span>
                          {' / '}
                          {String(resultCases.length).padStart(2, '0')}
                        </p>
                        <nav className="result-carousel-controls" aria-label="Navegar pelos resultados">
                          <button
                            type="button"
                            aria-label="Ver resultado anterior"
                            onClick={() => setActiveResultIndex((index) => Math.max(0, index - 1))}
                            disabled={activeResultIndex === 0}
                          >
                            <ChevronLeft size={18} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label="Ver próximo resultado"
                            onClick={() => setActiveResultIndex((index) => Math.min(resultCases.length - 1, index + 1))}
                            disabled={activeResultIndex === resultCases.length - 1}
                          >
                            <ChevronRight size={18} aria-hidden="true" />
                          </button>
                        </nav>
                        <WhatsAppButton label="Agendar avaliação" className="button-outline button-small" />
                      </div>
                      <p className="result-case-disclaimer">
                        Resultados e indicações variam de pessoa para pessoa.
                      </p>
                    </article>
                  </div>
                ) : (
                  <article className="results-placeholder results-empty">
                    <span className="placeholder-label">Resultados</span>
                    <p>Em breve, registros reais divulgados com autorização das pacientes e com todo o cuidado que cada caso merece.</p>
                    <WhatsAppButton label="Ver mais no WhatsApp" className="button-outline button-small" />
                  </article>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        <FAQ items={faqItems} />

        <section className="contact-section section-pad" id="contato" aria-labelledby="contact-title">
          <div className="container">
            <div className="row align-items-center g-4">
              <Reveal className="col-lg-8">
                <p className="eyebrow">Contato e agendamento</p>
                <h2 id="contact-title">Vamos conversar sobre o que faz sentido para você?</h2>
                <p>Consulte disponibilidade, valores e informações sobre os procedimentos diretamente pelo WhatsApp.</p>
                {contact.serviceRegion && (
                  <p className="contact-location">{contact.locationNote} {contact.serviceRegion}</p>
                )}
              </Reveal>
              <Reveal className="col-lg-4 contact-action" delay={200}>
                <WhatsAppButton label="Chamar no WhatsApp" className="button-light" />
                <a className="contact-secondary" href="#procedimentos">
                  Voltar aos procedimentos <ArrowRight size={16} aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton label="WhatsApp" className="button-float" />
    </>
  )
}

export default App
