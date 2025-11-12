
import type { City } from './types';

export const CITIES: City[] = [
  {
    id: 'cananeia',
    name: 'Cananéia',
    image: 'https://picsum.photos/seed/cananeia/800/600',
    spots: [
      { id: 'cardoso', name: 'Ilha do Cardoso', image: 'https://picsum.photos/seed/cardoso/600/400' },
      { id: 'centro_cananeia', name: 'Centro Histórico de Cananéia', image: 'https://picsum.photos/seed/centro_cananeia/600/400' },
      { id: 'pitu', name: 'Cachoeira do Pitu', image: 'https://picsum.photos/seed/pitu/600/400' },
      { id: 'ariri', name: 'Vila do Ariri', image: 'https://picsum.photos/seed/ariri/600/400' },
    ],
  },
  {
    id: 'ilha_comprida',
    name: 'Ilha Comprida',
    image: 'https://picsum.photos/seed/ilha_comprida/800/600',
    spots: [
      { id: 'boqueirao', name: 'Praia do Boqueirão', image: 'https://picsum.photos/seed/boqueirao/600/400' },
      { id: 'pedrinhas', name: 'Vila de Pedrinhas', image: 'https://picsum.photos/seed/pedrinhas/600/400' },
      { id: 'juruva', name: 'Dunas de Juruvaúva', image: 'https://picsum.photos/seed/juruva/600/400' },
      { id: 'trincheira', name: 'Trilha do Lixo na Trincheira', image: 'https://picsum.photos/seed/trincheira/600/400' },
    ],
  },
  {
    id: 'iguape',
    name: 'Iguape',
    image: 'https://picsum.photos/seed/iguape/800/600',
    spots: [
      { id: 'basilica', name: 'Basílica do Senhor Bom Jesus', image: 'https://picsum.photos/seed/basilica/600/400' },
      { id: 'centro_iguape', name: 'Centro Histórico de Iguape', image: 'https://picsum.photos/seed/centro_iguape/600/400' },
      { id: 'mar_pequeno', name: 'Mar Pequeno (Lagamar)', image: 'https://picsum.photos/seed/mar_pequeno/600/400' },
      { id: 'praia_juréia', name: 'Praia da Juréia', image: 'https://picsum.photos/seed/praia_jureia/600/400' },
    ],
  },
    {
    id: 'regiao',
    name: 'Região',
    image: 'https://picsum.photos/seed/regiao/800/600',
    spots: [
      { id: 'caverna', name: 'Caverna do Diabo', image: 'https://picsum.photos/seed/caverna/600/400' },
      { id: 'salto_morato', name: 'Salto Morato (Guaraqueçaba)', image: 'https://picsum.photos/seed/salto_morato/600/400' },
    ],
  },
];
