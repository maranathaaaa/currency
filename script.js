const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const resultEl = document.getElementById("result");
const rateInfoEl = document.getElementById("rateInfo");

// === Load Currencies into Dropdowns ===
async function loadCurrencies() {
  try {
    const res = await fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json"
    );
    const currencies = await res.json();

    for (const code in currencies) {
      const name = currencies[code];
      const option1 = new Option(`${code.toUpperCase()} - ${name}`, code);
      const option2 = new Option(`${code.toUpperCase()} - ${name}`, code);
      fromSelect.add(option1);
      toSelect.add(option2);
    }

    // Set default values
    fromSelect.value = "usd";
    toSelect.value = "eur";
  } catch (err) {
    console.error("Error loading currencies:", err);
    resultEl.textContent = "⚠ Could not load currencies.";
  }
}

// === Convert Function ===
async function convert() {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    resultEl.textContent = "⚠ Please enter a valid amount.";
    rateInfoEl.textContent = "";
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  try {
    const res = await fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`
    );
    const data = await res.json();

    if (!data[from] || !data[from][to]) {
      resultEl.textContent = "❌ Conversion not available.";
      rateInfoEl.textContent = "";
      return;
    }

    const rate = data[from][to];
    const converted = (amount * rate).toFixed(4);

    rateInfoEl.textContent = `1 ${from.toUpperCase()} = ${rate} ${to.toUpperCase()} (today)`;
    resultEl.textContent = `${amount} ${from.toUpperCase()} = ${converted} ${to.toUpperCase()}`;
  } catch (err) {
    console.error("Conversion error:", err);
    resultEl.textContent = "⚠ Error fetching exchange rate.";
    rateInfoEl.textContent = "";
  }
}

// === Swap Currencies ===
function swapCurrencies() {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  convert();
}

// === Event Listeners ===
window.addEventListener("DOMContentLoaded", loadCurrencies);
convertBtn.addEventListener("click", convert);
swapBtn.addEventListener("click", swapCurrencies);
