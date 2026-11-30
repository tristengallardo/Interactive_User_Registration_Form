const successMessage = document.getElementById("successMessage");
const registrationForm = document.getElementById("registrationForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError =document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

username.value = localStorage.getItem("username") || "";

function validateUsername(){
    if(username.value === ""){
        usernameError.textContent = "Username is required.";
    } else if (username.value.length < 4){
        usernameError.textContent = "Username must be at least 4 characters.";
    } else {
        usernameError.textContent = "";
    }
}

function validateEmail(){
    if (email.value === ""){
        emailError.textContent = "Email is required.";
    } else if (!email.checkValidity()){
        emailError.textContent = "Please enter a valid email address.";
    } else{
        emailError.textContent = "";
    }
}

function validatePassword(){
    if (password.value === ""){
        passwordError.textContent = "Password is required.";
    } else if (password.value.length < 8){
        passwordError.textContent = "Password must be at least 8 characters.";
    } else if (!password.checkValidity()){
        passwordError.textContent = "Passwords needs uppercase, lowercase, and a number.";
    } else {
        passwordError.textContent = "";
    }

    validateConfirmPassword();
}

function validateConfirmPassword() {
    if (confirmPassword.value === "") {
        confirmPasswordError.textContent = "Please confirm your password.";
    } else if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
    } else {
        confirmPasswordError.textContent = "";
    }
}

username.addEventListener("input", function(){
    validateUsername();

});

email.addEventListener("input", function(){
    validateEmail();
});

password.addEventListener("input", function(){
    validatePassword();
});

confirmPassword.addEventListener("input", function() {
    validateConfirmPassword();
});

registrationForm.addEventListener("submit", function(event){
    event.preventDefault();

    validateUsername();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    if (

        username.value !== "" &&
        username.value.length >= 4 &&
        email.checkValidity() &&
        password.checkValidity () &&
        confirmPassword.value !== "" &&
        confirmPassword.value === password.value
    ){

        successMessage.textContent = "Registration successful!";

        localStorage.setItem("username", username.value);

        registrationForm.reset();
    } else{
        successMessage.textContent = "";

        if (username.value === "" || username.value.length < 3) {
            username.focus();
        } else if (!email.checkValidity()) {
            email.focus();
        } else if (!password.checkValidity()) {
            password.focus();
        } else {
            confirmPassword.focus();
        }
    }

});
    