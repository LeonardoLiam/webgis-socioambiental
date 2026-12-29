var center;
var txtClasse;
var isline = false;
var shpfile;

var countfile = 0



document.querySelector('#tipoproj').addEventListener('change', function(){
         $.getJSON('../dados/amzlegal.json',function (data){   
            
			definindoROI()
			ufdoprojeto(ROI)
                
			dataamzlegal = data;
		});	
});

//CARREGAR O ARQUIVO NO MAPA
function loadFile() {

	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});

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
				)
					
				shpfile.addTo(map);
				
				layerControl.addOverlay(shpfile, "Projeto",{groupName : "Projeto"});

				setTimeout(function(){ map.fitBounds(shpfile.getBounds()); }, 3000);				
				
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
	else if (txtClasse === 'coord'){
		var pointcoord = L.marker([document.getElementById('lat').value, document.getElementById('long').value]).addTo(map);
		map.flyTo([document.getElementById('lat').value, document.getElementById('long').value],10)
		layerControl.addOverlay(pointcoord, "Projeto",{groupName : "Projeto"});
		
	}
   	
}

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
		//L.geoJSON(ROI).addTo(map)
		
	}	
}	


function ufdoprojeto(roi){
	
	
	function filtraruf(num){
			
			
		var result = martinez.intersection(roi.geometry.coordinates, num.geometry.coordinates);
		
		
		if (result !== null && result.length !== 0){
			num.geometry.coordinates = result
		
			return num
			
		}	
	}
	
	
	data = datauf.features.map(filtraruf)
	
	
	const datafiltered = data.filter(function(el){
		return el != undefined;
	})
	
	var datafiltered2 = []
	
	for (var c of datafiltered) {datafiltered2.push(c)}
	
	for (d of datafiltered2) {proj_uf.push(d.properties.sigla)}
	
				
}

/*
function geolocalização(feicao){
	
	function filtrar2 (num){
			
			
			
		if (num.geometry.type === 'Polygon' || num.geometry.type === 'MultiPolygon'){
			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
			}
			else{
				var polytest = turf.multiPolygon(num.geometry.coordinates);
			}
			
			
			var clipped2 = turf.bboxClip(polytest, bbox);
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
		
		else if (num.geometry.type === 'Point' || num.geometry.type === 'MultiPoint'){
			try{
				
				var pointest = turf.point(num.geometry.coordinates)
				var filtro = turf.booleanPointInPolygon(pointest, buffered)
				if (filtro === true){
					return num
				}
				
			}
			catch{
				var pointest = turf.point(num.geometry.coordinates[0])
				var filtro = turf.booleanPointInPolygon(pointest, buffered)
				if (filtro === true){
					return num
				}
			
			
			}
		
		
		}
	}
	
	
	function filtrar (num){
			var decisao = false;
			
			//console.log(num)
			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
			}
			else{
				var polytest = turf.multiPolygon(num.geometry.coordinates);
			}
			
			polytest = turf.buffer(polytest, 0.0001, {units: 'kilometers'})
			
			if (num.geometry.type === 'Polygon'){
					
				var selectint = turf.intersect(polytest, poly);
				
				if (selectint !== null){
						return num
					
				}
			}
			
			else{
				num.geometry.coordinates.forEach(function(coordenadas){
					try{
						
						var polytest = turf.polygon(coordenadas);
						
						var selectint = turf.intersect(polytest, poly);
						
						if (selectint !== null){
							decisao = true
						}
					}
					
					catch{}
				})
				
			}
			
			if (decisao === true){
				return num
				
				//}
			}
			else
			{}

	}
	
	if (feicao.geometry.type === 'Polygon'){
		
		var poly = turf.polygon(feicao.geometry.coordinates);
		
		var datauf2 = datauf.features.map(filtrar)
		
		var datafiltereduf = datauf2.filter(function(el){
			return el != undefined;
		})
		
		feicao.properties.uf = ''
		
		for (var c of datafiltereduf){
			feicao.properties.uf = feicao.properties.uf.toString() + c.properties.sigla + ' '
		}
		
	
		//console.log(feicao)
		proj_uf.push(feicao.properties)
		
	}
	
	else{
		
		var poly = turf.multiPolygon(feicao.geometry.coordinates);
		
		var datauf2 = datauf.features.map(filtrar)
		
		var datafiltereduf = datauf2.filter(function(el){
			return el != undefined;
		})
		
		feicao.properties.uf = ''
		
		for (var c of datafiltereduf){
			feicao.properties.uf = feicao.properties.uf.toString() + c.properties.sigla + ' '
		}
		
	
		//console.log(feicao)
		proj_uf.push(feicao.properties)
		
		
		
	}
}
*/



var classes_name = {1:'Área Artificial',
			   2: 'Área Agrícola',
			   3: 'Pastagem com Manejo',
			   4: 'Mosaico de Ocupações em Área Florestal',
			   5: 'Silvicultura',
			   6: 'Vegetação Florestal',
			   9: 'Área Úmida',
			   10: 'Vegetação Campestre',
			   11: 'Mosaico de Ocupações em Área Campestre',
			   12: "Corpo d'água Continental",
			   13: "Corpo d'água Costeiro",
			   14: 'Área Descoberta'
}
		

var proj_uf = []
var class_list_2018 = {}
var class_list_2000 = {}
var ano_2000 = []
var ano_2018 = []
	
var dict_num = 0;

var datav2;

var contador = 0;


function usodaterra(feicao, gjson, nome, gridcode, buffervalue, ano, class_list, chave){
	
	var bbox = turf.bbox(feicao)
	
	
	
	function resetHighlightclasses(e) {
		geoJsonclass.resetStyle(e.target);
		info.update();
	}
	function onEachFeatureclasses(feature, layer) {
		layer.on({
			mouseover: highlightFeature,
			mouseout: resetHighlightclasses
		});	
		var popupContent = ''
	}
	
    
	
	$.getJSON(gjson,function (data){
		//console.log(data)
		var ut = new L.LayerGroup();
		
		
		function filtrar2 (num){
			//var geometria = [];
			var selecionados = []
			var decisao = false;
			var selectint;
			//console.log(num)
			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
			}
			else{
				var polytest = turf.multiPolygon(num.geometry.coordinates);
			}
			
			if (num.geometry.type === 'Polygon'){
					
				var selectint = turf.intersect(polytest, feicao);
				
				if (selectint !== null){
						selectint.properties.gridcode = eval('num.properties.' + gridcode)
						selecionados.push(selectint)
						decisao = true
					
				}
			}
			else{
				
				
				//for (var coordenadas of num.geometry.coordinates){
				//num.geometry.coordinates.forEach(function(coordenadas){
					
				//	try{
						//console.log(coordenadas)
						//var feicao3 = {'type':'Polygon','coordinates':coordenadas};
						
						//var polytest = turf.polygon(coordenadas);
						
						var selectint = turf.intersect(polytest, feicao);
						
						//console.log(selectint)
						
						if (selectint !== null){
							//console.log(selectint.geometry.coordinates)
							selectint.properties.gridcode = eval('num.properties.' + gridcode)
							//selectint.properties['Área'] = parseFloat((turf.area(turf.polygon(selectint.geometry.coordinates))/1000000).toFixed(2))
							//console.log(selectint)
							selecionados.push(selectint)
							//L.geoJSON(selectint).addTo(map)
							decisao = true
						}
					//}
					
					//catch{}
				//})
				//}
			}
			
			if (decisao === true){
				return selecionados
			}
			else
			{}

		}
		
		
		function filtrar (num){
			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
			}
			else{
				var polytest = turf.multiPolygon(num.geometry.coordinates);
			}
			var clipped2 = turf.bboxClip(polytest, bbox);
			console.log(clipped2)
			
			var decisao = (clipped2.geometry.coordinates.length !== 0)
			
			clipped2.properties.gridcode = eval('num.properties.' + gridcode)
			
			if (decisao === true){
				
					return clipped2
			
			}
			else
			{}

		}
		
		function filtrar4(num){
			
			var result = martinez.intersection(feicao.geometry.coordinates, num.geometry.coordinates);
			
			if (result !== null && result.length !== 0){
				num.geometry.coordinates = result
			
				return num
				
			}	
		}
		
		
		
		datav2 = data.features.map(filtrar4)
		
		
		const datafiltered = datav2.filter(function(el){
			return el != undefined;
		})
		
		var datafiltered2 = []
		
		for (var c of datafiltered) {datafiltered2.push(c)}
		
		
		for (let classes of datafiltered2){
			
			grid_code = classes.properties[gridcode]
			
			var indice = dict_num.toString()
			
			if (classes.geometry.type === 'MultiPolygon'){
				var multipoly_classe = turf.multiPolygon(classes.geometry.coordinates)
				var areatot = parseFloat((turf.area(multipoly_classe)/1000000).toFixed(2))
			
			}
			else{
				var poly_classe = turf.polygon(classes.geometry.coordinates);
				var areatot = parseFloat((turf.area(poly_classe)/1000000).toFixed(2))
			}
			
			if (grid_code !== 0){
				eval("var obj_" + indice + " = {Classe: classes_name[grid_code], Área: areatot }")
				//console.log(eval('obj_' + indice))
				class_list.push(eval('obj_' + indice))
			}
			else{}
			
			dict_num += 1
			
				
			geoJsonclass = L.geoJson(classes,{style: function(feature){
				var fillColor,
				info = feature.properties[gridcode];
				
				if ( info === 1) fillColor = "#FF0000";
				else if ( info === 2 ) fillColor = "#FFFF00";
				else if ( info === 3) fillColor = "#FF8C00";
				else if ( info === 4) fillColor = "#8FBC8F";
				else if ( info === 5) fillColor = "#006400";
				else if ( info === 6) fillColor = "#00FF00";
				else if ( info === 9) fillColor = "#836FFF";
				else if ( info === 10) fillColor = "#F5DEB3";
				else if ( info === 11) fillColor = "#BC8F8F";
				else if ( info === 12) fillColor = "#00BFFF";
				else if ( info === 13) fillColor = "#0000FF";
				else if ( info === 14) fillColor = "#FF1493";
				
				else fillColor = "#f7f7f7";  // no data
				return { color: "#999", weight: 1, fillColor: fillColor, fillOpacity: .6 };
			},
				onEachFeature: onEachFeatureclasses
			}).addTo(ut);
			contador += 1
		}
		
		layerControl.addOverlay(ut, nome,{groupName : nome});		
		
		legendut = L.control({
            position: 'bottomright'
        });  
		legendut.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Uso da terra - IBGE</span><br>' +
				'<i style="background: #FF0000"></i><span>Área Artificial</span><br>' +
				'<i style="background: #FFFF00"></i><span>Área Agrícola</span><br>' +
				'<i style="background: #FF8C00"></i><span>Pastagem com Manejo</span><br>' +
				'<i style="background: #8FBC8F"></i><span>Mosaico de Ocupações em Área Florestal</span><br>' +
				'<i style="background: #006400"></i><span>Silvicultura</span><br>' +
				'<i style="background: #00FF00"></i><span>Vegetação Florestal</span><br>' +
				'<i style="background: #836FFF"></i><span>Área Úmida</span><br>' +
				'<i style="background: #F5DEB3"></i><span>Vegetação Campestre</span><br>' +
				'<i style="background: #BC8F8F"></i><span>Mosaico de Ocupações em Área Campestre</span><br>' +
				'<i style="background: #00BFFF"></i><span>Corpo dágua Continental</span><br>' +
				'<i style="background: #0000FF"></i><span>Corpo dágua Costeiro</span><br>' +
				'<i style="background: #FF1493"></i><span>Área Descoberta</span><br>' +
			'<i style="background:' + '"></i> Mapa e uso e cobertura da terra (IBGE): https://www.ibge.gov.br/');
			div.innerHTML = labels.join('<br>');
			
			return div;	
		};
            
              
        
        if(txtClasse === 'shape'){ 
			console.log(chave)
            ano[document.getElementById('projeto').value] = class_list
        }
        else{
            ano[''] = class_list
        }        
	})
    
}
var feicao
$body = $("body");
var feicao2 = new Array()
//var feature = new Array();

//ANALISE
var chave;
function Analise(){
	
	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});
	
	$.getJSON('../dados/amzlegal.json',function (data){
		input = document.getElementById('fileinput');
		map.eachLayer(function(layer) {
			if(txtClasse === 'shape'){
				chave = document.getElementById('ID_KEY').value;
				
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
							
								
								//proj_uf = proj_uf[0].uf.trim().split(' ')
								console.log(proj_uf)
								for (var uf of proj_uf)
								{
									usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2018.json', 'Uso da terra - 2018', 'USO2018',document.getElementById('buff').value, class_list_2018, ano_2018, chave)
									usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2000.json', 'Uso da terra - 2000', 'USO2000',document.getElementById('buff').value, class_list_2000, ano_2000, chave)
								}
								
								ano_2018 = []
								ano_2000 = []
									
							
						}		
					}
				}
			}
			else if(txtClasse === 'coord'){
				if( layer instanceof L.Marker ){
					
					//console.log(document.getElementById('lat').value, document.getElementById('long').value)
					if (document.getElementById('lat').value == layer._latlng.lat && document.getElementById('long').value == layer._latlng.lng ){
						var id = layer._leaflet_id
						var feature = new Array();
						feature.push(layer._map._layers[id]);
						
						for (var c3 of feature){
							feicao2.push(c3.toGeoJSON());
							//console.log(c3)
						}
						for (var feicao of feicao2){
							
							console.log(proj_uf)
							//proj_uf = proj_uf.uf.trim().split(' ')
							for (var uf of proj_uf)
							{
								
								usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2018.json', 'Uso da terra - 2018', 'USO2018',document.getElementById('buff').value, class_list_2018, ano_2018)
								usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2000.json', 'Uso da terra - 2000', 'USO2000',document.getElementById('buff').value, class_list_2000, ano_2000)
							}
							//pass
						}
					}
				}
			}	
			else{//Se foi inserido o endereço...
						
							
							var feature = new Array();
							
							feature.push(endereco._markerSearch);
							
							for (var c of feature){
								feicao2.push(c.toGeoJSON());
							}
							
							for (var feicao of feicao2){
											
								//proj_uf = proj_uf[0].uf.trim().split(' ')
								for (var uf of proj_uf)
								{
									usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2018.json', 'Uso da terra - 2018', 'USO2018',document.getElementById('buff').value, class_list_2018, ano_2018)
									
									usodaterra(ROI,'../dados/UT - IBGE/' + uf.trim() + '/Cobertura_uso_da_terra_' + uf.trim() + '2000.json', 'Uso da terra - 2000', 'USO2000',document.getElementById('buff').value, class_list_2000, ano_2000)
								}
										
							}
							//document.getElementById("loading").className = "invisivel";
				}
		})
	});	
};	



function gerargrafico(){
		
		$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
		});
	
		var grafpage = window.open("multibarchart.html", "grafico", "width=1500,height=1500");
		
		//console.log(class_list_2018)
    
        console.log(class_list_2018)
        console.log(class_list_2000)
    
        var keys = Object.keys(class_list_2018);
        console.log(keys)
    
        for (var key of keys){
            var data2018 = class_list_2018[key]
            var data2000 = class_list_2000[key]
    
            var result2018 = [];
            var result2000 = [];
            
            data2018.reduce(function(res, value) {
              if (!res[value.Classe]) {
                res[value.Classe] = { Classe: value.Classe, 'Área': 0 };
                result2018.push(res[value.Classe])
              }
              res[value.Classe]['Área'] += value['Área'];
              return res;
            }, {});
            
            data2000.reduce(function(res, value) {
              if (!res[value.Classe]) {
                res[value.Classe] = { Classe: value.Classe, 'Área': 0 };
                result2000.push(res[value.Classe])
              }
              res[value.Classe]['Área'] += value['Área'];
              return res;
            }, {});
            
            class_list_2018[key] = result2018
            class_list_2000[key] = result2000
            
            
            
        }
    
        console.log(class_list_2018)
        console.log(class_list_2000)

        grafpage.class_list_2018 = class_list_2018;
        grafpage.class_list_2000 = class_list_2000;
		
		delete datafiltered2;
		delete class_list_2018;
		delete class_list_2000;

	
}
    
                  