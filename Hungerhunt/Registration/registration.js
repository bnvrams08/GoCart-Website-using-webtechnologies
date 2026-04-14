document.getElementById("formContainer").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let mobile = document.getElementById("phone").value.trim();

    let errorMail = document.getElementById("errorMail");
    let errorPassword = document.getElementById("errorPassword");

    errorMail.textContent = "";
    errorPassword.textContent = "";

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    if (!emailPattern.test(email)) {
        errorMail.textContent = "Invalid Email Address";
        return;
    }

    if (!passwordPattern.test(password)) {
        errorPassword.textContent = "Password must be at least 8 characters and include uppercase, lowercase, number, and special character";
        return;
    }

    if (password !== confirmPassword) {
        errorPassword.textContent = "Passwords do not match";
        return;
    }

    let userData = {
        name: name,
        email: email,
        password: password,
        mobile: mobile
    };

    localStorage.setItem("userData", JSON.stringify(userData));
    alert("Registration Successful!");
    window.location.href = "../Home/home.html";
});
