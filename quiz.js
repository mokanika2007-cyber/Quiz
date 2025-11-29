
const quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "HTML stands for?", answer: "hyper text markup language" },
    { question: "What is 2 + 2?", answer: "4" },
    { question: "CSS is used for?", answer: "styling" },
    { question: "JavaScript is a ___ language?", answer: "programming" }
];


function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAns = prompt(quizQuestions[i].question);

        if (!userAns) userAns = "";

        userAns = userAns.toLowerCase().trim();

        if (userAns === quizQuestions[i].answer) {
            alert("Correct!");
            score++;
        } else {
            alert("Wrong! Correct answer: " + quizQuestions[i].answer);
        }
    }

    alert(`Quiz Completed!\nYour Score: ${score} / ${quizQuestions.length}`);
}


runQuiz();
