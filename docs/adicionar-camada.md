# Como adicionar uma nova camada

Passo a passo usando a camada de aldeias indígenas como exemplo.


Para adicionar uma nova camada será necessário realizar o pré-processamento dos dados dessa camada e posteriormente realizar as seguintes modificações nos respectivos arquivos mencionados abaixo.

- ### ARQUIVO: js/mapaRisco.js

   - Em info.update = function (props), acrescentar um else if referente a respectiva camada
   
   ~~~javascript

   //Aldeias indígenas
     else if(props.cod_aldeia !== undefined){
      this._div.innerHTML =  (props ?
       '<b>Nome da aldeia indígena: </b>' + props.nome_aldei + '<br>' +
       '<b>Município: </b>' + props.nommunic + '<br>' +
       '<b>UF: </b>' + props.nomuf + '<br>'
       : 'Passe o mouse sobre uma area');	
     }
     
    ~~~

   - Para incorporar a camada no sistema, sendo um shapefile de pontos
   
   ~~~javascript
   //Aldeias Indígenas

   function resetHighlightaldeias(e) {
     geoJsonaldeias.resetStyle(e.target);
     info.update();
   }

   function onEachFeaturealdeias(feature, layer) {

    layer.on({
     mouseover: highlightFeature,
     mouseout: resetHighlightaldeias
    });	

    try{
     var nomedif = feature.properties.cod_aldeia;
    }
    catch{}
       var popupContent = '<b>Nome da aldeia indígena: </b>' + feature.properties.nome_aldei + '<br>' +
       '<b>Município: </b>' + feature.properties.nommunic + '<br>' +
       '<b>UF: </b>' + feature.properties.nomuf + '<br>'
       +"<a href='showtable.html?A1=" + nomedif + "&file=../dados/tabelas/aldeiastable' target='_blank'>Mais informações da feição</a>"//Redireciona para a tabela com outras infos

    var customOptions =
       {
     'maxWidth': '800',
           'className' : 'custom',
           closeOnClick: false,
           autoClose: false
       }
    layer.bindPopup(popupContent,customOptions);


   }

   function pointtolayeraldeias(feature) {
    if (-34 < feature.geometry.coordinates[0] && feature.geometry.coordinates[0] < 5.25 ){

     return markerLayer = L.circleMarker(feature.geometry.coordinates,{ 
      radius: 12,
      fillColor: "#F7CB79",
      color: "#000",
      weight: 1,
      opacity: 1,
      fillOpacity: 1
     });
    }	
    else{
     return markerLayer = L.circleMarker(feature.geometry.coordinates.reverse(),{ 
      radius: 12,
      fillColor: "#F7CB79",
      color: "#000",
      weight: 1,
      opacity: 1,
      fillOpacity: 1
     });

    }	
   }

   function stylealdeias(feature) {
    return {
     color: 'Orange'
    }		
   }		


   var aldeias = new L.LayerGroup(); //criação do grupo aldeias
   
    ~~~

   - Para adicionar na legenda
   
    ~~~javascript
   //LEGENDA ALDEIAS INDÍGENAS
   legendaldeias = L.control({
    position: 'bottomright'
   });  
   legendaldeias.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
    labels = []
    labels.push(
     '<i style="background:' + '#f7cb79' + '"></i> ' + 'Aldeias Indígenas (Fonte: Aldeias - FUNAI)');
    div.innerHTML = labels.join('<br>');
    return div;	
   };
    ~~~

   - Para adicionar no controlador de camadas
   
    ~~~javascript
   //Em map.on('overlayadd', function (eventLayer) {}

   else if(eventLayer.name === 'Aldeias - FUNAI'){
     legendaldeias.addTo(map);
    }
     ~~~

   - Para remover a camada no controlador
   
    ~~~javascript
   //Em map.on('overlayremove', function (eventLayer) {}

   else if(eventLayer.name === 'Aldeias - FUNAI'){
     this.removeControl(legendaldeias);
    }
     ~~~
     
- ### ARQUIVO: js/doWork.js
   
   - No início do arquivo, declarar
   ~~~javascript
   var dataaldeiasfilt = [];
   ~~~
   
    - Em function tipologiaprojeto(feicao){} acrescentar nas estruturas condicionais específicas
   
   ~~~javascript
   //else if (tipologia === 'Ferrovia'){}
   processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')

   //else if (tipologia === 'Linha de Transmissão'){}
   processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')

   //else if (tipologia === 'Dutos'){}
   processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')

   //else if (tipologia === 'pch_uhe'){}
   processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 5, tabela2pc, dataaldeiasfilt, 'N')

   //else if (tipologia === 'Pontuais'){}
   processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 10, tabela2pc, dataaldeiasfilt, 'N');
   ~~~

   - Em self.addEventListener("message", function(e) {}
   
   ~~~javascript
   ajax("../dados/aldeiasindigenas.json", {}, function(data) {
          dataaldeias = JSON.parse(data)
       }, 'GET');
   ~~~

   - Em  postMessage([...,  dataaldeiasfilt]) acrescentar

   ~~~javascript
   delete dataaldeias;
   delete dataaldeiasfilt;
   ~~~
 
 - ### ARQUIVO: js/riscoposicional.js
  
   - No início do arquivo, declarar
   ~~~javascript
   var dataaldeiasfilt = [];
   ~~~
   - Em function criarcamadas(data, nomegrupo, stylex, onEachFeaturex, grupo, nomejson, pointtolayer){}, na estrtura condicional, acrescentar o nome da camada
      ~~~javascript
     if (['cav', 'sit','aldeias'].includes(grupo)){}
     ~~~
   - Na function criandotabs(tabela1, tabela2, atributoinfo){}, acrescentar no try {}
      ~~~javascript
      criarcamadas(dataaldeiasfilt, 'Aldeias - FUNAI', 'stylealdeias', 'onEachFeaturealdeias', 'aldeias', 'aldeias', pointtolayeraldeias)
      ~~~
   
- ### ARQUIVO: riscoposicional.html
   - Acrescentar no event loop
   ~~~html
   dataaldeiasfilt = event.data[13]
   ~~~
   
   O número relacionado aos eventos podem variar
   
 ### **OBSERVAÇÕES**
 - Também será necessário alterar o código na função resultado para que no documento em pdf resultante também conste a nova camada.
 - Os blocos de códigos apresentados acima foram feitos com o objetivo de acrescentar a camada de aldeias indígenas no sistema, sendo esta um shapefile de pontos.
 - Caso a camada a ser criada não seja no formato de pontos, será necessário realizar outros procedimentos.
