# WebGIS Socioambiental

**Painel SIG para web que analisa a localização de empreendimentos em relação a áreas
socioambientais sensíveis, direto no navegador e sem servidor de mapas.**

O usuário informa a localização de um projeto (rodovia, ferrovia, linha de transmissão,
duto, usina hidrelétrica ou empreendimento pontual) por shapefile, coordenada ou endereço.
O sistema cruza essa geometria com camadas públicas (terras indígenas, comunidades
quilombolas, unidades de conservação, cavernas, sítios arqueológicos, áreas úmidas etc.),
aplica os raios de buffer de cada tipologia e gera um relatório em PDF com o resultado.

<p align="center">
  <img src="docs/screenshots/risco-posicional.jpg" width="49%" alt="Módulo de risco posicional">
  <img src="docs/screenshots/uso-da-terra.jpg" width="49%" alt="Uso da terra no entorno de um projeto">
</p>

## Módulos

| Módulo | O que faz |
| --- | --- |
| **Risco posicional** | Verifica interseção e distância entre o projeto e cada camada sensível, usando buffers que variam com a tipologia e com a localização dentro ou fora da Amazônia Legal (tabela da Portaria Interministerial nº 60/2015). Gera um relatório em PDF com tabelas e mapas. |
| **Uso da terra** | Recorta o mapa de cobertura e uso da terra (IBGE) num raio em torno do projeto, compara dois anos (2000 e 2018) e mostra a área de cada classe em gráficos de barras. |
| **Socioeconômico** | Mostra indicadores de desenvolvimento humano por UDH em regiões metropolitanas, com estatística descritiva, índice de Moran global e local (LISA) e diagrama de espalhamento. |
| **Mapa de calor** | Gera um *heatmap* a partir de um CSV com latitude/longitude ou com o código IBGE do município. |

Recursos comuns aos mapas: controle de camadas agrupadas, mapas base (OpenStreetMap e
imagem de satélite), busca por endereço, medição de distâncias, tela cheia, impressão do
mapa, popups com atributos e uma tabela completa de atributos por feição.

<p align="center">
  <img src="docs/screenshots/inicio.jpg" width="49%" alt="Página inicial">
  <img src="docs/screenshots/grafico-uso-da-terra.jpg" width="49%" alt="Gráfico de uso da terra 2000 x 2018">
</p>

## Como funciona

- **Tudo no cliente.** As camadas são arquivos GeoJSON estáticos em `dados/`. Não há
  backend: qualquer servidor HTTP estático serve a aplicação.
- **Processamento em Web Worker.** A análise de risco posicional roda em
  `js/doWork.js`, fora da *thread* da interface. O worker carrega as camadas da tipologia
  escolhida, calcula interseções (martinez), distâncias ponto/linha/polígono e buffers
  geodésicos (Turf.js) e devolve as feições em conflito e a mais próxima de cada camada.
- **Leitura de shapefile no navegador.** O `.zip` com SHP/DBF/SHX/PRJ é lido com
  `shp.js`, sem envio para servidor.
- **Relatórios.** jsPDF + AutoTable montam o PDF com introdução, metodologia, tabelas de
  resultado e imagem do mapa.

## Como executar

Pré-requisitos: Python 3 (ou qualquer servidor estático) e acesso à internet, porque
bibliotecas e mapas base vêm de CDN.

```bash
python3 -m http.server 8000
```

Abra <http://localhost:8000>. Os arquivos precisam ser servidos por HTTP: abrir o
`index.html` direto do disco (`file://`) bloqueia o carregamento dos GeoJSON e do worker.

Para testar o módulo de risco posicional sem dados próprios, use os shapefiles de exemplo em
`exemplos/shapefiles/` (opção **Arquivo Shapefile**) ou informe uma coordenada.

## Estrutura

```text
.
├── index.html              # página inicial com os módulos
├── pages/                  # uma página por módulo + resultados e tutoriais
│   ├── riscoposicional.html
│   ├── usodaterra.html
│   ├── socioeconomica.html
│   ├── heatmap.html
│   ├── showtable.html      # tabela de atributos de uma feição
│   ├── multibarchart.html  # gráfico do uso da terra
│   ├── scatterchart.html   # gráfico do módulo socioeconômico
│   └── tutorial/
├── js/                     # lógica de cada módulo
│   ├── mapaRisco.js · riscoposicional.js · legendasMapa.js · relatorioPDF.js
│   ├── doWork.js           # Web Worker da análise espacial
│   ├── mapaUso.js · usodaterra.js
│   ├── mapaSocio.js · socioeconomica.js
│   ├── mapadecalor.js
│   └── showtable.js
├── css/                    # tema (app.css) e estilos da interface
├── assets/img/             # ícones e figuras usadas nos relatórios
├── dados/                  # camadas GeoJSON e tabelas de atributos
├── exemplos/shapefiles/    # entradas de teste para o risco posicional
├── preprocessamento/       # notebooks de conversão e preparo dos dados
├── vendor/                 # plugins de terceiros com suas licenças
└── docs/                   # documentação técnica e capturas de tela
```

## Dados

As camadas vêm de bases públicas e foram convertidas para GeoJSON com os notebooks de
`preprocessamento/`:

| Camada | Fonte |
| --- | --- |
| Terras indígenas e aldeias | FUNAI |
| Comunidades quilombolas | INCRA e Fundação Cultural Palmares |
| Unidades de conservação e áreas prioritárias para a biodiversidade | MMA |
| Cavernas | CECAV |
| Sítios arqueológicos | IPHAN |
| Sítios Ramsar (áreas úmidas) | Convenção de Ramsar |
| Áreas urbanizadas | Embrapa |
| Cobertura e uso da terra, limites estaduais e sedes municipais | IBGE |
| Massas d'água (WMS) | ANA |

**Cobertura atual do repositório:** a pasta `dados/` traz parte das bases usadas pelo sistema.
O uso da terra está disponível para 9 estados (AC, AL, AP, BA, CE, DF, ES, GO, MA). Algumas
camadas referenciadas pelo código não estão incluídas, e as análises que dependem delas ficam
incompletas até que sejam geradas: terras indígenas (`ti2.json` e buffers `TI_*.json`),
unidades de conservação (`ucstodas2.json`, `uc_bufferv2.json`), buffer de cavernas
(`cav_buff.json`), municípios e localidades (`mun.json`, `Localidades.json`), buffers de
quilombolas para rodovias e pontuais, e a base do módulo socioeconômico
(`dados/socioeconomica/`).

Detalhes de atributos e do passo a passo de pré-processamento:
[docs/dados-e-preprocessamento.md](docs/dados-e-preprocessamento.md).
Para incluir uma camada nova: [docs/adicionar-camada.md](docs/adicionar-camada.md).

## Tecnologias

![JavaScript](https://img.shields.io/badge/-JavaScript-black?style=flat-square&logo=javascript)
![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3)
![Leaflet](https://img.shields.io/badge/-Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)

- **Mapas:** [Leaflet](https://leafletjs.com/) 1.5 e plugins (StyledLayerControl, ZoomBar,
  PolylineMeasure, leaflet-search, Leaflet.heat, markercluster, fullscreen, browser.print, WMS)
- **Geoprocessamento no navegador:** [Turf.js](https://turfjs.org/),
  [martinez-polygon-clipping](https://github.com/w8r/martinez), [JSTS](https://github.com/bjornharrtell/jsts),
  [shp.js](https://github.com/calvinmetcalf/shapefile-js)
- **Gráficos e tabelas:** [D3.js](https://d3js.org/), [NVD3](https://nvd3.org/), [Tabulator](https://tabulator.info/)
- **Relatórios:** [jsPDF](https://github.com/parallax/jsPDF) + [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable),
  dom-to-image, FileSaver.js
- **Interface:** jQuery, Bootstrap 3
- **Pré-processamento:** Python, GeoPandas, GDAL/OGR, Fiona, Shapely

As licenças dos plugins copiados para o repositório estão em [vendor/README.md](vendor/README.md).

## Limitações conhecidas

- O código é de 2019–2020 e usa bibliotecas dessa época (Leaflet 1.5, D3 v3/v4/v5, jQuery 2),
  carregadas por CDN.
- As páginas de resultado (gráficos) abrem em janela nova e leem os dados de `window.opener`;
  bloqueadores de pop-up precisam permitir o site.
- A base de dados está incompleta (ver seção **Dados**).
