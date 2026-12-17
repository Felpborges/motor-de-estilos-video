"""Som de "O relógio da praça" (versão Sculta): os mesmos sons sintetizados do piloto, na linha do tempo nova."""
import sys
from pathlib import Path
B = Path('/private/tmp/claude-501/s/984110479370/scratchpad/zw/blender')
sys.path.insert(0, str(B))
import som as SOM  # noqa: E402
import testes_montar as TM  # noqa: E402
import relojoeiro_montar as RM  # noqa: E402

DUR = 15.0
mx = SOM.Mixagem(DUR + 1)
mx.por(0.0, SOM.cidade(6.2, 4), -30)
mx.por(0.0, SOM.passaros(6.2, 5), -33)
mx.por(1.62, RM.tique(7), -19)
mx.por(2.98, RM.bufo(8), -22)
mx.por(4.75, RM.passos_rapidos(1.45, 9), -24)
mx.por(6.0, TM.chicote(11), -19)
mx.por(6.2, SOM.sala(8.8, 6), -32)
mx.por(6.33, SOM._passa_baixa(SOM.toc(3), 700), -18)          # a porta do armário
for k, t in enumerate([8.25, 8.7, 9.05, 9.3, 9.5]):
    mx.por(t, RM.piado(k % 3), -21)
mx.por(12.2, TM.acorde(dur=2.6), -19)
mx.salvar(sys.argv[1], DUR)
print('ok', sys.argv[1])
