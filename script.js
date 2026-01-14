let intervalId = null;
let initialColor = "rgb(33, 33, 33)";

// color history store karega
let colors = [];
let currentIndex = -1;

function randomColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// ▶ Start / Resume
function startColors() {
  if (intervalId) return;

  intervalId = setInterval(() => {
    let color = randomColor();

    colors.push(color);
    currentIndex++;

    applyColor(color);
  }, 1000);
}

// ⏸ Pause
function pauseColors() {
  clearInterval(intervalId);
  intervalId = null;
}

// ⏮ Back (previous color)
function previousColor() {
  if (currentIndex > 0) {
    currentIndex--;
    applyColor(colors[currentIndex]);
  }
}

// ⏹ Stop (reset everything)
function stopColors() {
  clearInterval(intervalId);
  intervalId = null;

  colors = [];
  currentIndex = -1;

  applyColor(initialColor);
}

// 🎨 Color apply helper
function applyColor(color) {
  document.body.style.backgroundColor = color;
  document.getElementById("colorCode").innerText = color;
}
