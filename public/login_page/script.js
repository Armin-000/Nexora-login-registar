// Panel toggle
const signInBtn = document.querySelector("#sign-in-btn");
const signUpBtn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

if (signUpBtn && signInBtn && container) {
  signUpBtn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
  });

  signInBtn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
  });
}

// API base URL
const API_BASE =
  window.location.hostname === "localhost"
    ? "http://localhost:3001"
    : "https://nexora-ai-chatbot-backend.onrender.com";

// Alert handling
const alertBox = document.querySelector(".alert");

function showAlert(message, type) {
  if (!alertBox) return;
  alertBox.textContent = message;
  alertBox.className = "alert"; // reset
  alertBox.classList.add(
    type === "success" ? "alert-success" : "alert-error",
    "show"
  );
  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 3000);
}

// Helper for form submit with JSON POST
async function submitFormJSON(url, payload) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (response.ok) {
      showAlert(text || "Success.", "success");
    } else {
      showAlert(text || "Something went wrong.", "error");
    }
  } catch (error) {
    console.error("Network error:", error);
    showAlert("Network error. Please try again.", "error");
  }
}

// Register form
const signUpForm = document.querySelector(".sign-up-form");
if (signUpForm) {
  signUpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(signUpForm);

    const payload = {
      username: formData.get("username")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      password: formData.get("password")?.toString(),
    };

    console.log("📤 Sending register data:", payload);

    submitFormJSON(`${API_BASE}/register`, payload);
  });
}

// Login form
const signInForm = document.querySelector(".sign-in-form");
if (signInForm) {
  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(signInForm);

    const payload = {
      username: formData.get("username")?.toString().trim(),
      password: formData.get("password")?.toString(),
    };

    console.log("📤 Sending login data:", payload);

    submitFormJSON(`${API_BASE}/login`, payload);
  });
}
