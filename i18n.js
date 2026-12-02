/** Локализация главной страницы: язык берётся из настроек браузера (ru / en), по умолчанию en. */
const I18N = {
    en: {
        pageTitle: "touchfalls — SE’s pack, Minecraft mods & server",
        landingSubtitle: "projects", links: "Links", language: "Switch to Russian", theme: "Dark theme", more: "More",
        packDescription: "A Minecraft modpack for the seven-eleven server.", downloadsLabel: "Modrinth downloads",
        packVersions: "Versions on Modrinth", downloadPack: "Download modpack",
        joinDescription: "A private Minecraft server for friends and friends of friends.", applyToServer: "Apply to join",
        serverAddress: "Server address", whitelistRequired: "Whitelist required.", copyAddress: "Copy address",
        addressCopied: "Address copied.", copyFailed: "Copy the address manually.",
        server: "server", srvDesc: "private minecraft server for friends and friends of their friends", status: "status",
        wlTg: "apply for whitelist via telegram ↗",
        shoutbox: "shoutbox", send: "send", nick: "nick", message: "message",
        letterbox: "letterbox", privateMessage: "private message", lbDesc: "anonymous private message, goes straight to my telegram and is not shown here", lbPh: "say something :3",
        wlTitle: "letterboxd watchlist match", wlUser1: "letterboxd username #1", wlUser2: "letterboxd username #2", wlFind: "find matches",
        recent: "recently watched", loadingDiary: "[loading diary...]", projects: "modrinth projects", loadingProjects: "[loading projects...]",
        converterSub: "for manual installation into the Minecraft folder", open: "open ↗", showCl: "show changelog", hideCl: "hide changelog",
        loadingCl: "[loading changelog...]", pageInfo: "page info",
        checking: "[checking...]", offline: "[offline]", online: "[online]", hidden: "player names are hidden by the server", none: "nobody online right now",
        noProjects: '[no projects found for "{u}"]', noDesc: "No description provided.", projErr: "[error loading projects from modrinth]",
        clErr: "[error loading changelog — try again]", clPrivate: "[changelog is not public yet]",
        clPrivateDesc: "Modrinth will make it available here automatically after the project is approved and its versions are public.",
        noVersions: "[no public versions yet]", untitled: "Untitled version", noClText: "No changelog was provided for this version.",
        badUser: "[usernames can contain only letters, digits and _]", loadingWl: "[loading watchlists...{p}{w}]", pages: " {l}/{t} pages",
        rateLimit: " — proxy rate limit, waiting...", userNotFound: '[letterboxd user "{u}" not found]', wlEmpty: '[watchlist of "{u}" is empty or private]',
        noCommon: "[no common films — {a} vs {b} in watchlists]", wlErr: "[error loading watchlists from letterboxd — try again]",
        loadingFilm: '[loading "{n}"...]', unknownCountry: "unknown country", noSynopsis: "No synopsis on Letterboxd.", matchOf: "match {i} of {n}",
        pick: "PICK ANOTHER FILM", diaryEmpty: "[diary is empty]", diaryErr: "[error loading diary from letterboxd]",
        updated: "updated", commit: "commit", source: "source",
        count: "nick {a}/{b} · message {c}/{d}", unavailable: "[unavailable]", captcha: "pass the captcha first", failed: "failed", sentOk: "sent ✓",
        history: "last 24h", ghProjects: "github projects", loadingGh: "[loading repositories...]", ghErr: "[error loading repositories from github]", sortRecent: "recent", sortPopular: "popular", sortCommits: "commits", commitsN: "{n} commits"
    },
    ru: {
        pageTitle: "touchfalls — модпак SE’s pack, моды и сервер Minecraft",
        landingSubtitle: "проекты", links: "Ссылки", language: "Переключить на английский", theme: "Тёмная тема", more: "Ещё",
        packDescription: "Модпак Minecraft для игры на сервере seven-eleven.", downloadsLabel: "Загрузки на Modrinth",
        packVersions: "Версии на Modrinth", downloadPack: "Скачать модпак",
        joinDescription: "Приватный Minecraft-сервер для друзей и друзей их друзей.", applyToServer: "Подать заявку",
        serverAddress: "Адрес сервера", whitelistRequired: "Для входа нужен вайтлист.", copyAddress: "Скопировать адрес",
        addressCopied: "Адрес скопирован.", copyFailed: "Скопируйте адрес вручную.",
        server: "сервер", srvDesc: "приватный майнкрафт-сервер для друзей и друзей их друзей", status: "статус",
        wlTg: "заявка в вайтлист через телеграм ↗",
        shoutbox: "шутбокс", send: "отправить", nick: "ник", message: "сообщение",
        letterbox: "письмо", privateMessage: "личное сообщение", lbDesc: "анонимное личное сообщение, уходит прямо мне в телеграм и здесь не показывается", lbPh: "напиши что-нибудь :3",
        wlTitle: "совпадения вотчлистов letterboxd", wlUser1: "ник на letterboxd #1", wlUser2: "ник на letterboxd #2", wlFind: "найти совпадения",
        recent: "недавно просмотрено", loadingDiary: "[загрузка дневника...]", projects: "проекты на modrinth", loadingProjects: "[загрузка проектов...]",
        converterSub: "для ручной установки в папку Minecraft", open: "открыть ↗", showCl: "показать changelog", hideCl: "скрыть changelog",
        loadingCl: "[загрузка changelog...]", pageInfo: "о странице",
        checking: "[проверка...]", offline: "[оффлайн]", online: "[онлайн]", hidden: "сервер скрывает ники игроков", none: "сейчас никого нет онлайн",
        noProjects: '[проекты для "{u}" не найдены]', noDesc: "Описание не указано.", projErr: "[ошибка загрузки проектов с modrinth]",
        clErr: "[ошибка загрузки changelog — попробуй ещё раз]", clPrivate: "[changelog пока не опубликован]",
        clPrivateDesc: "Modrinth покажет его здесь автоматически, когда проект будет одобрен, а версии станут публичными.",
        noVersions: "[публичных версий пока нет]", untitled: "Версия без названия", noClText: "Для этой версии changelog не указан.",
        badUser: "[ник может содержать только буквы, цифры и _]", loadingWl: "[загрузка вотчлистов...{p}{w}]", pages: " {l}/{t} стр.",
        rateLimit: " — лимит прокси, жду...", userNotFound: '[пользователь letterboxd "{u}" не найден]', wlEmpty: '[вотчлист "{u}" пуст или закрыт]',
        noCommon: "[общих фильмов нет — {a} и {b} в вотчлистах]", wlErr: "[ошибка загрузки вотчлистов с letterboxd — попробуй ещё раз]",
        loadingFilm: '[загрузка "{n}"...]', unknownCountry: "страна неизвестна", noSynopsis: "На Letterboxd нет описания.", matchOf: "совпадение {i} из {n}",
        pick: "ДРУГОЙ ФИЛЬМ", diaryEmpty: "[дневник пуст]", diaryErr: "[ошибка загрузки дневника с letterboxd]",
        updated: "обновлено", commit: "коммит", source: "исходники",
        count: "ник {a}/{b} · сообщение {c}/{d}", unavailable: "[недоступно]", captcha: "сначала пройди капчу", failed: "ошибка", sentOk: "отправлено ✓",
        history: "последние 24 ч", ghProjects: "проекты на github", loadingGh: "[загрузка репозиториев...]", ghErr: "[ошибка загрузки репозиториев с github]", sortRecent: "недавние", sortPopular: "популярные", sortCommits: "коммиты", commitsN: "коммитов: {n}"
    }
};

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* приватный режим */ }
const LANG = I18N[saved] ? saved : [...(navigator.languages || [navigator.language])]
    .map(l => String(l).slice(0, 2).toLowerCase()).find(l => I18N[l]) || "en";

/** t("key", {a: 1}) — строка на языке посетителя, {a} заменяется значением. */
const t = (key, vars = {}) => (I18N[LANG][key] ?? I18N.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

document.documentElement.lang = LANG;
document.title = t("pageTitle");
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-label]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });

    const btn = document.getElementById("language-toggle");
    const nextLanguage = LANG === "ru" ? "en" : "ru";
    btn.textContent = nextLanguage.toUpperCase();
    btn.addEventListener("click", () => {
        try { localStorage.setItem("lang", nextLanguage); } catch { /* приватный режим */ }
        location.reload();
    });
});
