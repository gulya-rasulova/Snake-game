const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const box = 15; // Hər xananın ölçüsü
const gridSize = canvas.width / box; // 20x20 şəbəkə

let snake, apple, direction, score, gameLoop;

function initGame() {
  snake = [{ x: 10, y: 10 }];
  direction = "RIGHT";
  score = 0;
  scoreEl.textContent = score;
  restartBtn.style.display = "none";
  placeApple();

  if (gameLoop) clearInterval(gameLoop);
  gameLoop = setInterval(update, 140); // Oyunun sürəti (ms)
}

function placeApple() {
  apple = {
    x: Math.floor(Math.random() * gridSize),
    y: Math.floor(Math.random() * gridSize)
  };
}

function setDirection(newDir) {
  if (newDir === "UP" && direction !== "DOWN") direction = "UP";
  if (newDir === "DOWN" && direction !== "UP") direction = "DOWN";
  if (newDir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
  if (newDir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
}

// Telefon düymələri
document.getElementById("up").addEventListener("click", () => setDirection("UP"));
document.getElementById("down").addEventListener("click", () => setDirection("DOWN"));
document.getElementById("left").addEventListener("click", () => setDirection("LEFT"));
document.getElementById("right").addEventListener("click", () => setDirection("RIGHT"));

// Həm də klaviatura üçün (lazım olsa)
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") setDirection("UP");
  if (e.key === "ArrowDown") setDirection("DOWN");
  if (e.key === "ArrowLeft") setDirection("LEFT");
  if (e.key === "ArrowRight") setDirection("RIGHT");
});

function update() {
  const head = { ...snake[0] };

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  // Divara dəyibsə və ya özünə dəyibsə
  const hitWall = head.x < 0 || head.y < 0 || head.x >= gridSize || head.y >= gridSize;
  const hitSelf = snake.some(part => part.x === head.x && part.y === head.y);

  if (hitWall || hitSelf) {
    clearInterval(gameLoop);
    restartBtn.style.display = "inline-block";
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Oyun Bitdi!", canvas.width / 2, canvas.height / 2);
    return;
  }

  snake.unshift(head);

  // Alma yedisə
  if (head.x === apple.x && head.y === apple.y) {
    score++;
    scoreEl.textContent = score;
    placeApple();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Almanı çək
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(apple.x * box + box / 2, apple.y * box + box / 2, box / 2 - 1, 0, Math.PI * 2);
  ctx.fill();

  // İlanı çək
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#22c55e" : "#4ade80";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, box - 2, box - 2);
  });
}

restartBtn.addEventListener("click", initGame);
initGame();

