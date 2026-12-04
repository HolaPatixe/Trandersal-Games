const grid = document.querySelector("#game-grid");
const count = document.querySelector("#catalog-count");

const statusLabels = {
  available: "Disponible",
  released: "Disponible",
  beta: "Beta",
  coming_soon: "Próximamente",
  "coming-soon": "Próximamente",
  development: "En desarrollo",
  in_development: "En desarrollo",
  updating: "Actualizando",
  maintenance: "Mantenimiento",
  unavailable: "No disponible"
};

function textValue(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function firstText(game, keys, fallback = "") {
  for (const key of keys) {
    if (typeof game[key] === "string" && game[key].trim()) return game[key].trim();
  }
  return fallback;
}

function normalizeGame(game) {
  return {
    title: firstText(game, ["title", "nombre"], "Proyecto sin título"),
    shortTitle: firstText(game, ["shortTitle", "short_title"], ""),
    description: firstText(game, ["description", "descripcion"], "Más información próximamente."),
    status: firstText(game, ["status", "estado"], "coming_soon").toLowerCase(),
    image: firstText(game, ["image", "portada", "cover"], ""),
    url: firstText(game, ["url", "enlace_distribucion", "distribution_url"], ""),
    release: firstText(game, ["release", "fecha_lanzamiento", "version", "genero"], "")
  };
}

function addPlaceholder(container, title) {
  const placeholder = document.createElement("div");
  placeholder.className = "art-placeholder";
  placeholder.textContent = title || "TRANSDERSAL";
  container.appendChild(placeholder);
}

function createCard(rawGame) {
  const game = normalizeGame(rawGame);
  const article = document.createElement("article");
  article.className = "game-card";

  const art = document.createElement("div");
  art.className = "game-art";
  if (game.image) {
    const img = document.createElement("img");
    img.src = game.image;
    img.alt = `Portada de ${game.title}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.remove();
      addPlaceholder(art, game.shortTitle || game.title);
    };
    art.appendChild(img);
  } else {
    addPlaceholder(art, game.shortTitle || game.title);
  }

  const badge = document.createElement("span");
  badge.className = `status ${game.status.replace(/[^a-z0-9_-]/g, "-").replaceAll("_", "-")}`;
  badge.textContent = statusLabels[game.status] || "En desarrollo";
  art.appendChild(badge);

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.textContent = game.title;
  const description = document.createElement("p");
  description.textContent = game.description;

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const metadata = document.createElement("span");
  metadata.className = "release-date";
  metadata.textContent = game.release;

  const link = document.createElement("a");
  link.className = "details-link";
  const canDownload = ["available", "released"].includes(game.status) && game.url;
  link.textContent = canDownload ? "Descargar ›" : (game.status === "coming_soon" || game.status === "coming-soon" ? "Próximamente" : "Más información ›");
  if (game.url) {
    link.href = game.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", event => event.preventDefault());
  }

  bottom.append(metadata, link);
  body.append(title, description, bottom);
  article.append(art, body);
  return article;
}

async function loadCatalog() {
  try {
    const response = await fetch(`catalogo.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const games = Array.isArray(data.games) ? data.games : data.juegos;

    if (!Array.isArray(games) || games.length === 0) {
      grid.replaceChildren(Object.assign(document.createElement("p"), {
        className: "empty",
        textContent: "Todavía no hay proyectos en el catálogo."
      }));
      count.textContent = "0 proyectos";
      return;
    }

    grid.replaceChildren(...games.map(createCard));
    count.textContent = `${games.length} proyecto${games.length === 1 ? "" : "s"}`;
  } catch (error) {
    console.error("No se pudo cargar catalogo.json:", error);
    const notice = document.createElement("p");
    notice.className = "empty";
    notice.textContent = "No se pudo cargar el catálogo. Inténtalo de nuevo más tarde.";
    grid.replaceChildren(notice);
    count.textContent = "Catálogo no disponible";
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
loadCatalog();
