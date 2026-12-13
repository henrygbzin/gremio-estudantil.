const loginButton = document.querySelector('[data-mode="login"]');
const registerButton = document.querySelector('[data-mode="register"]');

const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');

function alternarFormulario(modo) {
    if (modo === "login") {
        loginForm.hidden = false;
        registerForm.hidden = true;

        loginButton.classList.add("active");
        registerButton.classList.remove("active");
    } else {
        loginForm.hidden = true;
        registerForm.hidden = false;

        registerButton.classList.add("active");
        loginButton.classList.remove("active");
    }
}

loginButton.addEventListener("click", function() {
    alternarFormulario("login");
});

registerButton.addEventListener("click", function() {
    alternarFormulario("register");
});

alternarFormulario("login");