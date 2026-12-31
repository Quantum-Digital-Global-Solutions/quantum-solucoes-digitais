/** Conteúdo de /posicionamento-digital: a pessoa escolhe entre empresa e especialista. Texto da Roselle (31/12/2026). */
export const PAGE = {
  path: '/posicionamento-digital',
  title: 'Posicionamento Digital Estratégico | Quantum',
  description: 'Estratégias de posicionamento digital para empresas e especialistas que desejam comunicar seu valor, atrair os clientes certos e gerar novas oportunidades de venda.',
};
export const abertura = {
  nome: 'Posicionamento Digital Estratégico',
  titulo: 'Ser excelente no que você faz e saber vender o que você faz no digital são competências diferentes',
  texto: 'Desenvolvemos estratégias de posicionamento personalizadas para empresas e especialistas que desejam comunicar seu valor, atrair os clientes certos e gerar novas oportunidades de venda.',
};
export const portas = [
  {
    id: 'empresa', titulo: 'Tenho uma empresa', botao: 'Soluções para empresas', href: '/posicionamento-digital/empresas',
    texto: 'Quero posicionar meu negócio no digital, atrair novos clientes e gerar mais oportunidades de venda.',
    pc: '/images/home/sitio-top.webp', cel: [{ src: '/images/home/sitio-bio.webp', w: 780, h: 1688 }, { src: '/images/home/sitio-instagram.webp', w: 560, h: 1138 }],
  },
  {
    id: 'especialista', titulo: 'Sou especialista ou prestador de serviços', botao: 'Soluções para especialistas', href: '/posicionamento-digital/especialistas',
    texto: 'Quero transformar meu conhecimento e minha experiência em uma presença digital capaz de atrair clientes.',
    pc: '/images/home/luiza-top.webp', cel: [{ src: '/images/home/luizabio-m.webp', w: 560, h: 1212 }, { src: '/images/home/jessbio-m.webp', w: 560, h: 1212 }],
  },
];
