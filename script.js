let board;
let currentPlayer;
let playerXName, playerOName;
let gameActive = false;
const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function startGame() {
  playerXName = document.getElementById('playerX').value || 'Player X';
  playerOName = document.getElementById('playerO').value || 'Player O';
  document.getElementById('startScreen').classList.add('hidden');
  document.getElementById('gameContainer').classList.remove('hidden');
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  updateTurnDisplay();
  drawBoard();
}

function drawBoard() {
  const boardDiv = document.getElementById('board');
  boardDiv.innerHTML = '';
  board.forEach((cell, index) => {
    const cellDiv = document.createElement('div');
    cellDiv.classList.add('cell');
    cellDiv.dataset.index = index;
    cellDiv.textContent = cell;
    cellDiv.addEventListener('click', handleCellClick);
    boardDiv.appendChild(cellDiv);
  });
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || board[index]) return;
  board[index] = currentPlayer;
  drawBoard();
  if (checkWin()) {
    gameActive = false;
    document.getElementById('result').textContent = `${currentPlayer === 'X' ? playerXName : playerOName} Wins!`;
    document.getElementById('result').classList.remove('hidden');
    document.getElementById('restartBtn').classList.remove('hidden');
  } else if (board.every(cell => cell)) {
    gameActive = false;
    document.getElementById('result').textContent = "It's a Draw!";
    document.getElementById('result').classList.remove('hidden');
    document.getElementById('restartBtn').classList.remove('hidden');
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateTurnDisplay();
  }
}

function updateTurnDisplay() {
  const name = currentPlayer === 'X' ? playerXName : playerOName;
  document.getElementById('turnDisplay').textContent = `${name}'s Turn (${currentPlayer})`;
}

function checkWin() {
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      highlightWin(combo);
      return true;
    }
  }
  return false;
}

function highlightWin(combo) {
  combo.forEach(index => {
    document.querySelector(`.cell[data-index='${index}']`).classList.add('winning');
  });
}

function resetGame() {
  document.getElementById('startScreen').classList.remove('hidden');
  document.getElementById('gameContainer').classList.add('hidden');
  document.getElementById('result').classList.add('hidden');
  document.getElementById('restartBtn').classList.add('hidden');
}
