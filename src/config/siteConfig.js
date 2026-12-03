export const siteConfig = {
  professional: {
    name: 'Makerlly Fernanda',
    age: 29,
    title: 'Enfermeira',
    // Preencha com o registro no conselho (ex.: 'COREN-MG 000000'). Aparece no rodapé.
    registration: '',
    qualifications: [
      'Pós-graduação em Saúde e Estética Avançada',
      'Pós-graduação em Estética e Cosmetologia',
    ],
  },
  contact: {
    whatsappNumber: '553187735171',
    instagramUrl: 'https://www.instagram.com/makerllyhof',
    serviceRegion: 'Nova Lima, Minas Gerais, Brasil',
    locationNote:
      'Atendimentos realizados exclusivamente na clínica onde a profissional atua.',
  },
  whatsappMessages: {
    general:
      'Olá! Acessei seu site e gostaria de saber mais sobre seus procedimentos e valores.',
    toxinaBotulinica:
      'Olá! Acessei seu site e gostaria de saber mais sobre toxina botulínica e valores.',
    harmonizacaoFacial:
      'Olá! Acessei seu site e gostaria de saber mais sobre harmonização facial e valores.',
    aplicacaoDeVasinhos:
      'Olá! Acessei seu site e gostaria de saber mais sobre aplicação de vasinhos e valores.',
  },
}
 
export function createWhatsAppUrl(messageKey = 'general') {
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, '')

  if (!phone) return null

  const message = siteConfig.whatsappMessages[messageKey]
    ?? siteConfig.whatsappMessages.general

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function getInstagramUrl() {
  return siteConfig.contact.instagramUrl || null
}