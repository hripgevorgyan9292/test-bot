// Մուտքի կետ՝ գործարկում է bot-ը և scheduler-ը

require('./bot'); // ակտիվացնում է handlers-ը
const scheduler = require('./scheduler');
const log = require('./logger');

scheduler.start();

log.info('bot started (long polling). Ctrl+C՝ կանգնեցնելու համար։');
console.log('Log ֆայլ՝', log.LOG_PATH);

process.on('SIGINT', () => {
  log.info('shutting down (SIGINT)');
  process.exit(0);
});

process.on('unhandledRejection', (reason) => {
  log.error('unhandledRejection', { reason: String(reason) });
});
