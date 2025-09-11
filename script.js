document.addEventListener("DOMContentLoaded", () => {
  /* ================= Header Scroll Behavior ================= */
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (scrollY > 80 && scrollY < 640) {
      header.classList.add("hidden");
      header.classList.remove("scrolled");
    } else if (scrollY >= 640) {
      header.classList.remove("hidden");
      header.classList.add("scrolled");
    } else {
      header.classList.remove("hidden", "scrolled");
    }
  });

  /* ================= Mobile Menu Toggle ================= */
  const menuToggle = document.getElementById("mobile-menu");
  const navList = document.querySelector(".navbar ul");

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
      navList.classList.toggle("active");
    });

    // Close menu on link click
    navList.querySelectorAll("li a").forEach(link => {
      link.addEventListener("click", () => {
        navList.classList.remove("active");
      });
    });
  }

  /* ================= Testimonial Slider ================= */
  const slides = document.querySelectorAll(".testimonial");
  let currentIndex = 0;

  function showNextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    slides.forEach((slide, index) => {
      slide.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
  }

  if (slides.length > 0) {
    setInterval(showNextSlide, 3000);
  }

  /* ================= Portfolio Filter ================= */
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.dataset.category;

      portfolioItems.forEach(item => {
        item.classList.toggle(
          "show",
          category === "all" || item.dataset.category === category
        );
      });
    });
  });

  /* ================= Skills (with animated counter) ================= */
  const bars = document.querySelectorAll(".progress > div");

  bars.forEach(bar => {
    const target = parseInt(bar.getAttribute("data-width"));
    bar.style.setProperty("--w", "0%");
    bar.textContent = "0%";

    setTimeout(() => {
      bar.style.setProperty("--w", target + "%");

      let count = 0;
      const interval = setInterval(() => {
        if (count >= target) {
          clearInterval(interval);
        } else {
          count++;
          bar.textContent = count + "%";
        }
      }, 20); // speed control (20ms → ~2s for 100%)
    }, 300);
  });

  /* ================= Contact Form ================= */
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const status = document.createElement("p");
      status.style.marginTop = "10px";

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: formData,
          headers: { "Accept": "application/json" }
        });

        if (response.ok) {
          status.textContent = "✅ Thank you! Your message has been sent.";
          status.style.color = "green";
          form.reset();
        } else {
          status.textContent = "❌ Oops! Something went wrong. Please try again.";
          status.style.color = "red";
        }
      } catch (error) {
        status.textContent = "⚠️ Network error. Please check your connection.";
        status.style.color = "orange";
      }

      const oldStatus = form.querySelector("p");
      if (oldStatus) oldStatus.remove();
      form.appendChild(status);
    });
  }

  /* ================= Back to Top Button ================= */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.style.display =
        window.scrollY > 200 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});
