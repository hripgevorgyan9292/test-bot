// Երեք լեզվով բոլոր տեքստերը մեկ տեղում
// Նման մոտեցում է table-book-ի frontend/src/i18n/translations.js-ին

const T = {
  ru: {
    start: 'Привет! Я бот-напоминалка.\n\nВыбери действие из меню ниже или напиши /help.',
    help:
      'Команды:\n' +
      '/start — главное меню\n' +
      '/lang — сменить язык\n' +
      '/remind <когда> <текст> — быстрое напоминание\n' +
      '/list — активные напоминания\n' +
      '/cancel <id> — удалить напоминание\n\n' +
      'Форматы времени:\n' +
      '  10m, 2h, 3d — через столько\n' +
      '  через 10 минут / через 2 часа\n' +
      '  завтра 10:00\n' +
      '  15.12 18:30 — конкретная дата\n' +
      '(время по Еревану)',
    lang_pick: 'Выбери язык:',
    lang_saved: 'Язык сохранён ✅',
    btn_remind: '🔔 Напомнить',
    btn_list: '📋 Мои напоминания',
    btn_weather: '🌤 Погода',
    btn_currency: '💱 Курсы валют',
    btn_calendar: '📅 Календарь',
    ask_when: 'Когда напомнить?\n\nПримеры: «через 10 минут», «завтра 10:00», «15.12 18:30»\n\n/cancel чтобы отменить.',
    ask_what: 'О чём напомнить? Напиши текст.',
    reminder_saved: 'Готово ✅\nНапомню {when}.',
    reminder_cancelled_dialog: 'Отменено.',
    reminder_fire: '🔔 Напоминание:\n\n{text}',
    bad_time: 'Не понял время. Попробуй ещё раз или /cancel.',
    past_time: 'Это время уже прошло. Напиши будущее время.',
    empty_text: 'Пустой текст. Напиши что-нибудь.',
    list_empty: 'У тебя пока нет напоминаний.',
    list_title: 'Твои напоминания:',
    list_item: '#{id} — {when}\n{text}',
    cancel_usage: 'Используй: /cancel <id>\nНомер можно увидеть в /list.',
    cancel_not_found: 'Напоминание #{id} не найдено.',
    cancel_ok: 'Напоминание #{id} удалено ✅',
    remind_usage: 'Используй: /remind <когда> <текст>\nНапример: /remind 10m позвонить маме',
    weather_title: 'Погода в Ереване',
    weather_line: '{temp}°C, ветер {wind} м/с\n{desc}',
    weather_error: 'Погода временно недоступна. Попробуй позже.',
    currency_title: 'Курсы валют → AMD',
    currency_line: '1 {code} = {rate} ֏',
    currency_error: 'Курсы временно недоступны. Попробуй позже.',
    calendar_title: 'Ближайшие праздники в Армении',
    calendar_none: 'Ближайших праздников нет.',
    calendar_error: 'Календарь временно недоступен. Попробуй позже.',
    month: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  },
  hy: {
    start: 'Բարև! Ես հիշեցումների bot եմ։\n\nԸնտրիր գործողություն ներքևի մենյուից կամ գրիր /help։',
    help:
      'Հրամաններ՝\n' +
      '/start — գլխավոր մենյու\n' +
      '/lang — փոխել լեզուն\n' +
      '/remind <երբ> <տեքստ> — արագ հիշեցում\n' +
      '/list — ակտիվ հիշեցումներ\n' +
      '/cancel <id> — ջնջել հիշեցումը\n\n' +
      'Ժամանակի ձևեր՝\n' +
      '  10m, 2h, 3d — այդքան ժամանակ հետո\n' +
      '  10 րոպե հետո / 2 ժամ հետո\n' +
      '  վաղը 10:00\n' +
      '  15.12 18:30 — կոնկրետ ամսաթիվ\n' +
      '(ժամանակը ըստ Երևանի)',
    lang_pick: 'Ընտրիր լեզուն՝',
    lang_saved: 'Լեզուն պահված է ✅',
    btn_remind: '🔔 Հիշեցում',
    btn_list: '📋 Իմ ցանկը',
    btn_weather: '🌤 Եղանակ',
    btn_currency: '💱 Արժույթ',
    btn_calendar: '📅 Օրացույց',
    ask_when: 'Ե՞րբ հիշեցնեմ։\n\nՕրինակ՝ «10 րոպե հետո», «վաղը 10:00», «15.12 18:30»\n\n/cancel՝ չեղարկելու համար։',
    ask_what: 'Ի՞նչ հիշեցնեմ։ Գրիր տեքստը։',
    reminder_saved: 'Պատրաստ է ✅\nԿհիշեցնեմ {when}։',
    reminder_cancelled_dialog: 'Չեղարկված է։',
    reminder_fire: '🔔 Հիշեցում՝\n\n{text}',
    bad_time: 'Չհասկացա ժամանակը։ Փորձիր նորից կամ /cancel։',
    past_time: 'Այդ ժամանակն արդեն անցել է։ Գրիր ապագա ժամանակ։',
    empty_text: 'Դատարկ տեքստ։ Գրիր մի բան։',
    list_empty: 'Դեռ հիշեցումներ չկան։',
    list_title: 'Քո հիշեցումները՝',
    list_item: '#{id} — {when}\n{text}',
    cancel_usage: 'Օգտագործիր՝ /cancel <id>\nՀամարը երևում է /list-ում։',
    cancel_not_found: '#{id} հիշեցումը չգտնվեց։',
    cancel_ok: '#{id} հիշեցումը ջնջված է ✅',
    remind_usage: 'Օգտագործիր՝ /remind <երբ> <տեքստ>\nՕրինակ՝ /remind 10m զանգել մամային',
    weather_title: 'Եղանակը Երևանում',
    weather_line: '{temp}°C, քամի {wind} մ/վրկ\n{desc}',
    weather_error: 'Եղանակը ժամանակավոր անհասանելի է։ Փորձիր ավելի ուշ։',
    currency_title: 'Փոխարժեքներ → AMD',
    currency_line: '1 {code} = {rate} ֏',
    currency_error: 'Փոխարժեքները ժամանակավոր անհասանելի են։ Փորձիր ավելի ուշ։',
    calendar_title: 'Հայաստանի առաջիկա տոները',
    calendar_none: 'Առաջիկա տոներ չկան։',
    calendar_error: 'Օրացույցը ժամանակավոր անհասանելի է։ Փորձիր ավելի ուշ։',
    month: ['հնվ', 'փտր', 'մրտ', 'ապր', 'մյս', 'հնս', 'հլս', 'օգս', 'սպտ', 'հկտ', 'նոյ', 'դեկ'],
  },
  en: {
    start: 'Hi! I am a reminder bot.\n\nPick an action from the menu below or type /help.',
    help:
      'Commands:\n' +
      '/start — main menu\n' +
      '/lang — change language\n' +
      '/remind <when> <text> — quick reminder\n' +
      '/list — active reminders\n' +
      '/cancel <id> — delete a reminder\n\n' +
      'Time formats:\n' +
      '  10m, 2h, 3d — in that much time\n' +
      '  in 10 minutes / in 2 hours\n' +
      '  tomorrow 10:00\n' +
      '  15.12 18:30 — a specific date\n' +
      '(time in Yerevan)',
    lang_pick: 'Pick a language:',
    lang_saved: 'Language saved ✅',
    btn_remind: '🔔 Remind',
    btn_list: '📋 My reminders',
    btn_weather: '🌤 Weather',
    btn_currency: '💱 Currencies',
    btn_calendar: '📅 Calendar',
    ask_when: 'When should I remind you?\n\nExamples: "in 10 minutes", "tomorrow 10:00", "15.12 18:30"\n\n/cancel to cancel.',
    ask_what: 'What should I remind you about? Type the text.',
    reminder_saved: 'Done ✅\nI will remind you {when}.',
    reminder_cancelled_dialog: 'Cancelled.',
    reminder_fire: '🔔 Reminder:\n\n{text}',
    bad_time: 'I did not understand the time. Try again or /cancel.',
    past_time: 'That time is already in the past. Give a future time.',
    empty_text: 'Empty text. Write something.',
    list_empty: 'You have no reminders yet.',
    list_title: 'Your reminders:',
    list_item: '#{id} — {when}\n{text}',
    cancel_usage: 'Use: /cancel <id>\nYou can see the id in /list.',
    cancel_not_found: 'Reminder #{id} not found.',
    cancel_ok: 'Reminder #{id} deleted ✅',
    remind_usage: 'Use: /remind <when> <text>\nExample: /remind 10m call mom',
    weather_title: 'Weather in Yerevan',
    weather_line: '{temp}°C, wind {wind} m/s\n{desc}',
    weather_error: 'Weather is temporarily unavailable. Try later.',
    currency_title: 'Exchange rates → AMD',
    currency_line: '1 {code} = {rate} ֏',
    currency_error: 'Rates are temporarily unavailable. Try later.',
    calendar_title: 'Upcoming public holidays in Armenia',
    calendar_none: 'No upcoming holidays.',
    calendar_error: 'Calendar is temporarily unavailable. Try later.',
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
};

const SUPPORTED = ['ru', 'hy', 'en'];

function normalizeLang(lang) {
  return SUPPORTED.includes(lang) ? lang : 'ru';
}

function t(lang, key, vars = {}) {
  const dict = T[normalizeLang(lang)];
  let value = dict[key];
  if (value === undefined) return key;
  for (const [k, v] of Object.entries(vars)) {
    value = value.replaceAll('{' + k + '}', String(v));
  }
  return value;
}

function monthName(lang, index) {
  return T[normalizeLang(lang)].month[index] || '';
}

// Երևանի ժամային գոտու մեջ ֆորմատավորում
function formatWhen(lang, date) {
  const yerevan = new Date(date.getTime() + 4 * 60 * 60 * 1000);
  const day = yerevan.getUTCDate();
  const mon = monthName(lang, yerevan.getUTCMonth());
  const hh = String(yerevan.getUTCHours()).padStart(2, '0');
  const mm = String(yerevan.getUTCMinutes()).padStart(2, '0');
  return `${day} ${mon}, ${hh}:${mm}`;
}

module.exports = { t, normalizeLang, formatWhen, SUPPORTED };
