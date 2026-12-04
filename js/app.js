const grid = document.querySelector("#game-grid");
const count = document.querySelector("#catalog-count");

const statusLabels = {
  available: "Disponible",
  released: "Disponible",
  beta: "Beta",
  coming_soon: "Próximamente",
  "coming-soon": "Próximamente",
  development: "En desarrollo"
};

function textValue(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function createCard(game) {
  const article = document.createElement("article");
  article.className = "game-card";

  const art = document.createElement("div");
  art.className = "game-art";

  if (game.portada) {
    const img = document.createElement("img");
    img.src = game.portada;
    img.alt = `Portada de ${textValue(game.nombre, "juego")}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.remove();
      addPlaceholder(art, game.nombre);
    };
    art.appendChild(img);
  } else {
    addPlaceholder(art, game.nombre);
  }

  const status = textValue(game.estado, "coming_soon").toLowerCase();
  const badge = document.createElement("span");
  badge.className = `status ${status.replaceAll("_", "-")}`;
  badge.textContent = statusLabels[status] || "En desarrollo";
  art.appendChild(badge);

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = textValue(game.nombre, "Proyecto sin título");

  const description = document.createElement("p");
  description.textContent = textValue(game.descripcion, "Más información próximamente.");

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const metadata = document.createElement("span");
  metadata.className = "release-date";
  const version = game.version ? `v${game.version}` : "";
  const genre = textValue(game.genero, "");
  metadata.textContent = [version, genre].filter(Boolean).join(" · ") || (game.fecha_lanzamiento || "");

  const link = document.createElement("a");
  link.className = "details-link";

  if (status === "available" || status === "released") {
    link.textContent = "Descargar ›";
    link.href = textValue(game.enlace_distribucion, "#");
  } else {
    link.textContent = "Más información ›";
    link.href = textValue(game.enlace_distribucion, "#");
  }

  if (link.href === "#") {
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", event => event.preventDefault());
  } else {
    link.target = "_blank";
    link.rel = "noreferrer";
  }

  bottom.append(metadata, link);
  body.append(title, description, bottom);
  article.append(art, body);
  return article;
}

function addPlaceholder(container, title) {
  const placeholder = document.createElement("div");
  placeholder.className = "art-placeholder";
  placeholder.textContent = textValue(title, "TRANSDERSAL");
  container.appendChild(placeholder);
}

async function loadCatalog() {
  try {
    const response = await fetch(`catalogo.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const games = data.juegos;

    if (!Array.isArray(games) || games.length === 0) {
      grid.innerHTML = '<p class="empty">Todavía no hay juegos en el catálogo.</p>';
      count.textContent = "0 proyectos";
      return;
    }

    grid.replaceChildren(...games.map(createCard));
    count.textContent = `${games.length} proyecto${games.length === 1 ? "" : "s"}`;
  } catch (error) {
    console.error("No se pudo cargar catalogo.json:", error);
    grid.innerHTML = '<p class="empty">No se pudo cargar el catálogo. Comprueba que catalogo.json esté junto a index.html y que contenga un arreglo llamado "juegos".</p>';
    count.textContent = "Catálogo no disponible";
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
loadCatalog();
