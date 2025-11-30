// Tic Tac Toe - simple two-player local game
const cells = Array.from(document.querySelectorAll('.cell'));
const statusEl = document.getElementById('status');
const turnEl = document.getElementById('turn');
const resultEl = document.getElementById('result');
const restartBtn = document.getElementById('restart');
const resetScoreBtn = document.getElementById('resetScore');
const xScoreEl = document.getElementById('xScore');
const oScoreEl = document.getElementById('oScore');
const drawScoreEl = document.getElementById('drawScore');

let board = Array(9).fill(null);
let current = 'X';
let running = true;
let scores = { X: 0, O: 0, D: 0 };

const wins = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diags
];

function updateScoresUI(){
  xScoreEl.textContent = scores.X;
  oScoreEl.textContent = scores.O;
  drawScoreEl.textContent = scores.D;
}

function startGame(){
  board.fill(null);
  cells.forEach(c => {
    c.textContent = '';
    c.classList.remove('x','o');
    c.disabled = false;
  });
  current = 'X';
  running = true;
  turnEl.textContent = current;
  resultEl.classList.add('hidden');
  statusEl.classList.remove('hidden');
}

function checkWin(){
  for(const combo of wins){
    const [a,b,c] = combo;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      return board[a]; // 'X' or 'O'
    }
  }
  if(board.every(Boolean)) return 'D'; // draw
  return null;
}

function handleClick(e){
  const idx = Number(e.currentTarget.dataset.index);
  if(!running || board[idx]) return;
  board[idx] = current;
  e.currentTarget.textContent = current;
  e.currentTarget.classList.add(current.toLowerCase());
  const result = checkWin();
  if(result){
    running = false;
    if(result === 'D'){
      resultEl.textContent = "It's a Draw!";
      scores.D += 1;
    } else {
      resultEl.textContent = result + " Wins!";
      scores[result] += 1;
      // highlight winning combo (optional visual)
      highlightWinningCells(result);
    }
    resultEl.classList.remove('hidden');
    statusEl.classList.add('hidden');
    updateScoresUI();
    return;
  }
  current = current === 'X' ? 'O' : 'X';
  turnEl.textContent = current;
}

function highlightWinningCells(winner){
  // find the winning combo to highlight
  for(const combo of wins){
    const [a,b,c] = combo;
    if(board[a] === winner && board[b] === winner && board[c] === winner){
      [a,b,c].forEach(i => {
        const cell = cells[i];
        cell.style.boxShadow = '0 6px 20px rgba(0,0,0,0.6), 0 0 24px rgba(255,255,255,0.03) inset';
        // small pulsing
        cell.animate([
          { transform: 'scale(1)' },
          { transform: 'scale(1.05)' },
          { transform: 'scale(1)' }
        ], { duration: 650, iterations: 2 });
      });
      break;
    }
  }
}

cells.forEach(c => c.addEventListener('click', handleClick));
restartBtn.addEventListener('click', startGame);
resetScoreBtn.addEventListener('click', () => {
  scores = { X:0, O:0, D:0 };
  updateScoresUI();
});

// initialize
updateScoresUI();
startGame();
