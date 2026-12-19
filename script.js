document.addEventListener("DOMContentLoaded", function () {
  renderCategories();
  renderBeaches();
  renderExperiences();
});

function googleSearch(text) {
  return "https://www.google.com/search?q=" +
    encodeURIComponent(text + " Λέρος");
}

function renderCategories() {
  const container = document.getElementById("categoryCards");

  container.innerHTML = lerosData.categories.map(item => `
    <a class="card" href="${googleSearch(item[1])}" target="_blank">
      <strong>${item[0]}</strong>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
      <span>Δες επιλογές →</span>
    </a>
  `).join("");
}

function renderBeaches() {
  const container = document.getElementById("beachCards");

  container.innerHTML = lerosData.beaches.map(item => `
    <article class="card">
      <div class="icon">🏖️</div>
      <h3>${item[0]}</h3>
      <p>${item[1]}</p>
      <a class="button" href="${item[2]}" target="_blank">
        Άνοιγμα χάρτη
      </a>
    </article>
  `).join("");
}

function renderExperiences() {
  const container = document.getElementById("experienceCards");

  container.innerHTML = lerosData.experiences.map(item => `
    <article class="card">
      <div class="icon">${item[0]}</div>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
      <a class="button" href="${item[3]}" target="_blank">
        Περισσότερα
      </a>
    </article>
  `).join("");
}

function searchLeros() {
  const text = document.getElementById("searchInput").value.trim();
  const category = document.getElementById("category").value;

  if (!text && !category) {
    alert("Γράψε τι ψάχνεις ή επίλεξε κατηγορία.");
    return;
  }

  const searchText = text || category;
  window.open(googleSearch(searchText), "_blank");
}

function toggleMenu() {
  const menu = document.querySelector(".menu");

  if (menu) {
    menu.classList.toggle("open");
  }
}
function renderPhotoGallery() {
  const gallery = document.getElementById("photoGallery");

  if (!gallery || !lerosData.photos) return;

  gallery.innerHTML = lerosData.photos.map(photo => `
    <article class="photo-card">
      <img src="${photo.image}" alt="${photo.title}" loading="lazy">
      <div>
        <span>${photo.category}</span>
        <h3>${photo.title}</h3>
        <small>
          ${photo.credit} ·
          <a href="${photo.source}" target="_blank" rel="noopener">
            Πηγή
          </a>
        </small>
      </div>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderPhotoGallery);
