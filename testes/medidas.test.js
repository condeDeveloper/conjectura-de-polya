import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varredura } from '../src/polya.js'
import { decadas, janela } from '../src/medidas.js'

const v = varredura(1e7)

test('L(10^k) e L/raiz ate 10^7', () => {
  assert.deepEqual(decadas(v).map(d => [d.L, d.razao.toFixed(4)]), [
    [1, '1.0000'], [0, '0.0000'], [-2, '-0.2000'], [-14, '-0.4427'], [-94, '-0.9400'],
    [-288, '-0.9107'], [-530, '-0.5300'], [-842, '-0.2663']])
})

test('ate 10^7 nao ha janela, so os nove zeros, e Turan fica positiva', () => {
  assert.equal(janela(v), null)
  assert.equal(v.zeros, 9)
  assert.equal(v.minRazao.toFixed(4), '-1.3302')
  assert.equal(v.ondeMinRazao, 96862)
  assert.equal(v.minT.toExponential(4), '4.1053e-5')
  assert.equal(v.ondeMinT, 5306119)
})
