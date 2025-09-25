const ramzanStart = new Date("February 17, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = ramzanStart - now;

  if (distance < 0) {
    document.querySelector(".timer").innerHTML = "<h2>🌙 Ramzan Mubarak! 🌙</h2>";
    return;
  }

  const months = Math.floor(distance / (1000 * 60 * 60 * 24 * 30));
  const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Directly update the text content without animation
  document.getElementById("months").innerText = months;
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();
