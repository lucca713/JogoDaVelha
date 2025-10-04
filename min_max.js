function criarTabuleiro() {
  const Tabuleiro = [null, null, null, null, null, null, null, null, null];

  return Tabuleiro;
}

function Fazer_jogada(Tabuleiro, posicao_jogada, jogador) {
  NovoTabuleiro = [...Tabuleiro];
  NovoTabuleiro[posicao_jogada] = jogador;

  console.log(`${NovoTabuleiro[0]}|${NovoTabuleiro[1]}|${NovoTabuleiro[2]} \n
               -----------------------------------------------\n     
               ${NovoTabuleiro[3]}|${NovoTabuleiro[4]}|${NovoTabuleiro[5]}\n
               -----------------------------------------------\n
               ${NovoTabuleiro[6]}|${NovoTabuleiro[7]}|${NovoTabuleiro[8]}`);
  return NovoTabuleiro;
}

function VerificaVencedor(Tabuleiro, jogador) {
  const Combinacoe = {
    linha1: [0, 1, 2],
    linha2: [3, 4, 5],
    linha3: [6, 7, 8],

    coluna1: [0, 3, 6],
    coluna2: [1, 4, 7],
    coluna3: [2, 5, 8],

    diagonal1: [0, 4, 8],
    diagonal2: [2, 4, 6],
  };

  for (let chave in Combinacoe) {
    let [a, b, c] = Combinacoe[chave];
    if (
      Tabuleiro[a] == jogador &&
      Tabuleiro[b] == jogador &&
      Tabuleiro[c] == jogador
    ) {
      return `Jogador ${jogador} venceu na ${chave}`;
    }
  }
  return null;
}

function verificaEmpate(Tabuleiro, jogador) {
  return !Tabuleiro.includes(null);
}

function ObterJogadasDisponiveis(Tabuleiro) {
  const jgdDisponivel = [];
  let aux = 0;
  for (i of Tabuleiro) {
    if (Tabuleiro[i] == null) {
      jgdDisponivel[aux] = i;
      aux++;
    }
  }
  return jgdDisponivel;
}

//Aqui vai comecar o miniMax
function encontrarMelhorJogada(Tabuleiro) {
  const jogadorHumano = "x";
  const jogadorIa = "o";
  let melhorNota;

  if (VerificaVencedor(Tabuleiro, jogadorHumano)) {
    return -10;
  } else if (VerificaVencedor(Tabuleiro, jogadorIa)) {
    return +10;
  } else if (
    verificaEmpate(Tabuleiro, jogadorHumano) &&
    verificaEmpate(Tabuleiro, jogadorIa)
  ) {
    return 0;
  }
  let jogadasDisponiveis = ObterJogadasDisponiveis(Tabuleiro);

  let jogadorAtual = prompt("Qual jogador da vez? ");
  if (jogadorAtual === "x") {
    melhorNota = -Infinity;
  } else if (jogadorAtual === "o") {
    melhorNota = +Infinity;
  }

  for (jogada of jogadasDisponiveis) {
    Fazer_jogada(Tabuleiro, jogadasDisponiveis[jogada], jogadorAtual);
  }
}

/*
const t1 = criarTabuleiro();

console.log("escolha onde fazer a proxima jogada:");
let pocisao = parseInt(prompt("posicao quer fazer a jogada?"));
const jogador = "o";

let jogada = Fazer_jogada(t1, pocisao, jogador);

console.log(jogada);
*/
/*
}
 if (            0     1    2    3     4     5      6     7    8
      Tabuleiro["x", " x", "x", null, null, null, null, null, null] ||

      Tabuleiro[null, null, null, "x", "x", "x", null, null, null] ||

      Tabuleiro[null, null, null, null, null, null, "x", "x", "x"] ||

      Tabuleiro["x", null, null, "x", null, null, "x", null, null] ||

      Tabuleiro[null, "x", null, null, "x", null, null, "x", null] ||

      Tabuleiro[null, null, "x", null, null, "x", null, null, "x"] ||

      Tabuleiro["x", null, null, null, "x", null, null, null, "x"] ||
      Tabuleiro[null, null, "x", null, "x", null, "x", null, null]
    ) {
    }*/
