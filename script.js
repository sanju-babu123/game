const boardElement = document.getElementById("board");
const statusText = document.getElementById("status-text");
const resetBtn = document.getElementById("reset-btn");
const scoreXElement = document.getElementById("score-x");
const scoreOElement = document.getElementById("score-o");
const scoreDrawElement = document.getElementById("score-draw");

const cells = Array.from(document.querySelectorAll(".cell"));

const Player = {
  X: "X",
  O: "O",
};

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let currentPlayer = Player.X;
let boardState = Array(9).fill(null);
let isGameOver = false;
let score = {
  X: 0,
  O: 0,
  draw: 0,
};

function updateStatusText(message) {
  statusText.textContent =
    message || `Player ${currentPlayer}'s turn`;
}

function updateScoreboard() {
  scoreXElement.textContent = score.X;
  scoreOElement.textContent = score.O;
  scoreDrawElement.textContent = score.draw;
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (isGameOver || boardState[index]) {
    return;
  }

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(
    currentPlayer === Player.X ? "x" : "o",
  );

  const winnerInfo = checkWinner();

  if (winnerInfo) {
    const { winner, combination } = winnerInfo;
    isGameOver = true;
    highlightWinningCells(combination);
    boardElement.classList.add("game-over");

    if (winner === Player.X || winner === Player.O) {
      score[winner] += 1;
      updateScoreboard();
      updateStatusText(`Player ${winner} wins!`);
    }
    return;
  }

  if (isDraw()) {
    isGameOver = true;
    score.draw += 1;
    updateScoreboard();
    updateStatusText("It's a draw.");
    boardElement.classList.add("game-over");
    return;
  }

  currentPlayer =
    currentPlayer === Player.X ? Player.O : Player.X;
  updateStatusText();
}

function checkWinner() {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const first = boardState[a];

    if (
      first &&
      first === boardState[b] &&
      first === boardState[c]
    ) {
      return { winner: first, combination };
    }
  }
  return null;
}

function isDraw() {
  return boardState.every((cell) => cell !== null);
}

function highlightWinningCells(combination) {
  combination.forEach((index) => {
    cells[index].classList.add("win");
  });
}

function resetBoard() {
  boardState = Array(9).fill(null);
  isGameOver = false;
  currentPlayer = Player.X;
  boardElement.classList.remove("game-over");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win", "disabled");
  });

  updateStatusText();
}

function initGame() {
  cells.forEach((cell) =>
    cell.addEventListener("click", handleCellClick),
  );
  resetBtn.addEventListener("click", resetBoard);

  updateScoreboard();
  updateStatusText();
}

document.addEventListener("DOMContentLoaded", initGame);
