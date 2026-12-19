document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú móvil (hamburguesa)
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // 2. Filtro interactivo de facciones en factions.html
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".faction-card");

  if (filterBtns.length > 0 && cards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          if (filter === "all" || category === filter) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // 3. Respaldo elegante si aún falta alguna imagen en assets/
  const cardImages = document.querySelectorAll(".mc-card-img");
  cardImages.forEach((img) => {
    img.addEventListener("error", () => {
      img.style.background = "linear-gradient(135deg, #1f2b1c 0%, #141312 100%)";
      img.style.objectPosition = "-9999px";
    });
  });
});
