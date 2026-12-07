// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js tudo 9      uma varredura ate 10^9 (~2,5 min)
//   node ferramentas/medidor.js tudo 7      a mesma ate 10^7 (um segundo)
import { varredura } from '../src/polya.js'
import { decadas, janela } from '../src/medidas.js'

const [qual = 'tudo', arg = '7'] = process.argv.slice(2)
if (qual !== 'tudo') { console.log('tabela desconhecida:', qual); process.exit(1) }
const t = Date.now()
const br = n => n.toLocaleString('pt-BR')
const v = varredura(10 ** Number(arg))
console.log('## L(10^k)')
for (const d of decadas(v)) console.log(br(d.x), '|', br(d.L), '|', d.razao.toFixed(4))
console.log('## a janela em que L(n) > 0')
console.log(JSON.stringify(janela(v)))
console.log('## zeros de L (n >= 2):', v.zeros, '| os primeiros:', v.listaZeros.slice(0, 12).join(' '), '| o ultimo:', br(v.ultimoZero))
console.log('## L / raiz(n) mais negativo:', v.minRazao.toFixed(4), 'em', br(v.ondeMinRazao))
console.log('## Turan: menor T(n) =', v.minT.toExponential(4), 'em', br(v.ondeMinT), '| T(fim) =', v.T.toExponential(4))
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
