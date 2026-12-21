// Função que calcula o saldo de rankeadas e define o nível do herói
function calcularRankeadas(vitorias, derrotas) {
//Operador aritmético para calcular o saldo de rankeadas
 const saldoVitorias = vitorias - derrotas;

 let nivelHeroi;
 if (vitorias <= 10) {
   nivelHeroi = "Ferro";
} else if (vitorias <= 20){
    nivelHeroi = "Bronze";
} else if (vitorias <= 50) {
    nivelHeroi = "Prata";
} else if (vitorias <= 80) {
    nivelHeroi = "Ouro";
} else if (vitorias <= 90) {
    nivelHeroi = "Diamante";
} else if (vitorias <= 100) {
    nivelHeroi = "Lendário";
} else {
    nivelHeroi = "Imortal";
}

  //retorna os dois saldo agrupado em um objeto
  return { saldoVitorias, nivelHeroi };
}

//listar de jogadores para testar várias faixas usando laço de repetição
const jogadores = [
  { nome: "Herói", vitorias: 8, derrotas: 3 },
  { nome: "Herói 2", vitorias: 85, derrotas: 10 },
  { nome: "Herói 3", vitorias: 110, derrotas: 5 }
];

// laço de repetição percorrendo cada jogador
for (let i =0; i < jogadores.length; i++) {
    const jogador = jogadores[i];

    // Chama a função e armazena o retorno em uma variável
    const resultado = calcularRankeadas(jogador.vitorias, jogador.derrotas);

    // Exibe a mensagem exatamente no formato pedido
    console.log(`O Herói  ${jogador.nome} tem um saldo de ${resultado.saldoVitorias} vitórias e está no nível ${resultado.nivelHeroi}.`

);



}