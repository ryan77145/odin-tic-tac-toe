const gameBoard = [];

class Board {
  constructor(squares, x, o) {
    this.squares = squares;
    this.x = x;
    this.o = o;
  }
}

class Players {
  constructor(name, choice) {
    this.name = name;
    this.choice = choice;
  }
}

class GameFlow {
  constructor(turns, scores) {
    this.turns = turns;
    this.scores = scores;
  }
}

const gameBoardObject = new Board();
const playersObject = new Players();
const gameFlowObject = new GameFlow();

function createBoard() {
  const gameDiv = document.createElement("div");
  gameDiv.setAttribute("class", "gameBoard");
  document.body.appendChild(gameDiv);
  
  let squares = "";
  for (let i = 0; i < 9; i++) {
    squares += `<div class="squares"></div>`;
  }
  gameDiv.innerHTML = squares;

}

createBoard();
