const questions = [
  {
    question: "What goes up but never comes down?",
    answers: [
      { text: "Age", correct: true },
      { text: "Balloon", correct: false },
      { text: "Rocket", correct: false },
      { text: "Kite", correct: false }
    ]
  },
  {
    question: "If you mix red and white, what color do you get?",
    answers: [
      { text: "Pink", correct: true },
      { text: "Purple", correct: false },
      { text: "Brown", correct: false },
      { text: "Orange", correct: false }
    ]
  },
  {
    question: "What has to be broken before you can use it?",
    answers: [
      { text: "Egg", correct: true },
      { text: "Glass", correct: false },
      { text: "Lock", correct: false },
      { text: "Phone", correct: false }
    ]
  },
  {
    question: "Which month has 28 days?",
    answers: [
      { text: "February", correct: false },
      { text: "All of them", correct: true },
      { text: "January", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What can you catch but not throw?",
    answers: [
      { text: "Cold", correct: true },
      { text: "Ball", correct: false },
      { text: "Frisbee", correct: false },
      { text: "Fish", correct: false }
    ]
  },
  {
    question: "If you drop a yellow hat in the Red Sea, what does it become?",
    answers: [
      { text: "Wet", correct: true },
      { text: "Red", correct: false },
      { text: "Lost", correct: false },
      { text: "Floating", correct: false }
    ]
  },
  {
    question: "What gets wetter the more it dries?",
    answers: [
      { text: "Towel", correct: true },
      { text: "Sponge", correct: false },
      { text: "Soap", correct: false },
      { text: "Shirt", correct: false }
    ]
  },
  {
    question: "If you throw a blue stone into the Red Sea, what will it become?",
    answers: [
      { text: "Wet", correct: true },
      { text: "Red", correct: false },
      { text: "Invisible", correct: false },
      { text: "Heavy", correct: false }
    ]
  },
  {
    question: "Which animal never forgets?",
    answers: [
      { text: "Elephant", correct: true },
      { text: "Dog", correct: false },
      { text: "Cat", correct: false },
      { text: "Monkey", correct: false }
    ]
  },
  {
    question: "What has hands but cannot clap?",
    answers: [
      { text: "Clock", correct: true },
      { text: "Robot", correct: false },
      { text: "Statue", correct: false },
      { text: "Baby", correct: false }
    ]
  }
];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("ansbuttons");
const nextButton = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.style.backgroundColor = "green";
    selectedBtn.style.color = "white";
    score++;
  } else {
    selectedBtn.style.backgroundColor = "red";
    selectedBtn.style.color = "white";
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.style.backgroundColor = "green";
      button.style.color = "white";
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}! 🎉`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
