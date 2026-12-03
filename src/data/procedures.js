import toxinaBotulinicaImage from '../assets/toxina_butulinica.jpeg'
import harmonizacaoFacialImage from '../assets/harmonizacao_facial.jpeg'
import aplicacaoDeVasinhosImage from '../assets/aplicacao_de_vasinhos.jpeg'

export const procedures = [
  {
    id: 'toxina-botulinica',
    name: 'Toxina botulínica',
    description:
      'Procedimento indicado para suavizar linhas de expressão. Na avaliação, conversamos sobre indicação, riscos e expectativas para entender se faz sentido no seu caso.',
    image: toxinaBotulinicaImage,
    imageAlt: 'Frasco de toxina botulínica',
    whatsappMessageKey: 'toxinaBotulinica',
  },
  {
    id: 'harmonizacao-facial',
    name: 'Harmonização facial',
    description:
      'Conjunto de procedimentos que busca equilíbrio e naturalidade ao rosto. O plano é definido após avaliação individual, com explicação das técnicas, cuidados e limites.',
    image: harmonizacaoFacialImage,
    imageAlt: 'Preparação de procedimento de harmonização facial',
    whatsappMessageKey: 'harmonizacaoFacial',
  },
  {
    id: 'aplicacao-de-vasinhos',
    name: 'Aplicação de vasinhos',
    description:
      'Tratamento voltado a vasos finos aparentes, comuns nas pernas. Indicação, técnica, riscos e cuidados são explicados na avaliação individual.',
    image: aplicacaoDeVasinhosImage,
    imageAlt: 'Seringa utilizada em procedimento estético',
    whatsappMessageKey: 'aplicacaoDeVasinhos',
  },
]
