function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  console.log(hours);
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // '0' should be '12'

  // Add leading zeros
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");

  const timeString = `${formattedHours}:${formattedMinutes}:${formattedSeconds} ${ampm}`;
  document.getElementById("clock").textContent = timeString;
}

// Update clock every second
setInterval(updateClock, 1000);

// Initialize clock immediately
updateClock();
