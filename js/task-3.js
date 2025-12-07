const input = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

const changeName = () => {
  let trimmedValue = input.value.trim();
  if (trimmedValue === "") trimmedValue = "Anonymous";
  output.textContent = trimmedValue;
};

input.addEventListener("input", changeName);
