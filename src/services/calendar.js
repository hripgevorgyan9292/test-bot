// Հայաստանի պետական տոները Nager.Date-ից (առանց բանալի)

const CACHE_MS = 24 * 60 * 60 * 1000;
let cache = { year: 0, data: null, at: 0 };

async function fetchYear(year) {
  const url = `https://date.nager.at/api/v3/PublicHolidays/${year}/AM`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('calendar http ' + res.status);
  const json = await res.json();
  if (!Array.isArray(json)) throw new Error('calendar bad shape');
  return json;
}

// Վերադարձնում է առաջիկա մինչև 5 տոն՝ ներառյալ հաջորդ տարվանը, եթե ներկա տարում չկան
async function fetchUpcoming() {
  const now = new Date();
  const year = now.getUTCFullYear();

  if (cache.data && cache.year === year && Date.now() - cache.at < CACHE_MS) {
    return cache.data;
  }

  const thisYear = await fetchYear(year);
  const today = now.toISOString().slice(0, 10);
  let upcoming = thisYear
    .filter(h => h.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (upcoming.length < 5) {
    try {
      const nextYear = await fetchYear(year + 1);
      upcoming = upcoming.concat(
        nextYear.sort((a, b) => a.date.localeCompare(b.date))
      );
    } catch {
      // ignore, եթե հաջորդ տարվանը դեռ չկա
    }
  }

  const data = upcoming.slice(0, 5).map(h => ({
    date: h.date,
    name: h.localName || h.name,
    nameEn: h.name,
  }));

  cache = { year, data, at: Date.now() };
  return data;
}

module.exports = { fetchUpcoming };
