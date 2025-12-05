document.getElementById("addBtn").addEventListener("click", function () {
  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const dept = document.getElementById("dept").value;

  // Validation:  empty fields
  if (name === "" || roll === "" || dept === "") {
    alert("All fields are required!");
    return;
  }

  const tableBody = document.querySelector("#studentTable tbody");

  const row = document.createElement("tr");

  // Insert cells
  row.innerHTML = `
        <td>${name}</td>
        <td>${roll}</td>
        <td>${dept}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

  tableBody.appendChild(row);

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("dept").value = "";

  row.querySelector(".delete-btn").addEventListener("click", function () {
    row.remove();
  });
});
