const DEMO_EMAIL = "samuellavigne50@gmail.com";
const DEMO_PASSWORD = "Motdepasse2026";

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === DEMO_EMAIL && password === DEMO_PASSWORD) {

        localStorage.setItem("demoUser", DEMO_EMAIL);

        document.getElementById("login-screen").classList.remove("active");
        document.getElementById("app-screen").classList.add("active");

        document.getElementById("user-email").textContent = DEMO_EMAIL;

    } else {
        document.getElementById("login-error").textContent = "Email ou mot de passe incorrect";
    }
}

window.onload = function() {
    const savedUser = localStorage.getItem("demoUser");

    if(savedUser === DEMO_EMAIL) {
        document.getElementById("login-screen").classList.remove("active");
        document.getElementById("app-screen").classList.add("active");
        document.getElementById("user-email").textContent = DEMO_EMAIL;
    }
}

function logout() {
    localStorage.removeItem("demoUser");
    location.reload();
}
