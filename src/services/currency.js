// AMD-ի նկատմամբ փոխարժեքներ (առանց API բանալի)
// open.er-api.com-ը վերադարձնում է 1 AMD → USD, մեզ պետք է 1 USD → AMD, ուրեմն 1/x

const CODES = ['USD', 'EUR', 'RUB', 'GBP'];
const URL = 'https://open.er-api.com/v6/latest/AMD';
const CACHE_MS = 60 * 60 * 1000;

let cache = { data: null, at: 0 };

async function fetchRates() {
  if (cache.data && Date.now() - cache.at < CACHE_MS) {
    return cache.data;
  }
  const res = await fetch(URL);
  if (!res.ok) throw new Error('currency http ' + res.status);
  const json = await res.json();
  if (!json.rates) throw new Error('currency no rates');
  const data = [];
  for (const code of CODES) {
    const r = json.rates[code];
    if (!r || r <= 0) continue;
    // r = 1 AMD → code, ուրեմն 1 code → AMD = 1 / r
    data.push({ code, rate: Math.round(1 / r) });
  }
  if (data.length === 0) throw new Error('currency empty');
  cache = { data, at: Date.now() };
  return data;
}

module.exports = { fetchRates };
