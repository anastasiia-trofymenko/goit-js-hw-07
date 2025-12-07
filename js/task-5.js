function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btn = document.querySelector(".change-color");
const colorSpan = document.querySelector(".color");
const body = document.body;

const changeColor = () => {
  const newColor = getRandomHexColor();

  body.style.backgroundColor = newColor;
  colorSpan.textContent = newColor;
};

btn.addEventListener("click", changeColor);
