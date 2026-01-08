document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent actual form submission
  
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
  
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
  
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("Please enter a valid email address.");
      return;
    }
  
    alert("Login successful! (Demo only)");
  });
  