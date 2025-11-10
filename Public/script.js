const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const ball = document.getElementById("ball");
const score1 = document.getElementById("score1");
const score2 = document.getElementById("score2");

let p1 = { x: 100, y: 180 };
let p2 = { x: 660, y: 180 };
let ballPos = { x: 390, y: 190 };
let ballSpeed = { x: 0, y: 0 };
let scores = [0, 0];
const speed = 5;

document.addEventListener("keydown", (e) => {
  // Player 1 (WASD)
  if (e.key === "w") p1.y -= speed;
  if (e.key === "s") p1.y += speed;
  if (e.key === "a") p1.x -= speed;
  if (e.key === "d") p1.x += speed;

  // Player 2 (Arrows)
  if (e.key === "ArrowUp") p2.y -= speed;
  if (e.key === "ArrowDown") p2.y += speed;
  if (e.key === "ArrowLeft") p2.x -= speed;
  if (e.key === "ArrowRight") p2.x += speed;
});

function detectCollision(px, py) {
  const dx = ballPos.x - px;
  const dy = ballPos.y - py;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < 30) {
    ballSpeed.x = dx / 5;
    ballSpeed.y = dy / 5;
  }
}

function update() {
  detectCollision(p1.x, p1.y);
  detectCollision(p2.x, p2.y);

  ballPos.x += ballSpeed.x;
  ballPos.y += ballSpeed.y;

  // Duvarlara çarpma
  if (ballPos.x < 0 || ballPos.x > 780) ballSpeed.x *= -1;
  if (ballPos.y < 0 || ballPos.y > 380) ballSpeed.y *= -1;

  // Gol kontrolü
  if (ballPos.x <= 0 && ballPos.y >= 150 && ballPos.y <= 250) {
    scores[1]++;
    resetBall();
  }
  if (ballPos.x >= 780 && ballPos.y >= 150 && ballPos.y <= 250) {
    scores[0]++;
    resetBall();
  }

  updatePositions();
  requestAnimationFrame(update);
}

function resetBall() {
  ballPos = { x: 390, y: 190 };
  ballSpeed = { x: 0, y: 0 };
  score1.textContent = scores[0];
  score2.textContent = scores[1];
}

function updatePositions() {
  player1.style.left = p1.x + "px";
  player1.style.top = p1.y + "px";
  player2.style.left = p2.x + "px";
  player2.style.top = p2.y + "px";
  ball.style.left = ballPos.x + "px";
  ball.style.top = ballPos.y + "px";
}

update();
