document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent form submit

  let isValid = true;

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const phone = document.getElementById("phone").value.trim();

  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("passError").innerText = "";
  document.getElementById("confirmError").innerText = "";
  document.getElementById("phoneError").innerText = "";
  document.getElementById("success").innerText = "";

  // Validation rules

  // Full Name Required
  if (name === "") {
    document.getElementById("nameError").innerText = "Full name required";
    isValid = false;
  }

  // Email must contain @ and .
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerText = "Invalid email format";
    isValid = false;
  }

  // Password at least 6 chars
  if (pass.length < 6) {
    document.getElementById("passError").innerText = "Minimum 6 characters";
    isValid = false;
  }

  // Password match
  if (pass !== confirm) {
    document.getElementById("confirmError").innerText =
      "Passwords do not match";
    isValid = false;
  }

  // Phone only digits
  if (isNaN(phone) || phone === "") {
    document.getElementById("phoneError").innerText = "Digits only";
    isValid = false;
  }

  // Success message
  if (isValid) {
    document.getElementById("success").innerText = "Registration Successful!";
  }
});
