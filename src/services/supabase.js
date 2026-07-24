import { img } from "framer-motion/client";
import natacaoImg from '../assets/natacao.png'
import saunaImg from '../assets/saunacard.jpg'
import futvoleiImg from '../assets/futvoleicard.jpg'

export function getClubHighlights() {
  return [
    {
      id: 1,
      name: 'Sauna',
      img: saunaImg,
      description: 'Sauna.',
    },
    {
      id: 2,
      name: 'Futvôlei',
      img: futvoleiImg,
      description: 'Sessões dinâmicas e encontros em equipe com muita energia.',
    },
    {
      id: 3,
      name: 'Natação',
      img: natacaoImg,
      description: 'Aulas e treinos para quem busca movimento e bem-estar.',
    },
  ]
}
