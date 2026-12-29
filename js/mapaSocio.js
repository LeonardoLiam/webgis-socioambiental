
$(window).load(function() {
		// Animate loader off screen
		$(".display").fadeOut("slow");;
});

//TESTES


//CRIAR O MAPAAA
var map = L.map('map', {fullscreenControl: true}).setView([-13.24, -50.09], 4);

var zoom_bar = new L.Control.ZoomBar({position: 'topleft'}).addTo(map);

var tilelayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var tilelayer2 = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
		maxZoom: 18,
		attribution: 'Imagens &copy; Esri, Maxar, Earthstar Geographics e comunidade GIS'
});
/*
var north = L.control({position: "topright"});
north.onAdd = function(map) {
    var div = L.DomUtil.create("div", "info legend");
    div.innerHTML = '<img src="../assets/img/norte.png">';
    return div;
}
north.addTo(map);
*/
L.control.scale().addTo(map);


//PRINT
//L.control.browserPrint().addTo(map)

//Endereço
var endereco;
map.addControl(endereco = new L.Control.Search({
		url: 'https://nominatim.openstreetmap.org/search?format=json&q={s}',
		jsonpParam: 'json_callback',
		propertyName: 'display_name',
		propertyLoc: ['lat','lon'],
		marker: L.circleMarker([0,0],{radius:30}),
		autoCollapse: true,
		autoType: false,
		minLength: 2
	}) );


//ADICIONANDO AS CAMADASSS

var info = L.control({position:'bottomleft'});
	info.onAdd = function (map) {
		this._div = L.DomUtil.create('div', 'info'); // create a div with a class "info"
		this.update();
		return this._div;
	};
	// method that we will use to update the control based on feature properties passed
	//'<b>'+txtIndicador+':</b>' + eval("props."+txtColumn+".toLocaleString('pt-BR')") + ' mil <br>'
	info.update = function (props) {
		if (typeof(props) !== 'undefined'){
			//UNIDADE DE CONSERVAÇÃO INFO
			
			if(props.UDH_Atlas_ !== undefined){
				this._div.innerHTML =  (props ?
					'<b>Código: </b>' + props.UDH_Atlas_ + '<br>' +
					'<b>Município: </b>' + props.NOME_MUN + '<br>' +
					'<b>Densidade: </b>' + props.DENSIDADE + '<br>' +
					'<b>IDHM: </b>' + props.IDHM + '<br>' +
					'<b>RDPC: </b>' + props.RDPC + '<br>' +
					'<b>ESPVIDA: </b>' + props.ESPVIDA + '<br>' +
					'<b>T_ÁGUA (%): </b>' + props.T_AGUA + '<br>' +
					'<b>Ano: </b>' + props.ANO + '<br>'
					: 'Passe o mouse sobre uma area');	
			}
			else if (props.MORANDENSI !== undefined){
				this._div.innerHTML =  (props ?
					'<b>Código: </b>' + props.UDH_Atlas_ + '<br>' +
					'<b>Município: </b>' + props.NOME_MUN + '<br>' +
					'<b>Densidade: </b>' + props.DENSIDADE + '<br>' +
					'<b>IDHM: </b>' + props.IDHM + '<br>' +
					'<b>RDPC: </b>' + props.RDPC + '<br>' +
					'<b>ESPVIDA: </b>' + props.ESPVIDA + '<br>' +
					'<b>T_ÁGUA (%): </b>' + props.T_AGUA + '<br>' +
					'<b>Ano: </b>' + props.ANO + '<br>'
					: 'Passe o mouse sobre uma area');	
			}
			
			
		}
		else{
			this._div.innerHTML = ('Passe o mouse sobre uma feição.');
		};
	}
info.addTo(map);
                


function highlightFeature(e)
{
	var layer = e.target;
	
	layer.setStyle({
		weight: 0.1,
		color: '#666',
		dashArray: '',
		fillOpacity: .9
	});

	if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
		//layer.bringToFront();
	}
	
	info.update(layer.feature.properties);
}	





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
  
  
  
//ADICIONANDO LEGENDA


map.on('overlayadd', function (eventLayer) {
	
	if (eventLayer.name === 'ATLAS DO DESENVOLVIMENTO HUMANO - 2000'){
		try{
			legendsc2000.addTo(map);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'ATLAS DO DESENVOLVIMENTO HUMANO - 2010'){
		try{
			legendsc2010.addTo(map);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'Mapa de Moran'){
		try{
			legendmoranmap.addTo(map);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'Mapa de LISA'){
		try{
			legendlisamap.addTo(map);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'Taxa de crescimento populacional (ATLAS DO DESENVOLVIMENTO HUMANO)'){
		try{
			legendtc.addTo(map);
			
		}
		catch{
		}
	}
	
	else{
		//pass
	}
});


 // Add and remove layers
map.on('overlayremove', function (eventLayer) {
    debugvar=eventLayer;
 
	if (eventLayer.name === 'ATLAS DO DESENVOLVIMENTO HUMANO - 2000'){
		try{
			this.removeControl(legendsc2000);
		}
		catch{
			//pass
		}
	} 
	
	else if (eventLayer.name === 'ATLAS DO DESENVOLVIMENTO HUMANO - 2010'){
		try{
			this.removeControl(legendsc2010);
		}
		catch{
			//pass
		}
	}
	
	else if (eventLayer.name === 'Mapa de Moran'){
		try{
			this.removeControl(legendmoranmap);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'Mapa de LISA'){
		try{
			this.removeControl(legendlisamap);
			
		}
		catch{
		}
	}
	
	else if (eventLayer.name === 'Taxa de crescimento populacional (ATLAS DO DESENVOLVIMENTO HUMANO)'){
		try{
			this.removeControl(legendtc);
		}
		catch{
			//pass
		}
	} 
	
 	
});

