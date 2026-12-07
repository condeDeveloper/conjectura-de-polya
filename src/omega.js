// Omega(n), o numero de fatores primos de n contados com repeticao, por crivo segmentado.
//
// Para cada primo p ate a raiz do fim e cada potencia p^j, todo multiplo de p^j no segmento
// ganha um fator (`om`) e multiplica por p o produto dos fatores pequenos ja achados (`prod`).
// No fim, se o produto ficou menor que o numero, o que falta e um primo so, maior que a raiz,
// e conta mais um. Nenhuma divisao: a primeira versao dividia cada multiplo por p ate nao
// dar mais, e levava mais de dois minutos para chegar a 10^8.

export const SEG = 1 << 20

export function primosAte (lim) {
  const marca = new Uint8Array(lim + 1)
  const ps = []
  for (let i = 2; i <= lim; i++) {
    if (marca[i]) continue
    ps.push(i)
    for (let j = i * i; j <= lim; j += i) marca[j] = 1
  }
  return ps
}

// Chama `visita(lo, om, n)` para cada segmento: om[k] = Omega(lo + k) para k de 0 ate
// n + borda - 1, onde os `borda` ultimos ja sao do segmento seguinte (para olhar p + 2).
// Os segmentos cobrem 1..fim; om de 0 e de 1 sao 0.
export function varreOmega (fim, visita, borda = 0) {
  const topo = fim + borda
  const ps = primosAte(Math.floor(Math.sqrt(topo)) + 1)
  const larg = SEG + borda
  const prod = new Float64Array(larg)
  const om = new Uint8Array(larg)
  for (let lo = 0; lo <= fim; lo += SEG) {
    const n = Math.min(SEG, fim - lo + 1)
    const m = Math.min(larg, topo - lo + 1)
    om.fill(0); prod.fill(1)
    const hi = lo + m - 1
    for (const p of ps) {
      if (p * p > hi) break
      for (let q = p; q <= hi; q *= p) {
        for (let k = (q - (lo % q)) % q; k < m; k += q) { om[k]++; prod[k] *= p }
      }
    }
    for (let k = 0; k < m; k++) if (prod[k] < lo + k) om[k]++
    if (lo === 0) { om[0] = 0; om[1] = 0 }
    visita(lo, om, n)
  }
}
