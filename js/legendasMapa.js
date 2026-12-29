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