emailjs.init("_aUgkHXfZkzGOJXi6");

const form = document.querySelector(".booking-form");
const submitBtn = document.getElementById("submitBtn");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  emailjs
    .send("service_2i93v8f", "template_qp1fzcr", {
      name: document.getElementById("name").value,
      service: document.getElementById("service").value,
      date: document.getElementById("date").value,
      TimeRanges: document.getElementById("time").value,
      message: document.getElementById("message").value,
    })
    .then(
      () => {
        statusMsg.textContent = "✅ Booking request sent successfully!";
        statusMsg.style.color = "green";
        form.reset();
      },
      (error) => {
        statusMsg.textContent = "❌ Failed to send. Please try again.";
        statusMsg.style.color = "red";
        console.error("EmailJS error:", error);
      }
    )
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Booking Request";
    });
});

// Navbar mobile toggle
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
});

// Active link highlight
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll("nav ul li a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current)
      link.classList.add("active");
  });
});
