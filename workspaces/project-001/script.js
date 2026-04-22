document.body.classList.add("enhanced");

document.querySelectorAll(".reveal-block").forEach((block, index) => {
  window.setTimeout(() => {
    block.classList.add("is-visible");
  }, 60 * index);
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");

  if (!button) {
    return;
  }

  const originalLabel = button.textContent;
  button.textContent = "Message queued";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalLabel;
    button.disabled = false;
  }, 1400);
});
