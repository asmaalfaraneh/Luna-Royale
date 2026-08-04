const FORMSPREE_URL = "https://formspree.io/f/mlgqqveb";

document
  .getElementById("contactForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const submitBtn = document.getElementById("submitBtn");
    const statusEl = document.getElementById("formStatus");

    if (name === "" || email === "" || message === "") {
      statusEl.textContent = "Please fill all fields.";
      statusEl.style.color = "#c0392b";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        statusEl.textContent = "Message sent successfully! We'll get back to you soon.";
        statusEl.style.color = "#27ae60";
        document.getElementById("contactForm").reset();
      } else {
        statusEl.textContent = "Something went wrong. Please try again later.";
        statusEl.style.color = "#c0392b";
      }
    } catch (error) {
      statusEl.textContent = "Network error. Please check your connection and try again.";
      statusEl.style.color = "#c0392b";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });