/** Empresas fictícias usadas nas demonstrações. As cores vêm da página (Pagina.astro). */
type Foto = [src: string, posicao: string, tamanho?: string];
export interface Marca {
  nome: string; usuario: string; titulo: string; bio: [string, string]; chamada: [string, string]; destaques: [string, string][];
  fixos: { t: string; foto?: Foto }[]; feed: { t?: string; foto?: Foto; cor?: 'c1' | 'c2' }[]; capa: [string, string];
  link: { titulo: string; texto: string; botoes: string[] };
}
const I = '/images/imoveis/';
export const veio: Marca = {
  nome: 'Veio', usuario: 'veio.moveis', titulo: 'Veio | Móveis sob medida', bio: ['Desenhamos, fabricamos e instalamos com a mesma equipe', 'Para montar a casa uma vez e montar bem'], chamada: ['Atendimento com hora marcada', 'Agende a sua medição'],
  destaques: [['planta', 'Cozinhas'], ['serra', 'Oficina'], ['lista', 'Etapas'], ['duvida', 'Dúvidas']],
  fixos: [{ t: 'Do desenho à instalação', foto: [`${I}dentro.webp`, '78% 50%'] }, { t: 'Quanto custa um móvel sob medida?' }, { t: '28 anos de oficina', foto: [`${I}sala-depois.webp`, '62% 80%'] }],
  feed: [{ t: 'O que medir antes do orçamento', cor: 'c2' }, { foto: ['/images/home/quarto-desejo.webp', '30% 70%'] }, { foto: [`${I}loja-depois.webp`, '80% 60%'] }, { foto: [`${I}dentro.webp`, '8% 70%'] }, { t: 'Por que esta gaveta não faz barulho', cor: 'c1' }, { foto: [`${I}sala-depois.webp`, '20% 60%'] }],
  capa: [`${I}dentro.webp`, '75% 50%'],
  link: { titulo: 'Móveis feitos para a medida da sua casa', texto: 'A mesma equipe desenha, fabrica e instala', botoes: ['Agendar uma medição', 'Ver casas entregues', 'Entender cada etapa', 'Tirar uma dúvida no WhatsApp'] },
};
const Q = '/images/home/quarto-desejo.webp';
export const vagar: Marca = {
  nome: 'Vagar', usuario: 'vagar.pousada', titulo: 'Vagar | Pousada na serra', bio: ['Seis quartos com varanda para o vale', 'Para casais que querem dois dias sem pressa'], chamada: ['Atendimento direto com a pousada', 'Reserve pelo site'],
  destaques: [['cama', 'Quartos'], ['xicara', 'Café'], ['mapa', 'Como chegar'], ['duvida', 'Dúvidas']],
  fixos: [{ t: 'Acordar com esta vista', foto: [Q, '80% 22%', '330%'] }, { t: 'Qual quarto combina com vocês?' }, { t: 'O café vai até você', foto: [Q, '14% 92%', '330%'] }],
  feed: [{ foto: [Q, '96% 62%', '420%'] }, { t: 'Dois dias na serra, sem roteiro', cor: 'c2' }, { foto: [Q, '26% 42%', '420%'] }, { t: 'O que levar no inverno', cor: 'c1' }, { foto: [Q, '62% 98%', '360%'] }, { foto: [Q, '52% 10%', '380%'] }],
  capa: [Q, '82% 20%'],
  link: { titulo: 'Dois dias sem pressa, com vista para o vale', texto: 'Seis quartos, todos com varanda', botoes: ['Ver datas e reservar', 'Conhecer os quartos', 'Como chegar', 'Falar com a pousada'] },
};
