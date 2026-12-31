/**
 * Conteúdo de /outros-servicos (sites, landing pages e vídeos).
 *
 * PARA COLOCAR O MATERIAL DO RAFAEL:
 * - verticais: .mp4 em public/videos/, capa em public/images/servicos/, e preencher `verticals`;
 * Enquanto estiver `null`, o espaço reservado aparece só na prévia local, nunca no site publicado.
 */
import { CONTACT, waLink } from './site';
const W = (m: string) => waLink(m) ?? '/#contato';

export const PAGE = {
  path: '/outros-servicos',
  title: 'Sites, landing pages e vídeos | Quantum',
  description: 'Criação de sites, landing pages, edição de vídeos e vídeos com IA para empresas, especialistas e marcas. Conheça projetos reais e peça o seu orçamento.',
};
export const waBase = `https://wa.me/${CONTACT.whatsapp}?text=`;
export const quote = {
  site: W('Olá! Quero um orçamento para um site.'),
  landing: W('Olá! Quero a minha página única de R$ 494.'),
  pacote: W('Olá! Quero o pacote de 10 vídeos de R$ 494.'),
  video: W('Olá! Quero um vídeo de R$ 98.'),
  outros: W('Olá! Quero um orçamento de vídeos em outro formato ou quantidade.'),
  talk: W('Olá! Tenho um projeto em mente e quero conversar com a Quantum.'),
};

/** Abertura: projetos reais que passam sozinhos. `cor` é a cor da marca, usada no fundo. */
export const vitrine = [
  { name: 'Luiza Bassotto', kind: 'Site', cor: '#5c0a18', pc: '/images/servicos/luiza.webp', cel: '/images/servicos/luiza-m.webp', video: 'luiza' },
  { name: 'Destrave Sistêmico', kind: 'Página de vendas', cor: '#3b0a45', pc: '/images/servicos/destrave.webp', cel: '/images/servicos/destrave-m.webp', video: 'destrave' },
  { name: 'Sítio Hotel', kind: 'Site', cor: '#1f3d24', pc: '/images/servicos/sitio.webp', cel: '/images/servicos/sitio-m.webp', video: 'sitio' },
  { name: 'Showroom Explained', kind: 'Página de vendas', cor: '#6b4420', pc: '/images/servicos/relogio.webp', cel: '/images/home/relogio-mlong.webp', video: 'relogio' },
];

/** `h`: altura da captura em px, para o quadro percorrer o site inteiro. */
export const sites = [
  { id: 'sitio', name: 'Sítio Hotel', kind: 'Site de hotel', href: 'https://www.sitiohotel.com.br/', h: 4600 },
  { id: 'luiza', name: 'Luiza Bassotto', kind: 'Site de médica-veterinária', href: 'https://www.luizabassotto.com.br/', h: 5000 },
];
export const siteItems = ['Design personalizado, feito para o seu negócio', 'Perfeito no celular e no computador', 'Quantas páginas você precisar', 'Preparado para o Google (SEO) e para as respostas de inteligência artificial (GEO)'];

/** Por que o site não tem preço fixo. */
export const custoSite = [
  { t: 'Número de páginas', d: 'Um site com 3 páginas dá menos trabalho do que um com 15' },
  { t: 'Funções', d: 'Reservas, catálogo, cardápio ou área de clientes aumentam a complexidade' },
  { t: 'Conteúdo', d: 'Textos e fotos prontos ou criados do zero' },
];
/** Preço da página única. Ao mudar o valor, mudar também a mensagem `quote.landing`. */
export const precoPagina = { vezes: '12x de', parcela: ['50', ',27'], vista: 'R$ 494', mensal: 'R$ 29', itens: ['Design personalizado', 'Perfeita no celular e no computador', 'Preparada para o Google e para as respostas de IA'] };
/** Preço dos vídeos. Ao mudar, mudar também as mensagens `quote.pacote` e `quote.video`. */
export const precoVideo = { qtd: 10, vezes: '12x de', parcela: ['50', ',27'], pacote: 'R$ 494', cada: 'R$ 49,40', umParcela: ['9', ',97'], um: 'R$ 98', limite: 'Para vídeos de até 1 minuto' };

/** Partes da página do Destrave: `y` é a posição na captura de celular (390px de largura). */
export const anatomy = [
  { t: 'Chama', d: 'Em segundos, a pessoa entende o que muda na vida dela', y: 0 },
  { t: 'Explica', d: 'Mostra o que ela vai receber, sem deixar dúvida', y: 790 },
  { t: 'Faz desejar', d: 'Cada parte traz mais um motivo para querer', y: 1890 },
  { t: 'Leva à compra', d: 'O botão aparece quando ela já quer dizer sim', y: 6140 },
];
export const pages = [
  { id: 'destrave', want: 'Um curso ou programa', name: 'Destrave Sistêmico', href: 'https://jessicasesti.com.br/destrave-sistemico-2/', rgb: '74, 12, 84' },
  { id: 'relogio', want: 'Um produto digital', name: 'Showroom Explained', href: 'https://watches.qgd.digital/', rgb: '150, 104, 52' },
  { id: 'cozy', want: 'Uma hospedagem', name: 'Cozy Gem', href: 'https://ondeficar.app.br/cozy-gem-porto-alegre/', rgb: '196, 84, 24' },
];
export const pageTypes = ['Apresentação de especialistas e profissionais liberais', 'Apresentação de negócios e serviços', 'Vendas de produtos físicos e digitais', 'Lançamentos', 'Captação de clientes'];

export const videoTypes = [
  { t: 'Redes sociais', d: 'Reels, stories e TikTok para a sua marca ser vista e lembrada' },
  { t: 'Institucional e comercial', d: 'Para apresentar a sua empresa e o que ela oferece' },
  { t: 'Anúncios e campanhas', d: 'Para divulgar uma oferta, um produto ou um lançamento' },
  { t: 'Conteúdo educativo', d: 'Para especialistas que ensinam o que sabem' },
];
export interface Clip { src: string; poster: string; alt: string }
export const verticals: (Clip | null)[] = [
  { src: '/videos/luiza.mp4', poster: '/images/servicos/luiza-v.webp', alt: 'Vídeo vertical: um cão e um gato apresentam o trabalho da veterinária Luiza Bassotto' },
  { src: '/videos/edicao-imovel.mp4', poster: '/images/home/edicao-imovel.webp', alt: 'Vídeo vertical: um terreno vazio vira projeto, casa pronta e a vida dentro dela' },
  { src: '/videos/destrave.mp4', poster: '/images/servicos/destrave-v.webp', alt: 'Vídeo vertical: chamada para o programa Destrave Sistêmico' },
];
