const $=id=>document.getElementById(id);
const search=t=>"https://www.google.com/search?q="+encodeURIComponent(t+" Λέρος");
const maps=t=>"https://www.google.com/maps/search/"+encodeURIComponent(t+" Λέρος");

function render(){
  $("categoryCards").innerHTML=lerosData.categories.map(x=>`
    <a class="card" href="${search(x[1])}" target="_blank" rel="noopener">
      <strong>${x[0]}</strong><h3>${x[1]}</h3>
      <p>${x[2]}</p><span>Εξερεύνηση →</span>
    </a>`).join("");

  $("beachCards").innerHTML=lerosData.beaches.map(x=>`
    <article class="card">
      <div class="card-icon">🏖️</div>
      <h3>${x[0]}</h3><p>${x[1]}</p>
      <a class="button" href="${maps(x[2])}" target="_blank" rel="noopener">
        Άνοιγμα χάρτη
      </a>
    </article>`).join("");

  $("hotelCards").innerHTML=lerosData.hotels.map(x=>`
    <article class="card">
      <img src="${x.image}" alt="${x.name}" loading="lazy">
      <div class="card-content">
        <small>${x.area}</small><h3>${x.name}</h3>
        <p>${x.description}</p>
        <a class="button" href="${x.website}" target="_blank" rel="noopener">
          Επίσημη σελίδα
        </a>
        <a class="text-link" href="${maps(x.name)}" target="_blank">
          Χάρτης →
        </a>
      </div>
    </article>`).join("");

  $("experienceCards").innerHTML=lerosData.experiences.map(x=>`
    <article class="card">
      <div class="card-icon">${x[0]}</div>
      <h3>${x[1]}</h3><p>${x[2]}</p>
      <a class="button" href="${search(x[3])}" target="_blank">
        Περισσότερα
      </a>
    </article>`).join("");

  $("galleryGrid").innerHTML=lerosData.gallery.map(x=>`
    <figure class="gallery-item">
      <img src="${x[1]}" alt="${x[0]}" loading="lazy"
      onclick="showImage('${x[1]}','${x[0]}')">
      <figcaption>${x[0]}</figcaption>
    </figure>`).join("");
}

function searchLeros(){
  const text=$("searchInput").value.trim();
  const category=$("categorySelect").value;
  const query=text||category;

  if(!query){
    alert("Γράψε τι ψάχνεις ή επίλεξε κατηγορία.");
    return;
  }

  window.open(search(query),"_blank");
}

function toggleMenu(){
  document.querySelector(".nav-links").classList.toggle("open");
}

function showImage(src,title){
  const modal=document.createElement("div");
  modal.className="image-modal";
  modal.innerHTML=`
    <button class="close-modal">×</button>
    <img src="${src}" alt="${title}">
    <p>${title}</p>
  `;

  document.body.appendChild(modal);
  modal.onclick=e=>{
    if(e.target===modal||e.target.className==="close-modal")
      modal.remove();
  };
}

document.addEventListener("DOMContentLoaded",render);
.text-link{
  margin:0 22px 20px;
  color:#a27a43;
  text-decoration:none;
  font-weight:700;
}

.image-modal{
  position:fixed;
  inset:0;
  z-index:50;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:15px;
  padding:20px;
  background:#183d4bed;
}

.image-modal img{
  max-width:92%;
  max-height:80vh;
  border-radius:18px;
}

.image-modal p{color:white}

.close-modal{
  position:absolute;
  top:18px;
  right:25px;
  border:0;
  background:none;
  color:white;
  font-size:40px;
  cursor:pointer;
}
