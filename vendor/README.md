# Bibliotecas de terceiros

Cópias locais de plugins usados pelas páginas em `pages/`. Cada pasta mantém o arquivo de
licença ou o cabeçalho de copyright que veio com a biblioteca. As demais dependências
(Leaflet, Turf, D3, jQuery, jsPDF, Bootstrap, martinez etc.) são carregadas por CDN e estão
listadas no `README.md` da raiz.

| Pasta | Projeto original | Licença |
| --- | --- | --- |
| `FileSaver.js/` | [eligrey/FileSaver.js](https://github.com/eligrey/FileSaver.js) | MIT (`LICENSE.md`) |
| `jsPDF-AutoTable/` | [simonbengtsson/jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) v3.2.11 | MIT (cabeçalho do `dist/`) |
| `L.Control.ZoomBar/` | [elrobis/L.Control.ZoomBar](https://github.com/elrobis/L.Control.ZoomBar) | ver repositório original |
| `leaflet.browser.print/` | [Igor-Vladyka/leaflet.browser.print](https://github.com/Igor-Vladyka/leaflet.browser.print) | MIT (`LICENSE`) |
| `Leaflet.heat/` | [Leaflet/Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) | BSD-2-Clause (`LICENSE`) |
| `leaflet-search/` | [stefanocudini/leaflet-search](https://github.com/stefanocudini/leaflet-search) v2.9.7 | MIT (cabeçalho do `dist/`) |
| `leaflet.shapefile/` | [calvinmetcalf/leaflet.shapefile](https://github.com/calvinmetcalf/leaflet.shapefile) (inclui `shp.js` e `catiline.js`) | MIT (`LICENSE`) |
| `leaflet.wms/` | [heigeo/leaflet.wms](https://github.com/heigeo/leaflet.wms) | MIT (`LICENSE`) |
| `styled-layer-control/` | [davicustodio/Leaflet.StyledLayerControl](https://github.com/davicustodio/Leaflet.StyledLayerControl) | ver repositório original |

## Alterações locais

- `styled-layer-control/styledLayerControl.css`: removidas as declarações `@font-face`; o
  controle usa as fontes de fallback (Arial/sans-serif).
- `leaflet-search/dist/leaflet-search.src.css`: as imagens (`search-icon.png`, `loader.gif`)
  apontam para o pacote publicado no jsDelivr, porque a pasta `images/` não acompanha esta cópia.
- Pastas de exemplos e demonstrações foram retiradas para reduzir o tamanho do repositório.
