/**
 * Conteúdo de /solucoes-para-imobiliarias. Copy enviada pela Roselle (dezembro de 2026).
 *
 * PARA COLOCAR O MATERIAL DO RAFAEL:
 * - vídeos: arquivo .mp4 vertical em public/videos/ e capa em public/images/imoveis/, e preencher `reels`;
 * - landing page: preencher `landing` com as capturas (desktop e celular) e o link.
 * Enquanto estiver `null`, o espaço reservado aparece só na prévia local, nunca no site publicado.
 */
import { waLink } from './site';
const W = (m: string) => waLink(m) ?? '/#contato';

export const PAGE = {
  path: '/solucoes-para-imobiliarias',
  title: 'Soluções digitais para o mercado imobiliário | Quantum',
  description: 'Vídeos imobiliários e landing pages para lançamentos: experiências digitais que valorizam imóveis, dão vida a empreendimentos e despertam o desejo de compra.',
};

export const quote = {
  video: W('Olá! Quero um orçamento de vídeos imobiliários.'),
  landing: W('Olá! Quero um orçamento de landing page para um lançamento imobiliário.'),
  talk: W('Olá! Trabalho com imóveis e quero conversar com a Quantum.'),
};

const H = '/images/home/', I = '/images/imoveis/';
/** Cada frase comanda um antes e depois. `ag`/`bg`: a mesma foto em 2880px ou mais, para telas de alta definição. */
export const possibilities: { from: string; to: string; a: string; b: string; ag?: string; bg?: string; alt: string }[] = [
  { from: 'Um terreno vazio pode representar', to: 'a casa dos sonhos de uma família', a: `${H}terreno-vazio.webp`, b: `${H}terreno-casa.webp`, ag: `${I}lote-g.webp 2880w`, bg: `${I}casa-g.webp 3200w`, alt: 'Um terreno vazio e a casa que pode existir nele' },
  { from: 'Um imóvel comercial,', to: 'o próximo grande negócio de um empreendedor', a: `${I}loja-antes.webp`, b: `${I}loja-depois.webp`, alt: 'Uma loja vazia e a mesma loja como cafeteria' },
  { from: 'Um empreendimento ainda no papel,', to: 'um novo estilo de vida', a: `${I}bairro-antes.webp`, b: `${I}bairro-depois.webp`, alt: 'Um loteamento de terra e o mesmo bairro pronto' },
];

export interface Reel { src: string; poster: string; alt: string }
export const reels: (Reel | null)[] = [
  { src: '/videos/edicao-imovel.mp4', poster: '/images/home/edicao-imovel.webp', alt: 'Vídeo vertical: um terreno vazio vira projeto, casa pronta e a vida dentro dela' },
  null,
  null,
  null,
];

export const landing: { desktop: string; mobile: string; url: string; alt: string } | null = null;

/** Passeios 3D em public/passeio (pasta entregue pronta; não renomear arquivos). Projetos fictícios. */
export const passeios = [
  { nome: 'Condomínio Órbita', d: 'Ande pelas ruas, escolha um lote e entre na casa', acao: 'Passear pelo condomínio', href: '/passeio/condominio/', img: '/passeio/capa-condominio.webp', alt: 'Condomínio em 3D com lago, calçadão e casas' },
  { nome: 'Edifício Prumo', d: 'Abra cada andar, escolha a unidade e veja a vista da sacada', acao: 'Visitar o prédio', href: '/passeio/predio/', img: '/passeio/capa-predio.webp', alt: 'Prédio em 3D visto da rua, com lojas no térreo e sacadas' },
];
