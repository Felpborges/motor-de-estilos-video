# métricas por trecho equivalente (mesmo script pericia_doc nos dois lados): ref 0–20 s × réplica v4
import pandas as pd, sys
R = pd.read_csv('medidas_referencia_0-20s.csv'); P = pd.read_csv('medidas_replica/metricas.csv')
SEG = [('barras', (2,10), (2,10)), ('arq medio', (14,66), (14,72)), ('arq aberto', (74,126), (80,126)),
       ('fotos', (141,185), (141,185)), ('google', (200,246), (200,224)), ('digitacao', (250,289), (226,262)),
       ('resultados', (292,320), (265,300)), ('plexo meio', (345,370), (324,349)), ('plexo fim', (380,405), (350,374))]
cols = ['luma','p5','p95','saturacao','calor','tinta','luma_centro','luma_borda','nitidez_centro','nitidez_borda','grao']
rows=[]
for n,(a,b),(c,d) in SEG:
    r = R[(R.frame>=a)&(R.frame<=b)][cols].median(); p = P[(P.frame>=c)&(P.frame<=d)][cols].median()
    rows.append(pd.DataFrame({'ref':r,'rep':p}).T.assign(trecho=n))
df = pd.concat(rows); pd.set_option('display.width',250); pd.set_option('display.max_columns',30)
print(df.round(3).to_string())
