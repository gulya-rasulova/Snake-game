const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const cell = 15;
const grid = canvas.width / cell;

let path, orb, dir, score, length, loopId;

function start() {
  path = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = "R";
  score = 0;
  length = 6; // başlanğıc iz uzunluğu
  scoreEl.textContent = score;
  restartBtn.style.display = "none";
  spawnOrb();

  clearInterval(loopId);
  loopId = setInterval(tick, 130);
}

function spawnOrb() {
  orb = {
    x: Math.floor(Math.random() * grid),
    y: Math.floor(Math.random() * grid)
  };
}

function turn(next) {
  if (next === "U" && dir !== "D") dir = "U";
  if (next === "D" && dir !== "U") dir = "D";
  if (next === "L" && dir !== "R") dir = "L";
  if (next === "R" && dir !== "L") dir = "R";
}

document.getElementById("up").onclick = () => turn("U");
document.getElementById("down").onclick = () => turn("D");
document.getElementById("left").onclick = () => turn("L");
document.getElementById("right").onclick = () => turn("R");

document.onkeydown = (e) => {
  if (e.key === "ArrowUp") turn("U");
  if (e.key === "ArrowDown") turn("D");
  if (e.key === "ArrowLeft") turn("L");
  if (e.key === "ArrowRight") turn("R");
};

function hitsBody(x, y) {
  // yalnız görünən seqmentlərlə toqquşmanı yoxla
  const limit = Math.min(path.length, length);
  for (let i = 1; i < limit; i += 2) {
    if (path[i].x === x && path[i].y === y) return true;
  }
  return false;
}

function tick() {
  const head = { ...path[0] };
  if (dir === "U") head.y--;
  if (dir === "D") head.y++;
  if (dir === "L") head.x--;
  if (dir === "R") head.x++;

  const outOfBounds = head.x < 0 || head.y < 0 || head.x >= grid || head.y >= grid;
  if (outOfBounds || hitsBody(head.x, head.y)) {
    clearInterval(loopId);
    restartBtn.style.display = "inline-block";
    ctx.fillStyle = "rgba(11, 13, 23, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Bitdi", canvas.width / 2, canvas.height / 2);
    return;
  }

  path.unshift(head);

  if (head.x === orb.x && head.y === orb.y) {
    score++;
    length += 3;
    scoreEl.textContent = score;
    spawnOrb();
  }

  // yaddaşı şişirməmək üçün artıq quyruğu kəs
  if (path.length > length + 4) {
    path.pop();
  }

  render();
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // enerji nüvəsi (orb)
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.arc(orb.x * cell + cell / 2, orb.y * cell + cell / 2, cell / 2.4, 0, Math.PI * 2);
  ctx.fill();

  // iz xətti (incə məftil)
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  const visible = path.slice(0, length);
  visible.forEach((pt, idx) => {
    const cx = pt.x * cell + cell / 2;
    const cy = pt.y * cell + cell / 2;
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.stroke();

  // seqmentli gövdə (hər 2-ci nöqtə)
  for (let i = 0; i < visible.length; i += 2) {
    const pt = visible[i];
    ctx.fillStyle = i === 0 ? "#e0f2fe" : "#38bdf8";
    ctx.fillRect(pt.x * cell + 2, pt.y * cell + 2, cell - 4, cell - 4);
  }
}

restartBtn.onclick = start;
start();
