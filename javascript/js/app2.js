
function realizarLogin() {
    let btnLogin = document.getElementById("btnLogin");

    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");
    let mostrarMensaje = document.getElementById("mostrarMensaje");
    
    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    
    let mensaje = "";

    if (email === "" && password === "") {
        mensaje = "¡¡Faltan el correo electrónico y la contraseña!!";
    } else if (email === "") {
        mensaje = "¡Falta el correo electrónico!";
    } else if (password === "") {
        mensaje = "¡Falta la contraseña!";
    } else {
        mensaje = "¡Inicio de sesión exitoso! (Email: " + email + ")";
    }

    mostrarMensaje.innerHTML = "<p>" + mensaje + "</p>";
}
    btnLogin.addEventListener("click", realizarLogin);
