const resultBox = document.getElementById("result");
const strengthText = document.getElementById("strength");
const lengthInput = document.getElementById("length");
const upperBox = document.querySelector("#upper");
const numberBox = document.querySelector("#numbers");
const symbolsBox = document.querySelector("#symbols");
const generateBtn = document.querySelector("#generateBtn");
const historyList = document.querySelector("#history");

const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbersChars = "0123456789";
const symbolChars = "!@#$%^&*";

const generatePassword = (length) => {
  let chars = lowerChars;
  if (upperBox.checked) {
    chars += upperChars;
  }
  if (numberBox.checked) {
    chars += numbersChars;
  }
  if (symbolsBox.checked) {
    chars += symbolChars;
  }
  let password = "";
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * chars.length);
    password += chars[index];
  }
  return password;
};

generateBtn.addEventListener("click", () => {
  const length = Number(lengthInput.value);
  if (length < 4 || length > 30) {
    alert(
      "Please enter the value that should be greate then 4 and less then 30",
    );
    return;
  }
  const password = generatePassword(length);
  resultBox.textContent = password;

  const li = document.createElement("li");
  li.textContent = password;
  historyList.appendChild(li);
});
