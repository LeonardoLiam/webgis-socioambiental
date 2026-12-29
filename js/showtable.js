
// função para pegar um querystring

function getQueryStrings() { 
  var assoc  = {};
  var decode = function (s) { return decodeURIComponent(s.replace(/\+/g, " ")); };
  var queryString = location.search.substring(1); 
  var keyValues = queryString.split('&'); 

  for(var i in keyValues) { 
    var key = keyValues[i].split('=');
    if (key.length > 1) {
      assoc[decode(key[0])] = decode(key[1]);
    }
  } 

  return assoc; 
} 
var qs = getQueryStrings();




// função para exportar uma planilha excell

function makeSortString(s) {
  try{		
	  var translate = {
		"á": "a", "Á": "A", "ã": "a", "Ã": "A", "â": "a", "Â": "A", "ó": "o", "Ó": "O", "õ": "o", "Õ": "O", "ô": "o", "Ô": "O", "í": "i", "Í": "I","é": "e", "É": "E", "ê": "e", "Ê": "E", "Ú": "u" , "ú": "u", "Ç": "C", "ç": "c"    // probably more to come
	  };
	  var translate_re = /[áÁãÃâÂéÉêÊóÓõÕôÔúÚíÍÇç]/g;
	  return ( s.replace(translate_re, function(match) { 
		return translate[match]; 
	  }) );
  }
  catch{}
}

function fnExcelReport()
{
    var tab_text="<table border='2px'><tr bgcolor='#87AFC6'>";
    var textRange; var j=0;
    tab = document.getElementById("leads"); // pega a tabela

    for(j = 0 ; j < tab.rows.length ; j++) 
    {     
        tab_text=tab_text+tab.rows[j].innerHTML+"</tr>";
    }

    tab_text=tab_text+"</table>";
    tab_text= tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
    tab_text= tab_text.replace(/<img[^>]*>/gi,""); // remove if u want images in your table
    tab_text= tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE "); 

    if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./))      // If Internet Explorer
    {
        txtArea1.document.open("txt/html","replace");
        txtArea1.document.write(tab_text);
        txtArea1.document.close();
        txtArea1.focus(); 
        sa=txtArea1.document.execCommand("SaveAs",true,"planilha.xls");
    }  
    else                 //other browser not tested on IE 11


	sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(makeSortString(tab_text)));
	return(sa);
}

// lê o json com o nome das colunas.  Mesmo nome do file com extensão .txt
var request = new XMLHttpRequest();
request.open("GET",qs['file']+'.txt', false);
request.send(null);
var colunas_nomes = JSON.parse(request.responseText);


// cria lista com os nomes das colunas
var colunas = [];
for (var key in colunas_nomes) {
    if (colunas_nomes.hasOwnProperty(key)) {
        colunas.push(key);
    }
}					
					
					
var dataBack, data_filtered, data_GeoJson



var body = d3.select('body')
var divold 
					
var div 

var table 
var thead
var tbody
var cells
var rows
	

$(document).ready(function() {

	
    caminho = qs["file"] + '.json'

	d3.json(caminho, function (data) {
		console.log(data[1])
		data_filtered = data
		dataBack = data
		divold = d3.select('#divtabela')
					
		divold.remove()
		// div.remove()
		div = d3.select('body').append('div')
					.attr('id','divtabela');

		table = div.append('table')
		thead = table.append('thead')
		tbody = table.append('tbody');
	
		
		//Cria classe da tabela
		table.attr("class", "tabela")
		table.attr("id",  "leads")
		thead.append('tr')
	

		Pesquisa()

	
})
})


	function Pesquisa() {
	
			function tabulate(data, columns) {
			    data_filtered = data
				//pega as colunas de filtro na querystring
				txtColunasBusca = ''
				try{
				for(var i in qs) { 
					if (i.substring(0, 1) == 'A') {
						var regexColunas = new RegExp(decodeURI(qs[i]),'i')
						data_filtered = data_filtered.filter( function(d) {return makeSortString(eval('d.'+i)).match(regexColunas)})
						
						txtColunasBusca = txtColunasBusca + i
					}
				} 
				}
				catch{}
				


				len1 = data_filtered.length ;
				
				divold = d3.select('#divtabela')
					
				divold.remove()
				div = d3.select('body').append('div')
					.attr('id','divtabela');

				table = div.append('table')
				thead = table.append('thead')
				tbody = table.append('tbody');
	
				try{
				if (len1 > 500) {
                 alert("Sua pesquisa apresentou muitos resultados, filtre mais os resultados!")
					
				} else if (len1 == 0 ) {
					this.document.getElementById('Nome').value=""
				    this.document.getElementById('Orgao').value=""


				  	alert("Sua pesquisa nao retornou nenhum resultado. Comece uma nova pesquisa.")	
				  	data_filtered = dataBack
				} else {


				divold = d3.select('#divtabela')
					
				divold.remove()
				div = d3.select('body').append('div')
					.attr('id','divtabela');

				table = div.append('table')
				thead = table.append('thead')
				tbody = table.append('tbody');
	
		
		//Cria classe da tabela
				table.attr("class", "table")
				table.attr("id",  "leads")


				// append the header row
		        head = thead.append('tr')
				cells = head.selectAll('th')
		  		.data(colunas)
		  		.enter()
		  		.append('th')

		        .html(function (d)
					{	
						var retorno = "<span title='"+ colunas_nomes[d][1] +"'>" +colunas_nomes[d][0]+"</span>"
					 	return retorno
					 });
					 

				




		
		// create a row for each object in the data
				rows = tbody.selectAll('tr')
		  		.data(data_filtered)
		  		.enter()
		  		.append('tr');

				// create a cell in each row for each column
				cells = rows.selectAll('td')
		  		.data(function (row) {
		    		return columns.map(function (column) {
		      		return {column: column, value: row[column]};
		    		});
		  		})
		  		.enter()
		  		.append('td')
					
		    		.html(function (d)
					 {
						txt_retorno = '';
						txt_retorno = "<span title='" + colunas_nomes[d.column][1]+"'>"+d.value+"</span>"		
						return txt_retorno;
					 })	 
					 					 
				
		  			return table;
				}
				}
				catch{}
			}




			// render the table(s)
			tabulate(data_filtered, colunas);



	};
	

function Reseta() {
				    this.document.getElementById('Nome').value=""
				    this.document.getElementById('Orgao').value=""

					divold = d3.select('#divtabela')
					
				     divold.remove()
	data_filtered = dataBack
}
	













