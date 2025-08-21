// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Dark/Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  themeToggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
});

// Typing Effect in Hero
const textArray = ["Aspiring Full Stack Developer", "AI/ML Enthusiast", "Passionate Learner"];
let index = 0;
let charIndex = 0;
let currentText = "";
let typingElement = document.getElementById("typing");

function typeEffect() {
  if (charIndex < textArray[index].length) {
    currentText += textArray[index].charAt(charIndex);
    typingElement.textContent = currentText;
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    currentText = currentText.substring(0, charIndex - 1);
    typingElement.textContent = currentText;
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % textArray.length;
    setTimeout(typeEffect, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
});
