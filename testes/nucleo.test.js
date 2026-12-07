import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varreOmega } from '../src/omega.js'
import { listaL, varredura } from '../src/polya.js'
import { omegaTentativa } from '../src/juiz.js'

test('o crivo de Omega concorda com a fatoracao em todo n ate 300.000', () => {
  varreOmega(300000, (lo, om, n) => {
    for (let k = 0; k < n; k++) {
      const v = lo + k
      if (v < 2) continue
      assert.equal(om[k], omegaTentativa(v), String(v))
    }
  })
})

test('Omega em numeros com fator grande e potencias altas, numa varredura so ate 2^21', () => {
  const casos = new Map([[1048576, 20], [999983, 1], [1999966, 2], [2097152, 21], [1594323, 13], [1999993, 1]])
  const achados = new Map()
  varreOmega(2097152, (lo, om, len) => {
    for (const x of casos.keys()) if (x >= lo && x < lo + len) achados.set(x, om[x - lo])
  })
  for (const [x, w] of casos) assert.equal(achados.get(x), w, String(x))
})

test('L(n) ate 20', () => {
  assert.deepEqual([...listaL(20)].slice(1), [1, 0, -1, 0, -1, 0, -1, -2, -1, 0, -1, -2, -3, -2, -1, 0, -1, -2, -3, -4])
})

test('a varredura ate 1000 so acha zeros de L e nenhum positivo', () => {
  const v = varredura(1000)
  assert.deepEqual(v.listaZeros, [2, 4, 6, 10, 16, 26, 40, 96, 586])
  assert.equal(v.primeiroPositivo, 0)
  assert.equal(v.L, -14)
})
