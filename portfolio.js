function updateTheme() {
    const hour = new Date().getHours();
    const body = document.body;
    const greeting = document.getElementById('greeting');

    // Define "Daytime" as 6:00 AM (6) to 6:00 PM (18)
    if (hour >= 6 && hour < 18) {
        body.setAttribute('data-theme', 'day');
        greeting.textContent = "Good Day!";
    } else {
        body.setAttribute('data-theme', 'night');
        greeting.textContent = "Good Night!";
    }
}

// Run the function immediately when the page loads
updateTheme();

// Optional: Check every minute in case the user leaves the tab open during sunset/sunrise
setInterval(updateTheme, 60000);


document.addEventListener("DOMContentLoaded", function () {
  const gate = document.getElementById("welcomeGate");
  const enterBtn = document.getElementById("enterBtn");

  // Always show when page loads
  setTimeout(() => {
    gate.classList.add("show");
    document.body.style.overflow = "hidden";
  }, 300);

  enterBtn.addEventListener("click", () => {
    gate.classList.remove("show");
    document.body.style.overflow = "auto";
  });
});


function openModal(imgSrc, title) {
  const modal = document.getElementById("artModal");
  const modalImg = document.getElementById("modalImg");
  const captionText = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = imgSrc;
  captionText.innerHTML = title;
}

function closeModal() {
  document.getElementById("artModal").style.display = "none";
}

// Close modal when hitting 'Esc' key
document.addEventListener('keydown', function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});
