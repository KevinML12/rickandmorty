const apiBase = "https://rickandmortyapi.com/api/character";
let currentUrl = apiBase;

const charactersContainer = document.getElementById("charactersContainer");
const statusMessage = document.getElementById("statusMessage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const nameInput = document.getElementById("nameInput");
const statusSelect = document.getElementById("statusSelect");
const genderSelect = document.getElementById("genderSelect");
const searchBtn = document.getElementById("searchBtn");


function traducirEstado(estado) {
  const traducciones = {
    Alive: "Vivo",
    Dead: "Muerto",
    unknown: "Desconocido"
  };
  return traducciones[estado] || estado;
}

function traducirEspecie(especie) {
  const traducciones = {
    Human: "Humano",
    Alien: "Alienígena",
    Humanoid: "Humanoide",
    Robot: "Robot",
    Animal: "Animal",
    Cronenberg: "Cronenberg",
    Mythological: "Mitológico",
    unknown: "Desconocido"
  };
  return traducciones[especie] || especie;
}


function showMessage(msg) {
  statusMessage.textContent = msg;
}


function renderCharacters(characters) {
  charactersContainer.innerHTML = "";
  characters.forEach((char) => {
    const card = document.createElement("div");
  card.className = "bg-lime-100 text-black rounded-xl shadow-lg p-4 text-center border-4 border-lime-400 hover:scale-105 transition-transform duration-300";

    card.innerHTML = `
      <img src="${char.image}" alt="${char.name}" class="mx-auto rounded mb-2">
      <h2 class="font-bold text-xl">${char.name}</h2>
      <p><strong>Estado:</strong> ${traducirEstado(char.status)}</p>
      <p><strong>Especie:</strong> ${traducirEspecie(char.species)}</p>
    `;
    charactersContainer.appendChild(card);
  });
}


function buildApiUrl(page = 1) {
  const name = nameInput.value.trim();
  const status = statusSelect.value;
  const gender = genderSelect.value;

  let url = `${apiBase}/?page=${page}`;
  if (name) url += `&name=${encodeURIComponent(name)}`;
  if (status) url += `&status=${status}`;
  if (gender) url += `&gender=${gender}`;

  return url;
}


async function fetchCharacters(url) {
  try {
    showMessage("Cargando...");
    const res = await fetch(url);
    if (!res.ok) throw new Error("No se encontraron resultados");
    const data = await res.json();

    renderCharacters(data.results);
    showMessage("");

    prevBtn.disabled = !data.info.prev;
    nextBtn.disabled = !data.info.next;
    prevBtn.dataset.url = data.info.prev || "";
    nextBtn.dataset.url = data.info.next || "";

    currentUrl = url;
  } catch (err) {
    charactersContainer.innerHTML = "";
    showMessage("No se encontraron resultados.");
    prevBtn.disabled = true;
    nextBtn.disabled = true;
  }
}


searchBtn.addEventListener("click", () => {
  const url = buildApiUrl();
  fetchCharacters(url);
});


prevBtn.addEventListener("click", () => {
  if (prevBtn.dataset.url) fetchCharacters(prevBtn.dataset.url);
});
nextBtn.addEventListener("click", () => {
  if (nextBtn.dataset.url) fetchCharacters(nextBtn.dataset.url);
});

// 🚀 Inicio
fetchCharacters(currentUrl);
