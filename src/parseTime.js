// «через 10 минут», «завтра 10:00», «15.12 18:30», «10m», «tomorrow 09:00» → Date (UTC)
// Վերադարձնում է null, եթե չի հասկացել։
// Ժամանակը ենթադրվում է ըստ Երևանի (UTC+4)։

const YEREVAN_OFFSET_MS = 4 * 60 * 60 * 1000;

function nowYerevan() {
  return new Date(Date.now() + YEREVAN_OFFSET_MS);
}

function yerevanToUTC(yerevanDate) {
  return new Date(yerevanDate.getTime() - YEREVAN_OFFSET_MS);
}

function parseTime(input) {
  if (!input) return null;
  const text = input.trim().toLowerCase();

  // 1. Պարզ՝ 10m, 2h, 3d
  const shortMatch = text.match(/^(\d+)\s*(m|h|d|м|ч|д)$/);
  if (shortMatch) {
    const n = parseInt(shortMatch[1], 10);
    const unit = shortMatch[2];
    const ms =
      unit === 'm' || unit === 'м' ? n * 60_000 :
      unit === 'h' || unit === 'ч' ? n * 3600_000 :
      n * 86_400_000;
    return new Date(Date.now() + ms);
  }

  // 2. «через N минут/часов/дней», «in N minutes», «N րոպե հետո» և այլն
  const relMatch = text.match(
    /^(?:через|in|)\s*(\d+)\s*(минут|минуты|минуту|минут|мин|minutes|minute|min|րոպե|ժամ|часа|часов|час|ч|hours|hour|h|дней|дня|день|д|days|day|d|օր)\s*(?:հետո|later)?$/
  );
  if (relMatch) {
    const n = parseInt(relMatch[1], 10);
    const u = relMatch[2];
    const minutes = ['минут', 'минуты', 'минуту', 'мин', 'minutes', 'minute', 'min', 'րոպե'];
    const hours = ['часа', 'часов', 'час', 'ч', 'hours', 'hour', 'h', 'ժամ'];
    const days = ['дней', 'дня', 'день', 'д', 'days', 'day', 'd', 'օր'];
    let ms = 0;
    if (minutes.includes(u)) ms = n * 60_000;
    else if (hours.includes(u)) ms = n * 3600_000;
    else if (days.includes(u)) ms = n * 86_400_000;
    if (ms > 0) return new Date(Date.now() + ms);
  }

  // 3. «завтра 10:00», «tomorrow 10:00», «վաղը 10:00»
  const tomMatch = text.match(/^(?:завтра|tomorrow|վաղը)\s+(\d{1,2}):(\d{2})$/);
  if (tomMatch) {
    const hh = parseInt(tomMatch[1], 10);
    const mm = parseInt(tomMatch[2], 10);
    if (hh < 24 && mm < 60) {
      const y = nowYerevan();
      y.setUTCDate(y.getUTCDate() + 1);
      y.setUTCHours(hh, mm, 0, 0);
      return yerevanToUTC(y);
    }
  }

  // 4. «сегодня 18:00», «today 18:00», «այսօր 18:00»
  const todayMatch = text.match(/^(?:сегодня|today|այսօր)\s+(\d{1,2}):(\d{2})$/);
  if (todayMatch) {
    const hh = parseInt(todayMatch[1], 10);
    const mm = parseInt(todayMatch[2], 10);
    if (hh < 24 && mm < 60) {
      const y = nowYerevan();
      y.setUTCHours(hh, mm, 0, 0);
      return yerevanToUTC(y);
    }
  }

  // 5. «15.12 18:30» կամ «15.12.2026 18:30»
  const dateMatch = text.match(/^(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\s+(\d{1,2}):(\d{2})$/);
  if (dateMatch) {
    const d = parseInt(dateMatch[1], 10);
    const m = parseInt(dateMatch[2], 10);
    let y = dateMatch[3] ? parseInt(dateMatch[3], 10) : nowYerevan().getUTCFullYear();
    if (y < 100) y += 2000;
    const hh = parseInt(dateMatch[4], 10);
    const mm = parseInt(dateMatch[5], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31 && hh < 24 && mm < 60) {
      const yerevan = new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
      return yerevanToUTC(yerevan);
    }
  }

  // 6. Միայն ժամ՝ «18:30» → այսօր (կամ վաղը, եթե անցել է)
  const timeOnly = text.match(/^(\d{1,2}):(\d{2})$/);
  if (timeOnly) {
    const hh = parseInt(timeOnly[1], 10);
    const mm = parseInt(timeOnly[2], 10);
    if (hh < 24 && mm < 60) {
      const y = nowYerevan();
      y.setUTCHours(hh, mm, 0, 0);
      let utc = yerevanToUTC(y);
      if (utc.getTime() <= Date.now()) {
        utc = new Date(utc.getTime() + 86_400_000);
      }
      return utc;
    }
  }

  return null;
}

module.exports = { parseTime };
