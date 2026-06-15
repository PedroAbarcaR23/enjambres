const slides = Array.from(document.querySelectorAll(".slide"));
const toc = document.querySelector("#toc");
const counter = document.querySelector("#slideCounter");
const progressBar = document.querySelector("#progressBar");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");

let current = 0;

function pad(number) {
  return String(number).padStart(2, "0");
}

function renderToc() {
  slides.forEach((slide, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${pad(index + 1)} ${slide.dataset.title}`;
    button.addEventListener("click", () => goTo(index));
    toc.appendChild(button);
  });
}

function goTo(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === current);
  });

  Array.from(toc.children).forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === current);
  });

  counter.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
  progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === slides.length - 1;
}

prevBtn.addEventListener("click", () => goTo(current - 1));
nextBtn.addEventListener("click", () => goTo(current + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    goTo(current + 1);
  }

  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    goTo(current - 1);
  }

  if (event.key === "Home") {
    goTo(0);
  }

  if (event.key === "End") {
    goTo(slides.length - 1);
  }
});

renderToc();
goTo(0);
