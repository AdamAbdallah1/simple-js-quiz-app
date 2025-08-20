document.addEventListener("DOMContentLoaded", () => {
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");

    let currentQuestion = 0;

    function showQuestion(index) {
        const q = quizQuestions[index];
        questionEl.innerText = q.question;

        optionsEl.innerHTML = "";

        q.options.forEach((option, i) => {
            const btn = document.createElement("button");
            btn.innerText = option;
            btn.classList.add("option-btn");
            btn.addEventListener("click", () => checkAnswer(i));
            optionsEl.appendChild(btn);
        });
    }

    function checkAnswer(selected) {
        const correct = quizQuestions[currentQuestion].answer;
        if (selected === correct) {
            alert("Correct!");
        } else {
            alert("Wrong!");
        }

        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            showQuestion(currentQuestion);
        } else {
            alert("Quiz Finished!");
        }
    }

    showQuestion(currentQuestion);
});
