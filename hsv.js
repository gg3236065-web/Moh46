// ✅ تعريف العناصر المشتركة
const hints = [
  "⚡ اللاعب الأسرع في أوروبا!",
  "🔥 هل يمكنك تجاوز هذا الرقم؟",
  "🎯 استخدم العملات لفتح تلميح إضافي!",
];

const flags = {
  "mbappe": "france.png",
  "haaland": "norway.png",
  "vinicius": "brazil.png",
};

const coinsElement = document.querySelector("#coins");
let coins = 10;

// ✅ وظيفة عرض التلميحات الديناميكية
function showHint() {
  const hintBox = document.querySelector("#hint-box");
  const randomHint = hints[Math.floor(Math.random() * hints.length)];
  hintBox.textContent = randomHint;
}

// ✅ وظيفة عرض علم اللاعب
function showFlag(playerId) {
  const flagBox = document.querySelector("#flag-box");
  const flagSrc = flags[playerId] || "default.png";
  flagBox.src = `assets/flags/${flagSrc}`;
}

// ✅ وظيفة خصم العملات عند استخدام تلميح
function useHint() {
  if (coins > 0) {
    coins--;
    coinsElement.textContent = coins;
    showHint();
  } else {
    alert("💸 لا تملك عملات كافية!");
  }
}

// ✅ وظيفة تحميل بيانات التحدي حسب الصفحة
function loadChallenge(pageId) {
  switch (pageId) {
    case "challenge-speed":
      initSpeedChallenge();
      break;
    case "challenge-skills":
      initSkillsChallenge();
      break;
    default:
      console.warn("📄 صفحة غير معروفة");
  }
}

// ✅ تحدي السرعة
function initSpeedChallenge() {
  const speedPlayers = ["mbappe", "haaland", "vinicius"];
  const playerList = document.querySelector("#player-list");

  speedPlayers.forEach(player => {
    const btn = document.createElement("button");
    btn.textContent = player.toUpperCase();
    btn.onclick = () => {
      showFlag(player);
      useHint();
    };
    playerList.appendChild(btn);
  });
}

// ✅ تحدي المهارات (مثال قابل للتوسيع)
function initSkillsChallenge() {
  const skillBox = document.querySelector("#skill-box");
  skillBox.textContent = "🧠 مهاراتك قيد التحدي!";
  showHint();
}

// ✅ بدء التشغيل حسب الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const pageId = document.body.dataset.page;
  coinsElement.textContent = coins;
  loadChallenge(pageId);
});