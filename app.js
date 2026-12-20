const libraryView = document.getElementById("library-view");
const playerView = document.getElementById("player-view");
const gameFrame = document.getElementById("game-frame");
const playerTitle = document.getElementById("player-title");
const backBtn = document.getElementById("back-btn");
const reloadBtn = document.getElementById("reload-btn");

let currentUrl = "";

async function loadGames() {
  const res = await fetch("games.json", { cache: "no-store" });
  const games = await res.json();
  libraryView.innerHTML = "";

  games.forEach((game) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h2>${game.title}</h2>
      <p>${game.description || ""}</p>
      <button class="btn" type="button">تشغيل</button>
    `;
    card.querySelector("button").addEventListener("click", () => openGame(game));
    libraryView.appendChild(card);
  });
}

function openGame(game) {
  currentUrl = game.entry;
  playerTitle.textContent = game.title;
  gameFrame.src = currentUrl;
  libraryView.classList.add("hidden");
  playerView.classList.remove("hidden");
  backBtn.classList.remove("hidden");
}

function closeGame() {
  gameFrame.src = "about:blank";
  currentUrl = "";
  playerView.classList.add("hidden");
  backBtn.classList.add("hidden");
  libraryView.classList.remove("hidden");
}

backBtn.addEventListener("click", closeGame);
reloadBtn.addEventListener("click", () => {
  if (!currentUrl) return;
  gameFrame.src = "about:blank";
  requestAnimationFrame(() => { gameFrame.src = currentUrl; });
});

loadGames().catch((err) => {
  libraryView.innerHTML = `<p>تعذر تحميل games.json: ${err.message}</p>`;
});
