/* Abertura dos passeios: baixa tudo ao mesmo tempo, mostra o progresso e só então liga o 3D.
   O 3D recebe os arquivos já baixados (endereços blob), então nada é baixado duas vezes. */
(() => {
  const TAM = {"arvores.bin": 497080, "asfalto.webp": 186708, "campo.webp": 469768, "carv.webp": 19922, "conc.webp": 54554, "contato.webp": 97904, "grama.webp": 184308, "island_cor.webp": 230932, "island_nor.webp": 456398, "jacaranda_cor.webp": 215136, "jacaranda_nor.webp": 530224, "linho_n.webp": 5856, "logo.webp": 64028, "longe.webp": 102852, "luz-a.bin": 1311457, "luz-a.json": 1863906, "luz-b.bin": 2190616, "luz-b.json": 3114032, "luz.bin": 1091756, "luz.json": 1715155, "m1.webp": 227256, "m2.webp": 90676, "mad.webp": 6248, "moveis.bin": 2020870, "moveis.json": 3577174, "pav.webp": 25916, "ped.webp": 31008, "ped_n.webp": 90922, "perto.bin": 956708, "perto.json": 2798129, "piso.webp": 131984, "piso_n.webp": 1232, "reb_n.webp": 724, "searsia_a_cor.webp": 105012, "searsia_a_nor.webp": 199132, "searsia_d_cor.webp": 88722, "searsia_d_nor.webp": 167628, "seco.webp": 173460, "seixo.webp": 116482, "teddy_n.webp": 21054, "telha.webp": 50920, "telha_n.webp": 61330, "telhac.webp": 54126, "telhac_n.webp": 31592, "terra.webp": 36872, "tijolo.webp": 54120, "trav.webp": 25882, "trav_n.webp": 1162};
  const $ = (s) => document.querySelector(s), carga = $('#carga'), etapa = $('#carga span'), num = $('#carga b'), barra = $('#carga i');
  let visto = 0;
  const mostra = (v) => { visto = Math.max(visto, Math.min(1, v)); num.textContent = Math.round(visto * 100) + '%'; barra.style.transform = `scaleX(${visto})`; };
  const alvos = [];
  for (const k in window.ARQ) alvos.push([window.ARQ, k]);
  for (const k of ['PERTO', 'LUZ', 'LUZA', 'LUZB', 'MOVEIS']) if (window[k]) {
    /* luz e móveis vêm compactados (.bin); navegador antigo usa a versão .json */
    if (!window.DecompressionStream) window[k] = window[k].replace(/\.bin$/, '.json?v=3');
    alvos.push([window, k]);
  }
  const peso = (u) => TAM[u.split('/').pop().split('?')[0]] || 5e4;
  const total = alvos.reduce((s, [o, k]) => s + peso(o[k]), 0), feito = alvos.map(() => 0);
  const soma = () => mostra((feito.reduce((a, b) => a + b, 0) / total) * 0.85);
  const baixa = async ([o, k], i) => {
    const u = o[k], p = peso(u);
    try {
      const r = await fetch(u);
      if (!r.ok) throw 0;
      const partes = [], l = r.body.getReader();
      for (;;) { const { done, value } = await l.read(); if (done) break; partes.push(value); feito[i] = Math.min(p, feito[i] + value.length); soma(); }
      let b = new Blob(partes, { type: r.headers.get('content-type') || '' });
      /* o endereço blob não termina em .bin, então o passeio espera o conteúdo já aberto */
      if (o === window && /\.bin$/.test(u)) b = await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
      o[k] = URL.createObjectURL(b);
    } catch { /* mantém o endereço original: o próprio passeio tenta de novo */ }
    feito[i] = p; soma();
  };
  /* depois de baixar, cada etapa da montagem empurra a barra até o fim */
  let n = 0;
  new MutationObserver(() => { if (/^Não consegui/.test(etapa.textContent)) carga.classList.add('falhou'); else mostra(0.85 + 0.024 * ++n); }).observe(etapa, { childList: true, characterData: true, subtree: true });
  new MutationObserver((_, o) => { if (document.body.classList.contains('pronto')) { o.disconnect(); mostra(1); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  Promise.all(alvos.map(baixa)).then(() => { const s = document.createElement('script'); s.src = window.PASSEIO; s.onerror = () => { etapa.textContent = 'Não consegui abrir o passeio. Confira a internet e tente de novo.'; }; document.body.append(s); });
})();
