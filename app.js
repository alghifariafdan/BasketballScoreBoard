const p1ButtonPoinDua = document.querySelector("#p1-buttonPointDua");
const p1ButtonPoinTiga = document.querySelector("#p1-buttonPointTiga");
const p2ButtonPoinDua = document.querySelector("#p2-buttonPointDua");
const p2ButtonPoinTiga = document.querySelector("#p2-buttonPointTiga");
const p1Display = document.querySelector("#p1-display");
const p2Display = document.querySelector("#p2-display");
const resetButton = document.querySelector("#reset");
const winPointOption = document.querySelector("#winpoint");

let p1Score = 0;
let p2Score = 0;
let winPoint = 100;
let isGameOver = false;

function reset() {
  isGameOver = false;
  p1Score = 0;
  p2Score = 0;
  p1Display.textContent = 0;
  p2Display.textContent = 0;
}

p1ButtonPoinDua.addEventListener("click", () => {
  if (!isGameOver) {
    p1Score += 2;
    if (p1Score >= winPoint) {
      isGameOver = true;
    }
  }

  p1Display.textContent = p1Score;
});

p1ButtonPoinTiga.addEventListener("click", () => {
  if (!isGameOver) {
    p1Score += 3;
    if (p1Score >= winPoint) {
      isGameOver = true;
    }
  }

  p1Display.textContent = p1Score;
});

p2ButtonPoinDua.addEventListener("click", () => {
  if (!isGameOver) {
    p2Score += 2;
    if (p2Score >= winPoint) {
      isGameOver = true;
    }
  }

  p2Display.textContent = p2Score;
});

p2ButtonPoinTiga.addEventListener("click", () => {
  if (!isGameOver) {
    p2Score += 3;
    if (p2Score >= winPoint) {
      isGameOver = true;
    }
  }

  p2Display.textContent = p2Score;
});

resetButton.addEventListener("click", reset);

winPointOption.addEventListener("change", function () {
  winPoint = parseInt(this.value);
  reset();
});
