function toggleFields() {
  const userType = document.getElementById("userType").value;
  const rollNumberField = document.getElementById("rollNumberField");
  const departmentField = document.getElementById("departmentField");

  if (userType === "student") {
    rollNumberField.style.display = "block";
    departmentField.style.display = "none";
  } else if (userType === "teacher") {
    rollNumberField.style.display = "none";
    departmentField.style.display = "block";
  } else {
    // Hide both if no selection
    rollNumberField.style.display = "none";
    departmentField.style.display = "none";
  }
}
