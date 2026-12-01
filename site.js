(function () {
  const catalog = window.VB_CATALOG || [];
  const params = new URLSearchParams(window.location.search);

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const phone = (window.VB_CONFIG?.whatsapp || "").replace(/\D/g, "");
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    if (!phone) {
      link.setAttribute("aria-disabled", "true");
      link.title = "Contato disponível após configurar o número de WhatsApp.";
      link.removeAttribute("href");
      return;
    }
    const product = catalog.find((item) => item.slug === params.get("produto"));
    const message = product ? `Olá, Vanessa! Gostaria de saber mais sobre ${product.name}.` : "Olá, Vanessa! Gostaria de conhecer a curadoria.";
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  if (phone) document.querySelectorAll("[data-contact-note]").forEach((el) => { el.textContent = "Atendimento direto com Vanessa."; });

  const instagram = window.VB_CONFIG?.instagram || "";
  document.querySelectorAll("[data-instagram]").forEach((link) => {
    if (!instagram) {
      link.setAttribute("aria-disabled", "true");
      link.removeAttribute("href");
      return;
    }
    link.href = instagram;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  if (instagram) document.querySelectorAll("[data-instagram-note]").forEach((el) => { el.textContent = "Acompanhe as novidades da curadoria."; });

  const grid = document.getElementById("featured-products");
  if (grid) {
    const activeSlug = params.get("produto");
    const renderProducts = (category = "Todas") => {
      let products = category === "Todas" ? catalog : catalog.filter((item) => item.category === category);
      if (!grid.classList.contains("collection-grid")) {
        products = products.filter((item) => item.slug !== activeSlug).slice(0, 3);
      }
      grid.innerHTML = products.map((item) => `
      <article class="product-card${item.slug === activeSlug ? " is-current" : ""}">
        <a class="card-image" href="produto.html?produto=${encodeURIComponent(item.slug)}" aria-label="Conheça ${item.name}">
          <img src="${item.image}" alt="${item.alt}" loading="lazy">
          <span class="card-arrow" aria-hidden="true">↗</span>
        </a>
        <div class="card-meta"><span>${item.category}</span><span>${item.price}</span></div>
        <h3><a href="produto.html?produto=${encodeURIComponent(item.slug)}">${item.name}</a></h3>
      </article>`).join("");
    };
    renderProducts();
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((candidate) => {
          const selected = candidate === button;
          candidate.classList.toggle("is-active", selected);
          candidate.setAttribute("aria-pressed", String(selected));
        });
        renderProducts(button.dataset.filter);
      });
    });
  }

  if (document.querySelector("[data-product-name]")) {
    const item = catalog.find((entry) => entry.slug === params.get("produto")) || catalog[0];
    if (item) {
      document.title = `${item.name} — Vanessa Barreto`;
      const textTargets = {
        "[data-product-name]": item.name,
        "[data-product-category]": item.category,
        "[data-product-description]": item.description,
        "[data-product-material]": item.material,
        "[data-product-finish]": item.finish
      };
      Object.entries(textTargets).forEach(([selector, value]) => {
        document.querySelectorAll(selector).forEach((el) => { el.textContent = value; });
      });
      const price = document.querySelector("[data-product-price]");
      if (price) price.innerHTML = `${item.price} <small>preço demonstrativo</small>`;
      const image = document.querySelector("[data-product-image]");
      if (image) { image.src = item.image; image.alt = item.alt; }
      const gallery = document.querySelector("[data-product-gallery]");
      if (gallery && item.gallery?.length > 1) {
        gallery.innerHTML = item.gallery.map((photo, index) => `
          <button class="product-thumbnail${index === 0 ? " is-active" : ""}" type="button" data-gallery-index="${index}" aria-label="Ver imagem: ${photo.label}" aria-pressed="${index === 0}">
            <img src="${photo.image}" alt="" loading="lazy"><span>${photo.label}</span>
          </button>`).join("");
        gallery.querySelectorAll("[data-gallery-index]").forEach((button) => {
          button.addEventListener("click", () => {
            const selected = item.gallery[Number(button.dataset.galleryIndex)];
            image.src = selected.image;
            image.alt = selected.alt;
            gallery.querySelectorAll("[data-gallery-index]").forEach((candidate) => {
              const active = candidate === button;
              candidate.classList.toggle("is-active", active);
              candidate.setAttribute("aria-pressed", String(active));
            });
          });
        });
      } else if (gallery) {
        gallery.hidden = true;
        const note = document.querySelector("[data-gallery-note]");
        if (note) note.textContent = "Imagem editorial demonstrativa";
      }
      const contact = document.querySelector("[data-product-whatsapp]");
      if (contact) contact.dataset.whatsapp = "";
    }
  }
}());
