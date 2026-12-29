
var center;
var txtClasse;
var isline = false;
var shpfile;

var countfile = 0
//CARREGAR O ARQUIVO NO MAPA

function loadFile() {
	
	/*
	Como objetivo inserir um projeto no sistema.... verificar shapefile
	*/
	
	txtClasse = document.querySelectorAll("input[name=classe]:checked")[0].value
	
	if(txtClasse === 'shape'){
		
		input = document.getElementById('fileinput');
		
		if (!input.files[0]) {
			console.log("Selecione um arquivo antes de carregar!");
		}
		
		else {
			file = input.files[0];
			fr = new FileReader();
			fr.onload = receiveBinary;
			fr.readAsArrayBuffer(file);
			function receiveBinary(){
				result = fr.result
				//Adicionando o Shapefile
				shpfile = new L.Shapefile(result,
					{
						
						pointToLayer: function(feature) {
							//console.log(feature.geometry.coordinates)
							return markerLayer = L.circleMarker(feature.geometry.coordinates.reverse(),{ 
								radius: 8,
								fillColor: "#000000",
								color: "#000",
								weight: 1,
								opacity: 1,
								fillOpacity: 0.4
							});
						},	
						style: function(feature){//cria a camada do shapefile
								var fillColor = '#000000' ;
								return { color: "#000000", weight: 2.0, fillColor: fillColor, fillOpacity: .6}
							},
						onEachFeature: function (feature, layer) {
										
							var popupContent = '';
							count = 0
							var data = Object.keys(feature.properties)
							for (var key in data){
								//console.log(count)
								keys = data[key].toString()
								var element = feature.properties[keys].toString()
								popupContent += keys + ':  ' + element + ' - ';
								//console.log(popupContent)
								if (count == 10){
									break
								}
								count += 1
							}	
							var customOptions =
							{
								'maxWidth': '800',
								'className' : 'custom'
							}
							layer.bindPopup(popupContent, customOptions);
							
						}
						
					}
				)
				
				setTimeout(function(){ map.fitBounds(shpfile.getBounds()); }, 3000); //Eu pego o bbox e dou um zoom
				
					
				var centroid = new L.Shapefile(result,{
					onEachFeature: function (feature, layer) {
						try{
						
							if (countfile === 0){
								var data = Object.keys(feature.properties)
								var sel = document.getElementById('ID_KEY');
								
								for (var key in data) {
									//if (data.hasOwnProperty(key)) {
										var opt = document.createElement('option');
										opt.innerHTML = data[key];
										opt.value = data[key];
										sel.appendChild(opt);
									//}
								}
								
								countfile += 1
							}
							
						}
						catch{}
						
					// Check if feature is a polygon
					/*
						if (feature.geometry.type === 'Polygon') {
							// Don't stroke and do opaque fill
							layer.setStyle({
							'weight': 0,
							'fillOpacity': 0
							});
							// Get bounds of polygon
							var bounds = layer.getBounds();
							// Get center of bounds
							center = bounds.getCenter();
							// Use center to put marker on map
							marker = L.marker(center).addTo(map);
						}
						else{
							isline = true
						}
					*/	
					}
				});
				//centroid.addTo(map);
				shpfile.addTo(map);
				
				layerControl.addOverlay(shpfile, "Projeto",{groupName : "Projeto"});
				
				setTimeout(function(){ map.fitBounds(shpfile.getBounds());}, 3000); //pega os limites do shape e dá um zoom
				
				//Legenda do projeto
				legendproj = L.control({
					position: 'bottomright'
				});  
				legendproj.onAdd = function (map) {
					var div = L.DomUtil.create('div', 'info legend'),
					labels = []
					labels.push(
						'<i style="background:' + '#000000FF' + '"></i> ' + 'Projeto');
					div.innerHTML = labels.join('<br>');
					return div;	
				};
				legendproj.addTo(map)
			}
			
		}
	}
	else if (txtClasse === 'coord'){//Aqui você escolheu inserir o projeto só com o lat e long
		var pointcoord = L.marker([document.getElementById('lat').value, document.getElementById('long').value]).addTo(map);
		map.flyTo([document.getElementById('lat').value, document.getElementById('long').value],10)
		layerControl.addOverlay(pointcoord, "Projeto",{groupName : "Projeto"});
		
	
	}
   	
}

var ROI;

//Definindo a ROI do projeto
function definindoROI(){
	input = document.getElementById('fileinput');
	var c = 0;
	
	if (document.querySelectorAll("input[name=classe]:checked")[0].value !== 'end'){
		map.eachLayer(function(layer) {
			
			
			if( layer instanceof L.Shapefile  ){
				if (layer._layers) {
					var feature = new Array();
					//console.log(layer)
					for (var f in layer._layers) {
						//console.log(f)
						feat = layer._layers[f]
						feature.push(feat);
					}
					
					
					for (var c3 of feature){
						feicao2.push(c3.toGeoJSON());
						//console.log(c3)
					}
					
					if (!input.files[0]) {
						console.log("Selecione um arquivo antes de analisar!");
					}
					else{					
						for (var feicao of feicao2){//loop em todas as feicoes do shapefile
							
							
							if (feicao.geometry.type === 'Point'){
								buffer = turf.buffer(turf.point(feicao.geometry.coordinates), document.getElementById('buff').value, {units: 'kilometers'})
							}
							else if (feicao.geometry.type === 'Polygon'){
								buffer = turf.buffer(turf.polygon(feicao.geometry.coordinates), document.getElementById('buff').value, {units: 'kilometers'})
							}
							else{
								buffer = turf.buffer(turf.lineString(feicao.geometry.coordinates), document.getElementById('buff').value, {units: 'kilometers'})
							}
							
							
							
							
							if (c === 0){
								ROI = buffer
								c = 1
							}
							else{
								ROI = turf.union(ROI, buffer);
								
							}	
						}
					}
					//L.geoJSON(ROI).addTo(map)
					
				}
			}
			else{
				if( layer instanceof L.Marker ){
					//rel.push('Projeto: ' + document.getElementById('projeto').value)
					//console.log(document.getElementById('lat').value, document.getElementById('long').value)
					if (document.getElementById('lat').value == layer._latlng.lat && document.getElementById('long').value == layer._latlng.lng ){

						var id = layer._leaflet_id
						var feature = new Array();
						feature.push(layer._map._layers[id]);
						//console.log(feature)
						for (var c3 of feature){
							feicao2.push(c3.toGeoJSON());
							//console.log(c3)
						}

						for (var feicaoproj of feicao2){
							buffer = turf.buffer(turf.point(feicaoproj.geometry.coordinates), document.getElementById('buff').value, {units: 'kilometers'})
							if (c === 0){
								ROI = buffer
								c = 1
							}
							else{
								ROI = turf.union(ROI, buffer);
								
							}
						}
						//L.geoJSON(ROI).addTo(map)
					}
				}
				
			}
		})
	}
	else{
		var feature = new Array();

		feature.push(endereco._markerSearch);

		for (var c1 of feature){
			feicao2.push(c1.toGeoJSON());
		}

		for (var feicao of feicao2){
			
			buffer = turf.buffer(turf.point(feicao.geometry.coordinates), document.getElementById('buff').value, {units: 'kilometers'})
			if (c === 0){
				ROI = buffer
				c = 1
			}
			else{
				ROI = turf.union(ROI, buffer);
				
			}

		}
		
		
	}	
}

function exportToCsv(filename, rows) {
		//Créditos: Jossef Harush  https://jsfiddle.net/jossef/m3rrLzk0/  adaptado: Leonardo Soares
		try{
        var processRow = function (row) {
            var finalVal = '';
            for (var j = 0; j < row.length; j++) {
                var innerValue = row[j] === null ? '' : row[j].toString();
                if (row[j] instanceof Date) {
                    innerValue = row[j].toLocaleString();
                };
                var result = innerValue.replace(/"/g, '""');
                if (result.search(/("|,|\n)/g) >= 0)
                    result = '"' + result + '"';
                if (j > 0)
                    finalVal += ',';
                finalVal += result;
            }
            return finalVal + '\n';
        };

        var csvFile = '';
        for (var i = 0; i < rows.length; i++) {
            csvFile += processRow(rows[i]);
        }

        var blob = new Blob([csvFile], { type: 'text/csv;charset=utf-8;' });
        if (navigator.msSaveBlob) { // IE 10+
            navigator.msSaveBlob(blob, filename);
        } else {
            var link = document.createElement("a");
            if (link.download !== undefined) { // feature detection
                // Browsers that support HTML5 download attribute
                var url = URL.createObjectURL(blob);
                link.setAttribute("href", url);
                link.setAttribute("download", filename);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        }
		}
		catch{}
}

var datarm;
var dirrm;

document.querySelector('#ind').addEventListener('change', function(){
	
	definindoROI()
	
})




document.querySelector('#rm').addEventListener('change', function(){
    
            
		//definindoROI()
                
	console.log(this.value)   
	
	
	//Carrega as informações a depender da região metropolitana que escolheste na interface
	if (this.value === 'RM Maceió'){
		$.getJSON('../dados/socioeconomica/RM Maceió/dados_maceio.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Maceió/'
	}

	else if (this.value === 'RM Baixada Santista'){
		$.getJSON('../dados/socioeconomica/RM Baixada Santista/dados_bs.json', function(data){
			datarm = data	
		});	
		
		dirrm = '../dados/socioeconomica/RM Baixada Santista/'
	}
	
	else if (this.value === 'RM Belém'){
		$.getJSON('../dados/socioeconomica/RM Belém/dados_belem.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Belém/'	
	}
	
	else if (this.value === 'RM Belo Horizonte'){
		$.getJSON('../dados/socioeconomica/RM BH/dados_bh.json', function(data){
			datarm = data
		});
		
		dirrm = '../dados/socioeconomica/RM BH/'	
	}
							
	else if (this.value === 'RM Campinas'){
		$.getJSON('../dados/socioeconomica/RM Campinas/dados_campinas.json', function(data){
			datarm = data
		});		

		dirrm = '../dados/socioeconomica/RM Campinas/'	
		
	}
	
	else if (this.value === 'RM Curitiba'){
		$.getJSON('../dados/socioeconomica/RM Curitiba/dados_curitiba.json', function(data){
			datarm = data
		});		
		
		dirrm = '../dados/socioeconomica/RM Curitiba/'	
	}
	
	else if (this.value === 'RM DF'){
		$.getJSON('../dados/socioeconomica/RM DF/dados_df.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM DF/'	
	}
	
	else if (this.value === 'RM Floripa'){
		$.getJSON('../dados/socioeconomica/RM Floripa/dados_florianopolis.json', function(data){
			datarm = data
		});		

		dirrm = '../dados/socioeconomica/RM Floripa/'		
	}
	
	else if (this.value === 'RM Fortaleza'){
		$.getJSON('../dados/socioeconomica/RM Fortaleza/dados_fortaleza.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Fortaleza/'
	}
	
	else if (this.value === 'RM Manaus'){
		$.getJSON('../dados/socioeconomica/RM Manaus/dados_manaus.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Manaus/'
	}
	
	else if (this.value === 'RM Natal'){
		$.getJSON('../dados/socioeconomica/RM Natal/dados_natal.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Natal/'
	}
	
	else if (this.value === 'RM Petrolina_Juazeiro'){
		
		$.getJSON('../dados/socioeconomica/RM Petrolina_Juazeiro/dados_petrolina_juazeiro.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Petrolina_Juazeiro/'
				
	}
	
	else if (this.value === 'RM POA'){
		$.getJSON('../dados/socioeconomica/RM POA/dados_pa.json', function(data){
			datarm = data
		});
		
		dirrm = '../dados/socioeconomica/RM POA/'
	}
							
	else if (this.value === 'RM Recife'){
		$.getJSON('../dados/socioeconomica/RM Recife/dados_recife.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Recife/'
	}
							
	else if (this.value === 'RM Rio de Janeiro'){
		
		$.getJSON('../dados/socioeconomica/RM Rio de Janeiro/dados_rj.json', function(data){
			datarm = data
		});	
		
		dirrm = '../dados/socioeconomica/RM Rio de Janeiro/'
	}
							
	else if (this.value === 'RM Salvador'){
		
		$.getJSON('../dados/socioeconomica/RM Salvador/dados_salvador.json', function(data){
			datarm = data
		});	
		
		dirrm = 'dados\\socioeconomica\\RM Salvador\\'	
	}
							
	else if (this.value === 'RM São Luís'){
		
		$.getJSON('../dados/socioeconomica/RM São Luís/dados_sl.json', function(data){
			datarm = data
		});	
		
		dirrm = 'dados\\socioeconomica\\RM São Luís\\'
	}
							
	
	else if (this.value === 'RM São Paulo'){
		
		$.getJSON('../dados/socioeconomica/RM São Paulo/dados_sp.json', function(data){
			datarm = data
		});	
		
		dirrm = 'dados\\socioeconomica\\RM São Paulo\\'			
		
	}
							
	else if (this.value === 'RM Teresina_Timon'){
		
		$.getJSON('../dados/socioeconomica/RM Teresina_Timon/dados_teresina_timon.json', function(data){
			datarm = data
		});
		
		dirrm = 'dados\\socioeconomica\\RM Teresina_Timon\\'
	}	
							
	else if (this.value === 'RM Vitória'){
		
		$.getJSON('../dados/socioeconomica/RM Vitória/dados_vitoria.json', function(data){
			datarm = data
		});
		
		dirrm = 'dados\\socioeconomica\\RM Vitória\\'
	}
	
			
});


var row = 1

var key1 = false
var key3 = false

var dict_num = 0;

var chave1 = false

var setores = []
var buffers2010 = []
var buffers2000 = []

var indicadorantes;
var min, max, p1, p2, p3, p4 = 0

var sc2010 = new L.LayerGroup();
function socioeconomica2010(feicao, data, indicador, buffer){
	
	
	function resetHighlightsetor2010(e) {
		geoJsonse2010.resetStyle(e.target);
		info.update();
	}
	function onEachFeaturesetor2010(feature, layer) {
		layer.on({
			mouseover: highlightFeature,
			mouseout: resetHighlightsetor2010
		});	
		var popupContent = ''
	}
	
	
	
		
	function filtrar (num){//Função antiga
		try{
			chave = false
			
			var test;
			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
				
				var selectint = turf.intersect(polytest, buffpoly);
				if (selectint !== null){
					return num
				}
				else
				{}	
			}
			else{
				
				
				num.geometry.coordinates.forEach(function(coordenadas){
					var feicao3 = {'type':'Polygon','coordinates':coordenadas};
					
					var polytest = turf.polygon(feicao3.coordinates);
					
					var selectint = turf.intersect(polytest, buffpoly);
					
					if (selectint !== null){
						chave = true
					}
					else
					{}
					
				});
				
				
				if (chave === true){
					return num
					
				}
				
			}
		}
		catch{}	
	}
	
	
	function filtrar4(num){//Função spatial filter utilizada
			
		var result = martinez.intersection(feicao.geometry.coordinates, num.geometry.coordinates);
		
		if (result !== null && result.length !== 0){
			return num
			
		}	
	}
	
	var datav2 = data.features.map(filtrar4) //Filtra
	
	var datafiltered = datav2.filter(function(el){//Elimina os vazios
		return el != undefined;
	})
	datafilteredv2 = JSON.stringify(datafiltered)
	
	//console.log(datafiltered)
	

	for (let setor of datafiltered){
		//console.log(setor)
		
		//if (buffers2010.includes(buffer) === false){
		setores.push(setor) //Armazena todas as udhs q estão no ROI
	}
	
	
	

}


var dirrm = '';
var img1 = '';
var img2 = '';

function regioesmetropolitanas(feicao){
		
	socioeconomica2010(feicao,datarm, document.getElementById("ind").value,  document.getElementById('buff').value)
	
	var end1 = dirrm  +  document.getElementById("ind").value + '1.png'
	
	toDataURL(end1, function(dataUrl) {
		img1 = dataUrl
	})
	
	var end2 = dirrm  +  document.getElementById("ind").value + '2.png'
		
	toDataURL(end2, function(dataUrl) {
		img2 = dataUrl
	})
	

}


var indicador='';
var tabsetores = [];

function paracsv(setor){
	try{
		eval("var rows_" + row.toString() + " = []")
		eval('rows_' + row.toString() + ".push(setor.UDH_Atlas_)")
		eval('rows_' + row.toString() + ".push(setor.ANO)")
		eval('rows_' + row.toString() + ".push(setor.NOME_MUN)")
		eval('rows_' + row.toString() + ".push(setor." + indicador + ")")
		eval('rows_' + row.toString() + ".push(document.getElementById('buff').value)")
		csv.push(eval('rows_' + row.toString()))
	}
	catch{}
}


function mapa(setor){
	
	tabsetores.push(setor.properties)
	
	function resetHighlightsetor2010(e) {
		//geoJsonse2010.resetStyle(e.target);
		info.update();
	}
	function onEachFeaturesetor2010(feature, layer) {
		layer.on({
			mouseover: highlightFeature,
			mouseout: resetHighlightsetor2010
		});	
		var popupContent = ''
	}
	//console.log(min)
	try{
		if (indicador === 'DENSIDADE'){
			geoJsonse2010 = L.geoJson(setor,{style: function(feature){
				var fillColor,
				info = eval('feature.properties.' + document.getElementById("ind").value);
				if ( info >= 0 && info <= 2500) fillColor = "#F8F8FF";
				else if (info > 2500 && info <= 5000) fillColor = "#0000FF";
				else if (info > 5000 && info <= 7500) fillColor = "#6495ED";
				else if (info > 7500 && info <= 10000 ) fillColor = "#1E90FF";
				else if ( info > 10000 && info <= 12500  ) fillColor = "#00FFFF";
				else if ( info > 12500 && info <= 15000 ) fillColor = "#66CDAA";
				else if ( info > 15000 && info <= 17500 ) fillColor = "#7FFF00";
				else if ( info > 17500 && info <= 20000  ) fillColor = "#ADFF2F";
				else if ( info > 20000 && info <= 22500 ) fillColor = "#FFFF00";
				else if ( info > 22500 && info <= 25000 ) fillColor = "#FFD700";
				else if ( info > 25000 && info <= 27500) fillColor = "#FF8C00";
				else if ( info > 27500 && info <= 30000 ) fillColor = "#FF4500";
				else if ( info > 30000) fillColor = "#FF0000";
				else fillColor = "#f7f7f7";  // no data
				return { color: "#999", weight: .1, fillColor: fillColor, fillOpacity: .9 };
				},
				onEachFeature: onEachFeaturesetor2010
			}).addTo(sc2010);
		}
		else if (['T_AGUA', 'T_LIXO', 'T_LUZ', 'T_FLBAS'].includes(indicador)) {
			geoJsonse2010 = L.geoJson(setor,{style: function(feature){
				var fillColor,
				info = eval('feature.properties.' + indicador);
				if ( info >= 0 && info <= 45) fillColor = "	#ADD8E6";
				else if (info > 45 && info <= 65) fillColor = "#6495ED";
				else if (info > 65 && info <= 85) fillColor = "#00BFFF";
				else if (info > 85 && info <= 100 ) fillColor = "#0000FF";
				else fillColor = "#f7f7f7";  // no data
				return { color: "#999", weight: 1, fillColor: fillColor, fillOpacity: .9 };
				},
				onEachFeature: onEachFeaturesetor2010
			}).addTo(sc2010);	
		
		
		}		
		else {
			geoJsonse2010 = L.geoJson(setor,{style: function(feature){
				var fillColor,
				info = eval('feature.properties.' + indicador);
				if ( info >= min && info <= p1) fillColor = "#FFA07A";
				else if (info > p1 && info <= p2) fillColor = "#FF7F50";
				else if (info > p2 && info <= p3) fillColor = "#FF6347";
				else if (info > p3 && info <= p4 ) fillColor = "#FF4500";
				else if ( info > p4) fillColor = "#FF0000";
				else fillColor = "#f7f7f7";  // no data
				return { color: "#999", weight: 1, fillColor: fillColor, fillOpacity: .9 };
				},
				onEachFeature: onEachFeaturesetor2010
			}).addTo(sc2010);
		}	
    }
	catch{}
}

var moranmap = new L.LayerGroup();
var lisamap = new L.LayerGroup();


function Moran(data){

	//DEFINIÇÕES DE ESTILO
	indicadormoran = 'MORAN' + indicador
	//indicadormoran = indicadormoran.substring(0,10).trim()
	indicadorlisa = 'sig' + indicador
	//indicadorlisa = indicadorlisa.substring(0,10).trim()
	console.log(indicadormoran)
	
	
	function resetHighlightmoranmap(e) {
		geoJsonmoranmap.resetStyle(e.target);
		info.update();
	}
	
	function resetHighlightlisamap(e) {
		geoJsonlisamap.resetStyle(e.target);
		info.update();
	}

	function onEachFeaturemoranmap(feature, layer) {
		
		layer.on({
			mouseover: highlightFeature,
			mouseout: resetHighlightmoranmap
		});	
		
		var popupContent = ''

		var customOptions =
		{
			'maxWidth': '800',
			'className' : 'custom'
		}
		
		layer.bindPopup(popupContent,customOptions);

	}
	
	function onEachFeaturelisamap(feature, layer) {
		
		layer.on({
			mouseover: highlightFeature,
			mouseout: resetHighlightlisamap
		});	
		
		var popupContent = ''

		var customOptions =
		{
			'maxWidth': '800',
			'className' : 'custom'
		}
		
		layer.bindPopup(popupContent,customOptions);

	}

	function stylemoranmap(feature) {

		var fillColormoranmap;
		infomoranmap = feature.properties[indicadormoran];
		
		if (infomoranmap == '0 ns') fillColormoranmap = '#D3D3D3'
		else if (infomoranmap == '1 HH') fillColormoranmap = '#FF0000'
		else if (infomoranmap == '2 LH') fillColormoranmap = '#87CEFA' 
		else if (infomoranmap == '3 LL') fillColormoranmap = '#0000FF'
		else if (infomoranmap == '4 HL') fillColormoranmap = '#DDA0DD'
		return {
			fillColor: fillColormoranmap,
			weight: 1,
			opacity: 0.8,
			color: 'black',
			dashArray: '3',
			fillOpacity: 0.5
		};
	}
		
	function stylelisamap(feature) {

		var fillColorlisamap;
		infolisamap = feature.properties[indicadorlisa];
		if (infolisamap <= 0) fillColorlisamap = '#D3D3D3'
		else if (infolisamap > 0 && infolisamap <= 0.001) fillColorlisamap = '#2F4F4F'
		else if (infolisamap > 0.001 && infolisamap <= 0.01 ) fillColorlisamap = '#006400'
		else if (infolisamap > 0.01 && infolisamap <= 0.05) fillColorlisamap = '#00FF00'
		return {
			fillColor: fillColorlisamap,
			weight: 1,
			opacity: 0.8,
			color: 'black',
			dashArray: '3',
			fillOpacity: 0.5
		};
	}	
	
	
	geoJsonmoranmap = L.geoJson(data,{style: stylemoranmap,
		onEachFeature: onEachFeaturemoranmap
	}).addTo(moranmap);
	
	geoJsonlisamap = L.geoJson(data,{style: stylelisamap,
		onEachFeature: onEachFeaturelisamap
	}).addTo(lisamap);

}

var feicao
$body = $("body");
var feicao2 = new Array()
//var feature = new Array();
//ANALISE
var csv = []

csv.push(['UDH', 'ANO', 'Município', 'Indicador', 'Buffer'])

var buffer = ''
$("#display").append('<img src="http://i.stack.imgur.com/FhHRx.gif alt="red" width="30" height="30" " />')
$("#display").hide();

function Analise(){
	
	
	
	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide();}    
	});
	
	try{
		map.removeControl(legendsc2010);
		map.removeControl(legendmoranmap);
		map.removeControl(legendlisamap);
		sc2010.clearLayers();
		moranmap.clearLayers();
		lisamap.clearLayers();
		
		
	}
	catch{
		//pass
	}
	
	indicador = document.getElementById('ind').value
	
	$.getJSON('../dados/amzlegal.json', function(data){
		
		regioesmetropolitanas(ROI)
		
		datamamz = data
		
	});
	
};	


var nsolicitacoes = 0


function toDataURL(url, callback) {
  var xhr = new XMLHttpRequest();
  xhr.onload = function() {
    var reader = new FileReader();
    reader.onloadend = function() {
      callback(reader.result);
    }
    reader.readAsDataURL(xhr.response);
  };
  xhr.open('GET', url);
  xhr.responseType = 'blob';
  xhr.send();
}


function gerarrelatorio(){
	
	
	
	const uniqBy = (arr, predicate) => {
	
	  const cb = typeof predicate === 'function' ? predicate : (o) => o[predicate];
	  
	  return [...arr.reduce((map, item) => {
		const key = (item === null || item === undefined) ? 
		  item : cb(item);
		
		map.has(key) || map.set(key, item);
		
		return map;
	  }, new Map()).values()];
	};
	
	//console.log(uniqBy(sourceArray, 'id'))

	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide();}    
	});
	
	Moran(datarm)	
	
	console.log(setores)
	
		
		
	try{
		var std = d3.deviation(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		})).toFixed(4)
		
		var mean = d3.mean(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		})).toFixed(4)
		
		var vintecinco = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.25).toFixed(4);
		
		var cinq = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.5).toFixed(4);
		
		var setcinco = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.75).toFixed(4);
		
		min = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0).toFixed(4);
		
		p1 = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.2).toFixed(4);
		
		p2 = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.4).toFixed(4);
		
		p3 = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.6).toFixed(4);
		
		p4 = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 0.8).toFixed(4);				
					
		max = d3.quantile(setores.map(function(d) {
			return eval('d.properties.' + indicador)
		}), 1).toFixed(4);
	}
	catch{
		
		var std = setores[0]['properties'][indicador]
		var mean = setores[0]['properties'][indicador]
		var vintecinco = setores[0]['properties'][indicador]
		var cinq = setores[0]['properties'][indicador]
		var setcinco = setores[0]['properties'][indicador]
		min = setores[0]['properties'][indicador]
		p1 = setores[0]['properties'][indicador]
		p2 = setores[0]['properties'][indicador]
		p3 = setores[0]['properties'][indicador]
		p4 = setores[0]['properties'][indicador]
		max = setores[0]['properties'][indicador]
		
	}
		
	
	
					
				
	
	nsolicitacoes += 1
	
	setores.map(mapa)//Tematiza os setores
	
	tabsetores1 = uniqBy(tabsetores, 'UDH_Atlas_')
	
	tabsetores1.map(paracsv)
	
	var count = tabsetores.length 	
	
	var estatistica = [{'stddev': std, 'media': mean, 'minimo': min, 'maximo': max, 'contagem': count, '25%':vintecinco,
					'50%': cinq, '75%': setcinco }]
	
	console.log(estatistica)	
	
	//layerControl.addOverlay(tc, 'Taxa de crescimento populacional (ATLAS DO DESENVOLVIMENTO HUMANO)',{groupName : 'Taxa de crescimento populacional' });
	layerControl.addOverlay(sc2010, 'ATLAS DO DESENVOLVIMENTO HUMANO - 2010',{groupName : 'UDH - ' + document.getElementById("ind").value + ' 2010'});	
	
	layerControl.addOverlay(moranmap, 'Mapa de Moran',{groupName : 'Mapa de Moran'});
	
	layerControl.addOverlay(lisamap, 'Mapa de LISA',{groupName : 'Mapa de LISA'});
	
	
	
	legendsc2010 = L.control({
            position: 'bottomright'
        });  
		
	if (document.getElementById("ind").value === 'DENSIDADE'){
		
		legendsc2010.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:' + '"></i> Densidade (Fonte: IBGE)' + '<br>' +
				'<i style="background:' + '#F8F8FF' + '"></i> ' + '0 - 2500' + '<br>' +
				'<i style="background:' + '#0000FF' + '"></i> ' + '2501 - 5000'+ '<br>' +
				'<i style="background:' + '#6495ED' + '"></i> ' + '5001 - 7500'+ '<br>' +
				'<i style="background:' + '#1E90FF' + '"></i> ' + '7501 - 10000'+ '<br>' +
				'<i style="background:' + '#00FFFF' + '"></i> ' + '10001 - 12500'+ '<br>' +
				'<i style="background:' + '#66CDAA' + '"></i> ' + '12501 - 15000'+ '<br>' +
				'<i style="background:' + '#7FFF00' + '"></i> ' + '15001 - 17500'+ '<br>' +
				'<i style="background:' + '#ADFF2F' + '"></i> ' + '17501 - 20000'+ '<br>' +
				'<i style="background:' + '#FFFF00' + '"></i> ' + '20001 - 22500'+ '<br>' +
				'<i style="background:' + '#FFD700' + '"></i> ' + '22501 - 25000'+ '<br>' +
				'<i style="background:' + '#FF8C00' + '"></i> ' + '25001 - 27500'+ '<br>' +
				'<i style="background:' + '#FF4500' + '"></i> ' +  "27501 - 30000" + '<br>' +
				'<i style="background:' + '#FF0000' + '"></i> ' + 'Acima de 30000'+ '<br>' +
				'<i style="background:' + '"></i> Densidade Populacional (ATLAS DO DESENVOLVIMENTO HUMANO)'  );
				div.innerHTML = labels.join('<br>');
				return div;	
		};	
	}
	
	else if (['T_AGUA', 'T_LIXO', 'T_LUZ', 'T_ENV', 'T_FLBAS'].includes(indicador)) {
	
		legendsc2010.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:' + '"></i>' + document.getElementById("ind").value + ' 2010 - Atlas do desenvolvimento humano'  + '<br>' +
				'<i style="background:' + '#ADD8E6' + '"></i> ' + 'Acima de 45' + '<br>' +
				'<i style="background:' + '#6495ED' + '"></i> ' +  'Entre 45 e 65' + '<br>' +
				'<i style="background:' + '#00BFFF' + '"></i> ' + 'Entre 65 e 85' + '<br>' +
				'<i style="background:' + '#0000FF' + '"></i> ' + 'Acima de 85' + '<br>' +
				'<i style="background:' + '"></i>'+ document.getElementById("ind").value + ' (ATLAS DO DESENVOLVIMENTO HUMANO)'  );
			div.innerHTML = labels.join('<br>');
			return div;	
		};	
	}	
	
	else{
		legendsc2010.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:' + '"></i>' + document.getElementById("ind").value + ' 2010 - Atlas do desenvolvimento humano'  + '<br>' +
				'<i style="background:' + '#FFA07A' + '"></i> ' + min.toString() + '-' + p1.toString() + '<br>' +
				'<i style="background:' + '#FF7F50' + '"></i> ' +  p1.toString() + '-' + p2.toString() + '<br>' +
				'<i style="background:' + '#FF6347' + '"></i> ' + p2.toString() + '-' + p3.toString() + '<br>' +
				'<i style="background:' + '#FF4500' + '"></i> ' + p3.toString() + '-' + p4.toString() + '<br>' +
				'<i style="background:' + '#FF0000' + '"></i> ' + p4.toString() + '-' + max.toString() + '<br>' +
				'<i style="background:' + '"></i>'+ document.getElementById("ind").value + ' (ATLAS DO DESENVOLVIMENTO HUMANO)'  );
			div.innerHTML = labels.join('<br>');
			return div;	
		};		
	}
	
	
	legendmoranmap = L.control({
            position: 'bottomright'
        });  
	legendmoranmap.onAdd = function (map) {
		var div = L.DomUtil.create('div', 'info legend'),
		labels = []
		labels.push(
			'<i style="background:"></i><span>Mapa de Moran</span><br>' +
			'<i style="background:' + '#D3D3D3' + '"></i> ' + 'ns' + '<br>' +
			'<i style="background:' + '#FF0000' + '"></i> ' + 'HH' + '<br>' +
			'<i style="background:' + '#87CEFA' + '"></i> ' + 'LH' + '<br>' +
			'<i style="background:' + '#1E90FF' + '"></i> ' + 'LL' + '<br>' +
			'<i style="background:' + '#DDA0DD' + '"></i> ' + 'HL' + '<br>');
		div.innerHTML = labels.join();
		return div;	
	};	
	
	legendlisamap = L.control({
            position: 'bottomright'
        });  
	legendlisamap.onAdd = function (map) {
		var div = L.DomUtil.create('div', 'info legend'),
		labels = []
		labels.push(
			'<i style="background:"></i><span>LISA Map</span><br>' +
			'<i style="background:' + '#D3D3D3' + '"></i> ' + 'Not Significant' + '<br>' +
			'<i style="background:' + '#2F4F4F' + '"></i> ' + 'p = 0,001' + '<br>' +
			'<i style="background:' + '#006400' + '"></i> ' + 'p = 0,01' + '<br>' +
			'<i style="background:' + '#00FF00' + '"></i> ' + 'p = 0,05' + '<br>');
		div.innerHTML = labels.join();
		return div;	
	};	
	
	
	
	try{
		if (buffers2010.includes(buffer) === false || nsolicitacoes === 1){
			buffers2010.push(buffer)
			exportToCsv('Dados' + document.getElementById("rm").value + '.csv', csv)
		}
	}
	catch{}
	
	var doc = new jsPDF();
		
	doc.setFontType('bold');
	doc.setFontSize(14)
	doc.text('Região Metropolitana: ' + document.getElementById("rm").value, 10, 25)	
	
	doc.setFontSize(12)
	doc.text('Indicador analisado: ' + document.getElementById("ind").value, 10, 40)
	
	doc.text('Índice Global de Moran', 10, 50)
	
	doc.setFontType('normal');
	doc.text('	O índice Global de Moran é a medida mais utilizada com o intuito de quantificar a dependência espacial, ou seja, como o valor de um atributo em uma região é dependente do valor do mesmo atributo nos seus vizinhos. É a versão espacial do coeficiente de correlação de Pearson (COSTA, 2002). Mais informações sobre correlação de Pearson pode ser obtida em (FILHO; JUNIOR, 2009).', 10, 60,{maxWidth: 190, align: "justify"});
	doc.text('	Bem como o coeficiente de correlação de Pearson, o índice Global de Moran varia de -1 a 1. Nos valores positivos (entre 0 e 1) a correlação é dita direta, os valor do atributo em uma área e seus vizinhos possuem valores do mesmo lado da média (Ambos são maiores que a média ou menores). Isso indica um agrupamento das áreas em uma mesma classe e uma forte estrutura espacial. Nos valores negativos o valor do atributo em uma área e seus vizinhos estão em lados opostos da média (Valor em uma área alto e seus vizinhos baixos ou mutuamente), sinalizando uma característica mais dispersa do atributo na região analisada. Valor de índice Global de Moran igual a 0 sinaliza ausência de correlação espacial, ou seja, o atributo no espaço apresenta um comportamento aleatório.', 10, 80,{maxWidth: 190, align: "justify"});
	doc.text('	Depois de calculado o índice, faz-se necessário a avaliação da significância estatística de seu valor, objetivando verificar a se a correlação espacial é significativa. Para tal, é gerada diferentes permutações com os atributos organizados de forma aleatória, produzindo diferentes arranjos espaciais. Então, é construído um gráfico de distribuição normal empírica dos Índices gerados, como apenas um dos arranjos é a observada, para que seu valor seja considerado de significância estatística, é necessário que ele esteja localizado nos extremos como ilustrado na figura abaixo (CAMARA et al., 2004).', 10, 125,{maxWidth: 190, align: "justify"});
	
	doc.setFontSize(8)
	doc.text('Figura 01: Exemplo da avaliação da significância do Índice de Moran.', 60, 160,{maxWidth: 190, align: "justify"});
	doc.addImage('../assets/img/relatorio/distribuicao-normal.jpg' ,45,175,120,100);
	
	doc.addPage();
	doc.setFontSize(8)
	doc.text('Figura 02: Resultado do Índice Global de Moran e a avaliação da significância.', 60, 25,{maxWidth: 190, align: "justify"});
	
	try{
		
		doc.addImage(img1 ,10,45,200,180);
		
	}
	catch{
		//pass
	}	
	doc.addPage();
	
	doc.setFontType('bold');
	doc.setFontSize(12)
	
	doc.text('Índice local de Moran', 10, 25)
	
	doc.setFontType('normal');
	doc.text('	Quando se trabalha com diferentes áreas (Municípios, setores censitários, UDHs) é presumível que haja diferentes regimes de associação espacial ocorrendo máximos locais de autocorrelação espacial, sendo a dependência espacial mais significantes. O Índice Global considera a região como um todo (fornece um valor único). Para realizar uma análise mais micro, utiliza-se o indíce local de Moran.', 10, 40,{maxWidth: 190, align: "justify"});
	doc.text('	O índice local de Moran permite que se examine padrões de forma mais detalhada. É produzido um valor específico para cada área, possibilitando assim a formação de agrupamentos e também uma forma de testar a autocorrelação espacial local, ou seja, o quanto que o valor do atributo é dependendente espacial dos valores do mesmo atributo nos seus vizinhos. Possibilita também a identificação de Outliers (CAMARA et al., 2004).', 10, 65,{maxWidth: 190, align: "justify"})
	
	doc.setFontType('bold');
	
	doc.text('Diagrama de espalhamento do ìndice de Moran Local', 10, 95,{maxWidth: 190, align: "justify"})
	
	doc.setFontType('normal');
	doc.text('	O diagrama permite analisar a dependência espacial, onde se contrói um gráfico baseado nos valores normalizados do atributo no eixo x e os valores normalizados da média de seus vizinhos no eixo y. No gráfico haverá 4 quadrantes, como ilustrado na figura abaixo, onde Q1 (High-High) e Q2 (Low-Low) correspondem aos pontos onde a associação espacial é positiva, ou seja, uma área possui valores similares dos seus vizinhos (ambos são altos ou baixos). Os quadrantes Q3 (High-Low) e Q4 (Low-High) são pontos de associação negativa, ou seja, uma área possui vizinhos com valores distintos.', 10, 105,{maxWidth: 190, align: "justify"})
	
	doc.setFontSize(8)
	doc.text('Figura 03: Exemplo do diagrama de espalhamento do ìndice de Moran Local', 60, 145,{maxWidth: 190, align: "justify"})
	doc.addImage('../assets/img/relatorio/espalhamento.jpg' ,45,160,140,110);
	
	doc.addPage();
	
	doc.text('Figura 04: Resultado do diagrama de espalhamento do ìndice de Moran Local', 60, 25,{maxWidth: 190, align: "justify"})
	
	try{
		
		
		doc.addImage(img2,10,45,200,180);
		
	
		
	}
	catch{
		//pass
	}
	
	doc.addPage();
	
	doc.setFontType('bold');
	doc.setFontSize(12)
	doc.text('Tabelas' , 10, 25)
	
	doc.setFontType('normal');
	doc.setFontSize(8)
	try{
		doc.text("Tabela 01: UDHs presentes no buffer de " + document.getElementById('buff').value.toString() + ' km.' , 10, 40 ,{maxWidth: 190, align: "justify"});
					
		doc.autoTable({
			columnStyles: { europe: { halign: 'center' } }, 
			margin: { top: 45},
			body: 
				tabsetores1,
			columns: [
				{ header: 'Código', dataKey: 'UDH_Atlas_' },
				{ header: 'Ano', dataKey: 'ANO' },
				{ header: 'Município', dataKey: 'NOME_MUN' },
				{ header: indicador, dataKey: indicador}
			],	
		})
	}
	catch{}
			
	doc.addPage();	
	doc.text("Tabela 02: Dados estatísticos do atributo escolhido das UDHs do entorno.", 10, 25,{maxWidth: 190, align: "justify"});
			
	doc.autoTable({
		columnStyles: { europe: { halign: 'center' } }, 
		margin: { top: 40 },
		body: 
			estatistica,
		columns: [
			{ header: 'Count', dataKey: 'contagem'},
			{ header: '25%', dataKey: '25%' },
			{ header: '50%', dataKey: '50%' },
			{ header: '75%', dataKey: '75%'},
			{ header: 'Máximo', dataKey: 'maximo' },
			{ header: 'Mínimo', dataKey: 'minimo'},
			{ header: 'Std Dev', dataKey: 'stddev'},
			{ header: 'Média', dataKey: 'media'}
			
		],	
	})
	
	const pageCount = doc.internal.getNumberOfPages();
		
	for(var i = 1; i <= pageCount; i++) {
		 
		doc.setPage(i);
		
		doc.setFontSize(8)
		doc.text('WebGIS Socioambiental',200,10,null,null,"right");
		doc.text('Página ' + String(i) + ' de ' + String(pageCount),195,290,null,null,"right");
	
	}
	
	doc.addPage();
	
	doc.setFontType('bold');
	doc.setFontSize(12)
	
	doc.text('Referencial Teórico', 10, 25)
	
	doc.setFontType('normal');
	doc.setFontSize(10)
	
	doc.text('CAMARA, G. et al. Análise Espacial de Dados Geográficos. Brasília: EMBRAPA, 2004.', 10, 40)
	doc.text('COSTA, P. L. N. Estatística. [S.l.: s.n.], 2002.', 10, 50)
	//doc.text('FILHO, D.; JUNIOR, J. Desvendando os mistérios do coeﬁciente de correlaç˜ao de pearson (r). Política Hoje, Pernambuco, v. 18, n. 1, p. 115–141, 2009. Disponível em: https://periodicos.ufpe.br/revistas/politicahoje/article/viewFile/3852/3156i. Acesso em: 01 apr. 2020.', 10, 60)
	
	
	doc.save('relatorio.pdf')
	
	if (indicador !== 'DENSIDADE'){
		var grafpage = window.open("scatterchart.html", "grafico", "width=500,height=500");
		
		grafpage.indicador = indicador;
		grafpage.setores = setores;
	}	
	
	delete setores;
	delete moranmap;
	delete lisamap;
	delete tabsetores;
}	

L.control.browserPrint().addTo(map);

map.on("browser-print-start", function(e){
		/*on print start we already have a print map and we can create new control and add it to the print map to be able to print custom information */
		legendsc2010.addTo(e.printMap);
});

