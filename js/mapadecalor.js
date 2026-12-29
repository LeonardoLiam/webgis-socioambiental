
$(window).load(function() {
		// Animate loader off screen
		$(".display").fadeOut("slow");;
});

//TESTES


//CRIAR O MAPAAA

var map = L.map('map', {fullscreenControl: true}).setView([-13.24, -50.09], 4);

var color_map = {};

var mun;

$.getJSON("../dados/heatmap/Sede_Municipios_5570.json",function(data){
	mun = data
});

var color_map_legend;

function legendamapa (arr, min, met, max){ 
	var d = (max - min) / 6
	
	color_map.color = d3.scale.threshold()
				  .domain([min+1*d,min+2*d,min+3*d,min+4*d,min+5*d,min+6*d,min+7*d])
				  .range(['#0000FF','#00BFFF','#32CD32','#FFFF00','#FF8C00','#FF0000']);
		

	color_map.x = d3.scale.linear()
				  .domain([min , max])
				  .range([0, 400]);

	color_map.legend = L.control({position: 'bottomright'});
	color_map.legend.onAdd = function (map) {var div = L.DomUtil.create('div', 'legend'); return div};
	color_map.legend.addTo(map);

	color_map.xAxis = d3.svg.axis()
			.scale(color_map.x)
			.orient("top")
			.tickSize(1)
			.tickValues([min, met, max]);

	color_map.svg = d3.select(".legend.leaflet-control").append("svg")
			.attr("id", 'legend')
			.attr("width", 450)
			.attr("height", 40);

	color_map.g = color_map.svg.append("g")
			.attr("class", "key")
			.attr("transform", "translate(25,16)");

	color_map.g.selectAll("rect")
			.data(color_map.color.range().map(function(d, i) {
			  return {
				x0: i ? color_map.x(color_map.color.domain()[i - 1]) : color_map.x.range()[0],
				x1: i < color_map.color.domain().length ? color_map.x(color_map.color.domain()[i]) : color_map.x.range()[1],
				z: d
			  };
			}))
		  .enter().append("rect")
			.attr("height", 10)
			.attr("x", function(d) { return d.x0; })
			.attr("width", function(d) { return d.x1 - d.x0; })
			.style("fill", function(d) { return d.z; });

	color_map.g.call(color_map.xAxis).append("text")
			.attr("class", "caption")
			.attr("y", 21)
			.text('Legenda');
}


var tilelayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var tilelayer2 = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
		maxZoom: 18,
		attribution: 'Imagens &copy; Esri, Maxar, Earthstar Geographics e comunidade GIS'
});

L.control.scale().addTo(map);

	

//ADICIONANDO A FERRAMENTA DE DISTÂNCIA
options = {
    position: 'topleft',            // Position to show the control. Values: 'topright', 'topleft', 'bottomright', 'bottomleft'
    unit: 'metres',                 // Show imperial or metric distances. Values: 'metres', 'landmiles', 'nauticalmiles'
    clearMeasurementsOnStop: true,  // Clear all the measurements when the control is unselected
    showBearings: false,            // Whether bearings are displayed within the tooltips
    bearingTextIn: 'In',             // language dependend label for inbound bearings
    bearingTextOut: 'Out',          // language dependend label for outbound bearings
    tooltipTextDraganddelete: 'Click and drag to <b>move point</b><br>Press SHIFT-key and click to <b>delete point</b>',
    tooltipTextResume: '<br>Press CTRL-key and click to <b>resume line</b>',
    tooltipTextAdd: 'Press CTRL-key and click to <b>add point</b>',
                                    // language dependend labels for point's tooltips
    measureControlTitleOn: 'Turn on PolylineMeasure',   // Title for the control going to be switched on
    measureControlTitleOff: 'Turn off PolylineMeasure', // Title for the control going to be switched off
    measureControlLabel: '&#8614;', // Label of the Measure control (maybe a unicode symbol)
    measureControlClasses: [],      // Classes to apply to the Measure control
    showClearControl: false,        // Show a control to clear all the measurements
    clearControlTitle: 'Clear Measurements', // Title text to show on the clear measurements control button
    clearControlLabel: '&times',    // Label of the Clear control (maybe a unicode symbol)
    clearControlClasses: [],        // Classes to apply to clear control button
    showUnitControl: false,         // Show a control to change the units of measurements
    distanceShowSameUnit: false,    // Keep same unit in tooltips in case of distance less then 1 km/mi/nm
    unitControlTitle: {             // Title texts to show on the Unit Control button
        text: 'Change Units',
        metres: 'metres',
        landmiles: 'land miles',
        nauticalmiles: 'nautical miles'
    },
    unitControlLabel: {             // Unit symbols to show in the Unit Control button and measurement labels
        metres: 'm',
        kilometres: 'km',
        feet: 'ft',
        landmiles: 'mi',
        nauticalmiles: 'nm'
    },
    tempLine: {                     // Styling settings for the temporary dashed line
        color: '#00f',              // Dashed line color
        weight: 2                   // Dashed line weight
    },          
    fixedLine: {                    // Styling for the solid line
        color: '#006',              // Solid line color
        weight: 2                   // Solid line weight
    },
    startCircle: {                  // Style settings for circle marker indicating the starting point of the polyline
        color: '#000',              // Color of the border of the circle
        weight: 1,                  // Weight of the circle
        fillColor: '#0f0',          // Fill color of the circle
        fillOpacity: 1,             // Fill opacity of the circle
        radius: 3                   // Radius of the circle
    },
    intermedCircle: {               // Style settings for all circle markers between startCircle and endCircle
        color: '#000',              // Color of the border of the circle
        weight: 1,                  // Weight of the circle
        fillColor: '#ff0',          // Fill color of the circle
        fillOpacity: 1,             // Fill opacity of the circle
        radius: 3                   // Radius of the circle
    },
    currentCircle: {                // Style settings for circle marker indicating the latest point of the polyline during drawing a line
        color: '#000',              // Color of the border of the circle
        weight: 1,                  // Weight of the circle
        fillColor: '#f0f',          // Fill color of the circle
        fillOpacity: 1,             // Fill opacity of the circle
        radius: 3                   // Radius of the circle
    },
    endCircle: {                    // Style settings for circle marker indicating the last point of the polyline
        color: '#000',              // Color of the border of the circle
        weight: 1,                  // Weight of the circle
        fillColor: '#f00',          // Fill color of the circle
        fillOpacity: 1,             // Fill opacity of the circle
        radius: 3                   // Radius of the circle
    },
};

L.control.polylineMeasure(options).addTo(map);

//ADICIONANDO O CONTROLE DAS CAMADAS
var basemaps =[{ 
					 
						groupName : "Mapas bases",
						expanded : true,
						layers    : {
							"----------------------------------------Base street----------------------------------------" :tilelayer, 
						    "----------------------------------------Base de satélite----------------------------------------": tilelayer2
						
					}
}]		
				
var overlayMaps = {}

					
var options = {
		container_width 	: "250px",
		container_maxHeight : "250px", 
		group_maxHeight     : "65px",
		exclusive       	: false
	};
	

	
var layerControl = L.Control.styledLayerControl(basemaps,overlayMaps, options); 
map.addControl(layerControl);				
				
layerControl.onAdd = function (map) {
            this._div = L.DomUtil.create('div', 'info');
            this.update();
            return this._div;
        };

//Obter o latlong do click do mouse
map.on('click', function(e){
  var coord = e.latlng;
  var lat = coord.lat;
  var lng = coord.lng;
  console.log("You clicked the map at latitude: " + lat + " and longitude: " + lng);
  });
  


var center;
var txtClasse;
var isline = false;
var shpfile;

var countfile = 0
//CARREGAR O ARQUIVO NO MAPA
var dados;
var objs2;
var head;
var dadosv2;

function readfile() {

	


	var reader = new FileReader();
	reader.onload = function () {
		dados = reader.result
		
		//var arr2 = [];
		var count = 0;   
		dadosv2 = dados.split('\n')
		var objs = []
		head = dadosv2[0].split(document.getElementById("separador").value.toString())
		
		console.log(document.getElementById("separador").value.toString())
		
		var lat = document.getElementById('Latitude');
		var longi = document.getElementById('Longitude');
		var peso = document.getElementById('Peso');
		var idkey = document.getElementById('ID');
								
		for (var key in head) {
			//if (data.hasOwnProperty(key)) {
			var lat1 = document.createElement('option');
			var longi1 = document.createElement('option');
			var peso1 = document.createElement('option');
			var idkey1 = document.createElement('option');
			
			lat1.innerHTML = head[key];
			lat1.value = head[key];
			longi1.innerHTML = head[key];
			longi1.value = head[key];
			peso1.innerHTML = head[key];
			peso1.value = head[key];
			idkey1.innerHTML = head[key];
			idkey1.value = head[key];
			
			lat.appendChild(lat1);
			longi.appendChild(longi1);
			peso.appendChild(peso1);
			idkey.appendChild(idkey1);
									//}
		}
		
		
		//console.log(x)
		
	};
	// start reading the file. When it is done, calls the onload event defined above.
	reader.readAsBinaryString(input.files[0]);
	//return x;
}
			
function loadFile() {

	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});
	var x;
	input = document.getElementById('fileinput');
		
	if (!input.files[0]) {
		console.log("Selecione um arquivo antes de carregar!");
	}
		
	else {
		
		readfile()
			
	}
}

var txtClasse;
	
function joinjsons (num){
	for (var c of mun.features){
		if (num.codmun2.toString() === c.properties.GEOCODIGO.toString()){
			num['lat'] = c.properties.POINT_Y
			num['long'] = c.properties.POINT_X
			break
		}
	}
	return num	
}	

var heat = new L.LayerGroup();
	
function gerarmapa(){
	
	$(document).on({
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});
	
	try{
		//map.clearLayers();
		map.removeControl(color_map.legend);
		heat.clearLayers()
	}
	catch{
		console.log('oi')
	}
	
	txtClasse = document.querySelectorAll("input[name=classe]:checked")[0].value.toString()
	
	var idgeo = eval(document.getElementById("ID")).value
	
	
	
	if (txtClasse === 'csvmun'){
	
		var a = head.indexOf(idgeo);
		console.log(a)
		var headnovo = head.splice(a, 1, "codmun2");
	}
	
	var pesoind = document.getElementById("Peso").value
	
	var b = head.indexOf(pesoind);
	var headnovo2 = head.splice(b, 1, 'peso');
	
	var count = 0;
	var objs = [];	
	
	for (var lines of dadosv2){
		//console.log(count)
		if (count !== 0){
			var line = lines.split(document.getElementById("separador").value.toString())
		//console.log(line)
			var obj = {}
			try{
				for(var j = 0; j < line.length; j++){
					if (head[j].trim() === 'peso'){
						value = parseFloat(line[j].trim().replace('"',""))
						obj[head[j].trim()] = parseFloat(line[j].trim().replace('"',""));
					}
					else{
						obj[head[j].trim()] = line[j].trim()
					}
				}
			}
			catch{}
			objs.push(obj);
			
		}
		else{
		//pass
		}
		count = 1
	}
		
	objs2 = objs
	
	
	var arr2 = [];
	var arr1 = []
	
	console.log(objs2)
	
	
	var maxValue = d3.max(objs2.map(function(d) {
		
		return d.peso
		
		
	}));
	
	
	var minValue = d3.min(objs2.map(function(d) {
		return d.peso
		
	}));
	
	console.log(maxValue)
	console.log(minValue)
	
	
	var metade = (minValue + maxValue) / 2
	
	
	
	if (txtClasse === 'csvmun'){
	
		objs2 = objs2.map(joinjsons)
		
		
	}
	else{
		/*
		pass
		*/
	}
	
	
	
	longiteste = document.getElementById("Longitude").value.toString()
	
	
	
	
	for (var c of objs2){
		if (txtClasse === 'csvlatlong'){
			if (c[document.getElementById("Latitude").value.toString()] === undefined || eval('c.' + document.getElementById("Longitude").value) === undefined || c.peso === undefined){
				//pass
			}
			else{
				arr2.push([eval('c.' + document.getElementById("Latitude").value).replace(',', '.'), eval('c.' + document.getElementById("Longitude").value).replace(',', '.'), c.peso])
				arr1.push(c.peso)
			}
		}
		else{ 
			if (c.lat === undefined || c.long === undefined || c.peso === undefined ){
				//pass
			}
			else{
				arr2.push([c.lat, c.long, c.peso])
				arr1.push(c.peso)
			}
		}
			
	}
	
	var uniquearr1 = arr1.filter(function(item, pos) {
		return arr1.indexOf(item) == pos;
	})
	
	uniquearr1 = uniquearr1.sort(function(a, b){return a-b});
	var length = uniquearr1.length
	//console.log(uniquearr1)
	var penultimo = uniquearr1[length-2]
	//console.log(uniquearr1)
	
	
	dadosheatmap = arr2.map(function (p) { return [p[0], p[1], p[2]];});
	
	//console.log(dadosheatmap)
	try{
	
		L.heatLayer(dadosheatmap, {
			minOpacity: 0.15,
                    maxZoom: 1,
                    max: penultimo,
                    radius: 11,
                    blur: 8//,
                  //  gradient: null
			
		}).addTo(heat);
	}
	catch{}
	legendamapa(uniquearr1, minValue, metade, maxValue)	
	layerControl.addOverlay(heat, 'Heatmap',{groupName : 'Heatmap'});
	//}
	//catch{}
	

}
