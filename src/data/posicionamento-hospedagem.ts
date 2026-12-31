/**
 * Conteúdo de /solucoes-para-hospedagem. Texto da Roselle (31/12/2026).
 * "Vagar" é uma pousada fictícia que atravessa a página: jornada do hóspede → respostas → guia → vitrine.
 */
import { waLink } from './site';
import { fechamento as empresas, type Estrategia, type Fechamento } from './empresas';
export const PAGE = {
  canonical: 'https://quantumsolucoesdigitais.com.br/solucoes-para-hospedagem/',
  title: 'Posicionamento Digital Estratégico para Hospedagens | Quantum',
  description: 'Estratégias de posicionamento para hotéis, pousadas e acomodações independentes que desejam valorizar seus diferenciais, atrair os hóspedes certos e gerar mais oportunidades de reserva.',
};
const cta = { label: 'Quero posicionar minha hospedagem', href: waLink('Olá! Quero posicionar minha hospedagem no digital com a Quantum.') ?? '/#contato' };
const ficticia = 'Vagar é uma pousada fictícia, criada para demonstração';

export const abertura = {
  nome: 'Posicionamento Digital Estratégico para Hospedagens',
  titulo: 'Ser excelente em receber hóspedes e saber conquistá-los no digital são competências diferentes',
  texto: 'Desenvolvemos estratégias de posicionamento personalizadas para hotéis, pousadas e acomodações independentes que desejam valorizar seus diferenciais, atrair os hóspedes certos e gerar mais oportunidades de reserva.',
  capa: ['Vagar', 'Pousada na serra'] as [string, string], porta: 'porta-hospedagem', ficticia, paisagem: '/images/home/quarto-desejo.webp', cta,
};

/** Meia hora na vida de quem escolhe onde ficar. */
export const jornada = [
  { h: '21h10', t: 'Pesquisa', d: 'Sua hospedagem precisa aparecer e deixar claro o que é' },
  { h: '21h16', t: 'Compara', d: 'Seus diferenciais precisam ser percebidos lado a lado' },
  { h: '21h22', t: 'Observa as fotos', d: 'É aqui que nasce o desejo de estar no lugar' },
  { h: '21h29', t: 'Lê as avaliações', d: 'Uma boa resposta transmite tanta confiança quanto um elogio' },
  { h: '21h38', t: 'Reserva', d: 'O caminho precisa ser curto e sem dúvidas' },
];

export const espaco = {
  titulo: 'Administrar uma hospedagem já exige muito de você',
  textos: [
    'Gerenciar equipes, atender hóspedes, acompanhar reservas, controlar custos e garantir a qualidade da operação são apenas algumas das demandas diárias de quem trabalha com hospedagem.',
    'Além de tudo isso, é preciso acompanhar as mudanças no comportamento dos viajantes, nas plataformas de reservas e nos canais digitais.',
    'E simplesmente publicar conteúdos nas redes sociais ou investir em anúncios não substitui uma estratégia de posicionamento.',
  ],
};

export const estrategia: Estrategia = {
  titulo: 'Estratégia antes da produção de conteúdo', intro: ['Antes de definir o que comunicar ou em quais canais investir, precisamos entender:'],
  exemplo: 'Vagar, pousada na serra', nome: 'Vagar', ficticia,
  perguntas: [
    { q: 'Qual é o perfil de hóspede que você deseja atrair?', r: 'Casais que moram na cidade e querem descansar no fim de semana' },
    { q: 'O que essas pessoas valorizam na escolha de uma hospedagem?', r: 'Silêncio, vista e não precisar planejar nada' },
    { q: 'O que diferencia sua acomodação das demais?', r: 'São só seis quartos, todos com varanda para o vale' },
    { q: 'Em quais canais seus potenciais hóspedes estão pesquisando?', r: 'Instagram para se inspirar, Google e Booking para comparar' },
    { q: 'O que pode facilitar ou impedir uma reserva?', r: 'Não encontrar fotos do café da manhã nem conseguir se imaginar no lugar' },
    { q: 'Como aumentar as oportunidades de reservas diretas?', r: 'Ter um canal direto de reservas pelo site, ter um link direto para o WhatsApp na bio e responder rápido' },
  ],
  direcao: 'A pousada de seis quartos para casais que querem dois dias sem pressa e sem roteiro',
  fim: ['Não aplicamos fórmulas prontas', 'Desenvolvemos uma estratégia a partir da realidade da sua hospedagem.'],
  entrega: 'O que desenvolvemos para você',
  textoDiagnostico: 'Uma análise aprofundada da sua hospedagem para identificar oportunidades de posicionamento, atração de hóspedes e conversão de reservas.',
  diagnostico: ['Análise do negócio e seus serviços', 'Mercado e concorrência', 'Perfil dos hóspedes atuais e desejados', 'Diferenciais competitivos', 'Presença digital e reputação online', 'Principais canais de distribuição e reserva'],
  mapa: { t: 'Vende uma experiência', b: 'Vende só o quarto', l: 'Grande e movimentada', r: 'Pequena e reservada', legenda: 'onde estão as outras hospedagens e qual espaço ninguém ocupou' },
  textoGuia: 'Uma direção clara para orientar a comunicação e as decisões digitais da sua hospedagem.',
  guia: [
    { t: 'Posicionamento da marca', tipo: 'frase', frase: 'Dois dias na serra sem pressa e sem roteiro', nota: 'O lugar que a Vagar quer ocupar na cabeça do hóspede' },
    { t: 'Proposta de valor', tipo: 'passos', passos: [['Para quem', 'Casais que precisam descansar da cidade'], ['O que entrega', 'Seis quartos com varanda para o vale'], ['O que muda', 'O fim de semana já chega resolvido']] },
    { t: 'Narrativa e direcionamento de comunicação', tipo: 'pares', cab: ['Evitar', 'Dizer'], pares: [['Conforto e qualidade', 'Todos os quartos têm varanda para o vale'], ['O refúgio perfeito', 'São só seis quartos, por isso é silencioso'], ['Faça sua reserva', 'Veja quais fins de semana estão livres']] },
    { t: 'Argumentos de diferenciação e venda', tipo: 'pares', cab: ['Quando o hóspede diz', 'A Vagar mostra'], pares: [['Achei caro', 'O café no quarto e a lenha já estão incluídos'], ['É longe?', 'O caminho em vídeo, com o tempo de viagem'], ['O que tem para fazer?', 'Um roteiro pronto para quem não quer planejar']] },
    { t: 'Canais digitais prioritários', tipo: 'passos', passos: [['Instagram', 'Despertar a vontade de estar lá'], ['Google', 'Aparecer com fotos atuais e avaliações respondidas'], ['WhatsApp', 'Tirar a última dúvida e fechar a reserva direta']] },
    { t: 'Linhas editoriais', tipo: 'lista', itens: ['Manhãs na pousada', 'Um quarto por vez', 'A serra em cada estação', 'Dúvidas antes de viajar'] },
    { t: 'Jornada de decisão e reserva', tipo: 'passos', passos: [['Deseja', 'Vê a varanda ao amanhecer no Instagram'], ['Confia', 'Lê as avaliações e entende como chegar'], ['Reserva', 'Abre o link da bio e escolhe a data']] },
    { t: 'Recomendações de melhorias nos canais digitais e plataformas de reservas', tipo: 'pares', cab: ['Onde', 'O que melhorar'], pares: [['Booking', 'Abrir com a foto da varanda, não da fachada'], ['Google', 'Atualizar horários e responder às avaliações'], ['Airbnb', 'Explicar a estrada antes que o hóspede pergunte']] },
    { t: 'Banco de ideias de conteúdo', tipo: 'lista', itens: ['O que levar para a serra no inverno', 'Qual quarto recebe o primeiro sol', 'Como é o café que vai até você', 'Dois dias aqui, hora por hora'] },
    { t: 'Plano de ação', tipo: 'passos', passos: [['Primeiro', 'Publicar a nova bio, o link e os destaques'], ['Depois', 'Trocar a ordem das fotos nas plataformas'], ['Em seguida', 'Começar pelas ideias do banco de conteúdo']] },
  ],
  tituloVitrine: 'Implantação da vitrine digital',
  textoVitrine: 'Não entregamos apenas um planejamento dizendo o que você precisa fazer. Desenvolvemos os principais elementos estratégicos da sua presença digital.',
  vitrine: [
    { t: 'Bio do Instagram', d: 'Quem chega entende que lugar é esse, para quem é e como reservar' },
    { t: 'Estruturação do link da bio', d: 'Definição dos links, textos, chamadas para ação e caminhos de conversão adequados à estratégia do negócio' },
    { t: 'De 1 a 3 posts fixados', d: 'As primeiras publicações fazem a pessoa se imaginar na hospedagem' },
    { t: 'Até 4 destaques estratégicos', d: 'O que o hóspede quer saber antes de reservar' },
  ],
};

export const fechamento: Fechamento = {
  cta, oferta: 'Posicionamento Digital Estratégico para Hospedagens',
  etapas: [
    { t: 'Mapeamento', d: 'Você nos apresenta sua hospedagem, seus desafios e objetivos.' },
    { t: 'Desenvolvimento', d: 'Analisamos seu negócio, seu mercado e seus hóspedes para construir sua estratégia individualmente.' },
    { t: 'Implantação', d: 'Desenvolvemos os elementos estratégicos da sua presença digital.' },
    { t: 'Entrega e suporte', d: 'Você recebe sua estratégia, os materiais desenvolvidos e 30 dias de suporte para esclarecer dúvidas sobre sua aplicação.' },
  ],
  chamada: ['Sua hospedagem tem diferenciais.', 'O digital precisa mostrá-los'],
  /* mesmo valor da página de empresas: mudar lá muda aqui */
  preco: { ...empresas.preco, itens: ['Diagnóstico individual da hospedagem', ...empresas.preco.itens.slice(1)] },
  duvidas: [
    { q: 'O serviço atende diferentes tipos de hospedagem?', r: 'Sim. Desenvolvemos estratégias para hotéis, pousadas, imóveis de temporada e acomodações independentes, considerando as características e necessidades de cada negócio.' },
    { q: 'Vocês vão produzir nossos conteúdos continuamente?', r: 'Não. Desenvolvemos a estratégia, entregamos um banco de ideias de conteúdo e produzimos os materiais previstos na implantação inicial. A edição de vídeos poderá ser contratada separadamente.' },
    { q: 'A otimização das plataformas de reservas está inclusa?', r: 'O projeto inclui a análise estratégica dos principais canais utilizados pela hospedagem e recomendações de melhorias. A implantação ou otimização operacional dessas plataformas poderá ser contratada separadamente.' },
    { q: 'O desenvolvimento de um site está incluso?', r: 'Não. Durante a análise estratégica, identificamos se essa solução é necessária para sua hospedagem. O desenvolvimento poderá ser contratado separadamente.' },
    { q: 'Precisamos gravar vídeos?', r: 'Isso depende da estratégia desenvolvida para sua hospedagem. Caso os materiais da implantação inicial exijam gravações, você receberá os roteiros e direcionamentos necessários.' },
  ],
};

export const sitio = [
  { src: '/images/home/sitio-motor.webp', t: 'Motor de reservas', alt: 'Motor de reservas do Sítio Hotel, com chegada, partida e número de hóspedes' },
  { src: '/images/guia.jpg', t: 'Guia digital do hóspede', alt: 'Guia digital do hóspede do Sítio Hotel, com clima, Wi-Fi e café da manhã' },
  { src: '/images/cardapio.jpg', t: 'Cardápio digital', alt: 'Cardápio digital do Sítio Hotel, com pedido enviado pelo WhatsApp' },
  { src: '/images/home/sitio-instagram.webp', t: 'Instagram', alt: 'Instagram do Sítio Hotel, com bio, destaques e posts fixados' },
  { src: '/images/home/sitio-bio.webp', t: 'Link da bio', alt: 'Link da bio do Sítio Hotel, com botões para reservar e falar no WhatsApp' },
];
export const outras = {
  itens: [
    { t: 'Sites especializados e landing pages', d: 'Sites para hotéis, pousadas e acomodações independentes, integração com motores de reservas e páginas para divulgação de experiências, eventos e serviços.' },
    { t: 'Canais de reservas', d: 'Implantação e otimização de Booking, Airbnb, Expedia e outras plataformas de distribuição.' },
    { t: 'Presença no Google', d: 'Implantação e otimização do Perfil da Empresa no Google.' },
    { t: 'Integrações e automações', d: 'Soluções para integrar sistemas, facilitar reservas, agilizar o atendimento e reduzir tarefas repetitivas.' },
    { t: 'Edição e produção audiovisual', d: 'Vídeos para apresentação de acomodações, divulgação de experiências, redes sociais e campanhas.' },
    { t: 'Ferramentas digitais personalizadas', d: 'Guias digitais do hóspede, cardápios digitais e outras ferramentas desenvolvidas para facilitar a operação e melhorar a experiência dos seus hóspedes.' },
  ],
  cta: { label: 'Solicite uma solução personalizada', href: waLink('Olá! Tenho uma hospedagem e quero solicitar uma solução personalizada.') ?? '/#contato' },
};
