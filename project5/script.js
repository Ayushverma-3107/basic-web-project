document.addEventListener("DOMContentLoaded", function () {
    const signInButton = document.querySelector("button");
    
    signInButton.addEventListener("click", function (event) {
        event.preventDefault(); // Prevents page refresh

        let username = document.querySelector("input[type='text']").value.trim();
        let password = document.querySelector("input[type='password']").value.trim();
        let message = document.createElement("p");

        // Remove previous messages
        let oldMessage = document.querySelector(".login-message");
        if (oldMessage) {
            oldMessage.remove();
        }

        message.classList.add("login-message");
        message.style.textAlign = "center";

        if (username === "jonny" && password === "jonny143") {
            message.style.color = "green";
            message.textContent = "Login successful! Redirecting...";
            document.body.appendChild(message);

            setTimeout(() => {
                window.location.href = "dashboard.html"; // Redirect to another page
            }, 2000);
        } else {
            message.style.color = "red";
            message.textContent = "Invalid username or password!";
            document.body.appendChild(message);
        }
    });
});
