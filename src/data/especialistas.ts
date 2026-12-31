/**
 * Conteúdo de /posicionamento-digital/especialistas. Texto da Roselle (31/12/2026).
 * "Marina Duarte" é uma profissional fictícia (a mesma da página inicial) que atravessa a página: respostas → guia → antes e depois.
 */
import { waLink } from './site';
import { fechamento as empresas, type Estrategia, type Fechamento } from './empresas';
export const PAGE = {
  title: 'Posicionamento Digital Estratégico para Especialistas | Quantum',
  description: 'Estratégia de posicionamento personalizada para transformar seu conhecimento, sua experiência e seus diferenciais em uma presença digital capaz de atrair clientes.',
};
const cta = { label: 'Quero me posicionar no digital', href: waLink('Olá! Sou especialista e quero me posicionar no digital com a Quantum.') ?? '/#contato' };
const ficticia = 'Marina é uma profissional fictícia, criada para demonstração';

export const abertura = {
  nome: 'Posicionamento Digital Estratégico para Especialistas',
  titulo: 'Ser excelente no que você faz e saber vender o que você faz no digital são competências diferentes',
  texto: 'Desenvolvemos uma estratégia de posicionamento personalizada para transformar seu conhecimento, sua experiência e seus diferenciais em uma presença digital capaz de atrair clientes.',
  capa: ['Marina Duarte', 'Dermatologia veterinária'] as [string, string], porta: 'porta-especialista', ficticia, cta,
};
/** A mesma profissional, vista por quem já conhece e por quem ainda não conhece. */
export const olhares = {
  conhece: ['Investiga a causa antes de tratar', 'Explica cada passo com calma', 'Já resolveu casos que iam e voltavam'],
  ficticia,
};
/** Textos das publicações do perfil depois; as três primeiras são as fixadas. */
export const capas = ['Quem é a Marina e como ela trabalha', 'Por que a coceira sempre volta?', 'Como é a primeira consulta', 'Gato também tem alergia', 'De quanto em quanto tempo dar banho?', '3 sinais de alergia no seu cão'];

export const espaco = {
  titulo: 'Você não precisa se tornar especialista em marketing para vender seus serviços',
  textos: ['Exercer sua profissão já exige conhecimento, dedicação e atualização constante.', 'Além de tudo isso, você teria que entender de posicionamento, produção de conteúdo, plataformas digitais, comportamento do consumidor e estratégias de venda.'],
  atuacao: ['Analisamos seu trabalho', 'Identificamos seus diferenciais', 'Desenvolvemos sua estratégia de posicionamento', 'Construímos os principais elementos da sua presença digital'],
};

export const estrategia: Estrategia = {
  titulo: 'Antes de produzir conteúdo, você precisa saber o que comunicar',
  intro: ['Publicar informações, compartilhar conhecimento e demonstrar suas qualificações são partes de uma estratégia. Mas é preciso entender:'],
  exemplo: 'Marina Duarte, veterinária', nome: 'Marina', ficticia,
  perguntas: [
    { q: 'Quem é o cliente que você deseja atrair?', r: 'Tutores de cães e gatos com coceira que vai e volta' },
    { q: 'Quais problemas ele precisa resolver?', r: 'O animal melhora com o remédio e piora quando ele acaba' },
    { q: 'O que impede esse cliente de contratar seus serviços?', r: 'Acha que será só mais uma consulta e mais um remédio' },
    { q: 'O que diferencia seu trabalho de outros profissionais?', r: 'Ela investiga a causa antes de tratar' },
    { q: 'Como comunicar sua autoridade e gerar confiança?', r: 'Explicar os sinais e mostrar como a investigação é feita' },
    { q: 'Como conduzir esse potencial cliente até a contratação?', r: 'Do post para o link da bio, e do link para a avaliação' },
  ],
  direcao: 'A veterinária que descobre por que a coceira volta, para quem cansou de tratar só o sintoma',
  fim: ['Você não precisa publicar por publicar', 'Precisa de uma direção estratégica para que sua comunicação tenha propósito.'],
  entrega: 'O que desenvolvemos para você',
  textoDiagnostico: 'Uma análise aprofundada da sua atuação profissional, do seu mercado e das oportunidades de posicionamento.',
  diagnostico: ['Experiência, especialidades e serviços', 'Mercado e concorrência', 'Cliente ideal, dores, desejos e objeções', 'Diferenciais profissionais', 'Presença digital atual'],
  mapa: { t: 'Explica a causa', b: 'Só divulga serviços', l: 'Atende de tudo', r: 'Especialista', legenda: 'onde estão os outros profissionais e qual espaço ninguém ocupou' },
  textoGuia: 'Uma direção clara para comunicar sua autoridade, demonstrar seu valor e atrair os clientes certos.',
  guia: [
    { t: 'Posicionamento profissional', tipo: 'frase', frase: 'A veterinária que investiga a causa da coceira', nota: 'O lugar que a Marina quer ocupar na cabeça do cliente' },
    { t: 'Proposta de valor', tipo: 'passos', passos: [['Para quem', 'Tutores que já trataram a coceira e viram ela voltar'], ['O que entrega', 'Investigação completa da pele de cães e gatos'], ['O que muda', 'O tutor entende a causa e sabe como cuidar']] },
    { t: 'Narrativa e direcionamento de comunicação', tipo: 'pares', cab: ['Evitar', 'Dizer'], pares: [['Atendimento com carinho', 'Investigo a causa antes de tratar'], ['Dermatologia de excelência', 'Seu cão não para de se coçar?'], ['Agende sua consulta', 'Vamos descobrir por que a coceira volta']] },
    { t: 'Argumentos de diferenciação e venda', tipo: 'pares', cab: ['Quando o cliente diz', 'A Marina mostra'], pares: [['Já tentei de tudo', 'A consulta começa pelo que já foi tentado'], ['É só uma coceira', 'Coceira que volta tem uma causa'], ['Achei caro', 'Quanto já foi gasto tratando só o sintoma']] },
    { t: 'Canais digitais prioritários', tipo: 'passos', passos: [['Instagram', 'Explicar os sinais e mostrar como ela trabalha'], ['Google', 'Aparecer para quem procura ajuda na região'], ['WhatsApp', 'Tirar a primeira dúvida e marcar a avaliação']] },
    { t: 'Linhas editoriais', tipo: 'lista', itens: ['Sinais que o tutor ignora', 'Como é a investigação', 'Cuidados em casa', 'Dúvidas do consultório'] },
    { t: 'Jornada de compra e estratégia de conversão', tipo: 'passos', passos: [['Reconhece', 'Vê um post e percebe o problema do seu cão'], ['Confia', 'Entende como a Marina investiga cada caso'], ['Decide', 'Abre o link da bio e agenda a avaliação']] },
    { t: 'Banco de ideias de conteúdo', tipo: 'lista', itens: ['Por que a coceira sempre volta?', 'Gato também tem alergia', 'O que levar na primeira consulta', 'Três erros na hora do banho'] },
    { t: 'Plano de ação', tipo: 'passos', passos: [['Primeiro', 'Publicar a nova bio, o link e os destaques'], ['Depois', 'Fixar os posts que apresentam o trabalho'], ['Em seguida', 'Começar pelas ideias do banco de conteúdo']] },
  ],
  tituloVitrine: 'Implantação da sua vitrine digital',
  textoVitrine: 'Não entregamos apenas orientações dizendo o que você precisa fazer. Desenvolvemos os principais elementos estratégicos da sua presença digital, para que quem chega ao seu perfil consiga entender quem você é, como pode ajudar e por que deveria escolher você.',
  vitrine: [
    { t: 'Bio do Instagram', d: 'De uma frase que serve para qualquer um a uma que fala com o cliente certo' },
    { t: 'Estruturação do link da bio', d: 'Definição dos links, textos, chamadas para ação e caminhos de conversão adequados à estratégia do negócio' },
    { t: 'De 1 a 3 posts fixados', d: 'As primeiras publicações apresentam você e o seu trabalho' },
    { t: 'Até 4 destaques estratégicos', d: 'O que o cliente quer saber antes de marcar' },
  ],
};

export const fechamento: Fechamento = {
  cta,
  etapas: [
    { t: 'Mapeamento', d: 'Você nos apresenta sua trajetória profissional, seus serviços, seus desafios e objetivos.' },
    { t: 'Desenvolvimento', d: 'Analisamos sua atuação, seu mercado e seus diferenciais para construir sua estratégia.' },
    { t: 'Implantação', d: 'Desenvolvemos os elementos essenciais da sua presença digital.' },
    { t: 'Entrega e suporte', d: 'Você recebe sua estratégia, os materiais desenvolvidos e 30 dias de suporte para esclarecer dúvidas sobre sua aplicação.' },
  ],
  casos: [
    {
      nome: 'Luiza Bassotto', area: 'Gastroenterologia veterinária', grande: true, nota: 'O site não faz parte deste pacote',
      texto: 'Os posts fixados apresentam a Luiza e mostram como ela atende. O link da bio separa quem tem um animal de quem é médico-veterinário, e cada pessoa encontra o seu caminho.',
      web: { src: '/images/home/luiza-top.webp', alt: 'Página inicial do site da veterinária Luiza Bassotto' },
      cels: [{ src: '/images/home/luiza-instagram.webp', alt: 'Instagram de Luiza Bassotto, com bio, destaques e posts fixados', w: 780, h: 1489, leg: 'Instagram' }, { src: '/images/home/luizabio-m.webp', alt: 'Link da bio de Luiza Bassotto, com caminhos para tutores e para médicos-veterinários', w: 560, h: 1212, leg: 'Link da bio' }],
    },
    {
      nome: 'Jéssica Sesti', area: 'Mentora sistêmica', grande: true, nota: 'A página de vendas não faz parte deste pacote',
      texto: 'A bio diz para quem ela fala. Os destaques e os posts fixados apresentam o trabalho, e o link da bio mostra por onde começar.',
      /* topo da página sem o aparelho com o aplicativo do curso: atrás dos celulares ele confundia */
      web: { src: '/images/home/destrave-fundo.webp', alt: 'Página de vendas do programa Destrave Sistêmico, de Jéssica Sesti' },
      cels: [
        { src: '/images/home/jessica-instagram.webp', alt: 'Instagram de Jéssica Sesti, com bio, destaques e posts fixados', w: 780, h: 1496, leg: 'Instagram' },
        { src: '/images/home/jessbio-m.webp', alt: 'Link da bio de Jéssica Sesti, com uma chamada para cada serviço', w: 560, h: 1212, leg: 'Link da bio' },
      ],
    },
  ],
  chamada: ['Você desenvolveu sua competência.', 'Agora é hora de comunicar seu valor'],
  /* mesmo valor da página de empresas: mudar lá muda aqui */
  preco: { ...empresas.preco, itens: ['Diagnóstico individual da sua atuação profissional', ...empresas.preco.itens.slice(1)] },
  duvidas: [
    { q: 'Preciso já estar presente nas redes sociais?', r: 'Não. A estratégia pode ser desenvolvida tanto para quem está começando a construir sua presença digital quanto para quem já publica, mas ainda não possui um direcionamento estratégico.' },
    { q: 'Vocês vão produzir meus conteúdos continuamente?', r: 'Não. Nosso trabalho é desenvolver sua estratégia, entregar um banco de ideias de conteúdo e produzir os materiais previstos na implantação inicial. Caso você precise de edição de vídeos, esse serviço poderá ser contratado separadamente.' },
    { q: 'Preciso gravar vídeos?', r: 'Isso depende da estratégia desenvolvida para sua atuação profissional. Caso os materiais da implantação inicial exijam gravações, você receberá os roteiros e direcionamentos necessários.' },
    { q: 'Preciso ter um site?', r: 'Não necessariamente. Durante a análise estratégica, identificamos quais ferramentas e canais fazem sentido para você. O desenvolvimento de sites e landing pages poderá ser contratado separadamente, caso seja necessário.' },
    { q: 'A estratégia funciona para minha especialidade?', r: 'Cada estratégia é desenvolvida individualmente, considerando sua atuação profissional, seu mercado, seus diferenciais e o perfil dos clientes que você deseja atrair.' },
  ],
};
