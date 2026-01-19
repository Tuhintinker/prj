const quiz = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Mark Language",
            "None of these"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is used for web scripting?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText =
        quiz[currentQuestion].question;

    quiz[currentQuestion].options.forEach((opt, index) => {
        document.getElementById("opt" + index).innerText = opt;
    });
}

function checkAnswer(selected) {
    if (selected === quiz[currentQuestion].answer) {
        score++;
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quiz.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            `<div class="score">Your Score: ${score} / ${quiz.length}</div>`;
    }
}

loadQuestion();
