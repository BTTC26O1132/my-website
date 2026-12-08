// ===============================
// 1. CONTACT FORM VALIDATION
// ===============================

document.getElementById("contactForm")?.addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("contactMessage") ||
                 document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {

        result.textContent = "Please fill all fields!";

    } else {

        result.textContent = "Thank you! Your message is submitted.";

        this.reset();
    }
});


// ===============================
// 2. REGISTRATION FORM VALIDATION
// ===============================

document.getElementById("registrationForm")?.addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let type = document.getElementById("iprType").value;

    let result = document.getElementById("regMessage");

    if (name === "" || email === "" || type === "") {

        result.textContent = "Please complete all fields!";

    } else {

        result.textContent =
            "Registration enquiry submitted successfully!";

        this.reset();
    }
});


// ===============================
// 3. IPR QUIZ - 5 QUESTIONS
// ===============================

const questions = [

    {
        question: "1. What does IPR stand for?",
        options: [
            "Internet Public Rights",
            "Intellectual Property Rights",
            "International Patent Rules",
            "Indian Property Rules"
        ],
        answer: 1
    },

    {
        question: "2. Which IPR protects books and music?",
        options: [
            "Patent",
            "Trademark",
            "Copyright",
            "Trade Secret"
        ],
        answer: 2
    },

    {
        question: "3. Which IPR protects new inventions?",
        options: [
            "Patent",
            "Copyright",
            "Trademark",
            "Trade Secret"
        ],
        answer: 0
    },

    {
        question: "4. Which IPR protects brand names and logos?",
        options: [
            "Copyright",
            "Trademark",
            "Patent",
            "Industrial Design"
        ],
        answer: 1
    },

    {
        question: "5. Why are IPR important?",
        options: [
            "They encourage copying",
            "They protect original ideas",
            "They stop creativity",
            "They have no use"
        ],
        answer: 1
    }

];

let currentQuestion = 0;
let totalScore = 0;
let answered = false;


// Display Quiz Questions

function showQuestion() {

    answered = false;

    let q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestion + 1) + " of 5";

    document.getElementById("question").textContent = q.question;

    document.getElementById("quizResult").textContent = "";

    document.getElementById("score").textContent = "";

    document.getElementById("nextButton").style.display = "none";

    document.getElementById("restartButton").style.display = "none";

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(function(option, index) {

        let button = document.createElement("button");

        button.textContent = option;

        button.type = "button";

        button.onclick = function() {
            checkQuizAnswer(index);
        };

        optionsDiv.appendChild(button);

    });

}


// Check Quiz Answer

function checkQuizAnswer(selected) {

    if (answered) return;

    answered = true;

    let correct = questions[currentQuestion].answer;

    let result = document.getElementById("quizResult");

    if (selected === correct) {

        totalScore++;

        result.textContent = "Correct Answer! Well Done.";

    } else {

        result.textContent =
            "Wrong Answer! Correct answer: " +
            questions[currentQuestion].options[correct];

    }

    document.getElementById("nextButton").style.display = "inline-block";

    document.querySelectorAll("#options button").forEach(function(button) {

        button.disabled = true;

    });

}


// Next Question

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showFinalScore();

    }

}


// Final Quiz Score

function showFinalScore() {

    document.getElementById("questionNumber").textContent =
        "Quiz Completed!";

    document.getElementById("question").textContent =
        "Thank you for taking the IPR Quiz!";

    document.getElementById("options").innerHTML = "";

    document.getElementById("quizResult").textContent =
        "Your final score is: " + totalScore + " / 5";

    document.getElementById("score").textContent =
        totalScore >= 4 ? "Excellent! Great work!" :
        totalScore >= 3 ? "Good try! Keep learning!" :
        "Keep practising and learn more about IPR!";

    document.getElementById("nextButton").style.display = "none";

    document.getElementById("restartButton").style.display = "inline-block";

}


// Restart Quiz

function restartQuiz() {

    currentQuestion = 0;

    totalScore = 0;

    showQuestion();

}


// Start Quiz

if (document.getElementById("question")) {
    showQuestion();
}
