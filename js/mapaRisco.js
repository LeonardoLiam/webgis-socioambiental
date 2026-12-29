function retira_acentos(str) 
{

	com_acento = "ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝŔÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŕ";

	sem_acento = "AAAAAAACEEEEIIIIDNOOOOOOUUUUYRsBaaaaaaaceeeeiiiionoooooouuuuybyr";

	novastr="";
		for(i=0; i<str.length; i++) {
			troca=false;
			for (a=0; a<com_acento.length; a++) {
				if (str.substr(i,1)==com_acento.substr(a,1)) {
					novastr+=sem_acento.substr(a,1);
					troca=true;
					break;
				}
			}
			if (troca==false) {
				novastr+=str.substr(i,1);
			}
		}

		return novastr;

}  

$(window).load(function() {
		// Animate loader off screen
		//document.getElementById("loading").className = "visivel";
		$(".display").fadeOut("slow");
});

//ESCOLHA DO MAPBASE
var map = L.map('map', {fullscreenControl: true}).setView([-13.24, -50.09], 4);

var zoom_bar = new L.Control.ZoomBar({position: 'topleft'}).addTo(map);

var tilelayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var tilelayer2 = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
		maxZoom: 18,
		attribution: 'Imagens &copy; Esri, Maxar, Earthstar Geographics e comunidade GIS'
});

map.addControl(new L.Control.Fullscreen());

var info = L.control({position:'bottomleft'});
	
info.onAdd = function (map) {
	this._div = L.DomUtil.create('div', 'info'); // Cria a div com a classe info
	this.update();
	return this._div;
};
info.update = function (props) {
	if (typeof(props) !== 'undefined'){
	//UNIDADE DE CONSERVAÇÃO INFO
		if (props.NOME_UC1 !== undefined){
			this._div.innerHTML =  (props ?
				'<b>Unidade de Conservação: </b>' + props.NOME_UC1 + '<br>' + 
				'<b>Categoria: </b>' + props.CATEGORI3 + '<br>' +
				'<b>Ano de criação: </b>' + props.ANO_CRIA6 + '<br>' +
				'<b>Data da criação (Ato legal): </b>' + props.ATO_LEGA9 + '<br>' +
				'<b>Esfera: </b>' + props.ESFERA5 + '<br>'
				: 'Passe o mouse sobre uma feição');	
		}
		//Urbana
		else if(props.Geocodigo !== undefined){
			this._div.innerHTML =  (props ?
				'<b>Município: </b>' + props.Municipio + '<br>' + 
				'<b>Geocódigo: </b>' + props.Geocodigo + '<br>' +
				'<b>UF: </b>' + props.UF + '<br>' +
				'<b>Área (km²): </b>' + props.Area_Urb + '<br>'
				: 'Passe o mouse sobre uma area');	
		}
		//AREA INDIGENA INFO
		else if(props.terrai_nom !== undefined){
			this._div.innerHTML =  (props ?
				'<b>Nome da terra indígena: </b>' + props.terrai_nom + '<br>' +
				'<b>Modalidade: </b>' + props.modalidade + '<br>' + 
				'<b>Município: </b>' + props.municipio_ + '<br>' +
				'<b>Etnia: </b>' + props.etnia_nome + '<br>' +
				'<b>Fase: </b>' + props.fase_ti + '<br>' +
				'<b>UF: </b>' + props.uf_sigla + '<br>'
				: 'Passe o mouse sobre uma area');	
		}
		
		//quilombolainfo
		else if(props.nm_comunid !== undefined){
			this._div.innerHTML =  (props ?
				'<b>Esfera: </b>' + props.esfera + '<br>'+
				'<b>Fase: </b>' + props.fase + '<br>' +
				'<b>Data publicação: </b>' + props.dt_publica + '<br>' +
				'<b>Número do processo: </b>' + props.nr_process + '<br>' +
				'<b>Nome Comunidade: </b>' + props.nm_comunid + '<br>'
				: 'Passe o mouse sobre uma area');	
		}
		//Localidade
		else if(props.cd_geocodm !== undefined){
				this._div.innerHTML =  (props ?
					'<b>Município: </b>' + props.nm_municip + '<br>' + 
					'<b>Geocódigo: </b>' + props.cd_geocodm + '<br>' +
					'<b>UF: </b>' + props.nm_uf + '<br>' +
					'<b>Tipo: </b>' + props.tipo + '<br>'
					: 'Passe o mouse sobre uma area');	
		}
		
		//Caverna
		else if(props.Caverna !== undefined){
				this._div.innerHTML =  (props ?
					'<b>Nome: </b>' + props.Caverna + '<br>' + 
					'<b>Localidade: </b>' + props.Localidade + '<br>' +
					'<b>Município: </b>' + props.Municipio + '<br>' +
					'<b>Registro_N: </b>' + props.Registro_N + '<br>' + 
					'<b>UF: </b>' + props.UF + '<br>'
					: 'Passe o mouse sobre uma area');	
		}
		
		//Sítio
		else if(props.identifica !== undefined){
				this._div.innerHTML =  (props ?
					'<b>Nome: </b>' + props.identifica + '<br>' + 
					'<b>Código: </b>' + props.co_iphan + '<br>' +
					'<b>Natureza: </b>' + props.ds_naturez + '<br>' +
					'<b>Código IPH: </b>' + props.codigo_iph + '<br>' +
					'<b>Classificação: </b>' + props.ds_classif + '<br>'					
					: 'Passe o mouse sobre uma area');	
		}
		//PONTOS ALDEIAS INDIGENAs INFO
		else if(props.cod_aldeia !== undefined){
			this._div.innerHTML =  (props ?
				'<b>Nome da aldeia indígena: </b>' + props.nome_aldei + '<br>' +
				'<b>Município: </b>' + props.nommunic + '<br>' +
				'<b>UF: </b>' + props.nomuf + '<br>'
				: 'Passe o mouse sobre uma area');	
		}
		
	}	

	else{
		this._div.innerHTML = ('Passe o mouse sobre uma feição.');
	};	
}

info.addTo(map);

L.control.scale().addTo(map);//ADD a visualização da escala no webmap

//Shape Hídrico

var ma = new L.LayerGroup(); //Grupo massa d'água
var rios = new L.LayerGroup();//Grupo rios
var ish = new L.LayerGroup(); //Grupo índice de segurança hídrica

var amzlegal = new L.LayerGroup();//Amazônia Legal
/*
L.WMS.overlay adiciona uma camada pelo serviço WMS. Seus parâmetros são:
	url; nome da camada; formato; e a transparência de 'no value'

*/
L.WMS.overlay('http://cmr.funai.gov.br/geoserver/ows', {
    'layers': 'hid_trecho_drenagem_l',
	'format': 'image/png',
    'transparent': true
}).addTo(rios);

L.WMS.overlay('http://www.snirh.gov.br/arcgis/services/SPR/Massa_dagua/MapServer/WMSServer', {
    'layers': '0',
	'format': 'image/png',
    'transparent': true
}).addTo(ma);

L.WMS.overlay('http://www.snirh.gov.br/arcgis/services/SPR/ISH/MapServer/WMSServer', {
    'layers': '0',
	'format': 'image/png',
    'transparent': true
}).addTo(ish);

L.WMS.overlay('https://geoservicos.ibge.gov.br/geoserver/ows', {
    'layers': 'AmazoniaLegalLimites',
	'format': 'image/png',
    'transparent': true
}).addTo(amzlegal);


//SEARCH

//Adicionando a ferramenta de pesquisa de endereço.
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




//INCORPORAÇÃO DAS CAMADAS NO SISTEMA

/*
d3.json permite armazena um arquivo json no servido para uma variável
*/

//ADD UF

datauf = {};

d3.json("../dados/uf.json",function(data){
	datauf = data; //armazena uf na variável
});
	  
datamun = {};

d3.json("../dados/mun.json",function(data){
	datamun = data; //armazena uf na variável
});

console.log(datamun)

d3.json("../dados/aldeiasindigenas.json",function(data){
	dataaldeias = data; //armazena aldeias na variável
});
       
function highlightFeature(e)
{
	var layer = e.target;
	
	layer.setStyle({
		weight: 2,
		color: '#666',
		dashArray: '',
		fillOpacity: 0.7
	});

	if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
		//layer.bringToFront();
	}
	
	info.update(layer.feature.properties);
}	



//UNIDADE DE CONSERVAÇÃO

/*
	L.LayerGroup cria um grupo da camada
*/

function resetHighlightuc(e) {
	geoJsonuc.resetStyle(e.target);
	info.update();
}

function onEachFeatureuc(feature, layer) {
	
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightuc
	});	
	
	try{
		
		var nomedif = feature.properties.CODIGO_U11;
	}
	catch{}
    var popupContent = "<b>Nome: </b>" + feature.properties.NOME_UC1 + "<br>" + 
				'<b>Categoria: </b>' + feature.properties.CATEGORI3 + '<br>' +
				'<b>Ano de criação: </b>' + feature.properties.ANO_CRIA6 + '<br>' +
				'<b>Data da criação (Ato legal): </b>' + feature.properties.ATO_LEGA9 + '<br>' +
				'<b>Esfera: </b>' + feature.properties.ESFERA5 + '<br>' +
				"<a href='showtable.html?A11=" + nomedif + "&file=../dados/tabelas/uctable' target='_blank'>Mais informações da feição</a>"//Redireciona para a tabela com outras infos

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom',
        closeOnClick: false,
        autoClose: false
    }
	layer.bindPopup(popupContent,customOptions);
	
	
}





function styleuc(feature) {
		var fillColoruc;
			info1 = feature.properties.GRUPO4;
			if (info1 === 'US') fillColoruc = '#98FB98'
			else if (info1 === 'PI') fillColoruc = '#006400'
			return {
				fillColor: fillColoruc,
				weight: 2,
				opacity: 0.8,
				color: 'white',
				dashArray: '3',
				fillOpacity: 1
			};
}
var ucl = new L.LayerGroup(); //cria grupo unidade de conservação


//Cavernas

function resetHighlightcav(e) {
	geoJsoncav.resetStyle(e.target);
	info.update();
}

function onEachFeaturecav(feature, layer) {
	
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightcav
	});	
	
	try{
		
		var nomedif = feature.properties.Registro_N;
	}
	catch{}
    var popupContent = "<b>Nome: </b>" + feature.properties.Caverna + "<br>" + 
				'<b>Localidade: </b>' + feature.properties.Localidade + '<br>' +
				'<b>Municipio: </b>' + feature.properties.Municipio + '<br>' +
				'<b>Registro_N: </b>' + feature.properties.Registro_N + '<br>' +
				'<b>UF: </b>' + feature.properties.UF + '<br>' +
				"<a href='showtable.html?A1=" + nomedif + "&file=../dados/tabelas/cavtable' target='_blank'>Mais informações da feição</a>"//Redireciona para a tabela com outras infos

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom',
        closeOnClick: false,
        autoClose: false
    }
	layer.bindPopup(popupContent,customOptions);
	
	
}

function pointtolayercav(feature) {
	
	if (-34 < feature.geometry.coordinates[0] && feature.geometry.coordinates[0] < 5.25 ){ //Verifica se ordem de latitude e longitude está correta
		//console.log(feature.geometry.coordinates)
		return markerLayer = L.circleMarker(feature.geometry.coordinates,{ 
			radius: 12,
			fillColor: "#00BFFF",
			color: "#000",
			weight: 1,
			opacity: 1,
			fillOpacity: 1
		});
	}
	else{
		return markerLayer = L.circleMarker(feature.geometry.coordinates.reverse(),{ 
			radius: 12,
			fillColor: "#00BFFF",
			color: "#000",
			weight: 1,
			opacity: 1,
			fillOpacity: 1
		});
		
	}
}

function stylecav(feature) {
	return {
		color: 'Blue'
	}		
}		


var cav = new L.LayerGroup(); //criação do grupo cavernas


//SITIOS

function resetHighlightsit(e) {
	geoJsonsit.resetStyle(e.target);
	info.update();
}

function onEachFeaturesit(feature, layer) {
	
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightsit
	});	
	
	try{
		var nomedif = feature.properties.co_iphan;
	}
	catch{}
    var popupContent = "<b>Nome: </b>" + feature.properties.identifica + "<br>" + 
				'<b>Código: </b>' + feature.properties.co_iphan + '<br>' +
				'<b>Natureza: </b>' + feature.properties.ds_naturez + '<br>' +
				'<b>Código IPH: </b>' + feature.properties.codigo_iph + '<br>' +
				'<b>Classificação: </b>' + feature.properties.ds_classif + '<br>' +
				"<a href='showtable.html?A3=" + nomedif + "&file=../dados/tabelas/sittable' target='_blank'>Mais informações da feição</a>"//Redireciona para a tabela com outras infos

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom',
        closeOnClick: false,
        autoClose: false
    }
	layer.bindPopup(popupContent,customOptions);
	
	
}

function pointtolayersit(feature) {
	if (-34 < feature.geometry.coordinates[0] && feature.geometry.coordinates[0] < 5.25 ){
		
		return markerLayer = L.circleMarker(feature.geometry.coordinates,{ 
			radius: 12,
			fillColor: "#FFFF00",
			color: "#000",
			weight: 1,
			opacity: 1,
			fillOpacity: 1
		});
	}	
	else{
		return markerLayer = L.circleMarker(feature.geometry.coordinates.reverse(),{ 
			radius: 12,
			fillColor: "#FFFF00",
			color: "#000",
			weight: 1,
			opacity: 1,
			fillOpacity: 1
		});
		
	}	
}

function stylesit(feature) {
	return {
		color: 'Black'
	}		
}		


var sit = new L.LayerGroup(); //criação do grupo de sitios arqueológicos




//FCP

function resetHighlightfcp(e) {
	geoJsonfcp.resetStyle(e.target);
	info.update();
}

function onEachFeaturefcp(feature, layer) {
	
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightfcp
	});	
	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	
	layer.bindPopup(popupContent,customOptions);

}

function stylefcp(feature) {
		var fillColorfcp;
			infofcp = feature.properties.CONT;
			if (infofcp <= 4) fillColorfcp = '#FEB24C'
			else if (infofcp > 4 && infofcp <= 11) fillColorfcp = '#FC4E2A'
			else if (infofcp > 11 && infofcp <= 23) fillColorfcp = '#BD0026' 
			else if (infofcp > 23.0) fillColorfcp = '#800026'
			return {
				fillColor: fillColorfcp,
				weight: 2,
				opacity: 0.8,
				color: 'white',
				dashArray: '3',
				fillOpacity: 1
			};
}
	
var fcp = new L.LayerGroup(); //cria grupo da fundação cultural dos palmares

d3.json("../dados/fcp.json",function(data){
	geoJsonfcp = L.geoJson(data,{style: stylefcp,
		onEachFeature: onEachFeaturefcp
	}).addTo(fcp);
}); //visualização da camada no mapa

//URBANO - EMBRAPA

function resetHighlighturbano(e) {
	geoJsonurbano.resetStyle(e.target);
	info.update();
}

function onEachFeatureurbano(feature, layer) {
	
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlighturbano
	});	
	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	layer.bindPopup(popupContent,customOptions);
}

function styleurb(feature) {
	return {
		fillColor: '#FF0000',
		weight: 0.1,
		opacity: 0.8,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
			};
}
	
var urbano = new L.LayerGroup(); //Grupo urbano
dataurb = {};


//visualização da camada urbano da inde no visualizador do sistema

d3.json("../dados/urbanizadaembrapa.json",function(data){
	dataurb = data; //armazena o json de urbano na variável
});



//Localidades

function resetHighlightlocalidade(e) {
	geoJsonlocalidade.resetStyle(e.target);
	//info.update();
}

function onEachFeaturelocalidade(feature, layer)
{

	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightlocalidade
	});	
	
	var popupContent = ''

	var customOptions =
	{
			'maxWidth': '800',
			'className' : 'custom'
	}
	
	layer.bindPopup(popupContent,customOptions);
	
}

localidade = L.markerClusterGroup(); //grupo de localidades
dataloc = {};

d3.json("../dados/Localidades.json",function(data){	
	dataloc = data
	geoJsonlocalidade  = L.geoJson(data, {
		pointToLayer: function(feature) {
			var fillColorloc;
			info2 = feature.properties.nm_categor;
			if ( info2 === "Aldeia Indígena" ) fillColorloc = "#D8BFD8";
			else if ( info2 === "Aui" ) fillColorloc = "#9400D3";
			else if ( info2 === "Cidade" ) fillColorloc = "#0000FF";
			else if ( info2 === "Lugarejo" ) fillColorloc = "#008000";
			else if ( info2 === "Núcleo" ) fillColorloc = "#7B68EE";
			else if ( info2 === "Povoado" ) fillColorloc = "#FF1493";
			else if ( info2 === "Projeto de Assentamento" ) fillColorloc = "#8B0000";
			else if ( info2 === "Vila" ) fillColorloc = "#FFFF00";
			else fillColorloc = "#f7f7f7";  // no data
			
			//console.log(feature.geometry.coordinates)
			return markerLayer = L.circleMarker(feature.geometry.coordinates[0].reverse(),{ 
				radius: 12,
				fillColor: fillColorloc,
				color: "#000000",
				weight: 0.2,
				opacity: 1,
				fillOpacity: 1
			});
		},	
		
		style: function (){
			return{
				color: 'Black'
			}
		
		},	
		
		onEachFeature : onEachFeaturelocalidade
	});
	
	geoJsonlocalidade.addTo(localidade)
	
});


//ÁREA INDÍGENA

function resetHighlightti(e) {
	geoJsonti.resetStyle(e.target);
	info.update();
}

function onEachFeatureti(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightti
	});	
	var popupContent = ''
	
	try{
		
		var nomedif = retira_acentos(feature.properties.terrai_nom);
		var nomedif2 = feature.properties.terrai_cod;
	}
	catch{}
	var popupContent ="<b>Código: </b>" + feature.properties.terrai_cod + "<br>" +
					'<b>Modalidade: </b>' + feature.properties.modalidade + '<br>' + 
					'<b>Município: </b>' + feature.properties.municipio_ + '<br>' +
					'<b>Etnia: </b>' + feature.properties.etnia_nome + '<br>' +
					'<b>Fase: </b>' + feature.properties.fase_ti + '<br>' +
					'<b>UF: </b>' + feature.properties.uf_sigla + '<br>' +
					"<a href='showtable.html?A3=" + nomedif + "&file=../dados/tabelas/titable' target='_blank'>Mais informações da feição</a>"

	var customOptions =
		{
			'maxWidth': '800',
			'className' : 'custom',
            closeOnClick: false,
            autoClose: false
		}
		layer.bindPopup(popupContent,customOptions);
}

function styleti(feature) {
	return {
		fillColor: '#FF69B4',
		weight: 2,
		opacity: 0.5,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
	};
}

var til = new L.LayerGroup(); //grupo de área indígena


//QUILOMBOLA

var goldIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function resetHighlightq(e) {
	geoJsonq.resetStyle(e.target);
	info.update();
}

function onEachFeatureq(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightq
	});	
	try{
		var nomedif = retira_acentos(feature.properties.nm_comunid.trim())
	}
	catch{
		var nomedif = feature.properties.nm_comunid.trim()
	}
	var popupContent ="<b>Nome: </b> " + feature.properties.nm_comunid + "<br>" +
					'<b>Esfera: </b>' + feature.properties.esfera + '<br>'+
					'<b>Fase: </b>' + feature.properties.fase + '<br>' +
					'<b>Data publicação: </b>' + feature.properties.dt_publica + '<br>' +
					'<b>Número do processo: </b>' + feature.properties.nr_process + '<br>' +
					"<a href='showtable.html?A4=" + nomedif + "&file=../dados/tabelas/quitable' target='_blank'>Mais informações da feição</a>"
	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom',
        closeOnClick: false,
        autoClose: false
    }
	layer.bindPopup(popupContent,customOptions);
	
	try{
		var centroid = turf.centroid(feature);
		var lon = centroid.geometry.coordinates[0];
		var lat = centroid.geometry.coordinates[1];
		L.marker([lat,lon], {icon:goldIcon}).addTo(q);
	}
	catch{}
}

function styleq(feature) {
	return {
		fillColor: '#FFFF00',
		weight: 2,
		opacity: 0.5,
		color: 'black',
		dashArray: '3',
		fillOpacity: 1
	};
}


var q = new L.LayerGroup(); //grupo quilombola


//RAMSAR
function resetHighlightr(e) {
	geoJsonr.resetStyle(e.target);
	info.update();
}

function onEachFeaturer(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightr
	});	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	layer.bindPopup(popupContent,customOptions);
}

function styler(feature) {

	return {
		fillColor: '#00FFFF',
		weight: 2,
		opacity: 0.5,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
	};
}
	
var r = new L.LayerGroup(); //grupo areas ramsar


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
				//+"<a href='showtable.html?A1=" + nomedif + "&file=../dados/tabelas/aldeiastable' target='_blank'>Mais informações da feição</a>"//Redireciona para a tabela com outras infos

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


//Buffers

//qui
function resetHighlightquibuff(e) {
	geoJsonquibuff.resetStyle(e.target);
	info.update();
}

function onEachFeaturequibuff(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightquibuff
	});	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	layer.bindPopup(popupContent,customOptions);
}

function stylequibuff(feature) {

	return {
		fillColor: '#F5DEB3',
		weight: 2,
		opacity: 0.5,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
	};
}
	
var quibuff = new L.LayerGroup();

//ti

function resetHighlighttibuff(e) {
	geoJsontibuff.resetStyle(e.target);
	info.update();
}

function onEachFeaturetibuff(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlighttibuff
	});	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	layer.bindPopup(popupContent,customOptions);
}

function styletibuff(feature) {

	return {
		fillColor: '#BC8F8F',
		weight: 2,
		opacity: 0.5,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
	};
}
	
var tibuff = new L.LayerGroup();

//uc


function resetHighlightucbuff(e) {
	geoJsonucbuff.resetStyle(e.target);
	info.update();
}

function onEachFeatureucbuff(feature, layer) {
	layer.on({
		mouseover: highlightFeature,
		mouseout: resetHighlightucbuff
	});	
	var popupContent = ''

	var customOptions =
    {
		'maxWidth': '800',
        'className' : 'custom'
    }
	layer.bindPopup(popupContent,customOptions);
}

function styleucbuff(feature) {

	return {
		fillColor: '#98FB98',
		weight: 2,
		opacity: 0.5,
		color: 'white',
		dashArray: '3',
		fillOpacity: 1
	};
}
	
var ucbuff = new L.LayerGroup();


//ADICIONANDO A FERRAMENTA DE DISTÂNCIA
//Implementação do LEAFLET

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
						expanded : false,
						layers    : {
							"----------------------------------------Base street----------------------------------------" :tilelayer, 
						    "----------------------------------------Base de satélite----------------------------------------": tilelayer2
						
					}
}]		
				
var overlayMaps = [
					{
						groupName : "Localidades - IBGE",
						expanded  : false,
						layers    : { "Localidade" :localidade}
					},
					{
						groupName : "Aldeias - FUNAI",
						expanded  : false,
						layers    : { "Aldeias" :aldeias}
					},
					{
						groupName : "Quilombolas - FCP",
						expanded  : false,
						layers    : { "FCP" :fcp}
					},
					{
						groupName : "Rios - IBGE",
						expanded  : false,
						layers    : { "RIOS" :rios}
					},
					{
						groupName : "Massa D'água - ANA",
						expanded  : false,
						layers    : { "MA" :ma}
					},
					{
						groupName : "ISH do Brasil 2035 - ANA",
						expanded  : false,
						layers    : { "ISH":ish}
					},
					{
						groupName : "Amazônia Legal - IBGE",
						expanded  : false,
						layers    : { "amzlegal":amzlegal}
					}
]

					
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


//LEGENDA DA UNIDADE DE CONSERVAÇÃO

legenduc = L.control({
            position: 'bottomright'
        });
		
legenduc.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
	labels = []
    labels.push(
        '<i style="background: #98FB98"></i><span>Uso Sustentável (Fonte: MMA)</span><br>' + 
		'<i style="background: #006400"></i><span>Proteção Integral (Fonte: MMA)</span><br>' 
	);
	div.innerHTML = labels.join();
    return div;	
};	

//LEGENDA Urbano - Embrapa
legendurbano = L.control({
            position: 'bottomright'
        });  
legendurbano.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
    name = 'Mancha Urbana (Fonte: Embrapa 2015)'
	labels = []
    labels.push(
        '<i style="background:' + '#FF0000' + '"></i> ' + name);
	div.innerHTML = labels.join('<br>');
    return div;	
};	


//LEGENDA DA ÁREA INDÍGENA
legendai = L.control({
            position: 'bottomright'
        });  
legendai.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
    name = 'Área Indígena (Fonte: FUNAI)'
	labels = []
    labels.push(
        '<i style="background:' + '#FF69B4' + '"></i> ' + name);
	div.innerHTML = labels.join('<br>');
    return div;	
};	

//LEGENDA DA ÁREA QUILOMBOLA
legendq = L.control({
            position: 'bottomright'
        });  
legendq.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
    name = 'Área Quilombola (Fonte: INCRA)'
	labels = []
    labels.push(
        '<i style="background:' + '#FFFF00' + '"></i> ' + name);
	div.innerHTML = labels.join('<br>');
    return div;	
};	

//LEGENDA DA RAMSAR
legendr = L.control({
            position: 'bottomright'
        });  
legendr.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
    name = 'Ramsar (Fonte: Ramsar)'
	labels = []
    labels.push(
        '<i style="background:' + '#00FFFF' + '"></i> ' + name);
	div.innerHTML = labels.join('<br>');
    return div;	
};	

//LEGENDA BUFFs	

function legendbuffers(){
	legendbuffuc = L.control({
		position: 'bottomright'
	});

	legendbuffti = L.control({
		position: 'bottomright'
	});

	legendbuffqui = L.control({
		position: 'bottomright'
	});  

	legendbuffuc.onAdd = function (map) {
		var div = L.DomUtil.create('div', 'info legend'),
		labels = []
		labels.push(
			'<i style="background:"></i><span>Buffer UC</span><br>' +
			'<i style="background: #98FB98"></i><span>3 km</span><br>');
			div.innerHTML = labels.join();
			return div;	
	};
	if (document.getElementById("tipoproj").value === 'Rodovia'){
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>10 km (40 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>10 km (40 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
	}	
	else if (document.getElementById("tipoproj").value === 'Linha de Transmissão'){
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>5 km (8 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>5 km (8 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
	}

	else if (document.getElementById("tipoproj").value === 'Ferrovia'){
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>5 km (10 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>5 km (10 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
	}
	
	else if (document.getElementById("tipoproj").value === 'Dutos'){
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>3 km (5 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>3 km (5 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
	}
	
	else if (document.getElementById("tipoproj").value === 'pch_uhe'){
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>15 km (40 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>15 km (40 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
	}

	else{
		legendbuffti.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers TI</span><br>' +
				'<i style="background: #BC8F8F"></i><span>8 km (10 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
		
		legendbuffqui.onAdd = function (map) {
			var div = L.DomUtil.create('div', 'info legend'),
			labels = []
			labels.push(
				'<i style="background:"></i><span>Buffers Qui</span><br>' +
				'<i style="background: #F5DEB3"></i><span>8 km (10 km na Amz Legal)</span><br>');
			div.innerHTML = labels.join();
			return div;	
		};
			
	}
}
//LEGENDA Localidade
legendlocalidade = L.control({
            position: 'bottomright'
        });  
legendlocalidade.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
	labels = []
    labels.push(
		'<i style="background:"></i><span>Localidade - IBGE</span><br>' +
        '<i style="background: #D8BFD8"></i><span>Aldeia Indígena</span><br>' +
		'<i style="background: #9400D3"></i><span>Área Urbana Isolada</span><br>' +
		'<i style="background: #0000FF"></i><span>Cidade</span><br>' +
		'<i style="background: #008000"></i><span>Lugarejo</span><br>' +
		'<i style="background: #7B68EE"></i><span>Núcleo</span><br>' +
		'<i style="background: #FF1493"></i><span>Povoado</span><br>' +
		'<i style="background: #8B0000"></i><span>Projeto de Assentamento</span><br>' +
		'<i style="background: #FFFF00"></i><span>Vila</span><br>');
	div.innerHTML = labels.join();
    return div;	
};	

//LEGENDA fcp
legendfcp = L.control({
            position: 'bottomright'
        });  
legendfcp.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
	labels = []
    labels.push(
		'<i style="background:"></i><span>Quilombolas - FCP</span><br>' +
        '<i style="background: #FEB24C"></i><span>Até 4</span><br>' +
		'<i style="background: #FC4E2A"></i><span>Entre 4 e 11</span><br>' +
		'<i style="background: #BD0026"></i><span>Entre 11 e 23</span><br>' +
		'<i style="background: #800026"></i><span>Acima de 23</span><br>');
	div.innerHTML = labels.join();
    return div;	
};	

//LEGENDA APCB


legendapcb = L.control({
            position: 'bottomright'
        });  
legendapcb.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'info legend'),
	labels = []
    labels.push(
		'<i style="background:' + '"></i> ' + 'APCB - Importância (Fonte: MMA)' + '<br>' +
        '<i style="background:' + '#FF0000' + '"></i> ' + 'Extremamente Alta' + '<br>' +
		'<i style="background:' + '#FF8C00' + '"></i> ' + 'Muito Alta'+ '<br>' +
		'<i style="background:' + '#FFFF00' + '"></i> ' + 'Alta'+ '<br>' +
		'<i style="background:' + '#708090' + '"></i> ' + 'Insuf conhecida');
	div.innerHTML = labels.join('<br>');
    return div;	
};	


//LEGENDA CAVERNA
legendcav = L.control({
	position: 'bottomright'
});  
legendcav.onAdd = function (map) {
	var div = L.DomUtil.create('div', 'info legend'),
	labels = []
	labels.push(
		'<i style="background:' + '#00BFFF' + '"></i> ' + 'Caverna (Fonte: CECAV - IPHAN)');
	div.innerHTML = labels.join('<br>');
	return div;	
};

//LEGENDA Sítios Georreferenciados
legendsit = L.control({
	position: 'bottomright'
});  

legendsit.onAdd = function (map) {
	var div = L.DomUtil.create('div', 'info legend'),
	labels = []
	labels.push(
		'<i style="background:' + '#FFFF00' + '"></i> ' + 'Sítios arqueológicos (Fonte:IPHAN)');
	div.innerHTML = labels.join('<br>');
	return div;	
};


//LEGENDA RIOS


legendrios = L.control({
	position: 'bottomright'
});  

legendrios.onAdd = function (map) {
	var div = L.DomUtil.create('div', 'info legend'),
	labels = []
	labels.push(
		'<i style="background:' + '#0000FF' + '"></i> ' + 'Rios (Fonte:IBGE)');
	div.innerHTML = labels.join('<br>');
	return div;	
};

//LEGENDA MA

legendma = L.control({
	position: 'bottomright'
});  

legendma.onAdd = function (map) {
	var div = L.DomUtil.create('div', 'info legend'),
	labels = []
	labels.push(
		'<i style="background:' + '"></i> ' + 'Massa d_água 2019 (Fonte: ANA)' + '<br>' +
		'<i style="background:' + '#0000FF' + '"></i> ' + "Artificial" + '<br>' +
		'<i style="background:' + '#00FF00' + '"></i> ' + 'Natural');
	div.innerHTML = labels.join('<br>');
	return div;	
};

//LEGENDA ISH

legendish = L.control({
	position: 'bottomright'
});  

legendish.onAdd = function (map) {
	var div = L.DomUtil.create('div', 'info legend'),
	labels = []
	labels.push(
		'<i style="background:"></i><span>ISH - ANA</span><br>' +
        '<i style="background: #FF0000"></i><span>Mínimo</span><br>' +
		'<i style="background: #FF8C00"></i><span>Baixo</span><br>' +
		'<i style="background: #FFFF00"></i><span>Médio</span><br>' +
		'<i style="background: #7CFC00"></i><span>Alto</span><br>' +
		'<i style="background: #1E90FF"></i><span>Máximo</span><br>');
	div.innerHTML = labels.join('<br>');
	return div;	
};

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




//CONTROLADOR DAS CAMADAS


//Quando se ativa uma camada no controlador a legenda aparece junto
map.on('overlayadd', function (eventLayer) {
    if (eventLayer.name === 'UC - MMA') {
        legenduc.addTo(map);
		//info.addTo(map);
    }
	else if(eventLayer.name === 'Terra indígena - FUNAI'){
		legendai.addTo(map);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Balanço hídrico'){
		legendbh.addTo(map);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Quilombola - INCRA'){
		legendq.addTo(map);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Ramsar'){
		legendr.addTo(map);
		//info.addTo(map);
	}
	else if (eventLayer.name === 'Projeto'){
		try{
			shpfile.bringToFront();
			legendproj.addTo(map)	
		}
		catch{
		}
	}
	else if(eventLayer.name === 'Aldeias - FUNAI'){
		legendaldeias.addTo(map);
	}
	
	else if(eventLayer.name === 'Caverna - IPHAN'){
		legendcav.addTo(map);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Sítio Arqueológicos - IPHAN'){
		legendsit.addTo(map);
		//info.addTo(map);
	}
	
	else if(eventLayer.name === 'Área prioritária para conservação da biodiversidade'){
		legendapcb.addTo(map);
	}
	else if(eventLayer.name === 'Área urbana - Embrapa'){
		legendurbano.addTo(map);
	}
	
	else if(eventLayer.name === 'Localidade'){
		legendlocalidade.addTo(map);
	}
	else if(eventLayer.name === 'FCP'){
		legendfcp.addTo(map);
	}
	else if(eventLayer.name === 'Buffer UC'){
		legendbuffuc.addTo(map);
	}
	else if(eventLayer.name === 'Buffer TI'){
		legendbuffti.addTo(map);
	}
	else if(eventLayer.name === 'Buffer Quilombola'){
		legendbuffqui.addTo(map);
	}
	else if(eventLayer.name === 'RIOS'){
		legendrios.addTo(map);
	}
	else if(eventLayer.name === 'MA'){
		legendma.addTo(map);
	}
	else if(eventLayer.name === 'ISH'){
		legendish.addTo(map);
	}
	

	/*
	else if (eventLayer.name === 'Invasão'){
		try{
			legendut.addTo(map);
			
		}
		catch{
		}
	}
	*/
	else{
		//pass
	}
});


 // Add and remove layers
 //Quando desativa a camada, sua legenda é desativada também
map.on('overlayremove', function (eventLayer) {
    debugvar=eventLayer;
    if (eventLayer.name === 'UC - MMA') {
		//this.removeControl(info);
		this.removeControl(legenduc);
	}
	else if(eventLayer.name === 'Terra indígena - FUNAI'){
		//this.removeControl(info);
		this.removeControl(legendai);
	}
	else if(eventLayer.name === 'Balanço hídrico'){
		this.removeControl(legendbh);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Quilombola - INCRA'){
		this.removeControl(legendq);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Ramsar'){
		this.removeControl(legendr);
		//info.addTo(map);
	}
	else if (eventLayer.name === 'Projeto'){
		try{
			this.removeControl(legendproj);
		}
		catch{
			//pass
		}
	}
	else if(eventLayer.name === 'Aldeias - FUNAI'){
		this.removeControl(legendaldeias);
	}
	else if(eventLayer.name === 'Caverna - IPHAN'){
		this.removeControl(legendcav);
		//info.addTo(map);
	}
	else if(eventLayer.name === 'Sítio Arqueológicos - IPHAN'){
		this.removeControl(legendsit);
		//info.addTo(map);
	}
	
	else if(eventLayer.name === 'Área prioritária para conservação da biodiversidade'){
		this.removeControl(legendapcb);
	}
	
	else if(eventLayer.name === 'Área urbana - Embrapa'){
		this.removeControl(legendurbano);
	}
	
	else if(eventLayer.name === 'Localidade'){
		this.removeControl(legendlocalidade)
	}
	else if(eventLayer.name === 'FCP'){
		this.removeControl(legendfcp);
	}
	else if(eventLayer.name === 'Buffer UC'){
		this.removeControl(legendbuffuc);
	}
	else if(eventLayer.name === 'Buffer TI'){
		this.removeControl(legendbuffti);
	}
	else if(eventLayer.name === 'Buffer Quilombola'){
		this.removeControl(legendbuffqui);
	}
	else if(eventLayer.name === 'RIOS'){
		this.removeControl(legendrios);
	}
	else if(eventLayer.name === 'MA'){
		this.removeControl(legendma);
	}
	else if(eventLayer.name === 'ISH'){
		this.removeControl(legendish);
	}
 	
});
