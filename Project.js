const questions = [
    {
        question: "Within which element should you insert meta tags?",
        answers: [
            { text: "head", correct: true },
            { text: "body", correct: false },
            { text: "style", correct: false },
            { text: "link", correct: false },
        ]
    },

    {
        question: "Which language adds functionality to a webpage?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "Javascript", correct: true },
            { text: "SQL", correct: false },
        ]
    },

    {
        question: "What does CSS stands for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Computer Style Sheets", correct: false },
            { text: "Creative Style Sheets", correct: false },
            { text: "Colorful Style Sheets", correct: false },

        ]
    },


    {
        question: "Which CSS centers flex items along the main axis?",
        answers: [
            { text: "text-align:center", correct: false },
            { text: "justify-content:center", correct: true },
            { text: "align-items:center", correct: false },
            { text: "place-items:center", correct: false },

        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

let currentquestionindex = 0;
let score = 0;

function startQuiz() {
    currentquestionindex = 0;
    score = 0;
    nextButton.innerText = "Next Question";
    showQuestion();
}

function showQuestion() {
    resetState();


    let currentQuestion = questions[currentquestionindex];

    questionElement.innerText =
        currentquestionindex + 1 + "." + currentQuestion.question; //came from const questions.

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, answer.correct);
        });

        answerButtons.appendChild(button);
    });

    scoreElement.innerText = "Score:" + score;
}

function resetState() {
    nextButton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(selectedButton, correct) {
    const buttons = answerButtons.children;

    Array.from(buttons).forEach(button => {
        button.disabled = true;

        const answer = questions[currentquestionindex]
            .answers.find(a => a.text === button.innerText);

        if (answer.correct) {
            button.classList.add("correct");
        }
    });

    if (correct) {
        score++;
        scoreElement.innerText = "Score:" + score;

    } else {
        selectedButton.classList.add("wrong");
    }

    nextButton.style.display = "inline-block";
}

function showScore() {
    resetState();

    questionElement.innerText =
        `Quiz Completed! Your score: ${score}/${questions.length}`;

    nextButton.innerText = "Play Again";
    nextButton.style.display = "inline-block";

}

function handleNextButton() {
    currentquestionindex++;

    if (currentquestionindex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentquestionindex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
