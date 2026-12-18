const db = require('./db');
const { sendReminder, getLang } = require('./bot');
const log = require('./logger');

const INTERVAL_MS = Number(process.env.SCHEDULER_INTERVAL_MS) || 30_000;

function tick() {
  const now = new Date().toISOString();
  let rows;
  try {
    rows = db.dueReminders(now);
  } catch (e) {
    log.error('scheduler db error', { msg: e.message });
    return;
  }
  for (const r of rows) {
    const lang = getLang(r.chat_id);
    log.info('reminder fire', { id: r.id, chatId: r.chat_id });
    sendReminder(r.chat_id, r.text, lang).catch(e =>
      log.error('scheduler send error', { id: r.id, msg: e.message })
    );
    db.markSent(r.id);
  }
}

function start() {
  log.info('scheduler started', { interval_ms: INTERVAL_MS });
  tick(); // առաջին անգամ՝ անմիջապես
  return setInterval(tick, INTERVAL_MS);
}

module.exports = { start };
