const slider = document.querySelector(".slider");
const images = document.querySelectorAll(".slider img");

let index = 0;
let interval = 4000;

function updateSlider() {
  const width = window.innerWidth;
  slider.style.transform = `translateX(${-width * index}px)`;
}

function nextSlide() {
  index = (index + 1) % images.length;
  updateSlider();
}

let autoSlide = setInterval(nextSlide, interval);

document.querySelector(".next").onclick = () => {
  nextSlide();
  resetAutoSlide();
};

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + images.length) % images.length;
  updateSlider();
  resetAutoSlide();
};

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, interval);
}

window.addEventListener("resize", updateSlider);
