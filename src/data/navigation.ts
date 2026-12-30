/**
 * Navegação principal — site-novo.md, "Navegação principal".
 * Fonte única para o menu desktop, o menu mobile e o rodapé.
 * As páginas de solução ainda não existem nesta etapa; os destinos já
 * seguem as URLs previstas.
 */

import { CTA } from './site';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavLink[];
}

export const SOLUTION_LINKS: NavLink[] = [
  // Imobiliárias e Posicionamento ainda não têm página própria: levam ao bloco da Home.
  { label: 'Imobiliárias e corretores', href: '/#imobiliarias' },
  { label: 'Hotéis, pousadas e Airbnb', href: '/solucoes-para-hospedagem' },
  { label: 'Posicionamento digital', href: '/#posicionamento' },
  { label: 'Outras soluções digitais', href: '/solucoes-sob-medida' },
];

export const NAV: NavItem[] = [
  { label: 'Soluções', children: SOLUTION_LINKS },
  // Fase 2: trocar por '/portfolio' quando houver cases reais.
  { label: 'Portfólio', href: '/#portfolio' },
  { label: 'Como trabalhamos', href: '/#processo' },
  { label: 'Sobre', href: '/#sobre' },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: 'Portfólio', href: '/#portfolio' },
  { label: 'Como trabalhamos', href: '/#processo' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: CTA.headerHref },
];
