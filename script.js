function searchGoogle() {
  const input = document.getElementById("search");
  const query = input.value.trim();

  if (!query) {
    alert("Γράψε τι ψάχνεις στη Λέρο.");
    input.focus();
    return;
  }

  const searchUrl =
    "https://www.google.com/search?q=" +
    encodeURIComponent(query + " Λέρος");

  window.open(searchUrl, "_blank");
}

function toggleMenu() {
  const menu = document.querySelector(".menu");

  if (!menu) return;

  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
    menu.style.flexDirection = "column";
    menu.style.position = "absolute";
    menu.style.top = "70px";
    menu.style.right = "6%";
    menu.style.padding = "18px";
    menu.style.borderRadius = "15px";
    menu.style.background = "#092f40";
    menu.style.boxShadow = "0 10px 30px #0005";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("search");

  if (input) {
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        searchGoogle();
      }
    });
  }

  const links = document.querySelectorAll(".menu a");

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = document.querySelector(".menu");

      if (window.innerWidth <= 700 && menu) {
        menu.style.display = "none";
      }
    });
  });
});
