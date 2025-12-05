let currentFontSize = 18; // initial font size in px
const textBlock = document.getElementById("textBlock");

function changeBackgroundColor() {
  const colors = ["#FFD700", "#90EE90", "#ADD8E6", "#FFB6C1", "#FFA07A"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  textBlock.style.backgroundColor = randomColor;
}

function increaseFontSize() {
  currentFontSize += 2; //
  textBlock.style.fontSize = currentFontSize + "px";
}

function centerText() {
  textBlock.style.textAlign = "center";
}

// Function to reset styles to default
function resetStyle() {
  textBlock.style.backgroundColor = "#ffffff";
  textBlock.style.fontSize = "18px";
  textBlock.style.textAlign = "left";
  currentFontSize = 18;
}
