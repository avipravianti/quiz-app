// Quiz data
const quizData = [
    {
        question: "What is the capital of France?",
        answers: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
    },
    {
        question: "What is 2 + 2?",
        answers: ["3", "4", "5", "6"],
        correct: 1,
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: ["Java", "Python", "Banana", "JavaScript"],
        correct: 2,
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3,
    },
];

// Game state
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// DOM elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const startBtn = document.getElementById("start-btn");
const validateBtn = document.getElementById("validate-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");
const finalScore = document.getElementById("final-score");

// Event listeners
startBtn.addEventListener("click", startQuiz);
validateBtn.addEventListener("click", validateAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Functions
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    const question = quizData[currentQuestion];

    // Update question text
    questionText.textContent = question.question;

    // Update question counter
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    // Update score
    scoreDisplay.textContent = `Score: ${score}`;

    // Update progress bar
    const progress = (currentQuestion / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Clear previous answers
    answersContainer.innerHTML = "";
    selectedAnswer = null;

    // Create answer buttons
    question.answers.forEach((answer, index) => {
        const answerBtn = document.createElement("div");
        answerBtn.className = "answer-option";
        answerBtn.textContent = answer;
        answerBtn.dataset.index = index;
        answerBtn.addEventListener("click", () => selectAnswer(index));
        answersContainer.appendChild(answerBtn);
    });

    // Hide validate and next buttons
    validateBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
}

function selectAnswer(index) {
    // If already validated, don't allow selection
    if (!nextBtn.classList.contains("hidden")) {
        return;
    }

    // Remove previous selection
    const allOptions = document.querySelectorAll(".answer-option");
    allOptions.forEach((option) => option.classList.remove("selected"));

    // Add selection to clicked answer
    allOptions[index].classList.add("selected");
    selectedAnswer = index;

    // Show validate button
    validateBtn.classList.remove("hidden");
}

function validateAnswer() {
    if (selectedAnswer === null) return;

    const question = quizData[currentQuestion];
    const allOptions = document.querySelectorAll(".answer-option");

    // Disable all options
    allOptions.forEach((option) => {
        option.classList.add("disabled");
        option.style.cursor = "not-allowed";
    });

    // Show correct answer
    allOptions[question.correct].classList.add("correct");

    // If user's answer was wrong, mark it
    if (selectedAnswer !== question.correct) {
        allOptions[selectedAnswer].classList.add("wrong");
    } else {
        // User got it right, increase score
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    }

    // Hide validate button, show next button
    validateBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");
    finalScore.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
    resultsScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
}
