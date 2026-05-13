// ===============================
// LOAD STORED STUDENT DATA
// ===============================
let user = localStorage.getItem("student");
let level = localStorage.getItem("level");

// Fallback values
if (!user) {
    user = "Student";
}
if (!level) {
    level = "Not Assessed";
}

// ===============================
// UPDATE DASHBOARD UI
// ===============================
const welcomeEl = document.getElementById("welcome");
const levelEl = document.getElementById("level");

if (welcomeEl) {
    welcomeEl.innerText = `Welcome back, ${user} 👋`;
}

if (levelEl) {
    levelEl.innerText = level;
}

// ===============================
// NAVIGATION FUNCTIONS
// ===============================

// Dashboard (reload)
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Skill Assessment
function goToAssessment() {
    window.location.href = "assessment.html";
}

// Personalized Learning Content
function goToCourses() {
    window.location.href = "courses.html";
}

// AI Tutor Chat
function goToTutor() {
    window.location.href = "tutor.html";
}

// Analytics Dashboard (Graphs)
function goToAnalytics() {
    window.location.href = "analytics.html";
}

// ===============================
// OPTIONAL: LOGOUT (Future Use)
// ===============================
// function logout() {
//     localStorage.clear();
//     window.location.href = "index.html";
// }

