// Array of image URLs
let images = [
  "https://picsum.photos/id/1018/600/400",
  "https://picsum.photos/id/1025/600/400",
  "https://picsum.photos/id/1039/600/400",
  "https://picsum.photos/id/1043/600/400",
];

let index = 0;

const slider = document.getElementById("slider");

slider.src = images[index];

//  next image
function nextImage() {
  index++;
  if (index === images.length) {
    index = 0;
  }
  slider.src = images[index];
}

// previous image
function prevImage() {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  slider.src = images[index];
}

// Button event listeners
document.getElementById("nextBtn").addEventListener("click", nextImage);
document.getElementById("prevBtn").addEventListener("click", prevImage);

// Automatic slideshow every 3 seconds
setInterval(nextImage, 3000);
