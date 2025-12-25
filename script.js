const quizData = [
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 1
    },
    {
        question: "What does JavaScript primarily run in?",
        options: ["Server", "Browser", "Database", "Compiler"],
        answer: 1
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "define"],
        answer: 2
    },
    {
        question: "Which method writes content into HTML?",
        options: ["console.log()", "document.write()", "alert()", "innerHTML"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "/* */", "//", "#"],
        answer: 2
    },
    {
        question: "Which function converts a string to a number?",
        options: ["parseInt()", "String()", "toString()", "charAt()"],
        answer: 0
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["onload", "onchange", "onclick", "onmouseover"],
        answer: 2
    },
    {
        question: "What is the output of typeof null?",
        options: ["null", "object", "undefined", "number"],
        answer: 1
    },
    {
        question: "Which keyword has block scope?",
        options: ["var", "let", "static", "define"],
        answer: 1
    },
    {
        question: "Which array method adds an item at the end?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

/* START QUIZ */
function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}

/* LOAD QUESTION */
function loadQuestion() {
    nextBtn.disabled = true;
    optionsEl.innerHTML = "";

    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = option;
        div.onclick = () => selectAnswer(div, index);
        optionsEl.appendChild(div);
    });
}

/* SELECT ANSWER */
function selectAnswer(selected, index) {
    const correctIndex = quizData[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((opt, i) => {
        opt.classList.add(i === correctIndex ? "correct" : "wrong");
        opt.style.pointerEvents = "none";
    });

    if (index === correctIndex) {
        score++;
    }

    nextBtn.disabled = false;
}

/* NEXT BUTTON */
nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

/* SHOW RESULT */
function showResult() {
    document.getElementById("question-container").classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.textContent = `${score} / ${quizData.length}`;
}

/* RESTART QUIZ */
function restartQuiz() {
    resultEl.classList.add("hidden");
    document.getElementById("question-container").classList.remove("hidden");
    nextBtn.classList.remove("hidden");

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}