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

  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
  });

  // Close menu on link click
  document.querySelectorAll(".navbar ul li a").forEach(link => {
    link.addEventListener("click", () => {
      navList.classList.remove("active");
    });
  });

  /* ================= Testimonial Slider ================= */
  const slides = document.querySelectorAll(".testimonial");
  let currentIndex = 0;

  function showNextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    slides.forEach((slide) => {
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
        if (category === "all" || item.dataset.category === category) {
          item.classList.add("show");
        } else {
          item.classList.remove("show");
        }
      });
    });
  });

  /* ================= Skills Progress Animation ================= */
  const progressBars = document.querySelectorAll(".progress div");

  function showProgress() {
    progressBars.forEach(bar => {
      const width = bar.getAttribute("data-width");
      bar.style.width = width;
    });
  }

  function hideProgress() {
    progressBars.forEach(bar => {
      bar.style.width = 0;
    });
  }

  const section = document.querySelector("#skills");
  if (section) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        showProgress();
      } else {
        hideProgress();
      }
    }, { threshold: 0.5 });

    observer.observe(section);
  }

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
          headers: { 'Accept': 'application/json' }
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
});


// Get the button
const backToTop = document.getElementById("backToTop");

// Show button after scrolling 200px
window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
};

// Scroll to top smoothly
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
