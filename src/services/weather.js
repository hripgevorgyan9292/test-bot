// Երևանի եղանակը open-meteo-ից (չունի API բանալի)
// Նույն մոտեցումը ինչ table-book-ի backend/server.js-ի եղանակի մասում

const LAT = 40.18;
const LON = 44.51;
const URL =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${LAT}&longitude=${LON}` +
  `&current=temperature_2m,weather_code,wind_speed_10m` +
  `&wind_speed_unit=ms&timezone=Asia/Yerevan`;
const CACHE_MS = 10 * 60 * 1000;

let cache = { data: null, at: 0 };

// WMO weather codes → emoji + 3 լեզու
const WMO = {
  0: { emoji: '☀️', ru: 'Ясно', hy: 'Պարզ', en: 'Clear' },
  1: { emoji: '🌤', ru: 'В основном ясно', hy: 'Հիմնականում պարզ', en: 'Mostly clear' },
  2: { emoji: '⛅', ru: 'Переменная облачность', hy: 'Փոփոխական ամպամածություն', en: 'Partly cloudy' },
  3: { emoji: '☁️', ru: 'Пасмурно', hy: 'Ամպամած', en: 'Overcast' },
  45: { emoji: '🌫', ru: 'Туман', hy: 'Մառախուղ', en: 'Fog' },
  48: { emoji: '🌫', ru: 'Иней/туман', hy: 'Մառախուղ', en: 'Rime fog' },
  51: { emoji: '🌦', ru: 'Морось', hy: 'Մանրամաղ անձրև', en: 'Light drizzle' },
  53: { emoji: '🌦', ru: 'Морось', hy: 'Մանրամաղ անձրև', en: 'Drizzle' },
  55: { emoji: '🌧', ru: 'Сильная морось', hy: 'Ուժեղ մանրամաղ', en: 'Dense drizzle' },
  61: { emoji: '🌧', ru: 'Небольшой дождь', hy: 'Թեթև անձրև', en: 'Light rain' },
  63: { emoji: '🌧', ru: 'Дождь', hy: 'Անձրև', en: 'Rain' },
  65: { emoji: '🌧', ru: 'Сильный дождь', hy: 'Ուժեղ անձրև', en: 'Heavy rain' },
  71: { emoji: '🌨', ru: 'Небольшой снег', hy: 'Թեթև ձյուն', en: 'Light snow' },
  73: { emoji: '🌨', ru: 'Снег', hy: 'Ձյուն', en: 'Snow' },
  75: { emoji: '❄️', ru: 'Сильный снег', hy: 'Ուժեղ ձյուն', en: 'Heavy snow' },
  77: { emoji: '🌨', ru: 'Снежная крупа', hy: 'Ձնահատիկ', en: 'Snow grains' },
  80: { emoji: '🌦', ru: 'Ливень', hy: 'Հեղեղ', en: 'Rain showers' },
  81: { emoji: '🌧', ru: 'Ливень', hy: 'Հեղեղ', en: 'Rain showers' },
  82: { emoji: '⛈', ru: 'Сильный ливень', hy: 'Ուժեղ հեղեղ', en: 'Heavy showers' },
  85: { emoji: '🌨', ru: 'Снегопад', hy: 'Ձնահեղեղ', en: 'Snow showers' },
  86: { emoji: '🌨', ru: 'Сильный снегопад', hy: 'Ուժեղ ձնահեղեղ', en: 'Heavy snow showers' },
  95: { emoji: '⛈', ru: 'Гроза', hy: 'Ամպրոպ', en: 'Thunderstorm' },
  96: { emoji: '⛈', ru: 'Гроза с градом', hy: 'Ամպրոպ կարկուտով', en: 'Thunderstorm with hail' },
  99: { emoji: '⛈', ru: 'Сильная гроза', hy: 'Ուժեղ ամպրոպ', en: 'Heavy thunderstorm' },
};

function describe(code, lang) {
  const w = WMO[code];
  if (!w) return '';
  return `${w.emoji} ${w[lang] || w.en}`;
}

async function fetchWeather() {
  if (cache.data && Date.now() - cache.at < CACHE_MS) {
    return cache.data;
  }
  const res = await fetch(URL);
  if (!res.ok) throw new Error('weather http ' + res.status);
  const json = await res.json();
  const c = json.current;
  if (!c) throw new Error('weather no current');
  const data = {
    temp: Math.round(c.temperature_2m),
    wind: Math.round(c.wind_speed_10m),
    code: c.weather_code,
  };
  cache = { data, at: Date.now() };
  return data;
}

module.exports = { fetchWeather, describe };
