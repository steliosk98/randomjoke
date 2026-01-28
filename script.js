document.addEventListener("DOMContentLoaded", () => {
    const jokeButton = document.querySelector("#joke-generator");
    const jokePlaceholderDiv = document.querySelector("#joke-placeholder");
    const jokePlaceholder = jokePlaceholderDiv?.querySelector("h1");
    const categoryButtons = document.querySelectorAll(".category-button");
  
    if (!jokeButton || !jokePlaceholder || categoryButtons.length === 0) {
      console.error("Missing required elements.");
      return;
    }
  
    let isButtonEnabled = true;
  
    function selectedCategory() {
      const selected = document.querySelector(".category-button.selected");
      return selected ? selected.getAttribute("data-category") : "";
    }
  
    function fetchNewJoke(category) {
      if (!isButtonEnabled) return;
  
      isButtonEnabled = false;
      jokeButton.disabled = true;
  
      const apiUrl = `https://v2.jokeapi.dev/joke/${encodeURIComponent(category)}?format=txt`;
  
      fetch(apiUrl)
        .then((res) => res.text())
        .then((data) => {
          jokePlaceholder.textContent = data;
        })
        .catch(() => {
          jokePlaceholder.textContent = "Failed to fetch a joke.";
        })
        .finally(() => {
          setTimeout(() => {
            isButtonEnabled = true;
            jokeButton.disabled = false;
          }, 1500); // faster feels better than 5s on a simple site
        });
    }
  
    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  
    jokeButton.addEventListener("click", () => {
      const cat = selectedCategory();
      if (cat) fetchNewJoke(cat);
    });
  });