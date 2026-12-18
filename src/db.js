const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.join(__dirname, '..', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'bot.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    chat_id    INTEGER PRIMARY KEY,
    lang       TEXT NOT NULL DEFAULT 'ru'
                 CHECK (lang IN ('ru', 'hy', 'en')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS reminders (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    chat_id    INTEGER NOT NULL,
    text       TEXT NOT NULL,
    remind_at  TEXT NOT NULL,
    sent       INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_reminders_due
    ON reminders (sent, remind_at);
`);

// ---------- users ----------

function getUser(chatId) {
  return db.prepare('SELECT chat_id, lang FROM users WHERE chat_id = ?').get(chatId);
}

function ensureUser(chatId, defaultLang) {
  const row = getUser(chatId);
  if (row) return row;
  db.prepare('INSERT INTO users (chat_id, lang) VALUES (?, ?)').run(chatId, defaultLang);
  return { chat_id: chatId, lang: defaultLang };
}

function setUserLang(chatId, lang) {
  db.prepare('UPDATE users SET lang = ? WHERE chat_id = ?').run(lang, chatId);
}

// ---------- reminders ----------

function addReminder(chatId, text, remindAtISO) {
  const info = db.prepare(
    'INSERT INTO reminders (chat_id, text, remind_at) VALUES (?, ?, ?)'
  ).run(chatId, text, remindAtISO);
  return Number(info.lastInsertRowid);
}

function listReminders(chatId) {
  return db.prepare(`
    SELECT id, text, remind_at
      FROM reminders
     WHERE chat_id = ? AND sent = 0
     ORDER BY remind_at ASC
  `).all(chatId);
}

function cancelReminder(chatId, id) {
  const info = db.prepare(
    'DELETE FROM reminders WHERE id = ? AND chat_id = ? AND sent = 0'
  ).run(id, chatId);
  return info.changes > 0;
}

function dueReminders(nowISO) {
  return db.prepare(`
    SELECT id, chat_id, text
      FROM reminders
     WHERE sent = 0 AND remind_at <= ?
     ORDER BY remind_at ASC
     LIMIT 100
  `).all(nowISO);
}

function markSent(id) {
  db.prepare('UPDATE reminders SET sent = 1 WHERE id = ?').run(id);
}

module.exports = {
  getUser,
  ensureUser,
  setUserLang,
  addReminder,
  listReminders,
  cancelReminder,
  dueReminders,
  markSent,
};
