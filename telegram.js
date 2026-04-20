const tg = window.Telegram.WebApp;

if (tg) {
  tg.expand();
}

const BACKEND_URL = "https://mynewbot-sm45.onrender.com"; // ← ЗАМЕНИ

// =======================
// 👤 Получить пользователя
// =======================
async function getUser() {
  const res = await fetch(`${BACKEND_URL}/api/user`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      initData: tg.initData,
    }),
  });

  return await res.json();
}

// =======================
// 💰 Баланс
// =======================
async function getBalance() {
  const res = await fetch(`${BACKEND_URL}/api/balance`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      initData: tg.initData,
    }),
  });

  return await res.json();
}

// =======================
// 💳 Покупка
// =======================
async function buyCoins() {
  try {
    await fetch(`${BACKEND_URL}/api/pay`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        initData: tg.initData,
      }),
    });
  } catch (e) {
    console.error("Payment error:", e);
  }
}

// =======================
// 🔗 Делаем доступным в HTML
// =======================
window.buyCoins = buyCoins;
window.getBalance = getBalance;
window.getUser = getUser;

// =======================
// 🚀 АВТОЗАПУСК
// =======================
(async () => {
  if (!tg) return;

  const user = await getUser();
  console.log("USER:", user);

  const balance = await getBalance();
  console.log("BALANCE:", balance);
})();