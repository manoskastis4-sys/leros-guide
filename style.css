function googleSearch(text){
  return "https://www.google.com/search?q="+encodeURIComponent(text+" Λέρος");
}

function render(){
  categoryList.innerHTML=lerosData.categories.map(x=>`
    <a class="card" target="_blank" href="${googleSearch(x.search)}">
      <strong>${x.icon}</strong><b>${x.title}</b><span>Δες επιλογές →</span>
    </a>`).join("");

  beachList.innerHTML=lerosData.beaches.map(x=>`
    <a class="card" target="_blank" href="${googleSearch(x.search)}">
      <b>🏖️ ${x.name}</b><span>${x.description}</span>
    </a>`).join("");

  hotelList.innerHTML=lerosData.hotels.map(x=>`
    <article class="card">
      <b>🏨 ${x.name}</b><span>${x.area}</span>
      <a target="_blank" href="${x.website}">Επίσημη σελίδα →</a>
      <a target="_blank" href="${googleSearch(x.name)}">Χάρτης →</a>
    </article>`).join("");

  attractionList.innerHTML=lerosData.attractions.map(x=>`
    <a class="card" target="_blank" href="${googleSearch(x.search)}">
      <b>🏛️ ${x.name}</b><span>Περισσότερες πληροφορίες →</span>
    </a>`).join("");
}

function searchSite(){
  const value=searchInput.value.trim();
  if(value) window.open(googleSearch(value),"_blank");
}

function toggleMenu(){
  document.querySelector(".menu").classList.toggle("open");
}

document.addEventListener("DOMContentLoaded",render);
