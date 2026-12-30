/**
 * Conteúdo da Home e da /bio (dezembro de 2026).
 * Base: copy enviada pela Roselle. Sem números, resultados ou promessas inventadas.
 * Conceito: a Quantum é preto e branco; a cor vem do trabalho de cada cliente.
 */
import { waLink } from './site';

const W = (m: string) => waLink(m) ?? '/#contato';

/** Projetos reais no ar. `rgb` é a cor do cliente, usada só como luz ambiente. */
export const works = [
  { id: 'sitio', tab: 'Hotel', name: 'Sítio Hotel & Eventos', kind: 'Site e reservas para hotel', href: 'https://www.sitiohotel.com.br/', rgb: '232, 178, 20' },
  { id: 'luiza', tab: 'Veterinária', name: 'Luíza Bassotto', kind: 'Posicionamento de especialista', href: 'https://www.luizabassotto.com.br/', rgb: '168, 40, 66' },
  { id: 'cozy', tab: 'Airbnb', name: 'Cozy Gem', kind: 'Site para estúdio de temporada', href: 'https://ondeficar.app.br/cozy-gem-porto-alegre/', rgb: '226, 87, 15' },
  { id: 'destrave', tab: 'Produto digital', name: 'Jéssica Sesti', kind: 'Página de vendas do Destrave Sistêmico', href: 'https://jessicasesti.com.br/destrave-sistemico-2/', rgb: '150, 36, 146' },
  { id: 'relogio', tab: 'E-book', name: 'Worth Every Dollar', kind: 'Produto digital para os Estados Unidos', href: 'https://watches.qgd.digital/', rgb: '201, 160, 99' },
];

export const hero = {
  lead: 'Desenvolvemos estratégias de posicionamento e soluções digitais de acordo com a realidade, os desafios e os objetivos de cada negócio.',
};

/** Como cada cliente decide: lógica de decisão, sem dados de mercado. */
export const decisions = [
  {
    id: 'hotel', tab: 'Hotel', who: 'O hóspede',
    steps: ['Procura no Google, no mapa, em sites de reservas e nas redes sociais.', 'Olha as fotos do quarto, a localização, o café da manhã e as avaliações.', '“Será que é mesmo como nas fotos?”', 'O desejo de estar ali é maior que a dúvida, e o caminho para reservar é claro.'],
  },
  {
    id: 'imobiliaria', tab: 'Imobiliária', who: 'O comprador',
    steps: ['Vê em um portal, em um anúncio, nas redes sociais ou por indicação.', 'Coloca o imóvel ao lado de muitos outros parecidos.', '“Não consigo imaginar como seria viver aqui.”', 'Deseja a vida que pode ter ali, mesmo que hoje só exista um terreno.'],
  },
  {
    id: 'especialista', tab: 'Especialista', who: 'O cliente',
    steps: ['Chega pelo Instagram, por uma busca ou pela indicação de alguém.', 'Observa a formação, o jeito de explicar e a clareza do que é oferecido.', '“Essa pessoa entende o meu caso?”', 'Reconhece o próprio problema, sente que pode confiar em quem oferece o serviço e sabe qual é o primeiro passo.'],
  },
];
export const decisionLabels = ['Descobre', 'Compara', 'Hesita', 'Decide quando'];

export const solutions = [
  {
    id: 'imobiliarias', kicker: 'Imobiliárias, corretores e loteamentos', title: 'Venda o que ainda não existe',
    text: 'Vídeos e sites que mostram a casa no terreno, o bairro no loteamento e a vida que cabe no imóvel, antes mesmo da primeira obra.',
    cta: 'Conversar sobre meus imóveis', href: W('Olá! Trabalho com imóveis e quero conhecer as soluções da Quantum.'), rgb: '226, 120, 50',
  },
  {
    id: 'hospedagem', kicker: 'Hotéis, pousadas e Airbnb', title: 'Ninguém reserva só um quarto',
    text: 'Sites, vídeos e conteúdo visual que fazem o hóspede se imaginar no seu espaço antes de comparar o preço, com um caminho claro até a reserva.',
    cta: 'Conheça as soluções', href: '/solucoes-para-hospedagem', rgb: '232, 178, 20',
  },
  {
    id: 'posicionamento', kicker: 'Estratégia de posicionamento digital', title: 'Ser bom não basta se ninguém percebe',
    text: 'Organizamos o que você diz, mostra e oferece, para o cliente certo entender o seu valor e saber como chegar até você. Para especialistas, empresas e prestadores de serviços.',
    cta: 'Quero me posicionar', href: W('Olá! Quero conversar com a Quantum sobre o posicionamento digital do meu negócio.'), rgb: '168, 40, 66',
  },
  {
    id: 'outras', kicker: 'Outras soluções digitais', title: 'Você traz a ideia, a gente dá forma',
    text: 'Landing pages, sites completos, vídeos editados para especialistas e imobiliárias, e ferramentas sob medida, como guias e cardápios digitais.',
    cta: 'Conheça as soluções', href: '/solucoes-sob-medida', rgb: '201, 160, 99',
  },
];

export const story = [
  'Nossa experiência vem de anos à frente de negócios próprios, em segmentos como hotelaria e e-commerce.',
  'Vivemos a transição de uma empresa tradicional para o digital. Precisamos aprender a operar novas plataformas, conquistar clientes por diferentes canais e acompanhar as mudanças do mercado.',
  'Também estivemos do outro lado, contratando agências e investindo em estratégias que não entregaram os resultados esperados. Muitas aplicavam a mesma lógica a negócios completamente diferentes.',
  'Foi essa experiência que deu origem à Quantum.',
];

export const method = [
  { title: 'Entender', text: 'Conhecer seu negócio, seu mercado e seus objetivos.' },
  { title: 'Planejar', text: 'Identificar oportunidades e definir as soluções adequadas.' },
  { title: 'Executar', text: 'Transformar estratégia em uma presença digital profissional e consistente.' },
];

/** Montador de mensagem do WhatsApp. */
export const composer = {
  business: ['uma imobiliária', 'um hotel ou pousada', 'um imóvel no Airbnb', 'uma empresa local', 'especialista', 'outro tipo de negócio'],
  goal: ['atrair mais clientes', 'apresentar melhor o que ofereço', 'ter um site profissional', 'vender um produto digital', 'entender por onde começar'],
};

/** /bio */
const ig = 'Olá! Vim pelo Instagram. ';
export const bioCards = [
  { id: 'imoveis', guide: 'Trabalha com imóveis?', title: 'Desperte o desejo do seu comprador', cta: 'Quero vender meus imóveis', href: W(`${ig}Trabalho com imóveis e quero conhecer as soluções da Quantum.`), rgb: '226, 120, 50' },
  { id: 'hotel', guide: 'Tem hotel, pousada ou Airbnb?', title: 'Posicione sua hospedagem de forma estratégica para vender mais', cta: 'Quero atrair hóspedes', href: '/solucoes-para-hospedagem', rgb: '232, 178, 20' },
  { id: 'posicao', guide: 'É especialista ou tem uma empresa?', title: 'Posicione seu negócio no digital e seja visto pelo valor que tem', cta: 'Quero me posicionar', href: W(`${ig}Quero conversar sobre o posicionamento digital do meu negócio.`), rgb: '190, 48, 78' },
  { id: 'outras', guide: 'Precisa de outra solução?', title: 'Site, página de vendas e edição de vídeos', cta: 'Ver possibilidades', href: '/solucoes-sob-medida', rgb: '201, 160, 99' },
  { id: 'quantum', guide: 'Quer saber quem somos?', title: 'Conheça a Quantum', cta: 'Visitar o site', href: '/', rgb: '255, 255, 255' },
];
export const bioWhatsapp = W(`${ig}Gostaria de conversar sobre o meu negócio.`);

/** Antes/depois dos cartões de solução: o mesmo lugar, sem e com desejo. Imagens ilustrativas. */
export const compare: Record<string, { before: string; after: string; alt: string; ad: [string, string]; say: string; sub: string; btn: string }> = {
  imobiliarias: {
    before: '/images/home/terreno-vazio.webp', after: '/images/home/terreno-casa.webp', alt: 'O mesmo terreno com uma casa pronta, iluminada no fim da tarde',
    ad: ['VENDE-SE TERRENO', '360m². Plano. Aceita proposta. Tratar c/ corretor.'],
    say: 'Sua casa começa aqui.', sub: 'Do terreno vazio à casa pronta', btn: 'Agendar visita',
  },
  hospedagem: {
    before: '/images/home/quarto-comum.webp', after: '/images/home/quarto-desejo.webp', alt: 'O mesmo quarto ao amanhecer, com café na cama e a porta aberta para a serra',
    ad: ['QUARTO STANDARD', 'Wi-Fi, TV, frigobar. Consulte valores.'],
    say: 'Acorde sem despertador.', sub: 'Com a serra inteira na janela', btn: 'Reservar meus dias',
  },
};
