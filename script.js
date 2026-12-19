document.addEventListener("DOMContentLoaded", function () {
  renderCategories();
  renderBeaches();
  renderHotels();
  renderExperiences();
  renderGallery();
});

function googleSearch(text) {
  return "https://www.google.com/search?q=" +
    encodeURIComponent(text + " Λέρος");
}

function mapsSearch(text) {
  return "https://www.google.com/maps/search/" +
    encodeURIComponent(text + " Λέρος");
}

function renderCategories() {
  const container = document.getElementById("categoryCards");

  container.innerHTML = lerosData.categories.map(category => `
    <a class="card category-card"
       href="${googleSearch(category[1])}"
       target="_blank"
       rel="noopener">
      <strong>${category[0]}</strong>
      <h3>${category[1]}</h3>
      <p>${category[2]}</p>
      <span>Εξερεύνηση →</span>
    </a>
  `).join("");
}

function renderBeaches() {
  const container = document.getElementById("beachCards");

  container.innerHTML = lerosData.beaches.map(beach => `
    <article class="card">
      <div class="card-icon">🏖️</div>
      <h3>${beach[0]}</h3>
      <p>${beach[1]}</p>
      <a class="button"
         href="${mapsSearch(beach[2])}"
         target="_blank"
         rel="noopener">
        Άνοιγμα χάρτη
      </a>
    </article>
  `).join("");
}

function renderHotels() {
  const container = document.getElementById("hotelCards");

  container.innerHTML = lerosData.hotels.map(hotel => `
    <article class="card hotel-card">
      <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
      <div class="card-content">
        <small>${hotel.area}</small>
        <h3>${hotel.name}</h3>
        <p>${hotel.description}</p>
        <a class="button"
           href="${hotel.website}"
           target="_blank"
           rel="noopener">
          Επίσημη σελίδα
        </a>
        <a class="text-link"
           href="${mapsSearch(hotel.name)}"
           target="_blank"
           rel="noopener">
          Δες στον χάρτη →
        </a>
      </div>
    </article>
  `).join("");
}

function renderExperiences() {
  const container = document.getElementById("experienceCards");

  container.innerHTML = lerosData.experiences.map(experience => `
    <article class="card">
      <div class="card-icon">${experience[0]}</div>
      <h3>${experience[1]}</h3>
      <p>${experience[2]}</p>
      <a class="button"
         href="${googleSearch(experience[3])}"
         target="_blank"
         rel="noopener">
        Περισσότερα
      </a>
    </article>
  `).join("");
}

function renderGallery() {
  const container = document.getElementById("galleryGrid");

  container.innerHTML = lerosData.gallery.map(photo => `
    <figure class="gallery-item">
      <img
        src="${photo[1]}"
        alt="${photo[0]}"
        loading="lazy"
        onclick="openImage('${photo[1]}','${photo[0]}')">
      <figcaption>${photo[0]}</figcaption>
    </figure>
  `).join("");
}

function searchLeros() {
  const input = document.getElementById("searchInput");
  const select = document.getElementById("categorySelect");

  const text = input.value.trim();
  const category = select.value;

  if (!text && !category) {
    alert("Γράψε τι ψάχνεις ή επίλεξε κατηγορία.");
    input.focus();
    return;
  }

  const query = text || category;
  window.open(googleSearch(query), "_blank");
}

function toggleMenu() {
  const menu = document.querySelector(".nav-links");

  if (menu) {
    menu.classList.toggle("open");
  }
}

function openImage(source, title) {
  const overlay = document.createElement("div");

  overlay.className = "image-modal";
  overlay.innerHTML = `
    <button class="close-modal" aria-label="Κλείσιμο">×</button>
    <img src="${source}" alt="${title}">
    <p>${title}</p>
  `;

  document.body.appendChild(overlay);

  overlay.addEventListener("click", function (event) {
    if (
      event.target === overlay ||
      event.target.classList.contains("close-modal")
    ) {
      overlay.remove();
    }
  });
}
