// Load data
let level = localStorage.getItem("level") || "Beginner";
let accuracy = level === "Beginner" ? 55 : level === "Intermediate" ? 72 : 90;

// Update stats
document.getElementById("level").innerText = level;
document.getElementById("accuracy").innerText = accuracy + "%";

// ==========================
// Performance Line Chart
// ==========================
const ctx1 = document.getElementById('performanceChart').getContext('2d');

new Chart(ctx1, {
    type: 'line',
    data: {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
        datasets: [{
            label: 'Performance %',
            data: [40, 50, 60, accuracy - 5, accuracy],
            tension: 0.4,
            fill: false
        }]
    },
    options: {
        responsive: true
    }
});

// ==========================
// Topic Strength Pie Chart
// ==========================
const ctx2 = document.getElementById('topicChart').getContext('2d');

new Chart(ctx2, {
    type: 'pie',
    data: {
        labels: ['HTML', 'JavaScript', 'AI Basics', 'Backend'],
        datasets: [{
            data: [25, 30, 20, 25]
        }]
    },
    options: {
        responsive: true
    }
});
