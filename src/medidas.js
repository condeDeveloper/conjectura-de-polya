// As contas que viram tabela no README, tiradas de uma varredura.

// L(10^k) e a razao L / raiz(x) em cada potencia de 10.
export function decadas (v) {
  return v.decadas.map(([x, L]) => ({ x, L, razao: L / Math.sqrt(x) }))
}

// A janela em que a conjectura falha: de onde L fica positivo pela primeira vez ate a ultima vez,
// quantos n dentro dela tem L > 0 e quantos zeros de L caem nela.
export function janela (v) {
  const de = v.primeiroPositivo; const ate = v.ultimoPositivo
  if (!de) return null
  const zerosDentro = v.listaZeros.filter(z => z >= de - 1 && z <= ate + 1).length
  return { de, ate, largura: ate - de + 1, positivos: v.positivos, fracao: v.positivos / (ate - de + 1), zerosDentro, maxL: v.maxL, ondeMaxL: v.ondeMaxL }
}
