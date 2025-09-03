let random;
let score = 10;
let highscore = localStorage.getItem("highscore") 
  ? Number(localStorage.getItem("highscore")) 
  : 0;
const HighscoreElement = document.querySelector("#HighscoreElement");
const playAgainbutton = document.querySelector(".tryButton");
const scoreElement = document.querySelector("#scoreElement");
const checkButton = document.querySelector(".check");
const inputElement = document.querySelector("input");
const labelElement = document.querySelector("label");
scoreElement.textContent = "💯 Score: 10";
HighscoreElement.textContent = `🥇 Highscore: ${highscore}`;
inputElement.addEventListener("keypress", function (event) {
  if(event.key == `Enter`){
    event.preventDefault();
    checkButton.click();
  }
});
startFunction();
console.log(random);
checkButton.addEventListener("click", function mainFunction() {
  let guess = Number(inputElement.value);
  if(guess > random) {
    labelElement.textContent = "📈 Your guess is higher!";
    score--;
    scoreElement.textContent = `💯 Score: ${score}`;
  } else if (guess < random) {
    labelElement.textContent = "📉 Your guess is lower!";
    score--;
    scoreElement.textContent = `💯 Score: ${score}`;
  } else if (guess === random) {
    labelElement.textContent = "🎉 Correct Number!";
    labelElement.style.fontSize = "27px";
    if (score > highscore) {
      highscore = score;
      localStorage.setItem("highscore", highscore);
      HighscoreElement.textContent = `🥇 Highscore: ${highscore}`;
    }
    random = undefined;
  }
  if (score <= 0) {
    random = undefined;
    labelElement.textContent = "💥 You lost!";
    scoreElement.textContent = "💯 Score: 0";
  }
});
function startFunction() {
  random = Math.floor(Math.random() * 20) + 1;
}
playAgainbutton.addEventListener("click", playAgain);
function playAgain() {
  score = 10;
  scoreElement.textContent = `💯 Score: ${score}`;
  startFunction();
  console.log(random);
  labelElement.textContent = "Start Guessing";
  inputElement.value = "";
}