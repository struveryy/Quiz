const questions = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "Operating System"],
        answer: 1
    },
    {
        question: "What is CSS used for?",
        options: ["Structure", "Styling", "Database", "Logic"],
        answer: 1
    },
    {
        question: "Which language adds interactivity?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: 2
    },
    {
        question: "Which tag is used for headings?",
        options: ["<p>", "<h1>", "<div>", "<span>"],
        answer: 1
    },
    {
        question: "Which company created JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "IBM"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let timer;
let timeLeft = 10;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress");
const timerEl = document.getElementById("timer");

const resultContainer = document.getElementById("result-container");
const scoreEl = document.getElementById("score");

// Load Question
function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;

    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    selectedOption = null;

    progressEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    timerEl.textContent = `${timeLeft}s`;

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.classList.add("option-btn");

        btn.onclick = () => selectOption(btn, index);

        optionsEl.appendChild(btn);
    });

    startTimer();
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            autoMove();
        }
    }, 1000);
}

// Select Option
function selectOption(button, index) {
    const allOptions = document.querySelectorAll(".option-btn");
    allOptions.forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");
    selectedOption = index;
}

// Next Button
nextBtn.addEventListener("click", () => {
    if (selectedOption === null) {
        alert("Please select an option!");
        return;
    }

    handleAnswer();
});

// Handle Answer
function handleAnswer() {
    clearInterval(timer);

    const correct = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((btn, index) => {
        if (index === correct) btn.classList.add("correct");
        else if (index === selectedOption) btn.classList.add("wrong");

        btn.disabled = true;
    });

    if (selectedOption === correct) score++;

    setTimeout(nextQuestion, 1000);
}

// Auto move if time ends
function autoMove() {
    selectedOption = -1;
    handleAnswer();
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Show Result
function showResult() {
    document.querySelector(".quiz-container").classList.add("hidden");
    resultContainer.classList.remove("hidden");

    scoreEl.textContent = `${score} / ${questions.length}`;
}

// Restart
function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    resultContainer.classList.add("hidden");
    document.querySelector(".quiz-container").classList.remove("hidden");

    loadQuestion();
}

// Start Quiz
loadQuestion();