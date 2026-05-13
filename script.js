function login() {
    let user = document.getElementById("username").value;

    if (user === "") {
        alert("Please enter your name 😊");
    } else {
        localStorage.setItem("student", user);
        window.location.href = "dashboard.html";
    }
}
