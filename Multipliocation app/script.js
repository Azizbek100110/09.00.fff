let num1, num2;
let score = 0;

function generateQuestion() {
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;
  document.getElementById("question").textContent = `What is ${num1} multiply by ${num2}?`;
  document.getElementById("answer").value = '';
}

function checkAnswer() {
  const userAnswer = parseInt(document.getElementById("answer").value);
  const correctAnswer = num1 * num2;

  if (userAnswer === correctAnswer) {
    score++;
  } else {
    score--;
  }

  document.getElementById("score").textContent = `Score: ${score}`;
  generateQuestion();
}

// Initial question
generateQuestion();