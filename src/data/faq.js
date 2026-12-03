// status 'needs-professional-review': texto geral escrito como sugestão; a profissional deve revisar.
export const faqItems = [
  {
    id: 'contraindicacoes',
    question: 'Quais são as contraindicações dos procedimentos?',
    answer:
      'Variam conforme o procedimento e a pessoa. Gestação, amamentação, infecções ativas na região, alergias e certas condições de saúde ou medicamentos costumam exigir atenção especial. Por isso, antes de qualquer indicação há uma conversa sobre o seu histórico completo.',
    status: 'needs-professional-review',
  },
  {
    id: 'cuidados-posteriores',
    question: 'Quais cuidados devem ser tomados após os procedimentos?',
    answer:
      'Os cuidados dependem de cada procedimento e são explicados individualmente ao final do atendimento. Siga as orientações recebidas e, se notar algo diferente do que foi combinado, entre em contato para ser orientada.',
    status: 'needs-professional-review',
  },
  {
    id: 'valores',
    question: 'Quanto custa cada procedimento?',
    answer:
      'Os valores dependem da avaliação de cada caso e são informados diretamente pela profissional. Consulte valores e disponibilidade pelo WhatsApp.',
    status: 'ready',
    whatsappMessageKey: 'general',
  },
  {
    id: 'formas-de-pagamento',
    question: 'Quais formas de pagamento são aceitas?',
    answer:
      'As formas de pagamento disponíveis são informadas no atendimento. Pergunte pelo WhatsApp e receba todas as opções.',
    status: 'ready',
    whatsappMessageKey: 'general',
  },
]
