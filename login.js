document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "shyam" && password === "1234") {
        alert("Login successful!");
        window.location.href = "swiggy-clone.html"; 
    } else {
        alert("Invalid username or password. Please try again.");
    }
});
