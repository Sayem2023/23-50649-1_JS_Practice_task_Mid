document.getElementById("analyzeBtn").addEventListener("click", function () {
  const text = document.getElementById("inputText").value.trim();

  if (text === "") {
    document.getElementById("result").innerHTML = "Please enter some text!";
    return;
  }

  const charCount = text.length;

  const wordCount = text.split(/\s+/).length;

  const reversed = text.split("").reverse().join("");

  document.getElementById("result").innerHTML = `
        Total Characters: ${charCount} <br>
        Total Words: ${wordCount} <br>
        Reversed Text: ${reversed}
    `;
});
