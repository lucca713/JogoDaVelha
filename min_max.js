function criarTabuleiro() {
  const Tabuleiro = [null, null, null, null, null, null, null, null, null];

  return Tabuleiro;
}

function Fazer_jogada(Tabuleiro, posicao_jogada, jogador) {
  NovoTabuleiro = [...Tabuleiro];
  NovoTabuleiro[posicao_jogada] = jogador;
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

  for (chave in Combinacoe) {
    let [a, b, c] = Combinacoe[chave];
    if (
      Tabuleiro[a] == jogador &&
      Tabuleiro[b] == jogador &&
      Tabuleiro[c] == jogador
    ) {
      return `Jogador ${jogador} venceu na ${chave}`;
    } else {
      return null;
    }
  }
}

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
