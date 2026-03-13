/* ---- Contact form feedback -------------------------------- */
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const submitBtn = form.querySelector(".btn-submit");
    const btnText = submitBtn.querySelector("span");
    const original = btnText.textContent;

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      btnText.textContent = "Fill all fields";
      submitBtn.style.background = "#dc2626";

      setTimeout(() => {
        btnText.textContent = original;
        submitBtn.style.background = "";
      }, 2000);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
      btnText.textContent = "Invalid email";
      submitBtn.style.background = "#dc2626";

      setTimeout(() => {
        btnText.textContent = original;
        submitBtn.style.background = "";
      }, 2000);
      return;
    }

    btnText.textContent = "Sent ✓";
    submitBtn.style.background = "#16a34a";

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.value = "";
    });

    setTimeout(() => {
      btnText.textContent = original;
      submitBtn.style.background = "";
    }, 3000);
  });
}
/* MOBILE NAVBAR */

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});
/* NAVBAR SCROLL EFFECT */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* SCROLL REVEAL */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const magneticBtns = document.querySelectorAll(".btn-primary, .btn-cta");

magneticBtns.forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});
const cards = document.querySelectorAll(".pillar-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });
});
