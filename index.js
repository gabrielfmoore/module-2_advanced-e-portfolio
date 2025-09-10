// template_s3chdi9
// service_7tt50r8
// public key: KvWSTG5b6Q3FhO1XL

let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1 / 20;

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const minScale = 0.8;
  const maxScale = 1.2;
  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1;
    const normX = event.clientX / window.innerWidth;
    const normY = event.clientY / window.innerHeight;
    const scaleX =
      minScale + (maxScale - minScale) * (boolInt === 1 ? normX : 1 - normX);
    const scaleY =
      minScale + (maxScale - minScale) * (boolInt === 1 ? normY : 1 - normY);
    const translateX = event.clientX * 0.05 * boolInt;
    const translateY = event.clientY * 0.05 * boolInt;
    shapes[
      i
    ].style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += " dark-theme";
    document
      .querySelectorAll(".title")
      .forEach((el) => el.classList.add("dark-glow"));
    document
      .querySelectorAll(".header__para")
      .forEach((el) => el.classList.add("dark-glow"));
    document
      .querySelectorAll(".section__title")
      .forEach((el) => el.classList.add("dark-glow"));
  } else {
    document.body.classList.remove("dark-theme");
    document
      .querySelectorAll(".title")
      .forEach((el) => el.classList.remove("dark-glow"));
    document
      .querySelectorAll(".header__para")
      .forEach((el) => el.classList.remove("dark-glow"));
    document
      .querySelectorAll(".section__title")
      .forEach((el) => el.classList.remove("dark-glow"));
  }
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";

  emailjs
    .sendForm(
      "service_7tt50r8",
      "template_s3chdi9",
      event.target,
      "KvWSTG5b6Q3FhO1XL"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly at gabrielfmoore@gmail.com"
      );
    });
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}

// SHAPE DISSAPEAR

window.addEventListener("scroll", () => {
  const shapes = document.querySelectorAll(".shape");
  const scrollY = window.scrollY;
  const vh = window.innerHeight;

  // Start fading at 50vh, fully transparent at 100vh
  let opacity = 1;
  if (scrollY > 0.5 * vh) {
    opacity = 1 - (scrollY - 0.5 * vh) / (0.5 * vh);
    opacity = Math.max(0, Math.min(1, opacity)); // Clamp between 0 and 1
  }

  shapes.forEach((shape) => {
    shape.style.opacity = opacity;
  });
});
