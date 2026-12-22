let passwordInput = document.getElementById("password-input");
let checkBtn = document.getElementById("check-btn");
let message = document.getElementById("message");
let secret = document.getElementById("secret");

checkBtn.addEventListener("click", function() {
    let password = passwordInput.value;

    document.body.classList.remove("granted", "denied");

    if (password == "wiewior04") {
        message.textContent = "Dostęp przyznany!";
        secret.classList.remove("hidden");
        document.body.classList.add("granted");
    } else {
        message.textContent = "Błędne hasło!";
        secret.classList.add("hidden");
        document.body.classList.add("denied");
    }
});