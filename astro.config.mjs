// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Domínio do site. Ponto único de configuração: canonical, og:url, sitemap.xml
 * e robots.txt usam este valor automaticamente.
 */
const SITE_URL = 'https://quantumsolucoesdigitais.com.br';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  /** Página antiga, já divulgada: leva direto para a nova. */
  redirects: { '/solucoes-sob-medida': '/outros-servicos' },
  /** Só na prévia local: abre as pastas de public/passeio, como o servidor publicado já faz. */
  vite: {
    plugins: [{
      name: 'passeio-local',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url && /^\/passeio\/([\w-]+\/)?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/(\?.*)?$/, 'index.html');
          next();
        });
      },
    }],
  },
});
