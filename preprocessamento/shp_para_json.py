# -*- coding: utf-8 -*-

import json
import ogr
import os



os.chdir('dados_brutos')  # ajuste para a pasta com os arquivos de entrada

print(os.listdir())
driver = ogr.GetDriverByName('ESRI Shapefile')
shp_path = 'TI_Ferrovias.shp'
ds = driver.Open(shp_path, 0)
#print(ds)




fc = {
    'type': 'FeatureCollection',
    'features': []
    }

lyr = ds.GetLayer(0)


for feature in lyr:   
    print(feature.GetField('terrai_nom'))
    fc['features'].append(feature.ExportToJson(as_object=True))



with open('TI_Ferrovias.json', 'w') as f:
    f.write(json.dumps(fc, sort_keys=True, ensure_ascii=False))
