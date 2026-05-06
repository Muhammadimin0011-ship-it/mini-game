const wrapper = document.querySelector(".wrapper");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const gridSize = 20;

let snake;
let direction;
let score;
let gameOver;

// 🔄 RESET FUNCTION
function resetGame() {
  snake = [{ x: 0, y: 0 }];
  direction = { x: gridSize, y: 0 };
  score = 0;
  gameOver = false;

  scoreEl.textContent = score;
  moveTarget();
  drawSnake();
}

// 🔄 BUTTON EVENT
restartBtn.addEventListener("click", resetGame);

// boshlanish
resetGame();

// 🎮 boshqaruv
document.addEventListener("keydown", (e) => {
  if (e.key === "w" && direction.y === 0) direction = { x: 0, y: -gridSize };
  if (e.key === "s" && direction.y === 0) direction = { x: 0, y: gridSize };
  if (e.key === "a" && direction.x === 0) direction = { x: -gridSize, y: 0 };
  if (e.key === "d" && direction.x === 0) direction = { x: gridSize, y: 0 };
});

// ⏱️ GAME LOOP
setInterval(() => {
  if (gameOver) return;

  let head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };

  // 💥 devor
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= wrapper.clientWidth ||
    head.y >= wrapper.clientHeight
  ) {
    alert("💥 GAME OVER! Devorga tegding!");
    gameOver = true;
    return;
  }

  // 💀 o‘ziga tegish
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      alert("💀 GAME OVER! O'zingga tegding!");
      gameOver = true;
      return;
    }
  }

  snake.unshift(head);

  // 🍎 olma
  if (head.x === target.x && head.y === target.y) {
    score++;
    scoreEl.textContent = score;
    moveTarget();
  } else {
    snake.pop();
  }

  drawSnake();
}, 150);

// 🐍 chizish
function drawSnake() {
  wrapper.innerHTML = "";
  wrapper.appendChild(target);

  snake.forEach((part, index) => {
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.width = gridSize + "px";
    el.style.height = gridSize + "px";
    el.style.left = part.x + "px";
    el.style.top = part.y + "px";
    el.style.background = index === 0 ? "#00ffcc" : "#00aa88";
    el.style.borderRadius = "4px";

    wrapper.appendChild(el);
  });
}

// 🍎 random
function moveTarget() {
  const maxX = Math.floor(wrapper.clientWidth / gridSize);
  const maxY = Math.floor(wrapper.clientHeight / gridSize);

  target.x = Math.floor(Math.random() * maxX) * gridSize;
  target.y = Math.floor(Math.random() * maxY) * gridSize;

  target.style.left = target.x + "px";
  target.style.top = target.y + "px";
}