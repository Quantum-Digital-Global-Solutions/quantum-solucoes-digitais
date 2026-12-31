/**
 * Conteúdo de /posicionamento-digital/empresas. Texto da Roselle (31/12/2026).
 * "Veio" é uma empresa fictícia que atravessa a página: respostas → guia → vitrine pronta.
 */
import { waLink } from './site';
export const PAGE = {
  title: 'Posicionamento Digital Estratégico para Empresas | Quantum',
  description: 'Estratégia de posicionamento personalizada para comunicar os diferenciais da sua empresa, atrair os clientes certos e gerar novas oportunidades de venda.',
};
const cta = { label: 'Quero posicionar minha empresa', href: waLink('Olá! Quero posicionar minha empresa no digital com a Quantum.') ?? '/#contato' };
const FICTICIA = 'Veio é uma empresa fictícia, criada para demonstração';

export const mercado = [
  { t: 'pesquisam', d: 'Três empresas aparecem na mesma busca' },
  { t: 'comparam', d: 'Duas chamam atenção e ficam lado a lado' },
  { t: 'avaliam', d: 'Uma tem história. A outra mostra o que faz' },
  { t: 'formam uma opinião', d: 'A escolha acontece sem nenhuma conversa' },
];
const atuacao = ['Analisamos seu negócio', 'Identificamos oportunidades', 'Definimos uma direção estratégica', 'Desenvolvemos os principais elementos da sua presença digital'];

const perguntas = [
  { q: 'Quem são os clientes que sua empresa deseja atrair?', r: 'Famílias que estão montando ou reformando a casa' },
  { q: 'O que eles valorizam na hora de comprar?', r: 'Medida exata, prazo cumprido e confiança em quem entra na casa' },
  { q: 'Por que deveriam escolher sua empresa?', r: 'A mesma equipe desenha, fabrica e instala' },
  { q: 'Quais diferenciais precisam ser percebidos?', r: '28 anos de oficina própria e madeira escolhida peça por peça' },
  { q: 'Em quais canais digitais seu negócio precisa estar presente?', r: 'Instagram para mostrar, Google para ser encontrada, WhatsApp para atender' },
  { q: 'Como transformar interesse em oportunidades de venda?', r: 'Convidar para uma medição, em vez de só passar preço' },
];
const direcao = 'Móveis feitos por uma só equipe, do desenho à instalação, para quem quer montar a casa uma vez e montar bem';

const diagnostico = ['Análise do negócio, produtos e serviços', 'Mercado e concorrência', 'Cliente ideal, desejos e objeções', 'Diferenciais competitivos', 'Presença digital atual'];

export type Folha = { t: string } & ({ tipo: 'frase'; frase: string; nota: string } | { tipo: 'pares'; cab: [string, string]; pares: [string, string][] } | { tipo: 'lista'; itens: string[] } | { tipo: 'passos'; passos: [string, string][] });
const guia: Folha[] = [
  { t: 'Posicionamento da marca', tipo: 'frase', frase: 'A marcenaria que acompanha você do desenho à instalação', nota: 'O lugar que a Veio quer ocupar na cabeça do cliente' },
  { t: 'Proposta de valor', tipo: 'passos', passos: [['Para quem', 'Famílias que estão montando ou reformando a casa'], ['O que entrega', 'Móveis sob medida, com projeto e instalação'], ['O que muda', 'Um só responsável, do primeiro desenho ao último ajuste']] },
  { t: 'Narrativa e direcionamento de comunicação', tipo: 'pares', cab: ['Evitar', 'Dizer'], pares: [['Qualidade e excelência em móveis', 'A gente desenha, fabrica e instala'], ['Soluções personalizadas', 'Um armário que usa até o canto da parede'], ['Solicite um orçamento', 'Agende a medição da sua casa']] },
  { t: 'Argumentos de diferenciação e venda', tipo: 'pares', cab: ['Quando o cliente diz', 'A empresa mostra'], pares: [['Achei caro', 'Medição, projeto e instalação já estão incluídos'], ['E se atrasar?', 'Cada etapa tem data combinada'], ['Vi mais barato pronto', 'O pronto não usa todo o espaço da sua parede']] },
  { t: 'Canais digitais prioritários', tipo: 'passos', passos: [['Instagram', 'Mostrar os trabalhos e despertar o desejo'], ['Google', 'Aparecer para quem já está procurando'], ['WhatsApp', 'Receber o contato e agendar a medição']] },
  { t: 'Linhas editoriais', tipo: 'lista', itens: ['Casas entregues', 'Dentro da oficina', 'Dúvidas de quem vai reformar', 'O antes e o depois'] },
  { t: 'Jornada de compra e estratégia de conversão', tipo: 'passos', passos: [['Descobre', 'Vê uma cozinha pronta no Instagram'], ['Confia', 'Entende as etapas e conhece a oficina'], ['Decide', 'Abre o link da bio e agenda a medição']] },
  { t: 'Banco de ideias de conteúdo', tipo: 'lista', itens: ['O que medir antes de pedir um orçamento', 'Por que esta gaveta não faz barulho', 'Uma cozinha pequena, vista por dentro', 'Três erros de quem compra o armário antes da obra'] },
  { t: 'Plano de ação', tipo: 'passos', passos: [['Primeiro', 'Publicar a nova bio, o link e os destaques'], ['Depois', 'Fixar os posts que apresentam a empresa'], ['Em seguida', 'Começar pelas ideias do banco de conteúdo']] },
];

const vitrine = [
  { t: 'Bio do Instagram', d: 'Quem chega entende o que a empresa faz, para quem e qual é o próximo passo' },
  { t: 'Estruturação do link da bio', d: 'Definição dos links, textos, chamadas para ação e caminhos de conversão adequados à estratégia do negócio' },
  { t: 'De 1 a 3 posts fixados', d: 'As primeiras publicações que a pessoa vê apresentam a empresa' },
  { t: 'Até 4 destaques estratégicos', d: 'As respostas que o cliente procura antes de entrar em contato' },
];

const etapas = [
  { t: 'Mapeamento', d: 'Você nos apresenta sua empresa, seus desafios e objetivos comerciais.' },
  { t: 'Desenvolvimento', d: 'Analisamos seu negócio e construímos sua estratégia individualmente.' },
  { t: 'Implantação', d: 'Desenvolvemos os elementos essenciais da sua presença digital.' },
  { t: 'Entrega e suporte', d: 'Você recebe sua estratégia, os materiais desenvolvidos e 30 dias de suporte para esclarecer dúvidas sobre sua aplicação.' },
];
export const preco = {
  vista: 'R$ 1.493', vezes: '12x de', parcela: ['151', ',93'],
  itens: ['Diagnóstico individual do negócio', 'Guia Estratégico de Posicionamento Digital', 'Banco de ideias de conteúdo', 'Implantação da vitrine digital', 'Entrega em até 30 dias', '30 dias de suporte após a entrega'],
};
const duvidas = [
  { q: 'Minha empresa precisa já estar presente nas redes sociais?', r: 'Não. Desenvolvemos estratégias tanto para empresas que estão começando sua presença digital quanto para aquelas que já possuem canais digitais, mas ainda não contam com um direcionamento estratégico.' },
  { q: 'Vocês vão produzir nossos conteúdos continuamente?', r: 'Não. Nosso trabalho é desenvolver a estratégia, entregar um banco de ideias de conteúdo e produzir os materiais previstos na implantação inicial. Caso sua empresa precise de edição de vídeos, esse serviço poderá ser contratado separadamente.' },
  { q: 'E se minha empresa precisar de um site ou landing page?', r: 'Durante a análise estratégica, identificamos quais soluções fazem sentido para seu negócio. Sites, landing pages e outras ferramentas digitais poderão ser contratados separadamente.' },
  { q: 'Precisamos gravar vídeos?', r: 'Isso depende da estratégia definida para sua empresa. Caso os materiais da implantação inicial exijam gravações, você receberá os roteiros e direcionamentos necessários.' },
  { q: 'A estratégia é personalizada para meu segmento?', r: 'Sim. Analisamos individualmente sua empresa, seu mercado, seus clientes e seus objetivos comerciais.' },
];

/* ——— o que cada parte da página recebe (a de especialistas usa os mesmos formatos) ——— */
type QR = { q: string; r: string };
type TD = { t: string; d: string };
export interface Estrategia {
  titulo: string; intro: string[]; exemplo: string; nome: string; ficticia: string; perguntas: QR[]; direcao: string; fim: [string, string];
  entrega: string; textoDiagnostico: string; diagnostico: string[]; mapa: { t: string; b: string; l: string; r: string; legenda: string };
  textoGuia: string; guia: Folha[]; tituloVitrine: string; textoVitrine: string; vitrine: TD[];
}
export interface Fechamento {
  cta: { label: string; href: string }; etapas: TD[]; chamada: [string, string]; preco: { vista: string; vezes: string; parcela: string[]; itens: string[] }; duvidas: QR[];
  oferta?: string;
  casos?: { nome: string; area?: string; grande?: boolean; texto: string; web: { src: string; alt: string }; cels: { src: string; alt: string; w: number; h: number; leg: string }[]; nota: string }[];
}
export const abertura = {
  nome: 'Posicionamento Digital Estratégico para Empresas',
  titulo: 'Ser bom no que sua empresa faz e saber vender isso no digital são competências diferentes',
  texto: 'Desenvolvemos uma estratégia de posicionamento personalizada para comunicar os diferenciais do seu negócio, atrair os clientes certos e gerar novas oportunidades de venda.',
  capa: ['Veio', 'Móveis sob medida'] as [string, string], porta: 'porta-empresa', ficticia: FICTICIA, cta,
};
export const espaco = {
  titulo: 'Administrar uma empresa já exige muito de você',
  textos: ['Entender de posicionamento, marketing, produção de conteúdo, plataformas digitais e comportamento do consumidor é outra atividade completamente diferente.', 'E contratar alguém para publicar conteúdos sem antes desenvolver uma estratégia não necessariamente resolve o problema.'],
  atuacao,
};
export const estrategia: Estrategia = {
  titulo: 'Estratégia antes da produção de conteúdo', intro: ['Antes de decidir o que publicar, precisamos entender:'],
  exemplo: 'Veio, móveis sob medida', nome: 'Veio', ficticia: FICTICIA, perguntas, direcao,
  fim: ['Negócios diferentes exigem estratégias diferentes', 'Não aplicamos fórmulas prontas. Desenvolvemos uma estratégia a partir da realidade da sua empresa.'],
  entrega: 'O que desenvolvemos para sua empresa',
  textoDiagnostico: 'Uma análise aprofundada do seu negócio para identificar oportunidades de posicionamento e atração de clientes.', diagnostico,
  mapa: { t: 'Mostra como trabalha', b: 'Só divulga preço', l: 'Móvel pronto', r: 'Sob medida', legenda: 'onde estão os concorrentes e qual espaço ninguém ocupou' },
  textoGuia: 'Uma direção clara para orientar a comunicação e as decisões digitais da sua empresa.', guia,
  tituloVitrine: 'Implantação da vitrine digital',
  textoVitrine: 'Não entregamos apenas um planejamento dizendo o que sua empresa precisa fazer. Desenvolvemos os principais elementos estratégicos da sua presença digital.', vitrine,
};
export const fechamento: Fechamento = {
  cta, etapas, preco, duvidas, chamada: ['Sua empresa entrega valor.', 'O digital precisa comunicar isso'],
  casos: [{
    nome: 'Sítio Hotel', texto: 'Bio, destaques, posts fixados e link da bio com a mesma identidade e um caminho claro até a reserva.', nota: 'O site não faz parte deste pacote',
    web: { src: '/images/home/sitio-top.webp', alt: 'Página inicial do site do Sítio Hotel' },
    cels: [
      { src: '/images/home/sitio-instagram.webp', alt: 'Instagram do Sítio Hotel, com bio, destaques e três posts fixados', w: 560, h: 1138, leg: 'Instagram' },
      { src: '/images/home/sitio-bio.webp', alt: 'Página do link da bio do Sítio Hotel, com botões para reservar, falar no WhatsApp e ver eventos', w: 780, h: 1688, leg: 'Link da bio' },
    ],
  }],
};
