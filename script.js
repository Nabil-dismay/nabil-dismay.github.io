
const startScreen = document.getElementById("screen-start");
const quizScreen = document.getElementById("trivia-board");
const resultScreen = document.getElementById("result-shows");

const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");

const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");

const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");

const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What does GDP (Gross Domestic Product) measure?",
        answers: [
            { text: "The total government revenue collected in a year", correct: false },
            { text: "The total wealth owned by citizens of a country", correct: false },
            { text: "The total value of all final goods and services produced within a country in a given period", correct: true },
            { text: "The total amount of money circulating in an economy", correct: false }
        ]
    },
    {
        question: "Which of the following best describes opportunity cost?",
        answers: [
            { text: "The money paid to produce a good", correct: false },
            { text: "The value of the next best alternative forgone when making a choice", correct: true },
            { text: "The cost of raw materials", correct: false },
            { text: "The difference between profit and revenue", correct: false }
        ]
    },
    {
        question: "What typically happens to the price of a good when demand increases and supply remains constant?",
        answers: [
            { text: "The price falls", correct: false },
            { text: "The price stays the same", correct: false },
            { text: "The good disappears from the market", correct: false },
            { text: "The price rises", correct: true }
        ]
    },
    {
        question: "Which economic system is characterized by private ownership of resources and market-based allocation?",
        answers: [
            { text: "Command", correct: false },
            { text: "Socialist economy", correct: false },
            { text: "Capitalist economy", correct: true },
            { text: "Traditional", correct: false }
        ]
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Au", correct: true },
            { text: "Ag", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answerLocked = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

/* ---------------- START / RESTART ---------------- */

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    currentQuestionIndex = 0;
    score = 0;
    updateScore();
    loadQuestion();
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}

/* ---------------- LOAD QUESTION ---------------- */

function loadQuestion() {
    answerLocked = false;
    answersContainer.innerHTML = "";

    const currentQuestion = quizQuestions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.classList.add("answer-btn");
        button.textContent = answer.text;

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);
        answersContainer.appendChild(button);
    });

    updateProgress();
}

/* ---------------- ANSWER SELECTION ---------------- */

function selectAnswer(e) {
    if (answerLocked) return;
    answerLocked = true;

    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
        updateScore();
    } else {
        selectedButton.classList.add("incorrect");
    }

    Array.from(answersContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    setTimeout(nextQuestion, 1000);
}

/* ---------------- NEXT QUESTION ---------------- */

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

/* ---------------- RESULTS ---------------- */

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    if (score === quizQuestions.length) {
        resultMessage.textContent = "Perfect score! Absolute baller 💯";
    } else if (score >= quizQuestions.length / 2) {
        resultMessage.textContent = "Solid performance 🔥";
    } else {
        resultMessage.textContent = "Brain gains incoming 🧠";
    }
}

/* ---------------- UI UPDATES ---------------- */

function updateScore() {
    scoreSpan.textContent = score;
}

function updateProgress() {
    const progressPercent =
        ((currentQuestionIndex) / quizQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
}
