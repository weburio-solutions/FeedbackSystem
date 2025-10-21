document.addEventListener("DOMContentLoaded", async () => {
  const stars = document.querySelectorAll("#stars span");
  let rating = 0;

  stars.forEach(star => {
    star.addEventListener("click", () => {
      rating = parseInt(star.dataset.value);
      stars.forEach(s => s.classList.remove("selected"));
      for (let i = 0; i < rating; i++) stars[i].classList.add("selected");
    });
  });

  document.getElementById("submitBtn").addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !message || !rating)
      return alert("Please fill all fields and give rating!");

    const feedback = { name, message, rating, date: new Date().toISOString() };
    await API.postFeedback(feedback);
    alert("Feedback submitted!");
    loadFeedback();
  });

  async function loadFeedback() {
    const data = await API.getFeedback();
    const list = document.getElementById("feedback-list");
    list.innerHTML = data.map(f => `
      <div class="feedback-item">
        <strong>${f.name}</strong> — ${"★".repeat(f.rating)}<br>
        ${f.message}
      </div>
    `).join("");
  }

  loadFeedback();
});
