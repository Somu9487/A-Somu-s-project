// Auto year in footer
document.getElementById("year").innerHTML =
    "© " + new Date().getFullYear() + " MyWebsite. All rights reserved.";

// Login validation
function validateLogin() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (email === "admin@gmail.com" && password === "12345") {
        alert("Login Successful!");
        return true;
    } else {
        error.textContent = "Invalid email or password";
        return false;
    }
}
