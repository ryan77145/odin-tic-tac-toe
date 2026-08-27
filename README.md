# Tic-Tac-Toe

A vanilla JavaScript implementation of Tic-Tac-Toe, built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. No frameworks or libraries — pure HTML, CSS, and JS.

## Features

- **Two game modes:** Player vs Player, and Player vs CPU
- **CPU opponent:** Selects random available squares
- **Win detection:** Checks all 8 winning combinations (rows, columns, diagonals)
- **Tie detection:** Recognizes a full board with no winner
- **Player names:** Custom names captured and used in the results message
- **Restart:** Reload and play again without refreshing manually
- **Sound effects:** Click feedback audio
- **Fully JS-generated DOM:** No hardcoded HTML elements — all UI built dynamically

## File Structure

- **`logicscript.js`** — Console-only version of the core game logic (gameboard, players, game flow), built first to prove out the logic before touching the DOM
- **`domscript.js`** — Full DOM-integrated version, including UI generation, event handling, and game logic

## Architecture

Built using the **factory function / module (IIFE) pattern** to avoid global scope pollution:

- A single IIFE (`gameFlow`) wraps all game logic, DOM element creation, and state
- Only one instance is ever needed (single game board, single game flow), so the module pattern was used instead of a reusable factory
- Functions are grouped by responsibility: board rendering, input handling, win/tie checking, and results display

## Concepts Practiced

- Factory functions and the module pattern (IIFEs)
- Closures for private state
- DOM manipulation without innerHTML-heavy templating
- Event delegation and listener management
- Game state management (turns, win conditions, game-over states)

## How to Play

1. Choose **2 Player** or **Vs CPU**
2. Enter player name(s)
3. Click **Start!**
4. Take turns clicking squares to place your mark
5. First to 3 in a row wins — or it's a tie if the board fills up
6. Click **Play Again!** to restart

## Built With

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)