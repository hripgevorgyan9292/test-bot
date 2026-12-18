<div align="center">

# 🔔 Reminder Bot

**Եռալեզու Telegram bot հիշեցումների և երեք հանրային API-ների համար**

Երևանի եղանակ ☀️ · Փոխարժեքներ դեպի AMD 💱 · Հայաստանի տոներ 📅

[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2022.13-43853d?logo=node.js&logoColor=white)](https://nodejs.org)
[![Telegram](https://img.shields.io/badge/Telegram-Bot_API-26A5E4?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![SQLite](https://img.shields.io/badge/SQLite-node:sqlite-003B57?logo=sqlite&logoColor=white)](https://nodejs.org/api/sqlite.html)
[![Languages](https://img.shields.io/badge/Languages-RU_%C2%B7_HY_%C2%B7_EN-orange)](#-լեզուներ)

</div>

---

## ✨ Առանձնահատկություններ

- 🔔 **Հիշեցումներ** — երկու քայլանի երկխոսություն կամ մեկ տող (`/remind 10m զանգել`)
- 🌍 **Եռալեզու** — ռուսերեն 🇷🇺, հայերեն 🇦🇲, անգլերեն 🇬🇧 (կենդանի փոխվող)
- 🌤 **Եղանակ** — Երևանի ներկա եղանակ՝ open-meteo-ից (10 ր cache)
- 💱 **Արժույթ** — USD · EUR · RUB · GBP → AMD (1 ժ cache)
- 📅 **Օրացույց** — Հայաստանի առաջիկա 5 պետական տոները
- 💾 **Մշտական պահում** — SQLite բազա, bot-ի վերագործարկումից հետո չի կորչում
- 📝 **Logging** — ամեն իրադարձությունը գրվում է `data/bot.log`-ում
- 🔒 **Անվտանգ** — token-ը միայն `.env`-ում, SQL prepared statements, token sanitize log-երից
- 🪶 **Նվազագույն** — Node 22-ի ներկառուցված `fetch` և `node:sqlite`, մեկ արտաքին կախվածություն

---

## 🎹 Ինտերֆեյս

Օգտատերը տեսնում է այսպիսի keyboard՝

```
┌─────────────────────┬─────────────────────┐
│   🔔 Напомнить      │  📋 Мои напоминания │
├─────────────────────┼─────────────────────┤
│   🌤 Погода         │  💱 Курсы валют     │
├─────────────────────┴─────────────────────┤
│              📅 Календарь                 │
└───────────────────────────────────────────┘
```

---

## 🚀 Գործարկում

### 1. Ստացիր token

Telegram-ում գտիր [@BotFather](https://t.me/BotFather), գրիր՝

```
/newbot
```

հետևիր քայլերին և պատճենիր token-ը (նման է `123456:ABC-DEF...`)։

### 2. Կարգավորիր միջավայրը

```powershell
git clone <քո-repo-ի-url>
cd "test bot"
copy .env.example .env
```

Բացիր `.env` ֆայլը և `BOT_TOKEN=`-ի կողքին գրիր քեզ տրված token-ը։

### 3. Տեղադրիր կախվածությունները

```powershell
npm install
```

### 4. Գործարկիր

```powershell
npm start
```

Զարգացման ռեժիմում (ավտոմատ վերագործարկում փոփոխությունների ժամանակ)՝

```powershell
npm run dev
```

Telegram-ում գտիր քո bot-ը, գրիր `/start` 🎉

---

## 📋 Հրամաններ

| Հրաման | Նկարագրություն | Օրինակ |
|---|---|---|
| `/start` | Ողջույն + ներքևի կոճակներ | `/start` |
| `/lang` | Փոխել լեզուն (🇷🇺 🇦🇲 🇬🇧) | `/lang` |
| `/remind <ժամանակ> <տեքստ>` | Արագ հիշեցում | `/remind 10m զանգել մամային` |
| `/list` | Ակտիվ հիշեցումների ցանկ | `/list` |
| `/cancel <id>` | Ջնջել հիշեցում | `/cancel 5` |
| `/help` | Օգնություն | `/help` |

### Ժամանակի ձևաչափեր

Bot-ը հասկանում է հետևյալ ձևերը (ժամանակը՝ Երևանի ըստ, UTC+4)՝

| Ձև | Նշանակություն |
|---|---|
| `10m`, `2h`, `3d` | այդքան ժամանակ հետո |
| `через 10 минут` · `in 10 minutes` · `10 րոպե հետո` | նույնը բառերով |
| `завтра 10:00` · `tomorrow 10:00` · `վաղը 10:00` | հաջորդ օրը այդ ժամին |
| `сегодня 18:00` · `today 18:00` · `այսօր 18:00` | այսօր այդ ժամին |
| `18:30` | ամենամոտ 18:30 |
| `15.12 18:30` | կոնկրետ ամսաթիվ |
| `15.12.2026 18:30` | կոնկրետ ամսաթիվ տարեթվով |

---

## 🌐 Հանրային API-ներ

Բոլորը **անվճար են** և **չեն պահանջում բանալի**։

| Կոճակ | API | Cache |
|---|---|---|
| 🌤 **Եղանակ** | [open-meteo.com](https://open-meteo.com) | 10 ր |
| 💱 **Արժույթ** | [open.er-api.com](https://open.er-api.com) | 1 ժ |
| 📅 **Օրացույց** | [Nager.Date](https://date.nager.at) | օրվա |

---

## 🌍 Լեզուներ

Bot-ը խոսում է **երեք լեզվով**, կենդանի փոխվող։ Օգտատերը սեղմում է `/lang`-ի վրա և ընտրում՝

- 🇷🇺 **Русский**
- 🇦🇲 **Հայերեն**
- 🇬🇧 **English**

Ընտրված լեզուն պահվում է SQLite-ում, որ օգտատերը ամեն անգամ չընտրի։ Նոր թարգմանություն ավելացնելու համար խմբագրիր [`src/i18n.js`](src/i18n.js)-ը։

---

## 📁 Նախագծի կառուցվածք

```
test bot/
├─ 📄 .env                      ← BOT_TOKEN (🚫 GitHub-ում չէ)
├─ 📄 .env.example              ← օրինակ՝ առանց արժեքների
├─ 📄 .gitignore
├─ 📄 package.json
├─ 📄 README.md                 ← դու հիմա այստեղ ես
│
├─ 📂 src/
│  ├─ index.js                  ← մուտքի կետ, գործարկում է bot + scheduler
│  ├─ bot.js                    ← handlers, հրամաններ, կոճակներ, երկխոսություններ
│  ├─ db.js                     ← SQLite migration և CRUD
│  ├─ scheduler.js              ← ամեն 30 վրկ՝ ժամկետավորված հիշեցումների ուղարկում
│  ├─ i18n.js                   ← 3 լեզվի թարգմանություններ
│  ├─ parseTime.js              ← ժամանակի ձևերի մեկնաբանում
│  ├─ logger.js                 ← console + ֆայլ logger
│  └─ 📂 services/
│     ├─ weather.js             ← open-meteo
│     ├─ currency.js            ← open.er-api.com
│     └─ calendar.js            ← Nager.Date
│
└─ 📂 data/                     ← 🚫 GitHub-ում չէ
   ├─ bot.db                    ← SQLite բազա (ինքնաստեղծվող)
   └─ bot.log                   ← log ֆայլ (ինքնաստեղծվող)
```

---

## 🛠 Տեխնոլոգիաներ

| Տեխնոլոգիա | Նպատակ |
|---|---|
| **Node.js ≥ 22.13** | Runtime (ներկառուցված `fetch`, `node:sqlite`) |
| **[node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api)** | Telegram Bot API wrapper (միակ արտաքին կախվածությունը) |
| **SQLite** (ներկառուցված `node:sqlite`) | Օգտատերեր + հիշեցումներ |
| **`--env-file-if-exists`** | `.env` ֆայլի բեռնում՝ առանց `dotenv`-ի |
| **Long polling** | Webhook պետք չէ, աշխատում է տեղական համակարգչի վրա |

---

## 🔒 Անվտանգություն

- 🔑 **`BOT_TOKEN`-ը միայն `.env`-ում է** — `.env`-ը [`.gitignore`](.gitignore)-ում է
- 🧹 **Token-ի sanitize** — log-երում `BOT_TOKEN`-ը ավտոմատ փոխարինվում է `***`-ով
- 🛡 **SQL prepared statements** — `db.prepare(...).run(?, ?)`, ոչ ուղիղ կոնկատենացիա
- 📥 **Plain text send** — օգտատիրոջ տեքստը ուղարկվում է առանց `parse_mode`-ի, որ `<`, `*` և այլն կոդ չդառնան
- 🚫 **`data/` թղթապանակը GitHub չի գնում** — բազան, log-ը, օգտատիրոջ հիշեցումները

---

## 📝 Logging

Ամեն իրադարձությունը գրվում է **և console, և `data/bot.log`** ֆայլ՝ Երևանի ժամանակով։

```
[2026-12-18 23:22:02] INFO  scheduler started {"interval_ms":30000}
[2026-12-18 23:22:02] INFO  bot started (long polling)
[2026-12-18 23:22:02] INFO  button pressed {"chatId":5815126363,"btn":"list"}
[2026-12-18 23:22:05] INFO  reminder saved (dialog) {"chatId":5815126363,"id":4}
```

Log-ը կենդանի դիտելու համար PowerShell-ում՝

```powershell
Get-Content data\bot.log -Tail 20 -Wait
```

---

## ❓ Հաճախ տրվող հարցեր

<details>
<summary><b>Bot-ը չի պատասխանում</b></summary>

- Ստուգիր՝ `BOT_TOKEN`-ը ճիշտ է դրված `.env`-ում
- Նայիր terminal-ի և `data/bot.log`-ի սխալները
- Telegram-ում մեկ ժամանակ մեկ bot-ի միայն **մեկ** instance կարող է polling անել։ Եթե տեսնում ես `409 Conflict`՝ նշանակում է ուրիշ տեղ էլ աշխատում է, փակիր այն։
</details>

<details>
<summary><b>Ինչպե՞ս նոր կոճակ ավելացնել</b></summary>

1. [`src/i18n.js`](src/i18n.js)-ում՝ ավելացրու տեքստը **երեք լեզվով** (`btn_...`)
2. [`src/bot.js`](src/bot.js)-ում՝ ավելացրու կոճակը `mainKeyboard`-ում
3. `matchButton`-ում՝ ավելացրու ճանաչում
4. Գրիր handler ֆունկցիա
</details>

<details>
<summary><b>Ինչպե՞ս փոխել քաղաքը եղանակի համար</b></summary>

[`src/services/weather.js`](src/services/weather.js)-ի վերևում փոխիր `LAT` և `LON` կոորդինատները։ `timezone=Asia/Yerevan`-ը նույնպես կարող ես փոխել։
</details>

<details>
<summary><b>Ինչպե՞ս ջնջել բոլոր հիշեցումները</b></summary>

Կանգնեցրու bot-ը, ջնջիր `data/bot.db` ֆայլը, հետո նորից գործարկիր՝ նոր դատարկ բազա ավտոմատ ստեղծվում է։
</details>

---

## 🤝 Աջակցություն

Եթե գտար սխալ կամ ուզում ես նոր բան ավելացնել՝ բացիր issue կամ pull request։

---

<div align="center">

Ստեղծված ❤️-ով Երևանում

</div>
