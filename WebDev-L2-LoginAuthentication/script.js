// Getting HTML Elements

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

const authBox = document.getElementById("authBox");
const dashboard = document.getElementById("dashboard");

const message = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");


// Getting Registered Users

let users = JSON.parse(localStorage.getItem("users")) || [];


// Show Login Form

showLogin.addEventListener("click", function () {

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    message.textContent = "";

});


// Show Registration Form

showRegister.addEventListener("click", function () {

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    message.textContent = "";

});


// Registration

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // Password Validation

    if (password.length < 6) {

        showMessage("Password must contain at least 6 characters!", "red");

        return;

    }


    // Confirm Password

    if (password !== confirmPassword) {

        showMessage("Passwords do not match!", "red");

        return;

    }


    // Check Existing User

    const existingUser = users.find(function (user) {

        return user.email === email;

    });


    if (existingUser) {

        showMessage("Email is already registered!", "red");

        return;

    }


    // Create New User

    const newUser = {

        name: name,
        email: email,
        password: password

    };


    users.push(newUser);


    // Save Users

    localStorage.setItem("users", JSON.stringify(users));


    showMessage("Registration successful! Please login.", "green");


    registerForm.reset();

});


// Login

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;


    // Find User

    const loggedInUser = users.find(function (user) {

        return user.email === email && user.password === password;

    });


    if (!loggedInUser) {

        showMessage("Invalid email or password!", "red");

        return;

    }


    // Save Current Login

    localStorage.setItem("currentUser", JSON.stringify({

        name: loggedInUser.name,
        email: loggedInUser.email

    }));


    loginForm.reset();

    showDashboard(loggedInUser);

});


// Show Dashboard

function showDashboard(user) {

    authBox.classList.add("hidden");

    dashboard.classList.remove("hidden");


    document.getElementById("userName").textContent = user.name;

    document.getElementById("profileName").textContent = user.name;

    document.getElementById("profileEmail").textContent = user.email;

}


// Logout

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("currentUser");

    dashboard.classList.add("hidden");

    authBox.classList.remove("hidden");

    loginForm.classList.remove("hidden");

    registerForm.classList.add("hidden");

    message.textContent = "";

});


// Display Message

function showMessage(text, color) {

    message.textContent = text;

    message.style.color = color;

}


// Check Existing Login

function checkLogin() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {

        return;

    }


    // Verify that the user still exists

    const validUser = users.find(function (user) {

        return user.email === currentUser.email;

    });


    if (!validUser) {

        localStorage.removeItem("currentUser");

        return;

    }


    showDashboard(validUser);

}


// Initial Check

checkLogin();