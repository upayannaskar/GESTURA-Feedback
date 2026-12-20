const form = document.getElementById("feedback-form");
const nameInput = document.getElementById("name");
const starButtons = [...document.querySelectorAll(".star")];
const ratingHint = document.getElementById("rating-hint");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

let selectedRating = 0;
const ratingLabels = {
  1: "1 out of 5 — Needs improvement",
  2: "2 out of 5 — Fair",
  3: "3 out of 5 — Good",
  4: "4 out of 5 — Very good",
  5: "5 out of 5 — Excellent!"
};

function setRating(value) {
  selectedRating = value;
  starButtons.forEach((button) => {
    const active = Number(button.dataset.rating) <= value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-checked", String(Number(button.dataset.rating) === value));
  });
  ratingHint.textContent = ratingLabels[value];
  message.textContent = "";
  message.className = "form-message";
}

starButtons.forEach((button) => {
  button.addEventListener("click", () => setRating(Number(button.dataset.rating)));
  button.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = Math.min(5, Math.max(1, selectedRating + (event.key === "ArrowRight" ? 1 : -1)));
      setRating(next);
      starButtons[next - 1].focus();
    }
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();

  message.textContent = "";
  message.className = "form-message";

  if (!name) {
    message.textContent = "Please enter your name.";
    message.classList.add("error");
    nameInput.focus();
    return;
  }
  if (!selectedRating) {
    message.textContent = "Please select a star rating.";
    message.classList.add("error");
    starButtons[0].focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Submitting…";

  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rating: selectedRating })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to submit feedback.");

    message.textContent = result.message;
    message.classList.add("success");
    form.reset();
    selectedRating = 0;
    starButtons.forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-checked", "false");
    });
    ratingHint.textContent = "Tap a star to share your rating";
  } catch (error) {
    message.textContent = error.message || "Network error. Please try again.";
    message.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Submit feedback";
  }
});