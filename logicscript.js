const gameBoard = (() => {
  function createGameboard() {
    let Gameboard = [null, null, null, null, null, null, null, null, null];
    function addInput(choice, index) {
      if (Gameboard[index] === null) {
        Gameboard[index] = choice;
        return "Good choice!";
      } else return "Please select another spot, this one's taken";
    }

    function findWinner() {
      const winningCombination = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
      ];
      for (winSet of winningCombination) {
        if (
          Gameboard[winSet[0]] === Gameboard[winSet[1]] &&
          Gameboard[winSet[1]] === Gameboard[winSet[2]] &&
          Gameboard[winSet[0]] !== null
        ) {
          return Gameboard[winSet[0]];
        }
      }
          return 'No Winner';
    }
    return { Gameboard, addInput, findWinner };
  }
  return createGameboard();
})();

const gameFlow = (() => {
  function createGameFlow() {
    let gameflow = {};
    let isPlayer1Turn = true;
    let currentChoice = '';
    let index = 0;
    let playersArr = createPlayers().players;

    while (gameBoard.findWinner() === 'No Winner') {
      if (isPlayer1Turn === true) {
        currentChoice = 'x';
      } else  if (isPlayer1Turn === false) {
        currentChoice = 'o';
      }
      gameBoard.addInput(currentChoice, index);
      isPlayer1Turn = !isPlayer1Turn;
      index++;
    }

    let winner = gameBoard.findWinner();

    for (player of playersArr) {
      if (player.assignedMark === winner) {
        return player.name + ' wins!';
      }
    }

    return { gameflow };
  }
  return createGameFlow();
})();

function createPlayers() {
  let player1 = {name: 'Player 1', assignedMark: 'x'};
  let player2 = {name: 'Player 2', assignedMark: 'o'};
  let players = [player1, player2];
  return { players };
}
