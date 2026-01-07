// =======================
// ELEMENT REFERENCES
// =======================

const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.getElementById("strength-text");

const themeToggle = document.getElementById("themeToggle");

// =======================
// CHARACTER SETS
// =======================

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+=<>?/";

// =======================
// UPDATE LENGTH DISPLAY
// =======================

lengthEl.addEventListener("input", () => {
  lengthValue.textContent = lengthEl.value;
});

// =======================
// GENERATE PASSWORD
// =======================

generateBtn.addEventListener("click", () => {
  let characters = "";

  if (uppercaseEl.checked) characters += UPPERCASE;
  if (lowercaseEl.checked) characters += LOWERCASE;
  if (numbersEl.checked) characters += NUMBERS;
  if (symbolsEl.checked) characters += SYMBOLS;

  if (characters.length === 0) {
    alert("Select at least one option!");
    return;
  }

  let password = "";
  for (let i = 0; i < lengthEl.value; i++) {
    password += characters[Math.floor(Math.random() * characters.length)];
  }

  passwordEl.value = password;
  updateStrength(password);
});

// =======================
// PASSWORD STRENGTH LOGIC
// =======================

function updateStrength(password) {
  let score = 0;

  if (password.length >= 12) score++;
  if (uppercaseEl.checked) score++;
  if (lowercaseEl.checked) score++;
  if (numbersEl.checked) score++;
  if (symbolsEl.checked) score++;

  let percentage = (score / 5) * 100;

  strengthBar.style.width = percentage + "%";

  if (score <= 2) {
    strengthBar.style.backgroundColor = "#ef4444"; // red
    strengthText.textContent = "Weak";
  } else if (score <= 4) {
    strengthBar.style.backgroundColor = "#facc15"; // yellow
    strengthText.textContent = "Medium";
  } else {
    strengthBar.style.backgroundColor = "#22c55e"; // green
    strengthText.textContent = "Strong";
  }
}

// =======================
// COPY TO CLIPBOARD
// =======================

copyBtn.addEventListener("click", () => {
  if (!passwordEl.value) return;

  navigator.clipboard.writeText(passwordEl.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
});

// =======================
// DARK MODE TOGGLE
// =======================

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});
