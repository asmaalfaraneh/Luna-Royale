const FORMSPREE_URL = "https://formspree.io/f/mlgqqveb";

window.addEventListener("load", function () {
  const loader = document.getElementById("pageLoader");
  if (loader) {
    setTimeout(function () {
      loader.classList.add("hide");
    }, 300);
  }
});

function showToast(message, type, duration) {
  type = type || "success";
  duration = duration || 3500;
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast " + type;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(function () {
    toast.classList.add("show");
  });

  setTimeout(function () {
    toast.classList.remove("show");
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, duration);
}
window.showToast = showToast;

(function () {
  const toggleBtn = document.getElementById("darkModeToggle");
  const body = document.body;
  const saved = localStorage.getItem("lunaRoyaleDarkMode") === "true";

  if (saved) {
    body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.innerHTML = "&#9728;&#65039;";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      body.classList.toggle("dark-mode");
      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("lunaRoyaleDarkMode", isDark);
      toggleBtn.innerHTML = isDark ? "&#9728;&#65039;" : "&#127769;";
    });
  }
})();

(function () {
  const backBtn = document.getElementById("backToTop");
  if (!backBtn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      backBtn.classList.add("show");
    } else {
      backBtn.classList.remove("show");
    }
  });

  backBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const submitBtn = document.getElementById("submitBtn");

    if (name === "" || email === "" || message === "") {
      showToast("Please fill all fields.", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: "New Contact Message - Luna Royale",
        }),
      });

      if (response.ok) {
        showToast("Message sent successfully!", "success");
        form.reset();
      } else {
        showToast("Something went wrong. Please try again.", "error");
      }
    } catch (error) {
      showToast("Network error. Please check your connection.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
})();

(function () {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  const dateInput = document.getElementById("resDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("resName").value.trim();
    const phone = document.getElementById("resPhone").value.trim();
    const guests = document.getElementById("resGuests").value;
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    const notes = document.getElementById("resNotes").value.trim();
    const submitBtn = document.getElementById("resSubmitBtn");

    if (!name || !phone || !guests || !date || !time) {
      showToast("Please fill all required fields.", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Booking...";

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name,
          phone: phone,
          guests: guests,
          date: date,
          time: time,
          notes: notes,
          _subject: "New Table Reservation - Luna Royale",
        }),
      });

      if (response.ok) {
        showToast("Reservation confirmed! We'll see you soon.", "success");
        form.reset();
      } else {
        showToast("Something went wrong. Please try again.", "error");
      }
    } catch (error) {
      showToast("Network error. Please check your connection.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm Reservation";
    }
  });
})();

(function () {
  const searchInput = document.getElementById("menuSearch");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const sections = document.querySelectorAll(".menu-section");
  const noResults = document.getElementById("noResults");

  if (!sections.length) return;

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const activeBtn = document.querySelector(".filter-btn.active");
    const activeFilter = activeBtn ? activeBtn.dataset.filter : "all";
    let anyVisible = false;

    sections.forEach(function (section) {
      const matchesCategory =
        activeFilter === "all" || section.dataset.category === activeFilter;
      let sectionHasVisibleCard = false;

      section.querySelectorAll(".card").forEach(function (card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const matchesSearch = query === "" || name.includes(query);
        const visible = matchesCategory && matchesSearch;
        card.style.display = visible ? "" : "none";
        if (visible) sectionHasVisibleCard = true;
      });

      section.style.display = sectionHasVisibleCard ? "" : "none";
      if (sectionHasVisibleCard) anyVisible = true;
    });

    if (noResults) {
      noResults.classList.toggle("show", !anyVisible);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      applyFilters();
    });
  });
})();