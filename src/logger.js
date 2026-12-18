// Պարզ logger՝ գրում է console-ին և data/bot.log ֆայլին։
// Մակարդակներ՝ info, warn, error։ Token-ը երբեք log չի գնում (sanitize)։

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const LOG_PATH = path.join(DATA_DIR, 'bot.log');

const TOKEN = process.env.BOT_TOKEN || '';

function sanitize(value) {
  const s = typeof value === 'string' ? value : JSON.stringify(value);
  if (TOKEN && s.includes(TOKEN)) return s.split(TOKEN).join('***');
  return s;
}

function stamp() {
  const d = new Date();
  const yerevan = new Date(d.getTime() + 4 * 60 * 60 * 1000);
  const y = yerevan.getUTCFullYear();
  const mo = String(yerevan.getUTCMonth() + 1).padStart(2, '0');
  const da = String(yerevan.getUTCDate()).padStart(2, '0');
  const hh = String(yerevan.getUTCHours()).padStart(2, '0');
  const mm = String(yerevan.getUTCMinutes()).padStart(2, '0');
  const ss = String(yerevan.getUTCSeconds()).padStart(2, '0');
  return `${y}-${mo}-${da} ${hh}:${mm}:${ss}`;
}

function format(level, msg, data) {
  const base = `[${stamp()}] ${level} ${sanitize(msg)}`;
  if (data === undefined) return base;
  return `${base} ${sanitize(data)}`;
}

function write(line) {
  try {
    fs.appendFileSync(LOG_PATH, line + '\n');
  } catch {
    // Եթե ֆայլը չի բացվում, log-ը չպետք է bot-ը խափանի
  }
}

function info(msg, data) {
  const line = format('INFO ', msg, data);
  console.log(line);
  write(line);
}

function warn(msg, data) {
  const line = format('WARN ', msg, data);
  console.warn(line);
  write(line);
}

function error(msg, data) {
  const line = format('ERROR', msg, data);
  console.error(line);
  write(line);
}

module.exports = { info, warn, error, sanitize, LOG_PATH };
