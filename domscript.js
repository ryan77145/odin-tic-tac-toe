function renderBoard() {
  const gameDiv = document.createElement("div");
  gameDiv.setAttribute("class", "gameBoard");
  document.body.appendChild(gameDiv);
  
  let squares = "";
  for (let i = 0; i < 9; i++) {
    squares += `<div class="squares"></div>`;
  }
  gameDiv.innerHTML = squares;

}

renderBoard();