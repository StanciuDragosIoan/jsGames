const dot = document.getElementById("dot");
const scoreElement = document.getElementById("score");
const gameArea = document.getElementById("gameArea");

let score = 0;

// Function to move dot to a random position
function moveDot() {
  const maxX = gameArea.clientWidth - dot.clientWidth;
  const maxY = gameArea.clientHeight - dot.clientHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  dot.style.left = randomX + "px";
  dot.style.top = randomY + "px";
}

// When the dot is clicked
dot.addEventListener("click", () => {
  score++;
  scoreElement.textContent = score;
  moveDot();
});

// Move the dot every 1 second automatically
setInterval(moveDot, 2000);
