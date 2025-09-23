// ===== Mobile Menu Toggle =====
const menuBtn = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("hidden");
});

// ===== Close Menu + Smooth Scroll on Link Click =====
document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", (e) => {
    // Close dropdown (only for mobile)
    navLinks.classList.add("hidden");

    // Smooth scroll to section
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1); // remove "#"
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ===== Dark Mode Toggle with Dot Animation & Persistence =====
const toggle = document.getElementById("dark-mode-toggle");
const dot = document.querySelector(".dot");
const overlay = document.getElementById("dark-overlay");

// Function to apply dark mode
function applyDarkMode(isDark) {
  if (isDark) {
    document.documentElement.classList.add("dark");
    dot.classList.add("translate-x-5");
    overlay.style.opacity = "0.5";
    overlay.style.pointerEvents = "none";
  } else {
    document.documentElement.classList.remove("dark");
    dot.classList.remove("translate-x-5");
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";
  }
}

// Load saved preference
const darkModePref = localStorage.getItem("dark-mode") === "true";
toggle.checked = darkModePref;
applyDarkMode(darkModePref);

// Toggle dark mode on change
toggle.addEventListener("change", () => {
  const isDark = toggle.checked;
  applyDarkMode(isDark);
  localStorage.setItem("dark-mode", isDark);
});

// Optional: click on overlay to turn off dark mode
overlay.addEventListener("click", () => {
  toggle.checked = false;
  applyDarkMode(false);
  localStorage.setItem("dark-mode", false);
});

// ===== Back to Top Button =====
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Portfolio Filtering =====
const filterButtons = document.querySelectorAll("[data-category]");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;

    // Highlight active button
    filterButtons.forEach((b) =>
      b.classList.remove("bg-blue-500", "text-white", "active")
    );
    filterButtons.forEach((b) =>
      b.classList.add(
        "bg-gray-200",
        "dark:bg-gray-700",
        "text-gray-800",
        "dark:text-gray-200"
      )
    );
    btn.classList.add("bg-blue-500", "text-white", "active");

    portfolioItems.forEach((item) => {
      if (category === "all" || item.dataset.category === category) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

// ===== Contact Form Handling =====
const contactForm = document.querySelector("form[action*='formspree']");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // Prevent default form submission

  const formData = new FormData(contactForm);
  const submitButton = contactForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      alert("Message sent successfully! ✅");
      contactForm.reset();
    } else {
      alert("Oops! Something went wrong. ❌");
    }
  } catch (error) {
    alert("Network error. Please try again later. ⚠️");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
  }
});
