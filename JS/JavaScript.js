function irRegistro() {
    document.body.classList.add("slide-out");

    setTimeout(() => {
        window.location.href = "registrar.html";
    }, 500);
}

function irLogin() {
    document.body.classList.add("slide-out");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
}

function nextStep() {
    let nombre = document.getElementById("nombre");
    let apellido = document.getElementById("apellido");
    let email = document.getElementById("email");
    let fecha = document.getElementById("fechaNacimiento");

    let valid = true;

    [nombre, apellido, email, fecha].forEach(input => {
        if (!input.value.trim()) {
            input.style.border = "2px solid red";
            valid = false;
        } else {
            input.style.border = "1px solid rgba(255,255,255,0.1)";
        }
    });

    if (valid) {
        document.getElementById("step1").style.display = "none";
        document.getElementById("step2").style.display = "block";
    }
}

const inputs2 = ["password", "confirmPassword", "terms"];

inputs2.forEach(id => {
    let el = document.getElementById(id);
    if (el) {
        el.addEventListener("input", validarStep2);
        el.addEventListener("change", validarStep2);
    }
});

function validarStep2() {
    let password = document.getElementById("password");
    let confirm = document.getElementById("confirmPassword");
    let terms = document.getElementById("terms");
    let btn = document.getElementById("registerBtn");

    let valid = true;

    if (!password.value.trim()) valid = false;
    if (!confirm.value.trim()) valid = false;
    if (password.value !== confirm.value) valid = false;
    if (!terms.checked) valid = false;

    btn.disabled = !valid;

    // marcar errores visuales
    if (confirm.value && password.value !== confirm.value) {
        confirm.style.border = "2px solid red";
    } else {
        confirm.style.border = "1px solid rgba(255,255,255,0.1)";
    }
}

function registrar() {
    alert("Cuenta creada exitosamente.");
}

function prevStep() {
    document.getElementById("step2").style.display = "none";
    document.getElementById("step1").style.display = "block";
}

//Muestra formularios
function mostrarFormulario() {
    document.getElementById("hostPromo").classList.add("d-none");
    document.getElementById("hostFormContainer").classList.remove("d-none");
}


// Vuelva a la pantalla de promocion
function volverAPromo() {
    document.getElementById("hostFormContainer").classList.add("d-none");
    document.getElementById("hostPromo").classList.remove("d-none");
}

// Evento de botones
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("btnHostRegister").addEventListener("click", function () {
        mostrarFormulario();
    });

    document.getElementById("btnBackPromo").addEventListener("click", function () {
        volverAPromo();
    });

});
// Para volver al login desde el la pagina de registro de propietarios
function irPropietario() {
    window.location.href = "registropropietario.html";
}