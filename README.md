# A conjectura de Pólya

L(n) é a soma de λ(k) para k de 1 a n, onde λ(k) vale +1 se k tem um número par de fatores primos (contados com repetição) e −1 se tem um número ímpar. Em 1919 Pólya conjecturou que L(n) ≤ 0 para todo n ≥ 2, ou seja, que até qualquer ponto nunca há mais números com quantidade par de fatores do que com quantidade ímpar. A conjectura é falsa, mas o primeiro contraexemplo passa de 900 milhões. Aqui ela é varrida inteira até 10^9 por um crivo segmentado de Ω(n), em Node puro, sem dependência nenhuma.

---

## Os quatro achados

**1. A conjectura vale para todo n de 2 a 906.150.256, e cai em 906.150.257.** A varredura chega lá sem saber onde procurar: é o primeiro n ≥ 2 com L(n) = +1, o valor que Tanaka publicou em 1980. Antes dele são 906 milhões de números sem nenhuma falha.

**2. A falha dura 337.823 números, e L chega a +829.** De 906.150.257 a 906.488.079, L(n) fica positivo em 305.426 números, 90,4% da janela. O pico é L = 829 em 906.316.571. Depois de 906.488.079 L não volta a ser positivo até 10^9.

**3. L(n) = 0 acontece 9 vezes até 586, e depois só na beira do contraexemplo.** Os zeros são 2, 4, 6, 10, 16, 26, 40, 96 e 586. O décimo é 906.150.256, logo antes da falha. Até 10^9 são 252 zeros, e 243 deles caem de 906.150.256 a 906.488.080, colados na janela. A lista inteira bate com a A028488.

**4. A soma de Turán, Σ λ(k)/k, fica positiva até 10^9, e chega a 1,4·10^−6.** Turán mostrou que ela ser sempre positiva implicaria a hipótese de Riemann. O menor valor até 10^9 é 1,4268·10^−6, em 456.877.629. Ela também é falsa, mas o primeiro n negativo passa de 7·10^10 (Borwein, Ferguson e Mossinghoff, 2008), longe do alcance desta varredura.

---

## As tabelas

Tudo sai de `node ferramentas/medidor.js tudo 9` e está preso em `testes/`.

### L(10^k)

| x | L(x) | L(x)/raiz(x) |
| --- | --- | --- |
| 1 | 1 | 1,0000 |
| 10 | 0 | 0,0000 |
| 100 | −2 | −0,2000 |
| 1.000 | −14 | −0,4427 |
| 10.000 | −94 | −0,9400 |
| 100.000 | −288 | −0,9107 |
| 1.000.000 | −530 | −0,5300 |
| 10.000.000 | −842 | −0,2663 |
| 100.000.000 | −3.884 | −0,3884 |
| 1.000.000.000 | −25.216 | −0,7974 |

O L(n)/raiz(n) mais negativo até 10^9 é −1,3583, em 12.897.104.

### A janela

| | |
| --- | --- |
| primeiro n com L(n) > 0 | 906.150.257 |
| último n com L(n) > 0 | 906.488.079 |
| largura | 337.823 |
| n com L(n) > 0 | 305.426 (90,4%) |
| maior L(n) | 829, em 906.316.571 |
| zeros de L dentro e na beira | 243 de 252 |

---

## Como funciona

**O crivo de Ω.** `src/omega.js` anda em segmentos de 2^20 números. Para cada primo p até a raiz do fim e cada potência p^j, todo múltiplo de p^j no segmento ganha um fator e multiplica por p um produto guardado. No fim, se o produto ficou menor que o número, o que falta é um primo só, maior que a raiz, e conta mais um. Não há nenhuma divisão.

**A varredura.** `src/polya.js` soma λ = (−1)^Ω um por um, e junto vão L(10^k), a janela positiva, os zeros, o L/raiz mais negativo e a soma de Turán, com compensação de Kahan. Até 10^9 leva uns 2,5 minutos.

---

## Os juízes

**A fatoração por tentativa.** `src/juiz.js` acha Ω(n) dividindo por 2, 3, 4, ... Até 300.000 o Ω do crivo bate número por número, e até 100.000 L(n) bate em todo n.

**A OEIS.** Em `oeis/`, copiadas sem mexer:
- A002819, L(n) até 10.000, que bate em todo n;
- A090410, L(10^n);
- A028488, os n com L(n) = 0, cortada em 10^9.

Até 10^7 elas rodam em todo teste. A janela e os 252 zeros até 10^9 rodam no job das tabelas do CI.

---

## O que as medidas me corrigiram

- **O crivo de Ω com divisão era lento demais.** A primeira versão dividia cada múltiplo de p por p até não dar mais, guardando o resto. Até 10^8 ela passou de dois minutos e foi parada sem terminar. A versão que multiplica um produto, sem divisão, faz 10^8 em 8 segundos e 10^9 em 2,5 minutos.
- **Escrevi um teste que varria até 3,4·10^9 para conferir um número.** Para ver Ω(3^20), mandei o crivo andar até 3.486.784.401. A suíte leve passou de dois minutos sem acabar. O teste agora confere seis números difíceis numa varredura só até 2^21, e a suíte leve leva um segundo.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                  # os leves; pesados.test.js leva uns 3 min
node ferramentas/medidor.js tudo 7        # um segundo
node ferramentas/medidor.js tudo 9        # ~2,5 min
node exemplos/uso.js
```

```js
import { varredura, listaL } from 'conjectura-de-polya'

listaL(10)[10]                  // 0
varredura(1e9).primeiroPositivo // 906150257
```

## Os arquivos

- `src/omega.js`: o crivo segmentado de Ω, sem divisão.
- `src/polya.js`: a varredura de L(n), os zeros, a janela e Turán.
- `src/juiz.js`: a fatoração por tentativa e a leitura da OEIS.
- `src/medidas.js`: a tabela por década e o resumo da janela.
- `ferramentas/medidor.js`: imprime as tabelas.
- `testes/`: 13 testes; 10^9 fica em `pesados.test.js`.

## Licença

MIT.
