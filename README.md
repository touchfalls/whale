# touchfalls

Личный сайт-визитка со ссылками, мониторингом сервера и проектами.

На главной выделены модпак SE’s pack и заявка на сервер. Кино и формы связи собраны в разделе «Ещё». Старые ссылки вида `#watchlist` открывают нужный раздел.

## Что внутри
- **[links]** — Telegram, GitHub и Letterboxd в шапке.
- **[server]** — статус приватного Minecraft-сервера и заявка на вайтлист.
- **[proj]** — моды и проекты с Modrinth со счётчиком загрузок.
- **[github projects]** — публичные репозитории GitHub (`CONFIG.githubUser`, форки скрыты) с сортировкой: недавний коммит, популярность (звёзды), число коммитов. Данные кэшируются в `localStorage` на час из-за лимита GitHub API.
- **[se's pack]** — модпак со ссылкой на Modrinth, конвертером `.mrpack → .zip` для ручной установки и лениво загружаемым changelog версий.
- **[page info]** — дата последнего обновления сайта и последний коммит (GitHub API, репозиторий в `CONFIG.githubRepo`).
- **[recently watched]** — последние фильмы из дневника Letterboxd с постером, оценкой и датой (RSS через тот же worker).
- **[shoutbox]** — короткие сообщения посетителей. Бэкенд — Cloudflare Worker `worker/shoutbox.js` (D1 + Turnstile), адрес и ключ капчи в `CONFIG.shoutboxApi` / `CONFIG.turnstileSiteKey`. Деплой: `cd worker && npx wrangler d1 create shoutbox` (id вписать в `shoutbox.toml`), `npx wrangler d1 execute shoutbox --remote --file schema.sql -c shoutbox.toml`, `npx wrangler secret put TURNSTILE_SECRET -c shoutbox.toml`, `npx wrangler secret put ADMIN_TOKEN -c shoutbox.toml`, `npx wrangler deploy -c shoutbox.toml`. Удаление сообщения: `curl -X DELETE -H "Authorization: Bearer $ADMIN_TOKEN" <worker>/<id>`.
- **[srv-info]** — страница `/srv-info` (`srv-info/index.html`): описание сервера seven-eleven, Discord и анкета. Анкета шлёт `POST /apply` в тот же воркер, который отправляет её в Telegram. Для этого нужны секреты `TG_BOT_TOKEN` и `TG_CHAT_ID` (`npx wrangler secret put ... -c shoutbox.toml`).
- **Заявки и онлайн-график** — воркер хранит заявки в D1 (`applications`), в Telegram под каждой кнопки accept/reject (вебхук `/tg`), лимит 3 заявки в сутки с IP и запрет дубля ника. Через 90 дней после решения ежедневная задача очищает дополнительные сведения из D1 и сохраняет ник и решение. Сообщения в Telegram хранятся отдельно. Cron раз в 10 минут пишет онлайн сервера в `mc_samples`, `GET /mc-history` отдаёт последние 24 ч для графика.
- **[watchlist match]** — общие фильмы из watchlist двух пользователей Letterboxd: постер, страна, рейтинг, сюжет и кнопка PICK ANOTHER FILM. Страницы Letterboxd грузятся через Cloudflare Worker из папки `worker/` (адрес в `CONFIG.letterboxdProxy`, деплой: `cd worker && npx wrangler deploy`, проверка разметки Letterboxd: `sh worker/check.sh`).

## Как настроить
Настройки запросов и адрес сервера заданы в `CONFIG` в начале `app.js`. Постоянные ссылки также записаны в HTML.

Перед обновлением Worker для шутбокса выполнить из `worker/`:

```sh
npx wrangler d1 migrations apply shoutbox --remote -c shoutbox.toml
npx wrangler deploy -c shoutbox.toml
```

Для новой базы сначала применить `schema.sql`. Локальные проверки заявки, срока хранения и прокси запускаются из корня командой `node --test worker/check.test.mjs` (Node.js 22.13+).
