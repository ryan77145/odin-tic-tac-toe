const gameBoard = (() => {
  const pvp = document.createElement("button");
  const pvcpu = document.createElement("button");
  const playerChoice = document.createElement("div");
  const modalContainer = document.createElement("div");
  const gameDiv = document.createElement("div");
  const playerChoicePara = document.createElement("p");
  const playerOneName = document.createElement("input");
  let playerOne;
  let playerTwo;
  let playervCPU;
  let playerLocation;
  let isPlayer1Turn = true;
  const playerTwoName = document.createElement("input");
  const playerName = document.createElement("input");
  const submitButton = document.createElement("button");
  const cpuSubmitButton = document.createElement("button");
  const clickSound = new Audio("./assets/glitchSound.mp3");
  const winningContainer = document.createElement("div");
  const winningPara = document.createElement("p");

  winningContainer.setAttribute("class", "winningMessage");
  winningPara.setAttribute("class", "winningPara");
  modalContainer.setAttribute("class", "container");
  playerChoicePara.setAttribute("class", "playchoicePara");
  pvp.setAttribute("class", "pvp");
  pvcpu.setAttribute("class", "pvcpu");
  playerChoice.setAttribute("class", "playerChoice");
  gameDiv.setAttribute("class", "gameBoard");
  submitButton.setAttribute("class", "submitNames");
  cpuSubmitButton.setAttribute("class", "cpuSubmit");

  playerOneName.setAttribute("class", "p1Name");
  playerOneName.type = "text";
  playerOneName.placeholder = "Player One Name: ";

  playerTwoName.setAttribute("class", "p2Name");
  playerTwoName.type = "text";
  playerTwoName.placeholder = "Player Two Name: ";

  playerName.setAttribute("class", "pName");
  playerName.type = "text";
  playerName.placeholder = "Enter your name: ";

  playerChoice.textContent =
    "Let's Play Tic-Tac-Toe! Choose your play style below!";
  winningPara.textContent = "We have a winner!";
  modalContainer.appendChild(pvp);
  modalContainer.appendChild(pvcpu);
  playerChoice.appendChild(modalContainer);
  document.body.appendChild(playerChoice);
  document.body.appendChild(gameDiv);
  modalContainer.appendChild(playerOneName);
  modalContainer.appendChild(playerTwoName);
  modalContainer.appendChild(submitButton);
  modalContainer.appendChild(playerName);
  modalContainer.appendChild(cpuSubmitButton);
  document.body.appendChild(winningContainer);
  winningContainer.appendChild(winningPara);

  pvp.textContent = "2 Player";
  pvcpu.textContent = "Vs CPU";
  submitButton.textContent = "Start!";
  cpuSubmitButton.textContent = "Start!";

  function playAudio() {
    document.addEventListener("click", () => {
      clickSound.currentTime = 0;

      clickSound.play().catch((error) => {
        console.log("Playback blocked or failed", error);
      });
    });
  }

  function renderBoard() {
    let squares = "";
    for (let i = 0; i < 9; i++) {
      squares += `<div class="squares"></div>`;
    }
    gameDiv.innerHTML = squares;
  }

  function setPlayerName() {
    pvp.addEventListener("click", () => {
      playerOneName.classList.toggle("active");
      playerTwoName.classList.toggle("active");
      submitButton.classList.toggle("active");
    });

    pvcpu.addEventListener("click", () => {
      playerName.classList.toggle("active");
      cpuSubmitButton.classList.toggle("active");
    });
  }

  function beginGame() {
    submitButton.addEventListener("click", () => {
      playerChoice.classList.toggle("active");
      playerOne = document.querySelector(".p1Name").value;
      playerTwo = document.querySelector(".p2Name").value;
    });
    cpuSubmitButton.addEventListener("click", () => {
      playerChoice.classList.toggle("active");
      playervCPU = document.querySelector(".pName").value;
    });
  }

  function getUserInput() {
    const squares = document.querySelectorAll(".squares");
    for (let i = 0; i < squares.length; i++) {
      squares[i].addEventListener("click", () => {
        playerLocation = squares[i];
        if (isPlayer1Turn === true) {
          playerLocation.textContent = "x";
        }
        if (isPlayer1Turn === false) {
          playerLocation.textContent = "o";
        }
      });
    }
  }

  function findWinner() {}

  function winningMessage() {
    let winner = findWinner();
    
    if (playerOne === winner) {
      return `${playerOne} Wins!`;
    } else if (playerTwo === winner) {
      return `${playerTwo} Wins!`;
    }
  }

  playAudio();
  renderBoard();
  getUserInput();
  setPlayerName();
  beginGame();
  winningMessage();

  return {
    renderBoard,
    getUserInput,
    setPlayerName,
    beginGame,
    findWinner,
    winningMessage,
  };
})();

/*const gameFlow = (() => {
  function createGameFlow() {
    let gameflow = {};
    let isPlayer1Turn = true;
    let index = 0;
    let playersArr = createPlayers().players;

    while (gameBoard.findWinner() === "No Winner") {
      if (isPlayer1Turn === true) {
        playerLocation.textContent = "x";
      } else if (isPlayer1Turn === false) {
        playerLocation.textContent = "o";
      }
      gameBoard.getUserInput();
      isPlayer1Turn = !isPlayer1Turn;
      index++;
    }

    let winner = gameBoard.findWinner();

    for (player of playersArr) {
      if (player.assignedMark === winner) {
        return player.name + " wins!";
      }
    }

    return { gameflow };
  }

  createGameFlow();

  return createGameFlow();
})();
*/
