var center;
var txtClasse;
var isline = false;
var shpfile;
var countfile = 0;
var count;
var csv = []
var row = 1
var camada = 0
var camadas = []
var row_0 = ['ID','Camada','Nome', 'Grupo','Invasão (km)', 'Total (km)']
csv.push(row_0)
var bufflist = []
var invlist = []
var key1 = false
var key3 = false
var tabelas = []
var tabelas2 = []
var analiseespacial = {};
var datamunfilter = [];
var tabelas3 = [];
var datacavfilt = [];
var datasitfilt = [];
var dataaldeiasfilt = [];
var dataucfilt = [];
var dataurbfilt = [];
var datatifilt = [];
var dataqfilt = [];
var dataramsarfilt = [];
var dataucbufffilt = [];
var datatibufffilt = [];
var dataquibufffilt = [];
var tabela1uceramsar = [];
var tabela2uceramsar = [];
var tabela1qui = [];
var tabela2qui = [];
var tabela1ti = [];
var tabela2ti = [];
var tabela1pc = [];
var tabela2pc = [];




//CARREGAR O ARQUIVO NO MAPA
function loadFile() {
	
	
	$(document).on({ //Exibe o gif de carregamento
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});
	
	$.getJSON('../dados/amzlegal.json', function(data){
		
		txtClasse = document.querySelectorAll("input[name=classe]:checked")[0].value //Pega o valor do radio button
		
		if(txtClasse === 'shape'){ //se o radio button for shape...
			
			input = document.getElementById('fileinput'); //obtem o endereço do shape
			
			if (!input.files[0]) {
				console.log("Selecione um arquivo antes de carregar!");
			}
			
			else {
				//LÊ O ARQUIVO SHAPEFILE, ADD O ESTILO E CARREGA NO MAPA
				file = input.files[0];
				fr = new FileReader();
				fr.onload = receiveBinary;
				fr.readAsArrayBuffer(file);
				
				function receiveBinary(){
					result = fr.result
					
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
								//try{
									
								var popupContent = '';
								count = 0
								var data = Object.keys(feature.properties)
								for (var key in data){ //pega os atributos para colocar como popup na feição e para colocar na combobox depois
									
									keys = data[key].toString()
									var element = feature.properties[keys].toString()
									popupContent += keys + ':  ' + element + ' - ';
									if (count == 10){
										break
									}
									count += 1
								}	
								//popupContent = 'oi' 
										//key + ':' feature.properties.key
										//		
									//}
									
								//}
							
								//catch{}
								var customOptions =
								{
									'maxWidth': '800',
									'className' : 'custom'
								}
								layer.bindPopup(popupContent, customOptions);
								
							}
							
						}
					);
					
					shpfile.addTo(map);//adiciona o shp no mapa
					
					layerControl.addOverlay(shpfile, "Projeto",{groupName : "Projeto"}); //add o shape no controlador de camadas
					
					setTimeout(function(){
						function filtrar(num){
							
							if (num.geometry.type === 'Polygon' || num.geometry.type === 'MultiPolygon'){
								if (num.geometry.type === 'Polygon'){
									var polytest = turf.polygon(num.geometry.coordinates);
								}
								else{
									var polytest = turf.multiPolygon(num.geometry.coordinates);
								}
								
								
								var clipped2 = turf.bboxClip(polytest, bboxall);
								clipped2.geometry.coordinates = clipped2.geometry.coordinates.filter(e => e.length)
								
								var decisao = (clipped2.geometry.coordinates.length !== 0)
								if (decisao === true){
									if (clipped2.geometry.coordinates[0].length !== 0){
										
										return num
									}
								}
								else
								{}
							}
						}
						
						map.fitBounds(shpfile.getBounds());
						var min = shpfile.getBounds().getSouthWest().wrap();
						var max = shpfile.getBounds().getNorthEast().wrap();
						var bboxall = [min.lng, min.lat, max.lng, max.lat]
						
						console.log(1)
						datamunfilter = datamun.features.map(filtrar)
						console.log(2)
						datamunfilter = datamunfilter.filter(function(el){
							return el != undefined;
						});
						
					
					
					
					}, 3000); //pega os limites do shape e dá um zoom

						
					var centroid = new L.Shapefile(result,{//cria o shapefile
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
						}
					});
					
					//ADD a legenda do projeto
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
		else if (txtClasse === 'coord'){ //Se a combobox for coord...
			var pointcoord = L.marker([document.getElementById('lat').value, document.getElementById('long').value],{ 
					radius: 8,
					fillColor: "#000000",
					color: "#000",
					weight: 1,
					opacity: 1,
					fillOpacity: 0.4
				}
			).addTo(map);//Pega o lat e long do line edit e carrega no mapa
			
			datamunfilter = datamun
			
			map.flyTo([document.getElementById('lat').value, document.getElementById('long').value],10) //dá um zoom no projeto
			
			layerControl.addOverlay(pointcoord, "Projeto",{groupName : "Projeto"}); //adiciona o projeto no controlador de camadas.
			
		
		}
	
	});
	
   	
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




function criarcamadas(data, nomegrupo, stylex, onEachFeaturex, grupo, nomejson, pointtolayer){
	data1d = []
	try{
		for (var c of data){
			for (var c1 of c){
				data1d.push(c1)
			}
		}
	}
	catch{
		data1d = data
	}
	
	jsonObject = data1d.map(JSON.stringify);  
	uniqueSet = new Set(jsonObject); 
	data = Array.from(uniqueSet).map(JSON.parse); 
	
	
	if (['cav', 'sit','aldeias'].includes(grupo)){
		eval('geoJson' + nomejson + " = L.geoJson(data,{pointToLayer: pointtolayer, style: eval(stylex), onEachFeature: eval(onEachFeaturex)}).addTo(eval(grupo))");
	}
	else{
		eval('geoJson' + nomejson + " = L.geoJson(data,{style: eval(stylex), onEachFeature: eval(onEachFeaturex)}).addTo(eval(grupo))");
	}
	layerControl.addOverlay(eval(grupo), nomegrupo, {groupName : nomegrupo})
}



var feicao
$body = $("body");
var feicao2 = new Array()
//var feature = new Array();

//ANALISE


var ROI;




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
							
							console.log(feicao.geometry.type)
							
							if (feicao.geometry.type === 'Point'){
								buffer = turf.buffer(turf.point(feicao.geometry.coordinates), 0.0000001, {units: 'kilometers'})
							}
							else if (feicao.geometry.type === 'Polygon'){
								console.log('oi')
								buffer = turf.buffer(turf.polygon(feicao.geometry.coordinates), 0.0000001, {units: 'kilometers'})
							}
							else{
								buffer = turf.buffer(turf.lineString(feicao.geometry.coordinates), 0.0000001, {units: 'kilometers'})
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
							buffer = turf.buffer(turf.point(feicaoproj.geometry.coordinates), 0.0000001, {units: 'kilometers'})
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
			buffer = turf.buffer(turf.point(feicao.geometry.coordinates), 0.0000001, {units: 'kilometers'})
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

var municipiostabela = [];

function municipiosdoprojeto(roi){
	
	
	
	function filtrarmunicipio(num){
			
			
		var result = martinez.intersection(roi.geometry.coordinates, num.geometry.coordinates);
		
		if (result !== null && result.length !== 0){
			num.geometry.coordinates = result
		
			return num
			
		}	
	}
	
	console.log('processando...')
	
	try{
		console.log(1)
		data = datamunfilter.map(filtrarmunicipio)
		console.log(2)
	}
	catch{
		console.log(1)
		data = datamunfilter.features.map(filtrarmunicipio)
		console.log(2)
	}
	console.log('processado!')
	
	console.log(data)
	
	const datafiltered = data.filter(function(el){
		return el != undefined;
	})
	
	var datafiltered2 = []
	
	for (var c of datafiltered) {datafiltered2.push(c)}
	
	for (d of datafiltered2) {municipiostabela.push(d.properties)}
	
	
	delete datamun;
	delete datamunfilter;
				
}


dataucbuff = {} ;
datatibuff = {} ;
dataquibuff = {} ;

document.querySelector('#tipoproj').addEventListener('change', function(){
            
            console.log(this.value)
            //document.location.href = this.value;
            if (this.value == 'Rodovia'){
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_Rodovias.json",function(data){
						datatibuff = data;
						$.getJSON("../dados/riscoposicional/QUI_Rodovias.json",function(data){
							dataquibuff = data;
						});	
					});	
					try{
						definindoROI()
						municipiosdoprojeto(ROI)
					}
					catch{}
				});	 
				
				
            }
            else if (this.value == 'Linha de Transmissão'){
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_LT.json",function(data){
						datatibuff = data;
						$.getJSON('../dados/riscoposicional/QUI_LT.json',function(data){
							dataquibuff = data;
						});	
					});
				try{
					definindoROI()
					municipiosdoprojeto(ROI)
				}
				catch{}					
				});	
				
				
            }
            
            else if (this.value == 'Ferrovia'){
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_Ferrovias.json",function(data){
						datatibuff = data;
						$.getJSON("../dados/riscoposicional/QUI_Ferrovias.json",function(data){
							dataquibuff = data;
						});	
					});	
					try{
						definindoROI()
						municipiosdoprojeto(ROI)
					}
					catch{}
				});	 
            }
			
			else if (this.value == 'Dutos'){
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_Dutos.json",function(data){
						datatibuff = data;
						$.getJSON("../dados/riscoposicional/QUI_Dutos.json",function(data){
							dataquibuff = data;
						});	
					});
					try{
						definindoROI()
						municipiosdoprojeto(ROI)
					}
					catch{}		
				});	
            }
			
			else if (this.value == 'pch_uhe'){
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_PCH_UHE.json",function(data){
						datatibuff = data;
						$.getJSON("../dados/riscoposicional/QUI_PCH_UHE.json",function(data){
							dataquibuff = data;
						});	
					});	
					try{
						definindoROI()
						municipiosdoprojeto(ROI)
					}
					catch{}
				});	   
            }
			
            else{
                $.getJSON("../dados/riscoposicional/uc_bufferv2.json", function(data){
					dataucbuff = data
					$.getJSON("../dados/riscoposicional/TI_Pontuais.json",function(data){
						datatibuff = data;
						$.getJSON("../dados/riscoposicional/QUI_Pontuais.json",function(data){
							dataquibuff = data;
						});	
					});
					try{
						definindoROI()
						municipiosdoprojeto(ROI)
					}
					catch{}					
				});	
            }
    });
