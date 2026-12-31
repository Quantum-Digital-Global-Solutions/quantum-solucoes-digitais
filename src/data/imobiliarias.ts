/**
 * Conteúdo de /solucoes-para-imobiliarias. Copy enviada pela Roselle (dezembro de 2026).
 *
 * Vídeos: .mp4 e capa .webp com o mesmo nome em public/videos/imoveis/.
 * Os do Montes Altos mostram a Imobiliária Wesz; a Roselle confirmou a autorização por escrito (31/12/2026).
 * Landing page: preencher `landing` com as capturas (desktop e celular) e o link.
 */
import { waLink } from './site';
const W = (m: string) => waLink(m) ?? '/#contato';

export const PAGE = {
  path: '/solucoes-para-imobiliarias',
  title: 'Soluções digitais para o mercado imobiliário | Quantum',
  description: 'Vídeos imobiliários e landing pages para lançamentos: experiências digitais que valorizam imóveis, dão vida a empreendimentos e despertam o desejo de compra.',
};

export const quote = {
  pacote: W('Olá! Quero o pacote de 4 vídeos imobiliários de R$ 998.'),
  video: W('Olá! Quero um vídeo imobiliário de R$ 350.'),
  outros: W('Olá! Quero consultar as condições para vídeos imobiliários diferentes ou com mais tempo.'),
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

export const videos = [
  { id: 'montes-altos-lote-66', nome: 'Venda de lote', alt: 'Vídeo de um lote à venda no Residencial Montes Altos' },
  { id: 'montes-altos-obra-e-casa', nome: 'Da obra à casa pronta', alt: 'Vídeo do loteamento em obra e da corretora mostrando a casa' },
  { id: 'pavilhao-aluga-se', nome: 'Aluguel de pavilhão comercial', alt: 'Vídeo de um pavilhão comercial para alugar' },
];
export const precoVideo = { qtd: 4, vezes: '12x de', parcela: ['101', ',55'], pacote: 'R$ 998', cada: 'R$ 249,50', umParcela: ['35', ',62'], um: 'R$ 350', limite: 'Para vídeos de até 1 minuto' };

export const landing: { desktop: string; mobile: string; url: string; alt: string } | null = null;

/** Passeios 3D em public/passeio (pasta entregue pronta; não renomear arquivos). Projetos fictícios. */
export const passeios = [
  { nome: 'Condomínio Órbita', d: 'Ande pelas ruas, escolha um lote e entre na casa', acao: 'Passear pelo condomínio', href: '/passeio/condominio/', img: '/passeio/capa-condominio.webp', alt: 'Condomínio em 3D com lago, calçadão e casas' },
  { nome: 'Edifício Prumo', d: 'Abra cada andar, escolha a unidade e veja a vista da sacada', acao: 'Visitar o prédio', href: '/passeio/predio/', img: '/passeio/capa-predio.webp', alt: 'Prédio em 3D visto da rua, com lojas no térreo e sacadas' },
];
