// Interactividad básica para filtros del catálogo y formulario de demostración
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const catalogList = document.getElementById("catalog-list");
  const form = document.getElementById("resource-form");
  const feedback = document.getElementById("form-feedback");

  // Cerrar menú móvil al hacer clic en un enlace
  const navToggle = document.getElementById("nav-toggle");
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  // Filtrado por categoría
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      const cards = catalogList.querySelectorAll(".item-card");
      cards.forEach((card) => {
        const matches = category === "todos" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Agregar nuevo recurso dinámicamente al catálogo
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const titulo = document.getElementById("titulo").value.trim();
      const categoria = document.getElementById("categoria").value;
      const modalidad = document.getElementById("modalidad").value;
      const descripcion = document.getElementById("descripcion").value.trim();

      if (!titulo || !descripcion) return;

      const badgeClass =
        modalidad === "Intercambio"
          ? "badge-swap"
          : modalidad === "Préstamo"
          ? "badge-loan"
          : "badge-free";

      const catLabel = categoria.charAt(0).toUpperCase() + categoria.slice(1);

      const card = document.createElement("article");
      card.className = "item-card";
      card.dataset.category = categoria;
      card.innerHTML = `
        <div class="item-top">
          <span class="badge ${badgeClass}">${modalidad}</span>
          <span class="item-cat">${catLabel}</span>
        </div>
        <h3></h3>
        <p></p>
        <footer class="item-meta">
          <span>📍 Campus UTP</span>
          <span>Recién publicado</span>
        </footer>
      `;
      card.querySelector("h3").textContent = titulo;
      card.querySelector("p").textContent = descripcion;

      catalogList.prepend(card);
      form.reset();
      feedback.textContent = "✓ Recurso agregado al catálogo de demostración.";

      // Activar filtro "Todos" para que se vea inmediatamente
      filterButtons.forEach((b) => b.classList.remove("active"));
      const allBtn = document.querySelector('.filter-btn[data-filter="todos"]');
      if (allBtn) allBtn.click();
    });
  }
});
