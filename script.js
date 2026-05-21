const board = document.getElementById("board")
const status = document.getElementById("status")
const reset = document.getElementById("reset")

let jogador = "X"
let acabou = false

let jogo = ["", "", "", "", "", "", "", "", ""]

const vitorias = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]

for(let i = 0; i < 9; i++){

  const cell = document.createElement("div")

  cell.className = "cell"

  cell.onclick = function(){

    if(jogo[i] != "" || acabou) return

    jogo[i] = jogador
    cell.innerText = jogador

    for(let v of vitorias){
      let a = v[0]
      let b = v[1]
      let c = v[2]

      if(
        jogo[a] != "" &&
        jogo[a] == jogo[b] &&
        jogo[a] == jogo[c]
      ){
        status.innerText = jogador + " venceu!"
        acabou = true
        return
      }
    }

    if(jogador == "X"){
      jogador = "O"
    }else{
      jogador = "X"
    }

    status.innerText = "Vez do " + jogador
  }

  board.appendChild(cell)
}

reset.onclick = function(){
  location.reload()
}

