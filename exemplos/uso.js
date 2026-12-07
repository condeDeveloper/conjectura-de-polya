// node exemplos/uso.js
import { varredura, listaL } from '../src/index.js'

console.log('L(1..20):', [...listaL(20)].slice(1).join(' '))
const v = varredura(1e7)
console.log('L(10^k):', v.decadas.map(d => d.join(':')).join(' '))
console.log('zeros:', v.listaZeros.join(' '))
