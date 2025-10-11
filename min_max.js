function criarTabuleiro() {
  const Tabuleiro = [null, null, null, null, null, null, null, null, null];
  const jogador_ia = 'o'
  const jogador_humano = 'x'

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

function verificaEmpate(Tabuleiro) {
  return !Tabuleiro.includes(null);
}

function ObterJogadasDisponiveis(Tabuleiro) {
  const jgdDisponivel = [];
  let aux = 0;
  for (let i = 0; i<Tabuleiro.length; i++) {
    if (Tabuleiro[i] == null) {
      jgdDisponivel[aux] = i;
      aux++;
    }
  }
  return jgdDisponivel;
}
//x é ia e o é humano
//Aqui vai comecar o miniMax
function encontrarMelhorJogada(Tabuleiro) {
  let melhorNota = - Infinity
  let melhorJogada
  for(let jogada of ObterJogadasDisponiveis(Tabuleiro)){
    const novoTabuleiro = Fazer_jogada(Tabuleiro, jogada, jogador_ia)
    
    let nota = MinMax(novoTabuleiro, false)

    if(nota> melhorNota){
      melhorNota = nota
      melhorJogada = jogada
    }
  }
  return melhorJogada
}

function MinMax(Tabuleiro, ehmaximizacao){
   if (VerificaVencedor(Tabuleiro, jogadorHumano)) {
    return -10;
  } else if (VerificaVencedor(Tabuleiro, jogador_ia)) {
    return +10;
  } else if (
    verificaEmpate(Tabuleiro, jogadorHumano) &&
    verificaEmpate(Tabuleiro, jogadorIa)
  ) {
    return 0;
  }

  if(ehmaximizacao){
    let melhorNota = -Infinity;
    for(let jogada of ObterJogadasDisponiveis(Tabuleiro)){
      const NovoTabuleiro = Fazer_jogada(Tabuleiro, jogada, jogador_ia)
      let nota = MinMax(NovoTabuleiro, false)
      melhorNota = Math.max(melhorNota, nota)
    }
    return melhorNota
  }else{
    let melhorNota = +Infinity
    for(let jogada of ObterJogadasDisponiveis(Tabuleiro)){
      const NovoTabuleiro = Fazer_jogada(Tabuleiro, jogada, jogador_humano)
      let nota = MinMax(NovoTabuleiro, true)
      melhorNota = Math.min(melhorNota, nota)
    }
    return melhorNota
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
