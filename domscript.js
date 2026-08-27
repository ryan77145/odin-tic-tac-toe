const gameFlow = (() => {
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
  let result;
  let winner = "";
  let gameOver = false;
  let vsCPU = false;
  const playerTwoName = document.createElement("input");
  const playerName = document.createElement("input");
  const submitButton = document.createElement("button");
  const cpuSubmitButton = document.createElement("button");
  const clickSound = new Audio("./assets/glitchSound.mp3");
  const resultsContainer = document.createElement("div");
  const winningPara = document.createElement("p");
  const winningPlayerMessage = document.createElement("p");
  const restartBtn = document.createElement("button");

  resultsContainer.setAttribute("class", "resultsMessage");
  winningPara.setAttribute("class", "winningPara");
  winningPlayerMessage.setAttribute("class", "winPlayMess");
  modalContainer.setAttribute("class", "container");
  playerChoicePara.setAttribute("class", "playchoicePara");
  pvp.setAttribute("class", "pvp");
  pvcpu.setAttribute("class", "pvcpu");
  playerChoice.setAttribute("class", "playerChoice");
  gameDiv.setAttribute("class", "gameBoard");
  submitButton.setAttribute("class", "submitNames");
  cpuSubmitButton.setAttribute("class", "cpuSubmit");
  restartBtn.setAttribute("class", "restart");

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
  winningPara.textContent = "Results!";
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
  document.body.appendChild(resultsContainer);
  resultsContainer.appendChild(winningPara);
  resultsContainer.appendChild(winningPlayerMessage);
  resultsContainer.appendChild(restartBtn);

  pvp.textContent = "2 Player";
  pvcpu.textContent = "Vs CPU";
  submitButton.textContent = "Start!";
  cpuSubmitButton.textContent = "Start!";
  restartBtn.textContent = "Play Again!";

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
      if (playerOneName.value !== "" && playerTwoName.value !== "") {
        playerChoice.classList.toggle("active");
        playerOne = document.querySelector(".p1Name").value;
        playerTwo = document.querySelector(".p2Name").value;
      }
    });
    cpuSubmitButton.addEventListener("click", () => {
      if (playerName.value !== "") {
        vsCPU = true;
        playerChoice.classList.toggle("active");
        playervCPU = document.querySelector(".pName").value;
      }
    });
  }

  function getUserInput() {
    const squares = document.querySelectorAll(".squares");
    for (let i = 0; i < squares.length; i++) {
      squares[i].addEventListener("click", () => {
        playerLocation = squares[i];
        if (playerLocation.textContent === "") {
          if (isPlayer1Turn === true) {
            playerLocation.textContent = "x";
          }
          if (isPlayer1Turn === false) {
            playerLocation.textContent = "o";
          }
          isPlayer1Turn = !isPlayer1Turn;
          getCPUInput();
          gameEnd();
        }
      });
    }
  }

  function getCPUInput() {
    const squares = document.querySelectorAll(".squares");
    if (vsCPU === true) {
    let randomInput = Math.floor(Math.random() * (8 - 0 + 1)) + 0;
    while (squares[randomInput].textContent !== "") {
      randomInput = Math.floor(Math.random() * (8 - 0 + 1)) + 0;
    }
    let cpuLocation = squares[randomInput];

    if (isPlayer1Turn === false) {
      cpuLocation.textContent = "o";
      isPlayer1Turn = !isPlayer1Turn;
    }
  }
}

  function findWinner() {
    const squares = document.querySelectorAll(".squares");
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
        squares[winSet[0]].textContent === squares[winSet[1]].textContent &&
        squares[winSet[1]].textContent === squares[winSet[2]].textContent &&
        squares[winSet[0]].textContent !== ""
      ) {
        winner = squares[winSet[0]].textContent;
      }
    }
    return winner;
  }

  function findTie() {
    let tie = true;
    const squares = document.querySelectorAll(".squares");
    for (let i = 0; i < squares.length; i++) {
      if (squares[i].textContent === "") {
        tie = false;
      }
    }
    return tie;
  }

  function gameEnd() {
    if (findWinner() || findTie()) {
      gameOver = true;
      resultsContainer.classList.toggle("active");
    }
    resultsMessage();
  }

  function restartGame() {
    restartBtn.addEventListener("click", () => {
      window.location.reload();
    });
  }

  function resultsMessage() {
    if (winner || findTie()) {
      if ("x" === winner) {
        result = `${playerOne} Wins!`;
      } else if ("o" === winner && vsCPU === false) {
        result = `${playerTwo} Wins!`;
      } else if (findTie()) {
        result = `Looks like it's a tie. Restart?`;
      }
       if ("o" === winner && vsCPU === true) {
        result = `Computer Wins!`;
      } else if ("x" === winner && vsCPU === true) {
        result = `${playervCPU} Wins!`;
      }
      winningPlayerMessage.textContent = result;
    }
  }

  playAudio();
  renderBoard();
  getUserInput();
  getCPUInput();
  setPlayerName();
  beginGame();
  restartGame();

  return {
    renderBoard,
    getUserInput,
    setPlayerName,
    beginGame,
    findWinner,
    resultsMessage,
  };
})();