// Os juizes: nenhum deles usa o crivo.
//
// 1. Fatoracao por tentativa: lambda(n) sai de dividir n por 2, 3, 5, ... contando os fatores.
// 2. As tabelas publicadas na OEIS, copiadas para oeis/ sem mexer:
//    A002819 (L(n) para n ate 10.000), A090410 (L(10^n)) e A028488 (os n com L(n) = 0,
//    cortada em 10^9).

import { readFileSync } from 'node:fs'

export function omegaTentativa (n) {
  let c = 0
  for (let d = 2; d * d <= n; d++) while (n % d === 0) { n /= d; c++ }
  return n > 1 ? c + 1 : c
}

export function lambdaTentativa (n) {
  return omegaTentativa(n) % 2 ? -1 : 1
}

// L(n) para n de 1 ate fim, somando lambda um por um.
export function listaLTentativa (fim) {
  const out = new Int32Array(fim + 1)
  let L = 0
  for (let n = 1; n <= fim; n++) { L += lambdaTentativa(n); out[n] = L }
  return out
}

export function bfile (nome) {
  const url = new URL('../oeis/' + nome, import.meta.url)
  return readFileSync(url, 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .map(l => l.trim().split(/\s+/).map(Number))
}
