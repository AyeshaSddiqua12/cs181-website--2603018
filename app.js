// Mobile menu
const nav = document.querySelector("#nav");
document.querySelector("#menu-btn").addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Dark mode, saved in localStorage
const themeBtn = document.querySelector("#theme-btn");
const setTheme = (isDark) => {
  document.body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
};
setTheme(localStorage.getItem("theme") === "dark");
themeBtn.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Current year in the footer
document.querySelector("#year").textContent = new Date().getFullYear();

// Gallery
const gallery = document.querySelector("#gallery");
if (gallery) {
  const status = document.querySelector("#status");
  const search = document.querySelector("#search");
  let items = [];
  let category = "All";

  const showItems = () => {
    const text = search.value.trim().toLowerCase();
    const matches = items.filter((item) =>
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(text));
    gallery.textContent = "";
    matches.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = `Crochet pattern picture for ${item.name}`;
      const title = document.createElement("h2");
      title.textContent = item.name;
      const info = document.createElement("p");
      info.textContent = `${item.category}, Rs. ${item.price}`;
      card.append(img, title, info);
      gallery.append(card);
    });
    status.textContent = matches.length === 0
      ? "No products found. Try another search."
      : `Showing ${matches.length} products.`;
  };

  const loadItems = async () => {
    try {
      const response = await fetch("data/items.json");
      if (!response.ok) {
        throw new Error("Request failed");
      }
      items = await response.json();
      showItems();
    } catch (error) {
      status.textContent = "Products could not load. Please refresh the page.";
    }
  };

  search.addEventListener("input", showItems);
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      category = button.dataset.category;
      showItems();
    });
  });
  loadItems();
}

// Form validation
const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#form-message");
    const fields = [...form.querySelectorAll("[required]")];
    const email = document.querySelector("#email").value.trim();
    if (fields.some((field) => field.value.trim() === "")) {
      message.textContent = "Please fill in every field.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = "Please enter a valid email, like name@example.com.";
    } else {
      const name = document.querySelector("#name").value.trim();
      message.textContent = `Thank you, ${name}. Your details are complete. This demo site does not send messages yet.`;
      form.reset();
    }
  });
}
