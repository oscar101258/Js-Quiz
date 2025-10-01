const submitButton = document.querySelector("#submitButton");
const textInputMessage = document.querySelector("#textInput-result");
const textInputMessage2 = document.querySelector("#textInput-result2");
const textInputMessage3 = document.querySelector("#textInput-result3");
const textInputMessage4 = document.querySelector("#textInput-result4");
const textInputMessage5 = document.querySelector("#textInput-result5");

const dropdown = document.querySelector("#inputAnswer3");

// Shuffle dropdown options
let options = Array.from(dropdown.options);
options.sort(() => Math.random() - 0.5);
dropdown.innerHTML = "";
options.forEach((option) => dropdown.add(option));

// Load attempts from localStorage
let attempts = parseInt(localStorage.getItem("quizAttempts")) || 0;
document.querySelector("#attempts").textContent = "Total attempts: " + attempts;

submitButton.addEventListener("click", function (event) {
  event.preventDefault();
  let score = 0;
  const check = "<img src='images/correct.png' alt='Correct' width='20'>";
  const cross = "<img src='images/wrong.png' alt='Wrong' width='20'>";

  // Question 1
  let answer1 = document.querySelector("#inputAnswer").value.trim();
  if (answer1.toLowerCase() === "red") {
    textInputMessage.innerHTML = "Nice!" + check;
    textInputMessage.className = "correct";
    score += 20;
  } else {
    textInputMessage.innerHTML = "WRONNNG!" + cross;
    textInputMessage.className = "incorrect";
  }

  // Question 2
  let answer2 = parseInt(document.querySelector("#inputAnswer2").value);
  if (answer2 === 20) {
    textInputMessage2.innerHTML = "Right...But how do you know??" + check;
    textInputMessage2.className = "correct";
    score += 20;
  } else {
    textInputMessage2.innerHTML = "Nope" + cross;
    textInputMessage2.className = "incorrect";
  }

  // Question 3
  let answer3 = dropdown.value;
  if (answer3 === "Listen to music") {
    textInputMessage3.innerHTML = "Correct!" + check;
    textInputMessage3.className = "correct";
    score += 20;
  } else {
    textInputMessage3.innerHTML = "Wrong" + cross;
    textInputMessage3.className = "incorrect";
  }

  // Question 4
  let fruitAnswer = document.querySelector("input[name=fruits]:checked");
  if (fruitAnswer && fruitAnswer.value === "Apple") {
    textInputMessage4.innerHTML = "Right" + check;
    textInputMessage4.className = "correct";
    score += 20;
  } else {
    textInputMessage4.innerHTML = "Wrong" + cross;
    textInputMessage4.className = "incorrect";
  }

  // Question 5
  let answer5 = document.querySelector("#inputAnswer5").value.trim();
  if (answer5.toUpperCase() === "CSUMB") {
    textInputMessage5.innerHTML = "Right" + check;
    textInputMessage5.className = "correct";
    score += 20;
  } else {
    textInputMessage5.innerHTML = "Wrong" + cross;
    textInputMessage5.className = "incorrect";
  }

  // Update score and attempts
  document.querySelector("#score").textContent = "Score: " + score + "/100";
  attempts++;
  localStorage.setItem("quizAttempts", attempts);
  document.querySelector("#attempts").textContent =
    "Total attempts: " + attempts;

  if (score > 80) {
    alert("Congrats! You scored above 80!");
  }
});
