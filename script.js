/* ===== Portfolio JavaScript ===== */

/* ===== Responsive Navigation Toggle ===== */

const menuToggle = document.querySelector('.menu-toggle');

const navLinks = document.querySelector('header nav');

menuToggle.addEventListener('click', () => {

  navLinks.classList.toggle('active');

});

/* ===== Smooth Scroll for Navigation ===== */

document.querySelectorAll('header nav a').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);

    document.getElementById(targetId).scrollIntoView({

      behavior: 'smooth'

    });

    navLinks.classList.remove('active'); // close menu on mobile

  });

});

/* ===== Highlight Active Section in Navbar ===== */

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 60;

    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {

      current = section.getAttribute("id");

    }

  });

  navItems.forEach(a => {

    a.classList.remove("active");

    if (a.getAttribute("href").substring(1) === current) {

      a.classList.add("active");

    }

  });

});

/* ===== Contact Form Validation ===== */

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.querySelector("#name").value.trim();

    const email = document.querySelector("#email").value.trim();

    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {

      alert("Please fill in all fields.");

      return;

    }

    if (!validateEmail(email)) {

      alert("Please enter a valid email address.");

      return;

    }

    // Success (you can connect this to backend or email service)

    alert("Thank you for contacting me! I’ll get back to you soon.");

    contactForm.reset();

  });

}

function validateEmail(email) {

  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return re.test(email.toLowerCase());

}

/* ===== Scroll-to-Top Button ===== */

const scrollBtn = document.createElement("button");

scrollBtn.textContent = "↑";

scrollBtn.classList.add("scroll-top");

document.body.appendChild(scrollBtn);

scrollBtn.addEventListener("click", () => {

  window.scrollTo({ top: 0, behavior: "smooth" });

});

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {

    scrollBtn.classList.add("show");

  } else {

    scrollBtn.classList.remove("show");

  }

});