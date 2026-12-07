// A conjectura de Polya: L(n) = soma de lambda(k) para k de 1 a n, com lambda(k) = (-1)^Omega(k),
// seria <= 0 para todo n >= 2. Uma passada so pelo crivo de Omega junta tudo o que o README mede.
//
// Tambem vai junto a soma de Turan, T(n) = soma de lambda(k)/k, que seria sempre positiva.

import { varreOmega } from './omega.js'

export function varredura (fim) {
  let L = 0
  let T = 0; let cT = 0 // soma de Turan com compensacao de Kahan
  const r = {
    fim,
    decadas: [], // [10^k, L(10^k)]
    primeiroPositivo: 0, ultimoPositivo: 0, positivos: 0,
    maxL: -Infinity, ondeMaxL: 0, // o maior L(n) para n >= 2
    zeros: 0, ultimoZero: 0, listaZeros: [],
    minRazao: 0, ondeMinRazao: 0, // o L(n)/raiz(n) mais negativo
    minT: Infinity, ondeMinT: 0 // o menor T(n)
  }
  let proxDecada = 1
  varreOmega(fim, (lo, om, n) => {
    for (let k = 0; k < n; k++) {
      const v = lo + k
      if (v === 0) continue
      const lam = (om[k] & 1) ? -1 : 1
      L += lam
      const y = lam / v - cT; const t = T + y; cT = (t - T) - y; T = t
      if (v === proxDecada) { r.decadas.push([v, L]); proxDecada *= 10 }
      if (v < 2) continue
      if (L > 0) {
        r.positivos++
        if (!r.primeiroPositivo) r.primeiroPositivo = v
        r.ultimoPositivo = v
      }
      if (L > r.maxL) { r.maxL = L; r.ondeMaxL = v }
      if (L === 0) { r.zeros++; r.ultimoZero = v; r.listaZeros.push(v) }
      const raz = L / Math.sqrt(v)
      if (raz < r.minRazao) { r.minRazao = raz; r.ondeMinRazao = v }
      if (T < r.minT) { r.minT = T; r.ondeMinT = v }
    }
  })
  r.L = L
  r.T = T
  return r
}

// L(n) para n de 1 ate fim, num vetor (so para fim pequeno: e o que os testes comparam).
export function listaL (fim) {
  const out = new Int32Array(fim + 1)
  let L = 0
  varreOmega(fim, (lo, om, n) => {
    for (let k = 0; k < n; k++) {
      const v = lo + k
      if (v === 0) continue
      L += (om[k] & 1) ? -1 : 1
      out[v] = L
    }
  })
  return out
}
