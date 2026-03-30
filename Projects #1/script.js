const quizData = [
    {
        question: "What is the result of '1' + 1 in JavaScript?",
        a: "2",
        b: "11",
        c: "NaN",
        d: "Error",
        correct: "b",
    },
    {
        question: "Which method is used to wrap an array into a string?",
        a: "join()",
        b: "push()",
        c: "map()",
        d: "wrap()",
        correct: "a",
    },
    {
        question: "What does '===' check that '==' does not?",
        a: "Value",
        b: "Memory Location",
        c: "Data Type",
        d: "Length",
        correct: "c",
    },
    {
        question: "How do you declare a constant variable?",
        a: "var",
        b: "let",
        c: "constant",
        d: "const",
        correct: "d",
    }
];



const questionEl = document.getElementById('question');
const submitBtn = document.getElementById('submit');
const answerEls = document.querySelectorAll('.answer');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    // Map options to labels...
}

function getSelected() {
    let answer;
    answerEls.forEach(el => {
        if(el.checked) answer = el.id;
    });
    return answer;
}

submitBtn.addEventListener('click', () => {
    const answer = getSelected();
    if(answer) {
        if(answer === quizData[currentQuiz].correct) score++;
        currentQuiz++;
        
        if(currentQuiz < quizData.length) loadQuiz();
        else alert(`Finished! Your score: ${score}/${quizData.length}`);
    }
});