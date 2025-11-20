const snake = document.getElementById("snake");

let x = 200;
let y = 200;

const step = 20;

let dx = 0;
let dy = 0;

function move() {
  x += dx;
  y += dy;

  const maxX = window.innerWidth - snake.offsetWidth;
  const maxY = window.innerHeight - snake.offsetHeight;

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;

  snake.style.left = x + "px";
  snake.style.top = y + "px";
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp") {
    dx = 0;
    dy = -step;
  }
  if (e.key === "ArrowDown") {
    dx = 0;
    dy = step;
  }
  if (e.key === "ArrowLeft") {
    dx = -step;
    dy = 0;
  }
  if (e.key === "ArrowRight") {
    dx = step;
    dy = 0;
  }
});

document.addEventListener("click", function (e) {
  x = e.clientX - snake.offsetWidth / 2;
  y = e.clientY - snake.offsetHeight / 2;
  move();
});

setInterval(move, 120);
