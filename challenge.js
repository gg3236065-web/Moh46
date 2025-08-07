// ✅ بيانات اللاعبين
const players = [
  { name: "كيليان مبابي", alt: ["mbappe", "mababi", "كيليان", "مببي"], hint: "يلعب في باريس سان جيرمان" },
  { name: "أداما تراوري", alt: ["traore", "trawri", "اداما", "تراوري"], hint: "قوي بدنيًا ويلعب في ولفرهامبتون" },
  { name: "ميسون غرينوود", alt: ["greenwood", "grenwood", "غرينوود", "ميسون"], hint: "مهاجم شاب في مانشستر يونايتد" },
  { name: "آرون وان بيساكا", alt: ["wan bissaka", "bissaka", "بيساكا", "وان"], hint: "مدافع سريع جدًا" },
  { name: "فريد", alt: ["fred", "فريد"], hint: "لاعب وسط برازيلي" },
  { name: "فيل فودين", alt: ["foden", "fodin", "فودين", "فيل"], hint: "نجم مانشستر سيتي الشاب" },
  { name: "ألفونسو ديفيس", alt: ["davies", "davis", "ديفيس", "ألفونسو"], hint: "كندي يلعب في بايرن ميونيخ" },
  { name: "روميلو لوكاكو", alt: ["lukaku", "lokako", "لوكاكو", "روميلو"], hint: "مهاجم قوي وسريع" },
  { name: "إرلينغ هالاند", alt: ["haaland", "haland", "هالاند", "إرلينغ"], hint: "هداف بوروسيا دورتموند" },
  { name: "عثمان ديمبيلي", alt: ["dembele", "dembili", "ديمبيلي", "عثمان"], hint: "جناح برشلونة السريع" }
];

// ✅ الحالة
let revealed = Array(players.length).fill(false);
let coins = 20;

// ✅ عرض اللاعبين
function renderPlayers() {
  const container = document.getElementById("playerList");
  container.innerHTML = "";
  players.forEach((player, i) => {
    const div = document.createElement("div");
    div.className = "player" + (revealed[i] ? "" : " hidden");
    div.textContent = revealed[i] ? player.name : "";
    container.appendChild(div);
  });
}

// ✅ تنسيق النص
function normalize(text) {
  return text.toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, "")
    .trim();
}

// ✅ خوارزمية Levenshtein
function levenshtein(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

// ✅ التحقق من التشابه
function isSimilar(input, target) {
  const distance = levenshtein(input, target);
  const threshold = Math.floor(target.length * 0.4);
  return distance <= threshold;
}

// ✅ البحث الذكي
function searchPlayer() {
  const input = normalize(document.getElementById("searchInput").value);
  let found = false;

  players.forEach((player, i) => {
    const allNames = [normalize(player.name), ...player.alt.map(normalize)];
    if (!revealed[i]) {
      for (const name of allNames) {
        if (isSimilar(input, name)) {
          revealed[i] = true;
          coins += 2; // ✅ مكافأة عند اكتشاف لاعب
          document.getElementById("coinCount").textContent = coins;
          found = true;
          break;
        }
      }
    }
  });

  renderPlayers();
  if (!found) alert("❌ لم يتم العثور على لاعب بهذا الاسم");
}

// ✅ زر التلميح
function showHint() {
  if (coins < 5) {
    alert("❌ لا تملك عملات كافية");
    return;
  }
  const hiddenIndices = revealed.map((r, i) => !r ? i : null).filter(i => i !== null);
  if (hiddenIndices.length === 0) {
    alert("🎉 لقد كشفت جميع اللاعبين!");
    return;
  }
  const randomIndex = hiddenIndices[Math.floor(Math.random() * hiddenIndices.length)];
  document.getElementById("hintBox").textContent = `💡 تلميح: ${players[randomIndex].hint}`;
  coins -= 5;
  document.getElementById("coinCount").textContent = coins;
}

// ✅ تشغيل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  renderPlayers();
});