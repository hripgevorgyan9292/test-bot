const TelegramBot = require('node-telegram-bot-api');
const { t, normalizeLang, formatWhen, SUPPORTED } = require('./i18n');
const db = require('./db');
const { parseTime } = require('./parseTime');
const weather = require('./services/weather');
const currency = require('./services/currency');
const calendar = require('./services/calendar');
const log = require('./logger');

const TOKEN = process.env.BOT_TOKEN;
const DEFAULT_LANG = normalizeLang(process.env.DEFAULT_LANG);

if (!TOKEN) {
  log.error('BOT_TOKEN չկա .env ֆայլում։ Ստեղծիր token BotFather-ից և դիր այն .env-ում։');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

// chat_id → { step: 'await_when' | 'await_what', when?: Date }
const conversations = new Map();

// ---------- օգնական ֆունկցիաներ ----------

function getLang(chatId) {
  const user = db.ensureUser(chatId, DEFAULT_LANG);
  return user.lang;
}

function mainKeyboard(lang) {
  return {
    reply_markup: {
      keyboard: [
        [{ text: t(lang, 'btn_remind') }, { text: t(lang, 'btn_list') }],
        [{ text: t(lang, 'btn_weather') }, { text: t(lang, 'btn_currency') }],
        [{ text: t(lang, 'btn_calendar') }],
      ],
      resize_keyboard: true,
    },
  };
}

function langKeyboard() {
  return {
    reply_markup: {
      inline_keyboard: [[
        { text: '🇷🇺 Русский', callback_data: 'lang:ru' },
        { text: '🇦🇲 Հայերեն', callback_data: 'lang:hy' },
        { text: '🇬🇧 English', callback_data: 'lang:en' },
      ]],
    },
  };
}

async function safeSend(chatId, text, extra) {
  try {
    await bot.sendMessage(chatId, text, extra);
  } catch (e) {
    log.error('sendMessage error', { chatId, msg: e.message });
  }
}

// Արդյոք տեքստը որևէ կոճակի անուն է (ցանկացած լեզվով)
function matchButton(text) {
  for (const lang of SUPPORTED) {
    if (text === t(lang, 'btn_remind')) return 'remind';
    if (text === t(lang, 'btn_list')) return 'list';
    if (text === t(lang, 'btn_weather')) return 'weather';
    if (text === t(lang, 'btn_currency')) return 'currency';
    if (text === t(lang, 'btn_calendar')) return 'calendar';
  }
  return null;
}

// ---------- հրամաններ ----------

bot.onText(/^\/start\b/, async (msg) => {
  const chatId = msg.chat.id;
  db.ensureUser(chatId, DEFAULT_LANG);
  const lang = getLang(chatId);
  conversations.delete(chatId);
  log.info('command /start', { chatId, lang });
  await safeSend(chatId, t(lang, 'start'), mainKeyboard(lang));
});

bot.onText(/^\/help\b/, async (msg) => {
  const lang = getLang(msg.chat.id);
  log.info('command /help', { chatId: msg.chat.id, lang });
  await safeSend(msg.chat.id, t(lang, 'help'), mainKeyboard(lang));
});

bot.onText(/^\/lang\b/, async (msg) => {
  const lang = getLang(msg.chat.id);
  log.info('command /lang', { chatId: msg.chat.id, lang });
  await safeSend(msg.chat.id, t(lang, 'lang_pick'), langKeyboard());
});

bot.onText(/^\/cancel\b(?:\s+(\d+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const lang = getLang(chatId);

  // Եթե հիշեցման երկխոսության մեջ ենք՝ չեղարկել այն
  if (conversations.has(chatId) && !match[1]) {
    conversations.delete(chatId);
    await safeSend(chatId, t(lang, 'reminder_cancelled_dialog'), mainKeyboard(lang));
    return;
  }

  if (!match[1]) {
    await safeSend(chatId, t(lang, 'cancel_usage'));
    return;
  }
  const id = parseInt(match[1], 10);
  if (!Number.isInteger(id)) {
    await safeSend(chatId, t(lang, 'cancel_usage'));
    return;
  }
  const ok = db.cancelReminder(chatId, id);
  log.info('command /cancel', { chatId, id, ok });
  await safeSend(chatId, t(lang, ok ? 'cancel_ok' : 'cancel_not_found', { id }));
});

bot.onText(/^\/list\b/, async (msg) => {
  log.info('command /list', { chatId: msg.chat.id });
  await handleList(msg.chat.id);
});

bot.onText(/^\/remind(?:\s+(.+))?$/s, async (msg, match) => {
  const chatId = msg.chat.id;
  const lang = getLang(chatId);
  const rest = (match[1] || '').trim();
  if (!rest) {
    await safeSend(chatId, t(lang, 'remind_usage'));
    return;
  }
  // Վերցնում ենք առաջին 1-3 բառերը որպես ժամանակ, մնացածը՝ տեքստ
  // Փորձում ենք տարբեր բաժանումներ, վերցնում առաջին հաջողվածը
  const words = rest.split(/\s+/);
  let found = null;
  for (let take = Math.min(3, words.length); take >= 1 && !found; take--) {
    const timeStr = words.slice(0, take).join(' ');
    const text = words.slice(take).join(' ').trim();
    if (!text) continue;
    const when = parseTime(timeStr);
    if (when) found = { when, text };
  }
  if (!found) {
    await safeSend(chatId, t(lang, 'bad_time'));
    return;
  }
  if (found.when.getTime() <= Date.now()) {
    await safeSend(chatId, t(lang, 'past_time'));
    return;
  }
  const id = db.addReminder(chatId, found.text, found.when.toISOString());
  log.info('reminder saved (/remind)', { chatId, id, remind_at: found.when.toISOString() });
  await safeSend(
    chatId,
    t(lang, 'reminder_saved', { when: formatWhen(lang, found.when) }) + `\n(id #${id})`
  );
});

// ---------- լեզվի ընտրություն callback ----------

bot.on('callback_query', async (q) => {
  const chatId = q.message?.chat?.id;
  if (!chatId) return;
  const data = q.data || '';
  if (data.startsWith('lang:')) {
    const chosen = normalizeLang(data.slice('lang:'.length));
    db.ensureUser(chatId, DEFAULT_LANG);
    db.setUserLang(chatId, chosen);
    log.info('lang changed', { chatId, lang: chosen });
    try { await bot.answerCallbackQuery(q.id); } catch {}
    await safeSend(chatId, t(chosen, 'lang_saved'), mainKeyboard(chosen));
  }
});

// ---------- ցանկացած հաղորդագրություն ----------

bot.on('message', async (msg) => {
  if (!msg.text) return;
  if (msg.text.startsWith('/')) return; // հրամանները արդեն լսվել են

  const chatId = msg.chat.id;
  const lang = getLang(chatId);
  const text = msg.text.trim();
  log.info('message', { chatId, lang, text: text.slice(0, 120) });

  // Եթե երկխոսության մեջ ենք
  const conv = conversations.get(chatId);
  if (conv) {
    if (conv.step === 'await_when') {
      const when = parseTime(text);
      if (!when) {
        await safeSend(chatId, t(lang, 'bad_time'));
        return;
      }
      if (when.getTime() <= Date.now()) {
        await safeSend(chatId, t(lang, 'past_time'));
        return;
      }
      conversations.set(chatId, { step: 'await_what', when });
      await safeSend(chatId, t(lang, 'ask_what'));
      return;
    }
    if (conv.step === 'await_what') {
      if (!text) {
        await safeSend(chatId, t(lang, 'empty_text'));
        return;
      }
      const id = db.addReminder(chatId, text, conv.when.toISOString());
      conversations.delete(chatId);
      log.info('reminder saved (dialog)', { chatId, id, remind_at: conv.when.toISOString() });
      await safeSend(
        chatId,
        t(lang, 'reminder_saved', { when: formatWhen(lang, conv.when) }) + `\n(id #${id})`,
        mainKeyboard(lang)
      );
      return;
    }
  }

  // Արդյոք կոճակի տեքստ է
  const btn = matchButton(text);
  if (btn) log.info('button pressed', { chatId, btn });
  if (btn === 'remind') {
    conversations.set(chatId, { step: 'await_when' });
    await safeSend(chatId, t(lang, 'ask_when'));
    return;
  }
  if (btn === 'list') { await handleList(chatId); return; }
  if (btn === 'weather') { await handleWeather(chatId); return; }
  if (btn === 'currency') { await handleCurrency(chatId); return; }
  if (btn === 'calendar') { await handleCalendar(chatId); return; }

  // Ուրիշ դեպքում՝ ցույց ենք տալիս help-ը
  await safeSend(chatId, t(lang, 'help'), mainKeyboard(lang));
});

// ---------- handler ֆունկցիաներ ----------

async function handleList(chatId) {
  const lang = getLang(chatId);
  const rows = db.listReminders(chatId);
  if (rows.length === 0) {
    await safeSend(chatId, t(lang, 'list_empty'));
    return;
  }
  const lines = [t(lang, 'list_title'), ''];
  for (const r of rows) {
    const when = formatWhen(lang, new Date(r.remind_at));
    lines.push(t(lang, 'list_item', { id: r.id, when, text: r.text }));
    lines.push('');
  }
  await safeSend(chatId, lines.join('\n').trim());
}

async function handleWeather(chatId) {
  const lang = getLang(chatId);
  try {
    const w = await weather.fetchWeather();
    log.info('weather ok', { chatId, temp: w.temp, code: w.code });
    const desc = weather.describe(w.code, lang);
    const title = t(lang, 'weather_title');
    const body = t(lang, 'weather_line', { temp: w.temp, wind: w.wind, desc });
    await safeSend(chatId, title + '\n\n' + body);
  } catch (e) {
    log.error('weather error', { chatId, msg: e.message });
    await safeSend(chatId, t(lang, 'weather_error'));
  }
}

async function handleCurrency(chatId) {
  const lang = getLang(chatId);
  try {
    const rates = await currency.fetchRates();
    log.info('currency ok', { chatId, count: rates.length });
    const lines = [t(lang, 'currency_title'), ''];
    for (const { code, rate } of rates) {
      lines.push(t(lang, 'currency_line', { code, rate }));
    }
    await safeSend(chatId, lines.join('\n'));
  } catch (e) {
    log.error('currency error', { chatId, msg: e.message });
    await safeSend(chatId, t(lang, 'currency_error'));
  }
}

async function handleCalendar(chatId) {
  const lang = getLang(chatId);
  try {
    const items = await calendar.fetchUpcoming();
    log.info('calendar ok', { chatId, count: items.length });
    if (items.length === 0) {
      await safeSend(chatId, t(lang, 'calendar_none'));
      return;
    }
    const lines = [t(lang, 'calendar_title'), ''];
    for (const h of items) {
      const [y, m, d] = h.date.split('-');
      const name = lang === 'en' ? h.nameEn : h.name;
      lines.push(`${d}.${m}.${y} — ${name}`);
    }
    await safeSend(chatId, lines.join('\n'));
  } catch (e) {
    log.error('calendar error', { chatId, msg: e.message });
    await safeSend(chatId, t(lang, 'calendar_error'));
  }
}

// ---------- scheduler-ի համար արտահանում ----------

async function sendReminder(chatId, text, lang) {
  await safeSend(chatId, t(lang, 'reminder_fire', { text }));
}

bot.on('polling_error', (e) => {
  log.error('polling error', { msg: e.message });
});

module.exports = { bot, sendReminder, getLang };
