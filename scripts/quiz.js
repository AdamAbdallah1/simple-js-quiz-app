document.addEventListener("DOMContentLoaded", () => {
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    const messageEl = document.getElementById("message");
    const nextBtn = document.getElementById("next-btn");

    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = null;

    function showQuestion(index) {
        selectedAnswer = null; 
        messageEl.innerText = "";
        nextBtn.disabled = true; 

        const q = quizQuestions[index];
        questionEl.innerText = q.question;
        optionsEl.innerHTML = "";

        q.options.forEach((option, i) => {
            const btn = document.createElement("button");
            btn.innerText = option;
            btn.classList.add("option-btn");
            btn.addEventListener("click", () => selectAnswer(i, btn));
            optionsEl.appendChild(btn);
        });
    }

    function selectAnswer(index, btn) {
        selectedAnswer = index;
        nextBtn.disabled = false;
        Array.from(optionsEl.children).forEach(b => b.style.backgroundColor = "#3B82F6");
        btn.style.backgroundColor = "#2563EB"; 
    }

    nextBtn.addEventListener("click", () => {
        if(selectedAnswer === null){
            messageEl.innerText = "Please select an answer!";
            messageEl.style.color = "orange";
            return;
        }

        const correct = quizQuestions[currentQuestion].answer;
        if(selectedAnswer === correct){
            messageEl.innerText = "✅ Correct!";
            messageEl.style.color = "green";
            score++;
        } else {
            messageEl.innerText = "❌ Wrong!";
            messageEl.style.color = "red";
        }

        setTimeout(() => {
            currentQuestion++;
            if(currentQuestion < quizQuestions.length){
                showQuestion(currentQuestion);
            } else {
                questionEl.innerText = `Quiz Completed! Score: ${score}/${quizQuestions.length}`;
                optionsEl.innerHTML = "";
                nextBtn.style.display = "none"; 
                messageEl.innerText = "";
            }
        }, 800);
    });

    showQuestion(currentQuestion);
});
