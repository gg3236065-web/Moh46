let coinCount = 20;
let revealedPlayers = [];

function updateCoins() {
  const coinElement = document.getElementById("coinCount");
  if (coinElement) {
    coinElement.textContent = coinCount;
  }
}

function renderPlayers() {
  const container = document.getElementById("playerList");
  if (!container || !window.players) return;

  container.innerHTML = "";
  players.forEach((player, index) => {
    const div = document.createElement("div");
    div.className = "player";
    if (revealedPlayers.includes(index)) {
      div.textContent = player.name;
    } else {
      div.textContent = "؟";
      div.classList.add("hidden");
    }
    container.appendChild(div);
  });
}

function searchPlayer() {
  const input = document.getElementById("searchInput");
  if (!input || !window.players) return;

  const query = input.value.trim().toLowerCase();
  let found = false;

  players.forEach((player, index) => {
    const allNames = [player.name.toLowerCase(), ...(player.alt || []).map(n => n.toLowerCase())];
    if (allNames.includes(query) && !revealedPlayers.includes(index)) {
      revealedPlayers.push(index);
      coinCount += 2;
      found = true;
    }
  });

  if (!found) {
    alert("❌ اللاعب غير موجود أو تم اكتشافه مسبقًا");
  }

  updateCoins();
  renderPlayers();
}

function showHint() {
  if (!window.players) return;

  if (coinCount < 5) {
    alert("💸 لا تملك عملات كافية للتلميح");
    return;
  }

  const hintBox = document.getElementById("hintBox");
  const hiddenIndexes = players.map((_, i) => i).filter(i => !revealedPlayers.includes(i));

  if (hiddenIndexes.length === 0) {
    if (hintBox) hintBox.textContent = "🎉 تم اكتشاف جميع اللاعبين!";
    return;
  }

  const randomIndex = hiddenIndexes[Math.floor(Math.random() * hiddenIndexes.length)];
  const hint = players[randomIndex].hint;

  if (hintBox) hintBox.textContent = "💡 تلميح: " + hint;
  coinCount -= 5;
  updateCoins();
}

// ✅ عند تحميل الصفحة
window.onload = function () {
  updateCoins();
  renderPlayers();
}   ;