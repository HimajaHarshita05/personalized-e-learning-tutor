let level = localStorage.getItem("level") || "Beginner";
document.getElementById("levelTag").innerHTML =
    `<span class="level">${level}</span>`;

const contentArea = document.getElementById("contentArea");

const content = {
    Beginner: [
        {
            title: "Introduction to Programming",
            text: "Learn what programming is using simple real-life examples."
        },
        {
            title: "Basics of HTML",
            text: "Understand structure of web pages step by step."
        }
    ],
    Intermediate: [
        {
            title: "JavaScript Fundamentals",
            text: "Learn logic, conditions, and functions."
        },
        {
            title: "Backend Basics",
            text: "Introduction to servers, APIs, and databases."
        }
    ],
    Advanced: [
        {
            title: "AI & Machine Learning",
            text: "Understand how machines learn from data."
        },
        {
            title: "System Design Basics",
            text: "Learn how real-world applications are built."
        }
    ]
};

content[level].forEach(item => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${item.title}</h3><p>${item.text}</p>`;
    contentArea.appendChild(div);
});
