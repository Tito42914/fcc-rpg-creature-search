const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const resultDiv = document.getElementById("result");
const typesDiv = document.getElementById("types");

const nameEl = document.getElementById("creature-name");
const idEl = document.getElementById("creature-id");
const weightEl = document.getElementById("weight");
const heightEl = document.getElementById("height");

const imgEl = document.getElementById("creature-image");

const statEls = {
    hp: document.getElementById("hp"),
    attack: document.getElementById("attack"),
    defence: document.getElementById("defence"),
    specialAttack: document.getElementById("special-attack"),
    specialDefence: document.getElementById("special-defence"),
    speed: document.getElementById("speed"),
}

const API_BASE = "https://rpg-creature-api.freecodecamp.rocks/api/creature";

function hideResult() {
    resultDiv.style.display = "none"
}

function showResult() {
  resultDiv.style.display = "block";
}

function clearTypes() {
  typesDiv.innerHTML = "";
}

function clearStats() {
  statEls.hp.textContent = "";
  statEls.attack.textContent = "";
  statEls.defense.textContent = "";
  statEls.specialAttack.textContent = "";
  statEls.specialDefense.textContent = "";
  statEls.speed.textContent = "";
}

function setImage(spriteUrl) {
  if (spriteUrl) {
    imgEl.src = spriteUrl;
    imgEl.style.display = "block";
    return;
  }
  imgEl.src = "";
  imgEl.style.display = "none";
}

function normalizeTypeName(item) {
  if (typeof item === "string") return item.toUpperCase();
  if (item?.type?.name) return item.type.name.toUpperCase();
  if (item?.name) return item.name.toUpperCase();
  return String(item).toUpperCase();
}

function renderTypes(types) {
  if (!Array.isArray(types)) return;

  types.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = normalizeTypeName(item);
    typesDiv.appendChild(span);
  });
}

function renderStats(stats) {
  clearStats();

  if (Array.isArray(stats)) {
    stats.forEach((stat) => {
      const key = stat?.name;
      const value = stat?.base_stat;

      const el = key ? document.getElementById(key) : null;
      if (el && value !== undefined && value !== null) {
        el.textContent = value;
      }
    });
    return;
  }

  if (stats && typeof stats === "object") {
    statEls.hp.textContent = stats.hp ?? "";
    statEls.attack.textContent = stats.attack ?? "";
    statEls.defense.textContent = stats.defense ?? "";

    statEls.specialAttack.textContent =
      stats["special-attack"] ?? stats.specialAttack ?? "";

    statEls.specialDefense.textContent =
      stats["special-defense"] ?? stats.specialDefense ?? "";

    statEls.speed.textContent = stats.speed ?? "";
  }
}

function renderCreature(data) {
  nameEl.textContent = data.name;
  idEl.textContent = `#${data.id}`;
  weightEl.textContent = data.weight;
  heightEl.textContent = data.height;

  clearTypes();
  renderStats(data.stats);
  renderTypes(data.types);

  const spriteUrl = data?.sprites?.front_default;
  setImage(spriteUrl);

  showResult();
}

async function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) return;

  clearTypes();

  try {
    const response = await fetch(`${API_BASE}/${query.toLowerCase()}`);

    if (!response.ok) {
      alert("Creature not found");
      hideResult();
      return;
    }

    const data = await response.json();

    if (!data || data.error) {
      alert("Creature not found");
      hideResult();
      return;
    }

    renderCreature(data);
  } catch (err) {
    console.error("Search error:", err);
    alert("Creature not found");
    hideResult();
  }
}

searchButton.addEventListener("click", handleSearch);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});