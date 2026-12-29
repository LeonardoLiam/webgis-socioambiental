# Dados e pré-processamento

Referência das camadas em `dados/` e de como gerá-las a partir dos shapefiles originais.

## Atributos das camadas (JSON)

### Unidades de Conservação:
> uctodas2.json

|Unidade de Conservação|Categoria|Ano de criação|Data da criação (Ato legal)|Esfera|
| -------- | -------- | -------- |-------- | -------- |
|NOME_UC1|CATEGORI3|ANO_CRIA6|ATO_LEGA9|ESFERA5|

### Terras Indígenas:
> ti2.json

|Terra Indígena|Modalidade|Município|Etnia|Fase|UF|
| -------- | -------- | -------- |-------- | -------- | -------- |
|terrai_nom|modalidade|municipio_|etnia_nome|fase_ti|uf_sigla|

### Áreas Quilombolas
> quilombolas.json

|Comunidade Quilombola|Município|Esfera|Fase|Data de publicação|Número do processo|
| -------- | -------- | -------- |-------- | -------- | -------- |
|nm_comunid|nm_municip|esfera|fase|dt_publica|nr_process|

### Sítios Arqueológicos
> Sitios_Georreferenciados.json

|Sítio|Código IPHAN|Natureza|Código IPH|Classificação|
| -------- | -------- | -------- |-------- | -------- |
|identifica|co_iphan|ds_naturez|codigo_iph|ds_classif|

### Cavernas
> cavernasv2.json

|Caverna|Localidade|Município|Registro|UF|
| -------- | -------- | -------- |-------- | -------- |
|Caverna|Localidade|Municipio|Registro_N|UF|

### Aldeias Indígenas
> aldeiasindigenas.json

|Aldeia|Código da aldeia|Município|UF|
| -------- | -------- | -------- |-------- |
|nome_aldei|cod_aldeia|nommunic|nomuf|

## Pré-processamento dos dados

É necessário realizar o pré-processamento dos dados para atualizar as camadas já existentes e para acrescentar novas camadas.

- ### Passo 1: Download dos arquivos no formato SHAPEFILE
  Os arquivos devem ser baixados nas respectivas fontes oficiais.

- ### Passo 2: Conversão dos arquivos para o formato JSON
  No Google Colab o seguinte script pode ser utilizado para a conversão do formato shapefile para o formato json
  ~~~python
  !pip install geopandas
  import geopandas as gpd
  import json
  ~~~

  ~~~python
  nomedoarquivoshp = str(input('Insira o nome do arquivo: '))
  nomedoarquivojson = str(input('Insira o nome do json q vai salvar: '))

  gdf = gpd.read_file(nomedoarquivoshp)
  gdf.to_file(nomedoarquivojson, driver = 'GeoJSON', force_ascii = False)
  ~~~
  
- ### Passo 3: Criação dos buffers das camadas de Terras Indígenas e Áreas Quilombolas
  No Google Colab o seguinte script pode ser utilizado para a criação dos buffers das respectivas camadas de acordo com a tipologia do projeto
  
   ~~~python
   !pip install geopandas
   import geopandas as gpd
   import pandas as pd
   import numpy as np
   import seaborn as sns
   import matplotlib.pyplot as plt
   from shapely import wkt
   import pyproj
   from shapely.geometry import MultiPolygon, Polygon
   from shapely.ops import transform as sh_transform
   from functools import partial
   import os
   import json

   %matplotlib inline
   ~~~
   
   ~~~python
   #Definição das funções que serão utilizados posteriormente
   valores_buff = {'Rodovias': [40000, 10000], 'Ferrovias': [10000, 5000], 'Dutos': [5000, 3000], 'LT': [8000,5000], 'Pontuais': [10000, 8000], 'PCH_UHE': [40000, 15000]}

  mask_amzlegal = gpd.read_file(str(input('Insira o nome do arquivo da Amazônia Legal em .json: ')))

  wgs84_globe = pyproj.Proj(proj='latlong', ellps='WGS84') 

  def pol_buff_on_globe(pol, radius): #Correção da projeção
      _lon, _lat = pol.centroid.coords[0]
      aeqd = pyproj.Proj(proj='aeqd', ellps='WGS84', datum='WGS84',
                         lat_0=_lat, lon_0=_lon)
      project_pol = sh_transform(partial(pyproj.transform, wgs84_globe, aeqd), pol)
      return sh_transform( partial(pyproj.transform, aeqd, wgs84_globe),
                            project_pol.buffer(radius))

  def criacaobuff(df, raio):

      for index, row in df.iterrows():
          #print(str(row['geometry'])[:4])
          if (str(row['geometry'])[:4] == 'POLY'):
              buff = pol_buff_on_globe(row['geometry'], 10000)
              df.loc[index, 'buff'] = buff
          else:
              buff = pol_buff_on_globe(row['geometry'], 10000)
              df.loc[index, 'buff'] = gpd.GeoDataFrame(geometry=[buff]).geometry.values #Converte para GeoDataFrame

      df.drop('geometry', axis = 1, inplace  = True)
      df['geometry'] = df['buff']
      df.drop('buff', axis = 1, inplace  = True)

  def split_amzlegal(dfmask, df): #dfmask = shape da Amazonia Legal, df = shape da camada em analise
      lista = [] #o que não esta na Amazônia Legal
      lista1 = [] #está na Amazônia Legal
      for index, row in dfmask.iterrows():
          for index1, row1 in df.iterrows():
              if (row['geometry'].intersects(row1['geometry']) == False):
                  lista.append(row1)
              else:
                  lista1.append(row1)
      return (gpd.GeoDataFrame(lista), gpd.GeoDataFrame(lista1))   
   ~~~
   
   ~~~python
   camada = str(input('Insira o nome do arquivo da camada (TI ou QUI) em shp: '))

   nome_arquivo = os.path.basename(camada)
   nome = str((os.path.splitext (nome_arquivo))).upper()

   arquivo =  gpd.read_file(camada) 
   arquivo.to_file(str(nome[2:5] +'.json'), driver = 'GeoJSON', force_ascii = False) #Converte o arquivo  shp em json

   for tipologia in valores_buff:

       df_n_amzlegal, df_amzlegal = split_amzlegal(mask_amzlegal, arquivo)

       criacaobuff(df_amzlegal, valores_buff[tipologia][0])

       criacaobuff(df_n_amzlegal, valores_buff[tipologia][1])

       bufferlayer = pd.concat([df_n_amzlegal, df_amzlegal])

       bufferlayer.to_file(nome[2:5] +'_'+ tipologia +'.shp')

       bufferlayer.to_file(nome[2:5] +'_'+ tipologia + '.json', driver = 'GeoJSON', force_ascii = False)
   ~~~
   
- ### Passo 4: Criação dos buffers da camada de Unidades de Conservação:
  No ArcGIS 
   - Selecionar apenas as UCs de Proteção Integral
   - Gerar o buffer de 3 km da seleção, considerando o método "GEODESIC"
   - Utilizar o script do Passo 2 para converter para o formato JSON

- ### Passo 5: Criação dos buffers da camada de Cavernas:
  No ArcGIS 
   - Gerar o buffer de 250 metros da camada
   - Utilizar o script do Passo 2 para converter para o formato JSON
   
- ### Passo 6: Inclusão dos arquivos no programa
   - Salvar os arquivos JSON das camadas na pasta `dados/`
   - Salvar os arquivos JSON dos buffers na pasta `dados/riscoposicional/`


## Tabelas de atributos (`dados/tabelas/`)
 

- ### Passo 1: Criar arquivo .txt
  Criar um arquivo .txt no bloco de notas para a respectiva camada de acordo com a sua tabela de atributos. O arquivo deverá seguir o padrão tal como o exemplo da camada de cavernas abaixo:
  
    {"A1":["Registro_N","Registro_N"],
  "A2":["Caverna","Caverna"],
  "A3":["Grau_de_Re","Grau_de_Re"],
  "A4":["UF","UF"],
  "A5":["Municipio","Municipio"],
  "A6":["Localidade","Localidade"],
  "A7":["Latitude","Latitude"],
  "A8":["Longitude","Longitude"],
  "A9":["Altitude","Altitude"],
  "A10":["GPS","GPS"],
  "A11":["ErroGPS","ErroGPS"],
  "A12":["Qtd__Satel","Qtd__Satel"],
  "A13":["Litotipo","Litotipo"],
  "A14":["Desenvolvi","Desenvolvi"]
  }
  
- ### Passo 2: Criar arquivo .json
  No Google Colab o seguinte script pode ser utilizado para gerar o arquivo no formato json
  
  ~~~python
  !pip install geopandas
  ~~~

  ~~~python
  import pandas as pd
  import geopandas as gpd
  import json
  ~~~

  ~~~python
  gdf = gpd.read_file('aldeiasindigenas.json')
  ~~~

  ~~~python
  # Leitura do dado original
  gdf = gpd.read_file('aldeiasindigenas.json')

  gdf = gdf.astype(str)

  A_name = "A" # Definindo nome 'Base'
  coluna_A = [] # Definindo lista de apoio
  json_A = {} # Def de dicionario de apoio

  lista_com_cols_name = gdf.columns.to_list() # Obtive e transformei os nomes das colunas para lista
  lista_com_cols_name.remove('geometry')

  for i in range(len(lista_com_cols_name)): # Looping através dos nomes das colunas
    coluna_A.append(A_name + str(i + 1)) # Criando a lista para renomear as colunas ['A1'... 'An'] -> arquivo.json
    json_A[A_name + str(i + 1)] = [lista_com_cols_name[i],lista_com_cols_name[i]] # arquivo.txt

  coluna_A.append('geometry')

  gdf.columns = coluna_A

  df = pd.DataFrame(gdf) # Transformo o GeoDataFrame para o DataFrame (Não preciso da geometria)

  df.drop('geometry', axis = 1, inplace = True) # Elimino a geometria

  with open ('aldeiasindigenastablevf.json', 'w') as w2: # Exportar para JSON as info
    w2.write(str(json.dumps(df.to_dict(orient='records')))) #json.dumps para forçar o arquivo a ser no formato json

  with open ('aldeiasindigenastable.txt', 'w') as w1: # Exportar o Json do DE-PARA em txt
    w1.write(str(json_A))
  ~~~

- ### Passo 3: Inclusão dos arquivos no programa
   - Salvar os arquivos .txt e .json na pasta `dados/tabelas/`
   - Certificar-se que ambos os arquivos tenham o mesmo nome
