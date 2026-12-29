/*Arquivo JS para a elaboração do relatório em PDF
*/

function resultado(){
    
	$(document).on({ //Exibe o gif de carregamento
		ajaxStart: function() {$(".display").show();},
		ajaxStop: function() {$(".display").hide(); }    
	});
    
	$.getJSON('../dados/amzlegal.json', function(data){	
	
		function criandotabelas(tabela, atributoinfo){
			doc.setFontType('normal');
			doc.setFontSize(10)
			if (tabela.length !== 0){
				doc.text("Tabela 02: Resultado da relação topológia projeto-camadas.", 10, 40,{maxWidth: 190, align: "justify"});

				doc.autoTable({
					columnStyles: { europe: { halign: 'center' } }, 
					margin: { top: 45},
					 styles: {overflow: 'linebreak', columnWidth: 'auto'},
					rowPageBreak: 'avoid',
					body: 
						tabela,
					columns: [
						{ header: 'Projeto', dataKey: 'key' },
						{ header: 'Camada', dataKey: 'camada' },
						{ header: 'Conflita?', dataKey: 'invasao' },
						{ header: 'Nome', dataKey: 'nomedacamada' },
						{ header: atributoinfo, dataKey: 'infodacamada'},
						{ header: 'Distância (km)', dataKey: 'closest'},
						{ header: 'Invasão (km ou m²)', dataKey: 'medida'},
						{ header: 'Projeto (km ou m²)', dataKey: 'medidaprojeto'}

					],	
				})
			}
			else{
				doc.text("O projeto está disjunto de todas as feições da camada analisada.", 10, 40,{maxWidth: 190, align: "justify"});
			}
		}
		
		//Função de criar tabelas antiga
		function criandotabs(tabela1, tabela2, atributoinfo){
			
				if (tabela1.length === 0 && tabela2.length !== 0 ){
					doc.setFontType('normal');
					doc.setFontSize(10)
					doc.text("Tabela 02: Informação da camada mais próxima ao projeto.", 10, 40,{maxWidth: 190, align: "justify"});

					doc.autoTable({
						columnStyles: { europe: { halign: 'center' } }, 
						margin: { top: 45},
						 styles: {overflow: 'linebreak', columnWidth: 'auto'},
						rowPageBreak: 'avoid',
						body: 
							tabela2,
						columns: [
							{ header: 'Projeto', dataKey: 'key' },
							{ header: 'Camada', dataKey: 'camada' },
							{ header: 'Invasão', dataKey: 'medidaprojeto' },
							{ header: 'Mais próxima', dataKey: 'nomedacamada'},
							{ header: atributoinfo, dataKey: 'infocmd'},
							{ header: 'Distância (km)', dataKey: 'closest'}

						],	
					})

					let finalY = doc.lastAutoTable.finalY

					doc.text("OBS: Nenhuma feição coincidiu com as áreas de proteção analisadas.", 10, finalY + 15,{maxWidth: 190, align: "justify"});
				}
			
				else if (tabela1.length == 0 && tabela2.length === 0){
					doc.text("  Nenhuma feição coincidiu com as áreas de proteção analisadas.", 10, 40,{maxWidth: 190, align: "justify"});
				}

				else if (tabela1.length !== 0 && tabela2.length === 0 ){
					doc.setFontType('normal');
					doc.setFontSize(10)
					doc.text("Tabela 02: Informações das camadas que conflitam com a geolocalização do projeto.", 10, 40,{maxWidth: 190, align: "justify"});

					doc.autoTable({
						columnStyles: { europe: { halign: 'center' } }, 
						margin: { top: 45 },
						rowPageBreak: 'avoid',
						body: 
							tabela1,
						columns: [
							{ header: 'Projeto', dataKey: 'key' },
							{ header: 'Nome', dataKey: 'nomedacamada' },
							{ header: atributoinfo, dataKey: 'infodacamada' },
							{ header: 'Camada', dataKey: 'camada'},
							{ header: 'Invasão (km ou m²)', dataKey: 'medida' },
							{ header: 'Projeto (km ou m²)', dataKey: 'medidaprojeto'}
						],	
					})
				}

				else{
					doc.setFontType('normal');
					doc.setFontSize(10)

					doc.text("Tabela 02: Informação da camada mais próxima ao projeto.", 10, 40 ,{maxWidth: 190, align: "justify"});

					doc.autoTable({
						columnStyles: { europe: { halign: 'center' }} , 
						margin: { top: 45},
						rowPageBreak: 'avoid',
						body: 
							tabela2,
						columns: [
							{ header: 'Projeto', dataKey: 'key' },
							{ header: 'Camada', dataKey: 'camada' },
							{ header: 'Invasão', dataKey: 'medidaprojeto' },
							{ header: 'Mais próxima', dataKey: 'nomedacamada'},
							{ header: atributoinfo, dataKey: 'infocmd'},
							{ header: 'Distância (km)', dataKey: 'closest'}
						],	
					})

					let finalY = doc.lastAutoTable.finalY

					doc.text("Tabela 03: Informações das camadas que conflitam com a geolocalização do projeto.", 10, finalY + 5,{maxWidth: 190, align: "justify"});

					doc.autoTable({
						columnStyles: { europe: { halign: 'center' } }, 
						startY: finalY + 10,
						//margin: { top: finalY + 5 },
						rowPageBreak: 'avoid',
						body: 
							tabela1,
						columns: [
							{ header: 'Projeto', dataKey: 'key' },
							{ header: 'Nome', dataKey: 'nomedacamada' },
							{ header: atributoinfo, dataKey: 'infodacamada' },
							{ header: 'Camada', dataKey: 'camada'},
							{ header: 'Invasão (km ou m²)', dataKey: 'medida' },
							{ header: 'Projeto (km ou m²)', dataKey: 'medidaprojeto'}
						],	
					})
				}
			}
		
		//add camadas
		
		try{
			criarcamadas(dataucfilt, 'UC - MMA', 'styleuc', 'onEachFeatureuc', 'ucl', 'uc');
			//criarcamadas(dataurbfilt, 'Área urbana - Embrapa', 'styleurb', 'onEachFeatureurbano', 'urbano', 'urbano')
			criarcamadas(datatifilt, 'Terra indígena - FUNAI', 'styleti', 'onEachFeatureti', 'til', 'ti')
			criarcamadas(dataqfilt, 'Quilombola - INCRA', 'styleq', 'onEachFeatureq', 'q', 'q')
			criarcamadas(dataramsarfilt, 'Ramsar', 'styler', 'onEachFeaturer', 'r', 'r')
			criarcamadas(datacavfilt, 'Caverna - IPHAN', 'stylecav', 'onEachFeaturecav', 'cav', 'cav', pointtolayercav)
			criarcamadas(datasitfilt, 'Sítio Arqueológicos - IPHAN', 'stylesit', 'onEachFeaturesit', 'sit', 'sit', pointtolayersit)
			criarcamadas(dataaldeiasfilt, 'Aldeias - FUNAI', 'stylealdeias', 'onEachFeaturealdeias', 'aldeias', 'aldeias', pointtolayeraldeias)
		}
		catch{}
		
		try{
			criarcamadas(dataucbufffilt, 'Buffer UC', 'styleucbuff', 'onEachFeatureucbuff', 'ucbuff', 'ucbuff')
			
			if (document.getElementById("tipoproj").value !== 'Rodovia'){
				criarcamadas(dataquibufffilt, 'Buffer Quilombola', 'stylequibuff', 'onEachFeaturequibuff', 'quibuff', 'quibuff')
				criarcamadas(datatibufffilt, 'Buffer TI', 'styletibuff', 'onEachFeaturetibuff', 'tibuff', 'tibuff')
			}
			else if (document.getElementById("tipoproj").value !== 'Ferrovia'){
				criarcamadas(dataquibufffilt, 'Buffer Quilombola', 'stylequibuff', 'onEachFeaturequibuff', 'quibuff', 'quibuff')
				criarcamadas(datatibufffilt, 'Buffer TI', 'styletibuff', 'onEachFeaturetibuff', 'tibuff', 'tibuff')	
			}
			else if (document.getElementById("tipoproj").value !== 'Linha de Transmissão'){
				criarcamadas(dataquibufffilt, 'Buffer Quilombola', 'stylequibuff', 'onEachFeaturequibuff', 'quibuff', 'quibuff')
				criarcamadas(datatibufffilt, 'Buffer TI', 'styletibuff', 'onEachFeaturetibuff', 'tibuff', 'tibuff')
			}
			else{
				criarcamadas(dataquibufffilt, 'Buffer Quilombola', 'stylequibuff', 'onEachFeaturequibuff', 'quibuff', 'quibuff')
				criarcamadas(datatibufffilt, 'Buffer TI', 'styletibuff', 'onEachFeaturetibuff', 'tibuff', 'tibuff')
			}
		}
		catch{}
		
		legendbuffers()
		   
		
		var doc = new jsPDF();
			
			
			
		doc.setFontType('bold');
		doc.setFontSize(14)
		doc.text('Projeto: ' + document.getElementById('projeto').value, 10, 25)	
			
		doc.setFontType('bold');
		doc.setFontSize(12)
		doc.text("Introdução", 10, 25+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("	O escopo deste relatório limita-se a avaliar alguns riscos associados à localização dos trechos indicados e restrito às camadas de informações analisadas. Não configura uma análise de risco socioambiental, uma vez que não considera todos os aspectos inerentes a este tipo de análise. Os resultados apresentados devem ser aprofundados e confirmados por metodologias padronizadas e de acordo com legislação vigente, considerando as limitações e restrições das técnicas de geoprocessamento e da acurácia das camadas de informações utilizadas. As técnicas de geoprocessamento permitem de maneira rápida e eficaz analisar grandes áreas com baixo custo e delimitar áreas ou regiões para verificação in loco, sendo fundamentais para identificação prévia de riscos.", 10, 35+10,{maxWidth: 190, align: "justify"});
			
		doc.setFontType('bold');
		doc.setFontSize(14)
		doc.text("Metodologia", 10, 80+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("	O sistema tem como metodologia realizar uma análise espacial da localização do projeto com áreas ambientalmente sensíveis e de áreas que caracterizam a região nos aspectos hídricos e sociais. Com o projeto georreferenciado é realizado um processamento, no qual realizará uma confrontação da localização do projeto com as outras camadas. A seguir serão descritos cada camada utilizada na realização dos resultados: ", 10, 90+10,{maxWidth: 190, align: "justify"})
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Cavernas - CECAV: ", 10, 115+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("A camada georreferenciada de Cavernas tem como objetivo localizar geoespacialmente as cavernas presentes no território Nacional. O órgão responsável é o CECAV (Centro Nacional de Pesquisa e Conservação de Cavernas e tem o papel preponderante na produção e disseminação de conhcimento e proteção das cavernas.", 85, 115+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Sítios Arqueológicos - IPHAN:", 10, 145+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Esta camada apresenta o georreferenciamento em formato de ponto dos sítios arqueológicos brasileiros cadastrados no IPHAN.", 85, 145+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Unidade de Conservação - MMA: ", 10, 160+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Segundo o Ministério do Meio Ambiente, As unidades de conservação (UC) são espaços territoriais, incluindo seus recursos ambientais, com características naturais relevantes, que têm a função de assegurar a representatividade de amostras significativas e ecologicamente viáveis das diferentes populações, habitats e ecossistemas do território nacional e das águas jurisdicionais, preservando o patrimônio biológico existente.", 85, 160+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Área Quilombola - INCRA: ", 10, 195+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("As comunidades quilombolas são grupos étnicos predominantemente constituídos pela população negra rural ou urbana que se autodefinem a partir das relações específicas com a terra, o parentesco, o território, a ancestralidade, as tradições e práticas culturais próprias. Estima-se que em todo o País existam mais de três mil comunidades quilombolas.", 85, 195+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Ramsar: ", 10, 225+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Ramsar é uma convenção, no qual a missão é 'a conservação e o uso sábio de todas as áreas úmidas por meio de ações locais e nacionais e cooperação internacional, como uma contribuição para alcançar o desenvolvimento sustentável em todo o mundo'.", 85, 225+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Terra Indígena - FUNAI: ", 10, 245+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Segundo a FUNAI, as Terras Indígenas são áreas, de propriedade da União, habitadas tradicionalmente por povos indígenas, sendo utilizada para atividades produtivas e imprescindíveis à preservação dos recursos ambientais.", 85, 245+10,{maxWidth: 105, align: "justify"} )
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Localidade - IBGE: ", 10, 270+10)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Esta camada possui informações do tipo e a geolocalização das localidades existente no território Nacional.", 85, 270+10,{maxWidth: 105, align: "justify"} )
			
		doc.addPage();
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Área Urbana - EMBRAPA 2015", 10, 25)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Áreas urbanas no território brasileiro dimensionada e geolocalizada pela Embrapa.", 85, 25,{maxWidth: 105, align: "justify"})
			
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("APCB - MMA", 10, 40)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("Segundo o Ministério do Meio Ambiente, as áreas, As Áreas Prioritárias para a Conservação, Utilização Sustentável e Repartição dos Benefícios da Biodiversidade são um instrumento de política pública para apoiar a tomada de decisão, de forma objetiva e participativa, no planejamento e implementação de ações como criação de unidades de conservação, licenciamento, fiscalização e fomento ao uso sustentável.", 85, 40,{maxWidth: 105, align: "justify"} )
		
		doc.setFontType('bold');
		doc.setFontSize(10)
		doc.text("Aldeias Indígenas - FUNAI", 10, 80)
		doc.setFontType('normal');
		doc.setFontSize(10)
		doc.text("A maior parte da população indígena vive em aldeias distribuídas por todo o território nacional. A aldeia é a unidade política característica dos povos indígenas, refletindo sua forma de organização social e mantendo uma dinâmica que é própria de cada comunidade. Já a terra indígena é a unidade maior, que pode englobar várias aldeias, e tem seus limites definidos pelo Estado, a partir de estudos e procedimentos administrativos previstos na legislação brasileira.", 85, 80,{maxWidth: 105, align: "justify"})
			
			
		doc.text("	Os buffers nas camadas de Unidade de Conservação, Área Quilombola e Terra Indígena variam de acordo com a tipologia do projeto como mostra a figura abaixo abaixo:", 10, 125+10,{maxWidth: 190, align: "justify"} )
		doc.text("	Figura 01: Buffers das camadas utilizadas", 60, 135+10,{maxWidth: 190, align: "justify"} )
		doc.addImage('../assets/img/relatorio/tabela-buffers-portaria.png',45,145+10,130,115+10);
			
		
		doc.addPage();
				
		doc.setFontType('bold');
		doc.setFontSize(14)
		
		doc.text("Geolocalização: ", 10, 25)
		
		doc.setFontType('normal');
		doc.setFontSize(10)
		
		doc.text("Tabela 01: Geolocalização das feições.", 10, 40,{maxWidth: 190, align: "justify"});
				
		doc.autoTable({
			columnStyles: { europe: { halign: 'center' } }, 
			margin: { top: 45 },
			rowPageBreak: 'avoid',
			body: 
				tabelas3,
			columns: [
				{ header: 'Projeto', dataKey: 'key' },
				{ header: 'Latitude', dataKey: 'lat'},
				{ header: 'Longitude', dataKey: 'long' }
			]
		})
		
		
		console.log(municipiostabela)
		if (municipiostabela.length !== 0){		
			doc.addPage();
				
			doc.setFontType('bold');
			doc.setFontSize(14)
			
			doc.text("Municípios: ", 10, 25)
			
			doc.setFontType('normal');
			doc.setFontSize(10)
			
			
			//if (document.getElementById("tipoproj").value !== 'Rodovia'	 && document.getElementById("tipoproj").value !== 'Ferrovia'){	
				doc.text("Tabela 02: Lista de municípios que o projeto está inserido.", 10, 40,{maxWidth: 190, align: "justify"});
				
				doc.autoTable({
					columnStyles: { europe: { halign: 'center' } }, 
					margin: { top: 45 },
					rowPageBreak: 'avoid',
					body: 
						municipiostabela,
					columns: [
						{ header: 'Nome', dataKey: 'nome_munic' },
						{ header: 'Geocódigo', dataKey: 'geocodigo'},
						{ header: 'UF', dataKey: 'UF'},
						{ header: 'ISH', dataKey: 'ish'},
						{ header: 'Habitantes', dataKey: 'pop'},
					]
				})
			//}
			/*
			else{
				doc.text("Tabela 01: UF(s) no qual(is) o projeto está inserido.", 10, 40,{maxWidth: 190, align: "justify"});
				doc.autoTable({
					columnStyles: { europe: { halign: 'center' } }, 
					margin: { top: 45 },
					rowPageBreak: 'avoid',
					body: 
						municipiostabela,
					columns: [
						{ header: 'Nome', dataKey: 'nome' },
						{ header: 'Geocódigo', dataKey: 'geocodigo'},
						{ header: 'Sigla', dataKey: 'sigla'}
					]
				})
				
			}
			*/
		}
		
		
			
		doc.addPage('a4', 'landsacape');
		doc.setFontType('bold');
		doc.setFontSize(14)
			
		doc.text("Resultado", 10, 25)
			
		doc.setFontType('normal');
		doc.setFontSize(10)
		var lin = 30
			
		
		
		
		
		doc.setFontType('bold');

		doc.text("Unidade de conservação - MMA e Área úmida - Ramsar", 10, 35);
		
		criandotabelas(tabela1uceramsar, 'Grupo')
		//criandotabs(tabela1uceramsar, tabela2uceramsar, 'Grupo')

		doc.addPage();

		doc.setFontType('bold');
		doc.text("Área Quilombola - INCRA", 10, 25);
		
		criandotabelas(tabela1qui, 'Processo')
		//criandotabs(tabela1qui, tabela2qui,'Processo');

		doc.addPage();

		doc.setFontType('bold');
		doc.text("Terra indígena - FUNAI", 10, 25);
		
		criandotabelas(tabela1ti, 'Etnia')
		//criandotabs(tabela1ti, tabela2ti, 'Etnia');

		doc.addPage();

		doc.setFontType('bold');
		doc.text("Patrimônio Cultural", 10, 25);
		
		criandotabelas(tabela1pc, 'Outra informação')
		//criandotabs(tabela1pc, tabela2pc, 'Outra informação');

			
			
			
		
		const pageCount = doc.internal.getNumberOfPages();
			
		for(var i = 1; i <= pageCount; i++) {
			 
			doc.setPage(i);
			
			doc.setFontSize(8)
			doc.text('WebGIS Socioambiental',200,10,null,null,"right");
			doc.text('Página ' + String(i) + ' de ' + String(pageCount),195,290,null,null,"right");
			doc.text('Projeto: ' + document.getElementById('projeto').value ,10,290,null,null,"left");
		
		}
			
			
		doc.save('relatorio.pdf')
		
		//console.log(csv)
		
		
		delete datauf;
		delete dataurb;
		delete dataloc;
		delete dataucbuff;
        delete datatibuff;
        delete dataquibuff;
		delete dataucfilt;
		delete datatifilt;
		delete dataurbfilt;
		delete dataqfilt;
		delete dataramsarfilt;
		delete tabela1uceramsar;
		delete tabela2uceramsar;  
		delete tabela1pc;
		delete tabela2pc;
		delete tabela1ti;
		delete tabela2ti;
		delete tabela1qui;
		delete tabela2qui;
		delete datatibufffilt;
		delete dataucbufffilt;
		delete dataquibufffilt;
		delete datacavfilt;
		delete datasitfilt;
		delete dataaldeiasfilt;
		delete datacavbuff;
	});
}

//PRINT

L.control.browserPrint({
	printModes: [
		L.control.browserPrint.mode.auto("Download PNG"),
		L.control.browserPrint.mode.landscape(),
		L.control.browserPrint.mode.portrait(),
		L.control.browserPrint.mode.auto(),
		L.control.browserPrint.mode.custom()
	]
}).addTo(map);

//L.control.browserPrint().addTo(map);

map.on("browser-print-start", function(e){
		/*on print start we already have a print map and we can create new control and add it to the print map to be able to print custom information */
		//legenduc.addTo(e.printMap);
});