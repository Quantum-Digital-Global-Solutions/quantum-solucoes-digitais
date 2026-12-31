import type { APIRoute } from 'astro';

/**
 * Sitemap com apenas as páginas implementadas nesta etapa.
 * Acrescentar as páginas internas aqui quando forem construídas.
 * Os endereços terminam com barra, como o servidor responde (sem ela, há um redirecionamento).
 * Sem domínio definido (astro.config.mjs), o sitemap sai vazio — URLs de sitemap precisam ser absolutas.
 */
const PAGES = ['/', '/solucoes-para-imobiliarias', '/solucoes-para-hospedagem', '/posicionamento-digital', '/posicionamento-digital/empresas', '/posicionamento-digital/especialistas', '/outros-servicos', '/bio'];

export const GET: APIRoute = ({ site }) => {
  const urls = site ? PAGES.map((p) => `  <url><loc>${new URL(p === '/' ? p : `${p}/`, site).href}</loc></url>`).join('\n') : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
