const questions = [
    {
        q: "What is HTML mainly used for?",
        options: ["Styling", "Logic", "Structure", "Database"],
        answer: 2
    },
    {
        q: "Which language is used for backend?",
        options: ["HTML", "CSS", "Python", "Photoshop"],
        answer: 2
    },
    {
        q: "What does AI stand for?",
        options: ["Auto Info", "Artificial Intelligence", "Advanced Internet", "Applied Input"],
        answer: 1
    },
    {
        q: "Which is NOT a programming language?",
        options: ["Java", "Python", "HTML", "Google"],
        answer: 3
    },
    {
        q: "Purpose of Machine Learning?",
        options: ["Design UI", "Learn from data", "Store files", "Create hardware"],
        answer: 1
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].q;
    questions[index].options.forEach((opt, i) => {
        document.getElementById("opt" + i).innerText = opt;
    });
    document.getElementById("qno").innerText = index + 1;
}

function checkAnswer(selected) {
    if (selected === questions[index].answer) {
        score++;
    }

    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        finishAssessment();
    }
}

function finishAssessment() {
    let level = "";

    if (score <= 2) level = "Beginner";
    else if (score <= 4) level = "Intermediate";
    else level = "Advanced";

    localStorage.setItem("level", level);
    alert(`Assessment Complete!\nAI Level: ${level}`);
    window.location.href = "dashboard.html";
}

loadQuestion();
