# 🎮 Calculadora de Partidas Rankeadas

Projeto desenvolvido para o desafio prático de lógica de programação da **DIO**, com o objetivo de calcular o saldo de partidas rankeadas de um jogador e classificar seu nível de herói.

## 🧠 Conceitos utilizados

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisão
- Funções

## 🎯 Objetivo

A função `calcularRankeadas(vitorias, derrotas)` recebe a quantidade de vitórias e derrotas de um jogador, calcula o saldo (`vitórias - derrotas`) e define o nível correspondente conforme a tabela abaixo:

| Vitórias | Nível |
| --- | --- |
| Até 10 | Ferro |
| 11 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| 101 ou mais | Imortal |

> **Observação:** como o enunciado original deixa o valor `10` sem faixa definida, foi adotado `<= 10` para o nível **Ferro**, evitando lacunas na classificação. A faixa de nível considera o total de **vitórias**, enquanto o saldo exibido é `vitórias - derrotas`.

## 💬 Saída

```text
O Herói  ${jogador.nome} tem um saldo de ${resultado.saldoVitorias} vitórias e está no nível ${resultado.nivelHeroi}
```

## ▶️ Como executar

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado e execute no terminal:

```bash
node index.js
```
```text
by : JonatanTs
```

