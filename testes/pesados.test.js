// Ate 10^9: uma passada de ~2,5 min. Roda uma vez, no job das tabelas do CI.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura } from '../src/polya.js'
import { janela } from '../src/medidas.js'
import { bfile } from '../src/juiz.js'

let v = null
const ate9 = () => (v ??= varredura(1e9))

test('a conjectura cai em 906.150.257, e a janela vai ate 906.488.079', { timeout: 900000 }, () => {
  assert.deepEqual(janela(ate9()), {
    de: 906150257, ate: 906488079, largura: 337823, positivos: 305426,
    fracao: 305426 / 337823, zerosDentro: 243, maxL: 829, ondeMaxL: 906316571
  })
})

test('ate 10^9: os 252 zeros de L sao os da A028488', { timeout: 900000 }, () => {
  const w = ate9()
  assert.equal(w.zeros, 252)
  assert.deepEqual(w.listaZeros, bfile('b028488-ate-1e9.txt').map(l => l[1]))
})

test('ate 10^9: L(10^9), o L/raiz mais negativo e Turan', { timeout: 900000 }, () => {
  const w = ate9()
  assert.equal(w.L, -25216)
  assert.equal(w.minRazao.toFixed(4), '-1.3583')
  assert.equal(w.ondeMinRazao, 12897104)
  assert.equal(w.minT.toExponential(4), '1.4268e-6')
  assert.equal(w.ondeMinT, 456877629)
})
