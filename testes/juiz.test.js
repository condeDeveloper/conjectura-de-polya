import { test } from 'node:test'
import assert from 'node:assert/strict'
import { listaL, varredura } from '../src/polya.js'
import { listaLTentativa, bfile, lambdaTentativa } from '../src/juiz.js'

test('lambda por tentativa', () => {
  assert.deepEqual([1, 2, 4, 6, 8, 12, 30].map(lambdaTentativa), [1, -1, 1, 1, -1, -1, -1])
})

test('crivo e tentativa: L(n) igual em todo n ate 100.000', () => {
  const a = listaL(100000); const b = listaLTentativa(100000)
  for (let n = 1; n <= 100000; n++) if (a[n] !== b[n]) assert.fail('n = ' + n)
})

test('L(n) igual a A002819 nos 10.000 primeiros', () => {
  const a = listaL(10000)
  for (const [n, L] of bfile('b002819.txt')) if (n >= 1) assert.equal(a[n], L, 'n = ' + n)
})

test('L(10^k) igual a A090410 ate 10^7, e os zeros iguais a A028488', () => {
  const v = varredura(1e7)
  const oeis = new Map(bfile('b090410.txt'))
  for (const [x, L] of v.decadas) assert.equal(L, oeis.get(Math.round(Math.log10(x))), String(x))
  const zeros = bfile('b028488-ate-1e9.txt').map(l => l[1]).filter(z => z <= 1e7)
  assert.deepEqual(v.listaZeros, zeros)
})
