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
document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
  trail.style.left = (e.clientX - 4) + 'px';
  trail.style.top = (e.clientY - 4) + 'px';
    document.body.insertBefore(trail, document.body.firstChild);

    setTimeout(() => {
      trail.style.opacity = '0';
      setTimeout(() => {
        trail.remove();
      }, 500);
    }, 100);
});

// Custom cursor hover logic
function updateCursorSize(isHovering) {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;
  if (isHovering) {
    cursor.classList.add('hovering-cursor');
  } else {
    cursor.classList.remove('hovering-cursor');
  }
}

function updateCursorCenterVisibility(hideCenter) {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;
  if (hideCenter) {
    cursor.classList.add('cursor-hide-center');
  } else {
    cursor.classList.remove('cursor-hide-center');
  }
}

document.addEventListener('mousemove', function(e) {
  const cursor = document.querySelector('.custom-cursor');
  if (cursor) {
    // Get computed size including transform scale
    const style = window.getComputedStyle(cursor);
    const width = parseFloat(style.width) * getScale(cursor);
    const height = parseFloat(style.height) * getScale(cursor);
    cursor.style.left = (e.clientX - width / 2) + 'px';
    cursor.style.top = (e.clientY - height / 2) + 'px';
  }
});

function getScale(el) {
  const transform = window.getComputedStyle(el).transform;
  if (transform && transform !== 'none') {
    const match = transform.match(/matrix\(([^,]+),[^,]+,[^,]+,[^,]+,[^,]+,[^,]+\)/);
    if (match) {
      return parseFloat(match[1]);
    } else {
      const scaleMatch = transform.match(/scale\(([^)]+)\)/);
      if (scaleMatch) {
        return parseFloat(scaleMatch[1]);
      }
    }
  }
  return 1;
}

// Add hover listeners to elements with hover animation
function addCursorHoverListeners() {
  const hoverElements = document.querySelectorAll('.click, .link__hover-effect, button, a');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => updateCursorSize(true));
    el.addEventListener('mouseleave', () => updateCursorSize(false));
  });
}

function addCursorCenterListeners() {
  const hoverElements = document.querySelectorAll('.click, .link__hover-effect, button, a');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => updateCursorCenterVisibility(true));
    el.addEventListener('mouseleave', () => updateCursorCenterVisibility(false));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  addCursorHoverListeners();
  addCursorCenterListeners();
});

// Ensure the custom cursor always has the animation class
const cursor = document.querySelector('.custom-cursor');
if (cursor && !cursor.style.animation) {
  cursor.style.animation = 'cursor-pulse 3s infinite';
}

window.addEventListener("scroll", () => {
  const shapes = document.querySelectorAll(".shape");
  const scrollY = window.scrollY;
  const vh = window.innerHeight;

  // Start fading at 50vh, fully transparent at 100vh
  let opacity = 1;
  if (scrollY > 0.1 * vh) {
    opacity = 1 - (scrollY - 0.5 * vh) / (0.5 * vh);
    opacity = Math.max(0, Math.min(1, opacity)); // Clamp between 0 and 1
  }

  shapes.forEach((shape) => {
    shape.style.opacity = opacity;
  });
});
