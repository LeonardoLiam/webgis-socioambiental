importScripts("https://cdn.jsdelivr.net/npm/@turf/turf@5/turf.min.js");
importScripts("https://unpkg.com/martinez-polygon-clipping@0.7.0/dist/martinez.min.js");

var center;
var txtClasse;
var isline = false;
var shpfile;
var countfile = 0;
var count;
var rel = [];
var csv = [];
var row = 1;
var camada = 0;
var camadas = [];
var row_0 = ['ID','Camada','Nome', 'Grupo','Invasão (km)', 'Total (km)'];
csv.push(row_0)
var bufflist = [];
var invlist = [];
var key1 = false;
var key3 = false;
var tabelas = [];
var tabelas2 = [];
var tabelas3 = [];
var analiseespacial = {};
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
var datamunfilter = [];



function geolocalização(feicao){ //Recebe o shapefile
	
	if (feicao.geometry.type === 'Point'){
		
		
		
		var point = turf.point(feicao.geometry.coordinates);
		
		feicao.properties.lat = point.geometry.coordinates[1]
		feicao.properties.long = point.geometry.coordinates[0]
		
		if(txtClasse === 'coord'|| txtClasse === 'end'){
			feicao.properties.key =  projeto
		}
		else{
			feicao.properties.key =  feicao.properties[id_key]
		}
		
		tabelas3.push(feicao.properties)
	}
	
	else if (feicao.geometry.type === 'Polygon'){
		
		var poly = turf.polygon(feicao.geometry.coordinates);
		
		var centroid = turf.centroid(poly)
		
		feicao.properties.lat = centroid.geometry.coordinates[1].toFixed(6)
		feicao.properties.long = centroid.geometry.coordinates[0].toFixed(6)
		
		if(txtClasse === 'coord'|| txtClasse === 'end'){
			feicao.properties.key =  projeto
		}
		else{
			feicao.properties.key =  feicao.properties[id_key]
		}
		
		tabelas3.push(feicao.properties)
		
	
	}
	else if (feicao.geometry.type === "LineString"){
		
		var line = turf.lineString(feicao.geometry.coordinates);
		
		var centroid = turf.centroid(line)
		
		feicao.properties.lat = centroid.geometry.coordinates[1].toFixed(6)
		feicao.properties.long = centroid.geometry.coordinates[0].toFixed(6)
		
		if(txtClasse === 'coord'|| txtClasse === 'end'){
			feicao.properties.key =  projeto
		}
		else{
			feicao.properties.key =  feicao.properties[id_key]
		}
		
		//console.log(feicao)
		tabelas3.push(feicao.properties)
	
	
	}
}

function pointtopolydistance(poly, point){
	var disti = 1000000;
	var vertices = turf.explode(poly);
	
	for (var c = 0; c < (vertices.features.length - 1); c++){
		var v1 = turf.point(vertices['features'][c]['geometry']['coordinates'])
		var v2 = turf.point(vertices['features'][c + 1]['geometry']['coordinates'])
		
		var line = turf.lineString([v1.geometry.coordinates, v2.geometry.coordinates])
		
		var distance = turf.pointToLineDistance(point, line, {units: 'kilometers'});

		if(distance < disti){
			disti = distance;	
		}
    }
	
	return disti
	
}

function linetopolydistance(poly, lineproj){
	var disti = 1000000;
	var distlados = []
	var vertices = turf.explode(poly);
	var pointlineproj = turf.explode(lineproj);
	//console.log(pointlineproj)
	
	for (var c = 0; c < (vertices.features.length - 1); c++){
		var v1 = turf.point(vertices['features'][c]['geometry']['coordinates'])
		var v2 = turf.point(vertices['features'][c + 1]['geometry']['coordinates'])
		var line = turf.lineString([v1.geometry.coordinates, v2.geometry.coordinates])
		
		var dist1 = turf.pointToLineDistance(v1, lineproj, {units: 'kilometers'});
		distlados.push(dist1)
		var dist2 = turf.pointToLineDistance(v2, lineproj, {units: 'kilometers'});
		distlados.push(dist2)
		
		for (var c1 = 0; c1 < (pointlineproj.features.length); c1++){
			var linev = turf.point(pointlineproj['features'][c1]['geometry']['coordinates'])
			var dist3 = turf.pointToLineDistance(linev, line, {units: 'kilometers'});
			distlados.push(dist3)	
		}
		
		
		var distance = d3.min(distlados)
		//console.log(distance)
		

		if(distance < disti){
			disti = distance;	
		}
		distlados = []
    }
	

	
	return disti
	
}

function linetopolydistancev2(poly, lineproj){
	
	
	var distlados = []
	var vertices = turf.explode(poly);
	var pointlineproj = turf.explode(lineproj);
	var linepoly = turf.polygonToLine(poly);
	
	var nearest1 = turf.nearestPointToLine(vertices, lineproj);
	
	var nearest2 = turf.nearestPointToLine(pointlineproj, linepoly);
	
	distlados.push(nearest1.properties.dist);
	distlados.push(nearest2.properties.dist);
	
	
	var distance = d3.min(distlados);
	
	return distance;
}

camada = 0;

function processing(feicao, gjson, data, nome, info, nome2, tab, raio, tab2, datafilt, opcao) {
		
        function casopontopoly(){
    
            var point = turf.point(feicao.geometry.coordinates); //Passa o projeto para um ponto turf
            var centroid = turf.centroid(poly); // Centroid da camada
            var pointcentroid = turf.point(centroid.geometry.coordinates) //Centroid para turf ponto
            var options = {units: 'kilometers'}; // Escolhendo a unidade
            
            resposta = turf.booleanPointInPolygon(point, poly); //Analisa se o projeto está na camada... retorna true se verdadeiro.

            if (resposta === true){ //Caso inteseção ele armazena todas as informações nas tabelas.

                //ADD no JSON as camadas que vão para a tabela final.

                var info1 = eval('datafiltered[c].properties.' + info)
                var nomecsv =  eval('datafiltered[c].properties.' + nome)
                
                conflitos.push(nomecsv)
                
                if (nome2.includes('Buffer')){
                    bufferconflitos.push(nomecsv)
					bufferconflitosinfo.push(info1)
                    //console.log(bufferconflitos)
                }
                
                var id;

                var row_tab1 = [];

                if(txtClasse === 'coord'|| txtClasse === 'end'){

                    id = projeto
                    
                }

                else{

                    id = feicao.properties[id_key.toString()]

                }

                row_tab1[row-1] = {};

                row_tab1[row-1].key = id //projeto
                row_tab1[row-1].camada = nome2 //Camada
				row_tab1[row-1].invasao = 'Sim' //Invasão
                row_tab1[row-1].nomedacamada = nomecsv //Nome
                row_tab1[row-1].infodacamada = info1 //Grupo
                row_tab1[row-1].medida = '-'  //invasão (km)
				row_tab1[row-1].closest = '-'  //Closest (km)
                row_tab1[row-1].medidaprojeto = '-' //projeto (km)
                row_tab1[row-1].resultado = 'Totalmente dentro de ' + nome2
                
                //console.log(row_tab1[row-1])
                
                tab.push(row_tab1[row-1])							

                //ADD no csv
                eval("var rows_" + row.toString() + " = []")
                eval('rows_' + row.toString() + '.push(id)')
                eval('rows_' + row.toString() + ".push(nome2)")
                eval('rows_' + row.toString() + ".push(nomecsv)")
                eval('rows_' + row.toString() + ".push(info1)")
                eval('rows_' + row.toString() + ".push('-')")
                eval('rows_' + row.toString() + ".push('-')")
                csv.push(eval('rows_' + row.toString()))

                row += 1
                key1 = true
                key3 = true
                chave_overlap = true


            }
            else{

                //if (key1 === false){

                    try{
                        distanceKm = turf.pointToLineDistance(point, turf.polygonToLineString(poly)); // Calcula a distância entre o ponto e um polígono... em alguns casos deram um erro de multiline string, então add o catch... Turf não tem, até o momento, um método que calcule a distância de pontos para polígonos diretamente
                    }

                    catch{
                    //distanceKm = turf.distance(point, pointcentroid, options); // Na pior das hipótes calcula a distância para o centroide do polígono.
                        distanceKm = pointtopolydistance(polyproject, point) // Para solucionar multiline error... foi implementada essa função em caso a primeira hipotése falhe
                    } // ANALISAR PQ ESTÁ DANDO ERRO DE MULTILINESTRING
                    	
                    dists[datafiltered[c].properties[nome]].push(distanceKm);

                    if (distanceKm < closest || key2 === 0){ // Obtém a camada de menor distância
                        closest = distanceKm.toFixed(2)
                        //console.log(datafiltered[c].properties.nome)
                        nome1 =  datafiltered[c].properties[nome]
						infocmd = datafiltered[c].properties[info]
                        key2 = 1
                    }
               }

           // }
    
    
        }
    
        function casopolypoly(){
            var polyproject = turf.polygon(feicao.geometry.coordinates); //Projeto para polígono turf
							
            var area_do_projeto = (turf.area(polyproject)).toFixed(2)   //área do projeto

            var point = turf.centroid(polyproject); //Centroid do projeto

            var centroid = turf.centroid(poly); // Centroid da camada

            var pointcentroid = turf.point(centroid.geometry.coordinates) //Centroid para turf ponto

            var options = {units: 'kilometers'}; //Escolha da unidade

            try{
                var kinks = turf.kinks(poly);
                if (kinks.features.length === 0){
                    var intersection = turf.intersect(polyproject, poly) //Obtém a interseção
                }
                else{
                    var polybuff = turf.buffer(poly, 0.1, {units: 'meters'});
                    var intersection = turf.intersect(polyproject, polybuff) //Obtém a interseção
                    //console.log(intersection)
                }
            }
            catch{
                intersection = null
            }

                
            if (intersection !== null){ //Caso positiva a interseção... armazena todas as informações nas tabelas.

                if (intersection.geometry.type === 'Polygon'){
                    area_intersection = ((turf.area(turf.polygon(intersection.geometry.coordinates)))).toFixed(2) //área da interseção
                    //percentual_intersect = ((area_intersection/area_do_projeto)*100).toFixed(2) //percentual da invasão

                    var info1 = eval('datafiltered[c].properties.' + info) // informação da camada em conflito
                    var nomecsv =  eval('datafiltered[c].properties.' + nome) // nome da camada em conflito
                    conflitos.push(nomecsv)
                    
                    if (nome2.includes('Buffer')){
                        bufferconflitos.push(nomecsv)
						bufferconflitosinfo.push(info1)
                    }
                    
                    
                    var id; 

                    var row_tab1 = [];

                    if(txtClasse === 'coord'|| txtClasse === 'end'){

                        id = projeto

                    }

                    else{

                        id = feicao.properties[id_key.toString()]

                    }

                    row_tab1[row-1] = {};

					row_tab1[row-1].key = id //projeto
					row_tab1[row-1].camada = nome2 //Camada
					row_tab1[row-1].invasao = 'Sim' //Invasão
					row_tab1[row-1].nomedacamada = nomecsv //Nome
					row_tab1[row-1].infodacamada = info1 //Grupo
					row_tab1[row-1].medida = area_intersection  //invasão (km)
					row_tab1[row-1].closest = '-'  //Closest (km)
					row_tab1[row-1].medidaprojeto = area_do_projeto //projeto (km)
					row_tab1[row-1].resultado = 'Totalmente dentro de ' + nome2

                    tab.push(row_tab1[row-1])	

                    // criação da lista para o csv							
                    eval("var rows_" + row.toString() + " = []")
                    eval('rows_' + row.toString() + '.push(id)')
                    eval('rows_' + row.toString() + ".push(nome2)")
                    eval('rows_' + row.toString() + ".push(nomecsv)")
                    eval('rows_' + row.toString() + ".push(info1)")
                    eval('rows_' + row.toString() + ".push(area_intersection)")
                    eval('rows_' + row.toString() + ".push(area_do_projeto)")
                    csv.push(eval('rows_' + row.toString()))
                    row += 1
                    key1 = true
                    key3 = true
                    chave_overlap = true
                                                //resposta = true
                }


                else{ // caso que há mais de uma interseção
                    area_intersection = []	
                    for (var ints of intersection.geometry.coordinates){ // faz a soma das áreas de interseções
                        area_intersection_individual = ((turf.area(turf.polygon(ints)))).toFixed(2)
                        area_intersection.push(area_intersection_individual)
                        resposta = true
                    }
                    if (resposta === true){
                        area_intersection = area_intersection.map(Number);
                        //console.log(area_intersection)
                        area_intersection = area_intersection.reduce((a, b) => a + b, 0).toFixed(2) // faz a soma das áreas
                        //percentual_intersect = ((area_intercection.reduce((a, b) => a + b, 0)/area_do_projeto)*100).toFixed(2)

                        var info1 = eval('datafiltered[c].properties.' + info)
                        var nomecsv =  eval('datafiltered[c].properties.' + nome)
                        conflitos.push(nomecsv)
                        
                        if (nome2.includes('Buffer')){
                            bufferconflitos.push(nomecsv)
							bufferconflitosinfo.push(info1)
                        }
                        
                        var id;

                        var row_tab1 = [];
                        

                        if(txtClasse === 'coord'|| txtClasse === 'end'){

                            id = projeto

                        }

                        else{

                            id = feicao.properties[id_key.toString()]

                        }

                        row_tab1[row-1] = {};
                        
						row_tab1[row-1].key = id //projeto
						row_tab1[row-1].camada = nome2 //Camada
						row_tab1[row-1].invasao = 'Sim' //Invasão
						row_tab1[row-1].nomedacamada = nomecsv //Nome
						row_tab1[row-1].infodacamada = info1 //Grupo
						row_tab1[row-1].medida = area_intersection  //invasão (km)
						row_tab1[row-1].closest = '-'  //Closest (km)
						row_tab1[row-1].medidaprojeto = area_do_projeto //projeto (km)
						row_tab1[row-1].resultado = 'Totalmente dentro de ' + nome2

                        tab.push(row_tab1[row-1])	
                        
                        eval("var rows_" + row.toString() + " = []")
                        eval('rows_' + row.toString() + '.push(id)')
                        eval('rows_' + row.toString() + ".push(nome2)")
                        eval('rows_' + row.toString() + ".push(nomecsv)")
                        eval('rows_' + row.toString() + ".push(info1)")
                        eval('rows_' + row.toString() + ".push(area_intersection)")
                        eval('rows_' + row.toString() + ".push(area_do_projeto)")
                        csv.push(eval('rows_' + row.toString()))
                        row += 1
                        key1 = true
                        key3 = true
                        chave_overlap = true
                        //resposta = true

                    }
                }	
            }

            else{
               
			   

                try{
                    
                    distanceKm = turf.pointToLineDistance(point, turf.polygonToLineString(poly)); // Calcula a distância entre o ponto e um polígono... em alguns casos deram um erro de multiline string, então add o catch... Turf não tem, até o momento, um método que calcule a distância de pontos para polígonos diretamente

                }

                catch{
                //distanceKm = turf.distance(point, pointcentroid, options); // Na pior das hipótes calcula a distância para o centroide do polígono.
                    
                    distanceKm = pointtopolydistance(poly, point); // Para solucionar multiline... foi implementada essa função em caso a primeira hipotése falhe
                    
                } // ANALISAR PQ ESTÁ DANDO ERRO DE MULTILINESTRING


                dists[datafiltered[c].properties[nome]].push(distanceKm);

                if (distanceKm < closest || key2 === 0){ // Obtém a camada de menor distância
                    closest = distanceKm.toFixed(2)
                    //console.log(datafiltered[c].properties.nome)
                    nome1 =  eval('datafiltered[c].properties.' + nome)
					infocmd = datafiltered[c].properties[info]
                    key2 = 1
                }

                

            }
            
            
            
        }
        
        function casolinhapoly(){
			
            try{
                
                lineproject = turf.lineString(feicao.geometry.coordinates)
                
                var intersects = turf.lineIntersect(lineproject, poly)
            }
            catch{} //Erro da topologia; degradar a geometria
                
			try{

				if (intersects.features.length !== 0){
					

					z = turf.lineIntersect(lineproject, poly);
					//L.geoJSON(intersects).addTo(map)
					let split = turf.lineSplit(lineproject, poly);
					let oddPair;

					if(turf.booleanPointInPolygon(turf.point(lineproject.geometry.coordinates[0]), poly)){
						oddPair = 0;
					} 
					else {
						oddPair = 1;
					}

					var length = 0

					split.features.forEach((splitedPart, i) => {
						var splitline = turf.lineString(splitedPart.geometry.coordinates)
						var lencent = turf.length(splitline, {units: 'kilometers'});
						var options = {units: 'kilometers'};
						var n = lencent/2
						var along = turf.along(splitline, n, options);

						if (turf.booleanPointInPolygon(along, poly) === true){
							//splitedPart.properties.id = eval('feicao.properties.' + document.getElementById('ID_KEY').value.toString())
							invlist.push(splitedPart)
							length += lencent 

						}

					});

					var lengthproj = turf.length(lineproject, {units: 'kilometers'});

					try{
						nome1 =  eval('datafiltered[c].properties.' + nome)
						var info1 = eval('datafiltered[c].properties.' + info)
						conflitos.push(nome1)
						
						if (nome2.includes('Buffer')){
							bufferconflitos.push(nome1)
							bufferconflitosinfo.push(info1)
							//console.log(bufferconflitos)
						}
						
                        
						eval("var rows_" + row.toString() + " = []")
						eval('rows_' + row.toString() + ".push(feicao.properties[id_key.toString()])")
						eval('rows_' + row.toString() + ".push(nome2)")
						eval('rows_' + row.toString() + ".push('Sim')")
						eval('rows_' + row.toString() + ".push(nome1)")
						eval('rows_' + row.toString() + ".push(info1)")
						eval('rows_' + row.toString() + ".push('-')")
						eval('rows_' + row.toString() + ".push(length.toFixed(2))")
						eval('rows_' + row.toString() + ".push(lengthproj.toFixed(2))")
						console.log(feicao.properties[id_key.toString()])
						//csv.push(eval('rows_' + row.toString()))
						tab.push(eval('rows_' + row.toString()))
						row += 1

						key1 = true
						key3 = true
						chave_overlap = true
					}

					catch{}

				}
				else{
					var explode = turf.explode(lineproject);
					var allpoints = explode.features.length
					var ptsWithin = turf.pointsWithinPolygon(explode, poly);
					var pointsin = ptsWithin.features.length

					if (allpoints === pointsin){
						var lengthproj = turf.length(lineproject, {units: 'kilometers'});
						nome1 =  eval('datafiltered[c].properties.' + nome)
						var info1 = eval('datafiltered[c].properties.' + info)
						
						conflitos.push(nome1)
						
						if (nome2.includes('Buffer')){
							bufferconflitos.push(nome1)
							bufferconflitosinfo.push(info1)
							//console.log(bufferconflitos)
						}
						
						try{	

							//lineproject.properties.id = eval('feicao.properties.' + document.getElementById('ID_KEY').value.toString())
							//invlist.push(lineproject)		


							//tab.push(obj_tab)


							eval("var rows_" + row.toString() + " = []")
                            eval('rows_' + row.toString() + ".push(feicao.properties[id_key.toString()])")
                            eval('rows_' + row.toString() + ".push(nome2)")
                            eval('rows_' + row.toString() + ".push('Sim')")
                            eval('rows_' + row.toString() + ".push(nome1)")
                            eval('rows_' + row.toString() + ".push(info1)")
                            eval('rows_' + row.toString() + ".push('-')")
                            eval('rows_' + row.toString() + ".push(lengthproj.toFixed(2))")
                            eval('rows_' + row.toString() + ".push(lengthproj.toFixed(2))")
							
							//csv.push(eval('rows_' + row.toString()))
							tab.push(eval('rows_' + row.toString()))
							row += 1
							key1 = true
							key3 = true
							chave_overlap = true
						}
						catch{}
					}

					else{
						//if (tipologia !== 'Rodovia'){
							
							try{
								distanceKm = linetopolydistancev2(poly, lineproject);
							}
							catch{
								distanceKm = linetopolydistance(poly, lineproject);
							}
							//console.log(distanceKm)
							dists[datafiltered[c].properties[nome]].push(distanceKm);
							if (distanceKm < closest || key2 === 0){ // Obtém a camada de menor distância
								closest = distanceKm.toFixed(2)
								//console.log(datafiltered[c].properties.nome)
								nome1 =  eval('datafiltered[c].properties.' + nome)
								//console.log(nome1)
								infocmd = datafiltered[c].properties[info]
								key2 = 1
							} 
						//}
						//else{
							//PASS
						//}
					}
				}
            }
            catch{}
            
        }
    
        function spatialanalyst(){
            
            try{
                if(txtClasse === 'coord'|| txtClasse === 'end'){
                    analiseespacial = {}
                    analiseespacial.key =  projeto //projeto
                }

                else{
                    analiseespacial = {}
                    analiseespacial.key =  feicao.properties[id_key.toString()] //projeto
                }

                if (keylonge !== true){
                    //console.log('oi')
                    //console.log(nome2)
                    //console.log(nome1)
                    //console.log(closest)

					analiseespacial.camada = nome2; //camada
					analiseespacial.invasao = 'Não'; //invasão
					analiseespacial.nomedacamada = nome1; //nome da camada
					analiseespacial.infodacamada = infocmd; //info da camada
					analiseespacial.closest = closest;
					analiseespacial.medida = '-';
					analiseespacial.medidaprojeto = "-";
                    
                    //console.log(nome1)

                    //console.log(analiseespacial)
					
                    tab.push(analiseespacial)
					
                    if (opcao = 'S'){
						
                        if (bufferconflitos.length !== 0){

                            for(var x in bufferconflitos){
                                try{

                                    if (bufferconflitos[x] != nome1){

                                        if(txtClasse === 'coord'|| txtClasse === 'end'){
                                            analiseespacial = {}
                                            analiseespacial.key =  projeto
                                        }

                                        else{
                                            analiseespacial = {}
                                            analiseespacial.key =  feicao.properties[id_key.toString()]
                                        }
                                        
									
										analiseespacial.camada = nome2; //camada
										
										analiseespacial.invasao = 'Não'; //invasão
										
										analiseespacial.nomedacamada = bufferconflitos[x]; //nome da camada
										
										analiseespacial.infodacamada = bufferconflitosinfo[x]; //info da camada
										
										analiseespacial.closest = (d3.min(dists[bufferconflitos[x]])).toFixed(2)
									
										analiseespacial.medida = '-';
										
										analiseespacial.medidaprojeto = "-";
										
                                        tab.push(analiseespacial)
										

                                    }

                                }
                                catch{}
                            } 

                         }

                    }
                }

                else{
					
					analiseespacial.camada = nome2; //camada
					analiseespacial.invasao = 'Não'; //invasão
					analiseespacial.nomedacamada = '-'; //nome da camada
					analiseespacial.infodacamada = '-'; //info da camada
					analiseespacial.closest = 'Fora da área de interesse';
					analiseespacial.medida = '-';
					analiseespacial.medidaprojeto = "-";
					
					
                    tab.push(analiseespacial)			
                }
            }
            catch{
                //pass

            }
            
        }
                
		var chave_overlap = false
		var distance = 0
		var distanceKm = 0
		var key2 = 0
		var closest = 0
		key3 = false
		key1 = false
		var keylonge = false
		var buffered = turf.buffer(feicao, raio, {units: 'kilometers'});
		//L.geoJSON(buffered).addTo(map);
		var bbox = turf.bbox(buffered);
        var dists = {};
        var conflitos = [];                
		//console.log(bbox)
		//console.log(data.features)
		
		//Esta função filtra as camadas que estão no entorno do projeto
                                       
                        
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
				
				try{
					
					var pointest = turf.point(num.geometry.coordinates.reverse())
					
					var filtro = turf.booleanPointInPolygon(pointest, buffered)
					
					if (filtro === true){
						return num
					}
				}
				catch{
					var pointest = turf.point(num.geometry.coordinates[0].reverse())
					var filtro = turf.booleanPointInPolygon(pointest, buffered)
					if (filtro === true){
						return num
					}
				
				
				}
			
			
			}
		}
		
		function filtrar (num){

			if (num.geometry.type === 'Polygon'){
				var polytest = turf.polygon(num.geometry.coordinates);
			}
			else{
				var polytest = turf.multiPolygon(num.geometry.coordinates);
			}
			//var clipped2 = turf.bboxClip(polytest, bbox);

			if (num.geometry.type === 'Polygon' || num.geometry.type === 'MultiPolygon'){


				var clipped2 = turf.bboxClip(buffered, turf.bbox(polytest))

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

				try{

					var pointest = turf.point(num.geometry.coordinates.reverse())

					var filtro = turf.booleanPointInPolygon(pointest, buffered)

					if (filtro === true){
						return num
					}
				}
				catch{
					var pointest = turf.point(num.geometry.coordinates[0].reverse())
					var filtro = turf.booleanPointInPolygon(pointest, buffered)
					if (filtro === true){
						return num
					}
				}

			}
		}
	
		function filtrar4(num){
			
			if (num.geometry.type === 'Point' || num.geometry.type === 'MultiPoint'){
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

				try{

					var pointest = turf.point(num.geometry.coordinates.reverse())

					var filtro = turf.booleanPointInPolygon(pointest, buffered)

					if (filtro === true){
						return num
					}
				}
				catch{
					var pointest = turf.point(num.geometry.coordinates[0].reverse())
					var filtro = turf.booleanPointInPolygon(pointest, buffered)
					if (filtro === true){
						return num
					}
				}
			}
			else{
				var result = martinez.intersection(buffered.geometry.coordinates, num.geometry.coordinates);
				
				if (result !== null && result.length !== 0){
				
					return num
					
				}	
			}
		}
		
		var datav2 = data.features.map(filtrar4)
        
		datafiltered = datav2.filter(function(el){
			return el != undefined;
		})
		
		
		
		if (datafiltered.length === 0){
		
			var chave_overlap = false
			keylonge = true
			
			if (feicao.geometry.type === 'Polygon'){
				var polyproject = turf.polygon(feicao.geometry.coordinates);
				var area_do_projeto = ((turf.area(polyproject))/1000000).toFixed(2)
			}
			else if (feicao.geometry.type === 'LineString'){
				var lineproject = turf.lineString(feicao.geometry.coordinates)
				var lengthproj = turf.length(lineproject, {units: 'kilometers'});
			}
			
			
			try{
				if (tipologia === 'Pontuais'){
					rel.push('Não há ' + nome2 + ' em um raio de 20 km do projeto.')
				}
			}
			catch{
				//pass
			}
		}
		else{
			try{
				datafilt.push(datafiltered)
			}
			catch{}
			
		}
		
		
		camada += 1
		
            
		try{
		
			for (var c in datafiltered){ //Fará um loop em todas as camadas de interesse
				
                dists[datafiltered[c].properties[nome]] = []
				var resposta = false
				if (datafiltered[c].geometry.type === 'Polygon'){ //A camada é um polígono
					//console.log(datafiltered[c].geometry.coordinates)
					
					for (var c1 of datafiltered[c].geometry.coordinates){
						var poly = turf.polygon([c1]);
	
						if (feicao.geometry.type === 'Point'){ //O projeto é um ponto
				            casopontopoly()
							
						}
						
						else if (feicao.geometry.type === 'Polygon'){ // O projeto é um polígono
							
							casopolypoly()
							//	console.log(eval('datafiltered[c].properties.' + nome))
								
						}
						
						else if (feicao.geometry.type === 'LineString'){//O projeto é uma linha
                            casolinhapoly()
						}	
					}
                    
                   // console.log(dists)
				}
				
							
				else if (datafiltered[c].geometry.type === 'Multipolygon' || datafiltered[c].geometry.type === 'MultiPolygon') {//A camada é um multipolígono
					//console.log(datafiltered[c].geometry.coordinates)
					
					var multiPoly = turf.multiPolygon(datafiltered[c].geometry.coordinates);
					for (var c1 of multiPoly.geometry.coordinates){ //iterar pelos polys do multipoly
						//console.log(c1)
						for (var c2 of c1){
							//console.log(c2)
							var poly = turf.polygon([c2]);
							//console.log(poly)
							
							if (feicao.geometry.type === 'Point'){//O projeto é um ponto
								casopontopoly()
							}
						
							else if (feicao.geometry.type === 'Polygon'){//O projeto é um polígono
								casopolypoly()
							}
							
							else if (feicao.geometry.type === 'LineString'){//O projeto é uma linha
								casolinhapoly()
							}
						}
					}
				}
				
				
				else if (datafiltered[c].geometry.type === 'Point' || datafiltered[c].geometry.type === 'MultiPoint'){//A camada é um ponto
					
					key1 = false
					
					try{ //Colocou-se esse try catch aqui para tratar os dois diferentes tipos de coordenadas que vem e um json
						var point = turf.point(datafiltered[c].geometry.coordinates)
					}
					catch{
						var point = turf.point(datafiltered[c].geometry.coordinates[0])
					}
					
					if (feicao.geometry.type === 'Point'){//Projeto é um ponto
						var pointfeicao = turf.point(feicao.geometry.coordinates); //projeto para turf ponto
						var options = {units: 'kilometers'}; //escolha da unidade
						distance = turf.distance(point, pointfeicao, options); // Calcula a distância entre o projeto e a camada.
						
						if (distance < closest || key2 === 0){ // obtém a menor distância
							closest = distance.toFixed(2)
							var nome1 =  eval('datafiltered[c].properties.' + nome)
							infocmd = datafiltered[c].properties[info]
							key2 = 1
						}
						
						chave_overlap = false
						
					}
				
					else if (feicao.geometry.type === 'LineString'){//O projeto é uma linha
						lineproject = turf.lineString(feicao.geometry.coordinates);
						var isPointOnLine = turf.booleanPointOnLine(point, lineproject);
						//console.log(isPointOnLine)
						if (isPointOnLine === true){
							//rel.push('A ' + nome + 'está em conflito.')
							var info1 = eval('datafiltered[c].properties.' + info)
							var nomecsv =  eval('datafiltered[c].properties.' + nome)
							var id;
							
							eval("var obj_tab_" + row.toString() + " = {}")
													
							if(txtClasse === 'coord'|| txtClasse === 'end'){
														
								eval('obj_tab_' + row.toString() + ".key =  projeto")
								id = projeto
							
							}
													
							else{
														
								eval('obj_tab_' + row.toString()  +".key =  feicao.properties[id_key.toString()]")
								id = feicao.properties[id_key.toString()]
														
							}
							
							eval('obj_tab_' + row.toString() + ".camada = nome2")
							eval('obj_tab_' + row.toString() + ".invasao = 'Não'")
							eval('obj_tab_' + row.toString() + ".nomedacamada = nomecsv")							
							eval('obj_tab_' + row.toString() + ".infodacamada = info1")
							eval('obj_tab_' + row.toString() + ".closest = '-'")
							eval('obj_tab_' + row.toString() + ".medidaprojeto = '-'")
							eval('obj_tab_' + row.toString() + ".medida = '-'") 
							
													
							tab.push(eval("obj_tab_" + row.toString()))
							console.log(eval("obj_tab_" + row.toString()))							
													
							//ADD no csv
							eval("var rows_" + row.toString() + " = []")
							eval('rows_' + row.toString() + '.push(id)')
							eval('rows_' + row.toString() + ".push(nome2)")
							eval('rows_' + row.toString() + ".push(nomecsv)")
							eval('rows_' + row.toString() + ".push(info1)")
							eval('rows_' + row.toString() + ".push('-')")
							eval('rows_' + row.toString() + ".push('-')")
							csv.push(eval('rows_' + row.toString()))
							//console.log(csv)
							row += 1
							key1 = true
							key3 = true
							chave_overlap = true
							
						}
						else{
							try{
								distanceKm = turf.pointToLineDistance(point, lineproject);  // obtém a distância da linha até a camada de ponto
							}
							catch{
								//pass
							}
							
							if (distanceKm < closest || key2 === 0){
								closest = distanceKm.toFixed(2)
								var nome1 =  eval('datafiltered[c].properties.' + nome)
								infocmd = datafiltered[c].properties[info]
								key2 = 1
							}
						}
					}
				
					else if (feicao.geometry.type === 'Polygon'){//Projeto é um polígono
						var polyproject = turf.polygon(feicao.geometry.coordinates); // projeto para polígono turf
						
						var area_do_projeto = ((turf.area(polyproject))/1000000).toFixed(2)  //área do projeto
						
						var resposta = turf.booleanPointInPolygon(point, polyproject);
						
						if (resposta === true){ //Caso inteseção ele armazena todas as informações nas tabelas.
						
							//ADD no JSON as camadas que vão para a tabela final.
							//ADD no JSON as camadas que vão para a tabela final.
							var info1 = eval('datafiltered[c].properties.' + info)
							var nomecsv =  eval('datafiltered[c].properties.' + nome)
							var id;
							
							eval("var obj_tab_" + row.toString() + " = {}")
													
							if(txtClasse === 'coord'|| txtClasse === 'end'){
														
								eval('obj_tab_' + row.toString() + ".key =  projeto")
								id = projeto
							
							}
													
							else{
														
								eval('obj_tab_' + row.toString()  +".key =  feicao.properties[id_key.toString()]")
								id = feicao.properties[id_key.toString()]
														
							}
													
							eval('obj_tab_' + row.toString() + ".camada = nome2")
							eval('obj_tab_' + row.toString() + ".invasao = 'Sim'")
							eval('obj_tab_' + row.toString() + ".nomedacamada = nomecsv")							
							eval('obj_tab_' + row.toString() + ".infodacamada = info1")
							eval('obj_tab_' + row.toString() + ".closest = '-'")
							eval('obj_tab_' + row.toString() + ".medidaprojeto = '-'")
							eval('obj_tab_' + row.toString() + ".medida = '-'") 
													
							tab.push(eval("obj_tab_" + row.toString()))
							console.log(eval("obj_tab_" + row.toString()))							
													
							//ADD no csv
							eval("var rows_" + row.toString() + " = []")
							eval('rows_' + row.toString() + '.push(id)')
							eval('rows_' + row.toString() + ".push(nome2)")
							eval('rows_' + row.toString() + ".push(nomecsv)")
							eval('rows_' + row.toString() + ".push(info1)")
							eval('rows_' + row.toString() + ".push('-')")
							eval('rows_' + row.toString() + ".push('-')")
							csv.push(eval('rows_' + row.toString()))
							//console.log(csv)
							row += 1
							key1 = true
							key3 = true
							chave_overlap = true	
							
						
						}
						else{
							try{
								distanceKm = turf.pointToLineDistance(point, turf.polygonToLineString(polyproject));  // obtém a distância do polígono até a camada de ponto
							}
							catch{
								distanceKm = pointtopolydistance(polyproject, point)
							}
							//var resposta = turf.booleanPointInPolygon(point, poly); avaliar se a camada ponto está dentro da área do projeto 
							
							
							if (distanceKm < closest || key2 === 0){
								closest = distanceKm.toFixed(2)
								var nome1 =  eval('datafiltered[c].properties.' + nome)
								infocmd = datafiltered[c].properties[info]
								key2 = 1
							}
						}
					}
				}
			}	
		}
		
		
		catch{}
		
         
            
		if (key1 === false && chave_overlap === false){
		
			//tabela.push(datafiltered[c].properties)
			
			if (feicao.geometry.type === 'LineString'){
				
				//if (tipologia !== 'Rodovia'){
					
					
					spatialanalyst();

					
					if (key3 === false){
						var lengthproj = turf.length(lineproject, {units: 'kilometers'});
						
						eval("var rows_" + row.toString() + " = []")
						eval('rows_' + row.toString() + ".push(feicao.properties[id_key.toString()])")
						eval('rows_' + row.toString() + ".push(nome2)")
						eval('rows_' + row.toString() + ".push('-')")
						eval('rows_' + row.toString() + ".push('-')")
						eval('rows_' + row.toString() + ".push('Não')")
						eval('rows_' + row.toString() + ".push(lengthproj)")
						csv.push(eval('rows_' + row.toString()))
						row += 1
						key1 = true
						key3 = true
									
									
					}	
				//}				
			}
			
			else if (feicao.geometry.type === 'Point'){
                
                spatialanalyst();
					
			
				if (key3 === false){
					
					eval("var rows_" + row.toString() + " = []")
					if(txtClasse === 'coord'|| txtClasse === 'end'){
						eval('rows_' + row.toString() + ".push(projeto)")
					}
					else{
						eval('rows_' + row.toString() + ".push(feicao.properties[id_key.toString()])")
						
					}
					
					eval('rows_' + row.toString() + ".push(nome2)")
					eval('rows_' + row.toString() + ".push('-')")
					eval('rows_' + row.toString() + ".push('-')")
					eval('rows_' + row.toString() + ".push('Não')")
					eval('rows_' + row.toString() + ".push('-')")
					csv.push(eval('rows_' + row.toString()))
					row += 1
					key1 = true
					key3 = true
					
				}
			
			}
			
			else if (feicao.geometry.type === 'Polygon'){
				
				spatialanalyst();
				
				if (key3 === false){
				
					eval("var rows_" + row.toString() + " = []")
					eval('rows_' + row.toString() + ".push(feicao.properties[id_key.toString()])")
					eval('rows_' + row.toString() + ".push(nome2)")
					eval('rows_' + row.toString() + ".push('-')")
					eval('rows_' + row.toString() + ".push('-')")
					eval('rows_' + row.toString() + ".push('Não')")
					eval('rows_' + row.toString() + ".push(area_do_projeto)")
					csv.push(eval('rows_' + row.toString()))
					row += 1
					key1 = true
					key3 = true
					
				}
				
			}
				
		}
                    
        else{
            
            if (opcao == 'S'){
                if (bufferconflitos.length !== 0){

                    for(var x in bufferconflitos){
                        try{
                            
                            if (conflitos.includes(bufferconflitos[x]) != true){
                                
                                
                                if(txtClasse === 'coord'|| txtClasse === 'end'){
                                    analiseespacial = {}
                                    analiseespacial.key =  projeto
                                }

                                else{
                                    analiseespacial = {}
                                    analiseespacial.key =  feicao.properties[id_key.toString()]
                                }
								
								analiseespacial.camada = nome2; //camada
								analiseespacial.invasao = 'Não'; //invasão
								analiseespacial.nomedacamada = bufferconflitos[x]; //nome da camada
								analiseespacial.infodacamada = bufferconflitosinfo[x]; //info da camada
								analiseespacial.closest = (d3.min(dists[bufferconflitos[x]])).toFixed(4);
								analiseespacial.medida = '-';
								analiseespacial.medidaprojeto = "-";

                                //console.log(analiseespacial)
                                tab.push(analiseespacial)

                            }

                        }
                        catch{}
                    } 

                }
            }
            
        }            
		
	//})	
}

function tipologiaprojeto(feicao){
    
    bufferconflitos = [];
	bufferconflitosinfo = [];
    
	if (tipologia === 'Rodovia'){//Se for uma rodovia...
		processing(feicao,"../dados/riscoposicional/TI_Rodovias.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer', tabela1ti, 0.01, [], datatibufffilt, 'N')
		
		//processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI', tabela1ti, 10, tabela2ti, datatifilt, 'S')
		
		processing(feicao, "../dados/riscoposicional/uc_bufferv2.json", dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 0.01, [], dataucbufffilt, 'N')
		
		//processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 3, [], dataucfilt, 'S')
		
		processing(feicao, "../dados/riscoposicional/QUI_Rodovias.json", dataquibuff, 'nm_comunid', 'nr_process', 'Área Quilombola Buffer', tabela1qui, 0.01, [],dataquibufffilt)
		
		//processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui, 10, tabela2qui, dataqfilt, 'S')
		
		//processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 0.01, [], dataramsarfilt, 'N')		
		
		//processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos',tabela1pc, 1, tabela2pc, datasitfilt, 'N')
        
		//processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 1, tabela2pc, datacavfilt, 'N')
        
        postMessage([c, feicao2.length])
			
	}
								
	else if (tipologia === 'Ferrovia'){//Se for uma ferrovia...
	
								
		processing(feicao,"../dados/riscoposicional/TI_Ferrovias.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer', tabela1ti, 0.01, tabela2ti, datatibufffilt, 'N')
		
		processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI', tabela1ti, 10, tabela2ti, datatifilt, 'S')			
		
		processing(feicao, "../dados/riscoposicional/uc_bufferv2.json", dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 0.01, tabela2uceramsar, dataucbufffilt, 'N')
		
		processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 3, tabela2uceramsar, dataucfilt, 'S')
		
		processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 2, tabela2uceramsar, dataramsarfilt, 'N')		
		
		processing(feicao, "../dados/riscoposicional/QUI_Ferrovias.json", dataquibuff, 'nm_comunid', 'nr_process', 'Área Quilombola Buffer', tabela1qui, 0.01, tabela2qui, dataquibufffilt, 'N')
		
		processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui,10 , tabela2qui, dataqfilt, 'S')	
		
		processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos',tabela1pc, 2, tabela2pc, datasitfilt, 'N')
        
		processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 2, tabela2pc, datacavfilt, 'N')
		
		processing(feicao,"../dados/cav_buff.json", datacavbuff, 'Caverna', 'Municipio', 'Caverna Buffer 250 m',tabela1pc, 0.0001, tabela2pc, [], 'N')
		
		processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')
        
        postMessage([c, feicao2.length])
									
	}
								
	else if (tipologia === 'Linha de Transmissão'){//Se for uma LT...
													
		processing(feicao,"../dados/riscoposicional/TI_LT.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer',  tabela1ti, 0.1, tabela2ti, datatibufffilt, 'N')
        
		processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI',  tabela1ti, 8, tabela2ti, datatifilt, 'S')		
        
		processing(feicao, "../dados/riscoposicional/uc_bufferv2.json", dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 0.2, tabela2uceramsar, dataucbufffilt, 'N')
        
		processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 3, tabela2uceramsar, dataucfilt, 'S')
        
		processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 0.1, tabela2uceramsar, dataramsarfilt, 'N')					
        
		processing(feicao, "../dados/riscoposicional/QUI_LT.json", dataquibuff, 'nm_comunid', 'nr_process', 'Área Quilombola Buffer', tabela1qui, 0.1, tabela2qui, dataquibufffilt, 'N')
        
		processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui, 8, tabela2qui, dataqfilt, 'S')	
        
		processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos',tabela1pc, 3, tabela2pc, datasitfilt, 'N')
        
		processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 3, tabela2pc, datacavfilt, 'N')
		
		processing(feicao,"../dados/cav_buff.json", datacavbuff, 'Caverna', 'Municipio', 'Caverna Buffer 250 m',tabela1pc, 0.0001, tabela2pc, [], 'N')
		
		processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')
        
        postMessage([c, feicao2.length])
        
	}
	
	else if (tipologia === 'Dutos'){//Se for uma LT...
													
		processing(feicao,"../dados/riscoposicional/TI_Dutos.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer',  tabela1ti, 0.01, tabela2ti, datatibufffilt)
        
		processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI',  tabela1ti, 5, tabela2ti, datatifilt, 'S')		
        
		processing(feicao, "../dados/riscoposicional/uc_bufferv2.json", dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 0.01, tabela2uceramsar, dataucbufffilt, 'N')
        
		processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 3, tabela2uceramsar, dataucfilt, 'S')
        
		processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 2, tabela2uceramsar, dataramsarfilt, 'N')					
        
		processing(feicao, "../dados/riscoposicional/QUI_Dutos.json", dataquibuff, 'nm_comunid', 'nr_process', 'Área Quilombola Buffer', tabela1qui, 0.01, tabela2qui, dataquibufffilt, 'N')
        
		processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui, 5, tabela2qui, dataqfilt, 'S')	
        
		processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos',tabela1pc, 2, tabela2pc, datasitfilt, 'N')
        
		processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 2, tabela2pc, datacavfilt, 'N')
		
		processing(feicao,"../dados/cav_buff.json", datacavbuff, 'Caverna', 'Municipio', 'Caverna Buffer 250 m',tabela1pc, 0.0001, tabela2pc, [], 'N')
		
		processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 2, tabela2pc, dataaldeiasfilt, 'N')
        
        postMessage([c, feicao2.length])
        
	}
	
	else if (tipologia === 'pch_uhe'){//Se for uma LT...
													
		processing(feicao,"../dados/riscoposicional/TI_PCH_UHE.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer',  tabela1ti, 1, tabela2ti, datatibufffilt)
        
		processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI',  tabela1ti, 40, tabela2ti, datatifilt, 'S')		
        
		processing(feicao, "../dados/riscoposicional/uc_bufferv2.json", dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 1, tabela2uceramsar, dataucbufffilt, 'N')
        
		processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 3, tabela2uceramsar, dataucfilt, 'S')
        
		processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 3, tabela2uceramsar, dataramsarfilt, 'N')					
        
		processing(feicao, "../dados/riscoposicional/QUI_PCH_UHE.json", dataquibuff, 'nm_comunid', 'nr_process', 'Área Quilombola Buffer', tabela1qui, 1, tabela2qui, dataquibufffilt, 'N')
        
		processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui, 40, tabela2qui, dataqfilt, 'S')	
        
		processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos',tabela1pc, 5, tabela2pc, datasitfilt, 'N')
        
		processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 5, tabela2pc, datacavfilt, 'N')
		
		processing(feicao,"../dados/cav_buff.json", datacavbuff, 'Caverna', 'Municipio', 'Caverna Buffer 250 m',tabela1pc, 0.0001, tabela2pc, [], 'N')
		
		processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 5, tabela2pc, dataaldeiasfilt, 'N')
		
        postMessage([c, feicao2.length])
        
	}
								
	else if (tipologia === 'Pontuais'){//Se for projetos pontuais...
													
						
		//processing(feicao,"../dados/Localidades.json", dataloc, 'nm_localid', 'tipo', 'Localidade', tabelas, 20, tabelas2)
        
		//processing(feicao,"../dados/urbanizadaembrapa.json", dataurb, 'Municipio', 'UF', 'Área Urbana - EMBRAPA', tabelas, 20, tabelas2, dataurbfilt)
        
        processing(feicao,"../dados/riscoposicional/TI_Pontuais.json", datatibuff, 'terrai_nom', 'etnia_nome', 'Terra Indígena Buffer', tabela1ti, 10, tabela2ti, datatibufffilt, 'N');
        
        
		processing(feicao,"../dados/ti2.json", datati, 'terrai_nom', 'etnia_nome', 'Terra Indígena - FUNAI', tabela1ti, 10, tabela2ti, datatifilt, 'S');
        
    
		processing(feicao, '../dados/riscoposicional/uc_bufferv2.json', dataucbuff, 'NOME_UC1', 'GRUPO4', 'UC Buffer', tabela1uceramsar, 10, tabela2uceramsar, dataucbufffilt, 'N');
        
        
        processing(feicao, "../dados/ucstodas2.json", datauc , 'NOME_UC1', 'GRUPO4', 'UC - MMA', tabela1uceramsar, 10, [], dataucfilt, 'S');
        
        
		processing(feicao,"../dados/ramsar.json", dataramsar, 'ramsarid', 'officialna' , 'Área Úmida',tabela1uceramsar, 10, tabela2uceramsar, dataramsarfilt, 'N');
        
		
		processing(feicao,"../dados/riscoposicional/QUI_Pontuais.json", dataquibuff, 'nm_comunid', 'nr_process', 'Quilombola Buffer',tabela1qui, 10, tabela2qui, dataquibufffilt, 'N');
        
        
		processing(feicao,"../dados/quilombolas.json", dataqui, 'nm_comunid', 'nr_process', 'Quilombola', tabela1qui, 10, tabela2qui, dataqfilt, 'S');
        
        
		processing(feicao,"../dados/cavernasv2.json", datacav, 'Caverna', 'Municipio', 'Caverna',tabela1pc, 10, tabela2pc, datacavfilt, 'N');
        
        
		processing(feicao,"../dados/cav_buff.json", datacavbuff, 'Caverna', 'Municipio', 'Caverna Buffer 250 m',tabela1pc, 0.0001, tabela2pc, [], 'N')
        
		processing(feicao,"../dados/Sitios_Georreferenciados.json", datasit, 'identifica', 'id_bem', 'Sítios Arqueológicos', tabela1pc, 10,  tabela2pc, datasitfilt, 'N');
		
		processing(feicao,"../dados/aldeiasindigenas.json", dataaldeias, 'nome_aldei', 'nomemunic', 'Aldeias',tabela1pc, 10, tabela2pc, dataaldeiasfilt, 'N');
        
		postMessage([c, feicao2.length])
        
	}
    
    

}

tabela1uceramsar = [];
dataucfilt = [];
                        
                        
var ajax = function(url, data, callback, type) {
    var data_array, data_string, idx, req, value;
    
    if (data == null) {
    data = {};
    }
    if (callback == null) {
    callback = function() {};
    }
    if (type == null) {
    //default to a GET request
    type = 'GET';
    }
    data_array = [];
    
    for (idx in data) {
        value = data[idx];
        data_array.push("" + idx + "=" + value);
    }
    
    data_string = JSON.stringify(data);
    
    req = new XMLHttpRequest();
    req.open(type, url, false);
    req.setRequestHeader("Content-Type", "application/json;charset=UTF-8"); 
    req.onreadystatechange = function() {
        if (req.readyState === 4 && req.status === 200) {
          return callback(req.responseText);
        }
    };
    req.send(data_string);
    return req;
};   
                      


self.addEventListener("message", function(e) {
	
    console.log('Carregando...')
    
	feicao2 = e.data[0]
    tipologia = e.data[1]
	txtClasse = e.data[2]
	projeto = e.data[3]
	id_key = e.data[4]
	dataucbuff = e.data[5]
	datatibuff = e.data[6]
	dataquibuff = e.data[7]
    
    
    ajax("../dados/ucstodas2.json", {}, function(data) {
        datauc = JSON.parse(data)
    }, 'GET');

    ajax("../dados/cavernasv2.json", {}, function(data) {
       datacav = JSON.parse(data)
    }, 'GET');

    ajax("../dados/cav_buff.json", {}, function(data) {
       datacavbuff = JSON.parse(data)
    }, 'GET');

    ajax("../dados/ti2.json", {}, function(data) {
       datati = JSON.parse(data)
    }, 'GET');
	
	ajax("../dados/aldeiasindigenas.json", {}, function(data) {
       dataaldeias = JSON.parse(data)
    }, 'GET'); 
	
	console.log('DATA ALDEIAS AQUI ------>',dataaldeias) 

    ajax("../dados/quilombolas.json", {}, function(data) {
       dataqui = JSON.parse(data)
    }, 'GET');

    ajax("../dados/ramsar.json", {}, function(data) {
       dataramsar = JSON.parse(data)
    }, 'GET');  

    ajax("../dados/Sitios_Georreferenciados.json", {}, function(data) {
       datasit = JSON.parse(data)
    }, 'GET');
	
	
    
    console.log('Carregado!')
    
    c = 1
    
    for (var feicao of feicao2){

        geolocalização(feicao)
        tipologiaprojeto(feicao)
        
        
        c += 1
    }    
    
    
   postMessage([tabela1ti, datatibufffilt, datatifilt, tabela1uceramsar, dataucbufffilt, dataucfilt, dataramsarfilt, tabela1qui,  dataquibufffilt, dataqfilt, tabela1pc, datacavfilt, datasitfilt, dataaldeiasfilt, tabelas3])
    
    
    
    delete dataucbuff;
    delete datatibuff;
    delete dataquibuff;
    delete datauc;
    delete datacav;
    delete datacavbuff;
    delete datasit;
    delete datati;
    delete dataqui;
    delete dataramsar;
	delete dataaldeias;
	delete dataaldeiasfilt;
    delete tabela1ti;
    delete datatibufffilt;
    delete datatifilt;
    delete tabela1uceramsar;
    delete dataucbufffilt;
    delete dataucfilt;
    delete dataramsarfilt;
    delete tabela1qui;
    delete dataquibufffilt;
    delete dataqfilt;
    delete tabela1pc;
    delete datacavfilt;
    delete datasitfilt;
    delete tabelas3;
    
	
	
	
}, false);


