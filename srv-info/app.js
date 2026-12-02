const T = {
    en: { desc: "Private Minecraft server for friends and friends of friends", status: "Status",
        serverAddress: "Server address", copyAddress: "Copy address", copyFailed: "Copy the address manually.",
        checking: "Checking…", online: "Online", offline: "Offline", statusUnavailable: "Status unavailable",
        apply: "Whitelist application", applyDesc: "Your application goes to the server admin in Telegram.", nick: "Minecraft nickname", age: "Age (optional)",
        applyTelegram: "Apply via Telegram",
        ideas: "A few words about you (optional)", agree: "By applying, you agree to the", rulesLink: "server rules",
        retention: "Contact details, age and the message are cleared from the application database 90 days after a decision.",
        contact: "Telegram or Discord", send: "Submit application",
        sending: "sending...", sent: "sent! i'll get back to you",failed: "failed",
        deliveryFailed: "The application was saved, but Telegram could not be notified. Send it again with the same nickname and contact.",
        deliveryPending: "Telegram is still being notified. Wait a moment and try again.",
        captchaUnavailable: "Verification is unavailable. Try again or apply via Telegram.",
        none: "nobody online right now", hidden: "player names are hidden by the server",
        copied: "Address copied.", dcOnline: "Online", dcMembers: "Members", dcJoin: "Join Discord ↗", rulesTitle: "Server rules", duplicate: "an application with this nick already exists", many: "too many applications from your network, try tomorrow" },
    ru: { desc: "Приватный Minecraft-сервер для друзей и друзей их друзей", status: "Статус",
        serverAddress: "Адрес сервера", copyAddress: "Скопировать адрес", copyFailed: "Скопируйте адрес вручную.",
        checking: "Проверка…", online: "Онлайн", offline: "Офлайн", statusUnavailable: "Статус недоступен",
        apply: "Заявка на вайтлист", applyDesc: "Заявка поступит администратору сервера в Telegram.", nick: "Ник в Minecraft", age: "Возраст (необязательно)",
        applyTelegram: "Подать заявку через Telegram",
        ideas: "Пара слов о себе (необязательно)", agree: "Отправляя заявку, ты соглашаешься с", rulesLink: "правилами сервера",
        retention: "Контакт, возраст и текст заявки удаляются из базы через 90 дней после решения.",
        contact: "Telegram или Discord", send: "Отправить заявку",
        sending: "отправляю...", sent: "отправлено! я отвечу", failed: "ошибка",
        deliveryFailed: "Заявка сохранена, но уведомление в Telegram не отправилось. Повтори отправку с тем же ником и контактом.",
        deliveryPending: "Уведомление в Telegram ещё отправляется. Подожди немного и попробуй снова.",
        captchaUnavailable: "Проверка недоступна. Попробуй ещё раз или подай заявку через Telegram.",
        none: "сейчас никого нет онлайн", hidden: "сервер скрывает ники игроков",
        copied: "Адрес скопирован.", dcOnline: "Онлайн", dcMembers: "Участники", dcJoin: "Открыть Discord ↗", rulesTitle: "Правила сервера", duplicate: "заявка с таким ником уже есть", many: "слишком много заявок с вашей сети, попробуй завтра",
        rules: ["Без гриферства: не ломай и не своруй чужие постройки и вещи.", "Без читов, x-ray и использования багов.", "Уважай всех, без оскорблений и спама в чате.", "Спрашивай, прежде чем строить рядом с чужой базой.", "Решения админа можно обжаловать."] }
};
let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* приватный режим */ }
const lang = T[saved] ? saved : [...navigator.languages || [navigator.language]].map(l => String(l).slice(0, 2).toLowerCase()).find(l => T[l]) || "en";
const t = T[lang];
document.documentElement.lang = lang;
document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n]; });
if (t.rules) {
    document.getElementById("srv-rules").replaceChildren(...t.rules.map(text =>
        Object.assign(document.createElement("li"), { textContent: text })
    ));
}

const nextLanguage = lang === "ru" ? "en" : "ru";
const langBtn = document.getElementById("language-toggle");
langBtn.textContent = nextLanguage.toUpperCase();
langBtn.setAttribute("aria-label", lang === "ru" ? "Переключить на английский" : "Switch to Russian");
langBtn.addEventListener("click", () => {
    try { localStorage.setItem("lang", nextLanguage); } catch { /* приватный режим */ }
    location.reload();
});

const address = document.getElementById("server-address").textContent;
const copyStatus = document.getElementById("copy-status");
document.getElementById("ip-copy").addEventListener("click", async () => {
    copyStatus.textContent = "";
    try {
        await navigator.clipboard.writeText(address);
        copyStatus.textContent = t.copied;
    } catch {
        copyStatus.textContent = t.copyFailed;
    }
});

// Публичный API приглашения: счётчики участников без включения виджета на сервере
fetch("https://discord.com/api/v10/invites/XJTZtrzbRh?with_counts=true", { signal: AbortSignal.timeout(10000) })
    .then(res => res.ok ? res.json() : Promise.reject(res.status))
    .then(d => {
        if (!Number.isInteger(d.approximate_presence_count) || !Number.isInteger(d.approximate_member_count)) return;
        document.getElementById("dc-online").textContent = d.approximate_presence_count;
        document.getElementById("dc-members").textContent = d.approximate_member_count;
        document.getElementById("discord-counts").hidden = false;
    })
    .catch(err => console.error("discord invite error:", err));

const API = "https://shoutbox.curlz.xyz/apply";
const SITEKEY = "0x4AAAAAAFtGdMckXwpC0pjR"; // тот же публичный ключ, что в CONFIG.turnstileSiteKey
const form = document.getElementById("ap-form");
const status = document.getElementById("ap-status");
const btn = document.getElementById("ap-submit");

let theme = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
try { theme = localStorage.getItem("theme") || theme; } catch { /* приватный режим */ }
if (theme !== "light" && theme !== "dark") theme = "dark";
const themeBtn = document.getElementById("theme-toggle");
themeBtn.setAttribute("aria-label", lang === "ru" ? "Тёмная тема" : "Dark theme");
const renderTheme = () => {
    document.documentElement.dataset.theme = theme;
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
};
renderTheme();
themeBtn.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    renderTheme();
    try { localStorage.setItem("theme", theme); } catch { /* приватный режим */ }
});

let widgetId = null;
let captchaWait = null;
const stopWaiting = () => {
    if (captchaWait === null) return;
    clearTimeout(captchaWait);
    captchaWait = null;
    status.textContent = t.captchaUnavailable;
};
const mountCaptcha = () => {
    if (!window.turnstile) return;
    widgetId = turnstile.render("#ap-captcha", {
        sitekey: SITEKEY, theme, language: lang, appearance: "interaction-only",
        size: matchMedia("(max-width: 420px)").matches ? "compact" : "normal",
        "error-callback": stopWaiting,
        "timeout-callback": stopWaiting,
        callback: () => {
            if (captchaWait === null) return;
            clearTimeout(captchaWait);
            captchaWait = null;
            form.requestSubmit();
        }
    });
};
if (window.turnstile) mountCaptcha();
else document.getElementById("ap-turnstile").addEventListener("load", mountCaptcha, { once: true });

form.addEventListener("submit", async e => {
    e.preventDefault();
    const token = widgetId !== null ? turnstile.getResponse(widgetId) : "";
    if (!token) {
        if (captchaWait === null) captchaWait = setTimeout(stopWaiting, 15000);
        status.textContent = t.sending;
        return;
    }
    btn.disabled = true;
    status.textContent = t.sending;
    try {
        const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), token }),
            signal: AbortSignal.timeout(18000)
        });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.status);
        form.reset();
        status.textContent = t.sent;
    } catch (err) {
        const messages = {
            duplicate: t.duplicate,
            "too many": t.many,
            "delivery failed": t.deliveryFailed,
            "delivery pending": t.deliveryPending
        };
        status.textContent = Object.hasOwn(messages, err.message) ? messages[err.message] : `${t.failed}: ${err.message}`;
    } finally {
        btn.disabled = false;
        turnstile.reset(widgetId);
    }
});
btn.disabled = false;

// Скопировано из app.js (fetchMinecraftStatus), адрес сервера — play.curlz.xyz
async function fetchMinecraftStatus() {
    const statusBadge = document.getElementById("mc-status");
    const setBadge = (text, cls) => { statusBadge.textContent = text; statusBadge.className = `status-badge status-${cls}`; };
    try {
        const get = kind => fetch(`https://api.mcstatus.io/v2/status/${kind}/${encodeURIComponent(address)}`, { signal: AbortSignal.timeout(10000) });
        const res = await get("java").catch(() => null);
        let data = res?.ok ? await res.json() : null;
        if (!data?.online) {
            const b = await get("bedrock").catch(() => null);
            if (b?.ok) { const bd = await b.json(); if (!data || bd.online) data = bd; }
        }
        if (!data) return setBadge(t.statusUnavailable, "offline");
        if (!data.online) return setBadge(t.offline, "offline");

        const onlineCount = data.players?.online ?? 0;
        const maxCount = data.players?.max ?? 0;
        setBadge(maxCount > 0 ? `${t.online} (${onlineCount}/${maxCount})` : t.online, "online");

        const chips = (data.players?.list || []).map(p => {
            const img = document.createElement("img");
            img.src = `https://mc-heads.net/avatar/${encodeURIComponent(p.uuid || p.name_clean)}/28`;
            img.alt = "";
            img.width = img.height = 28;
            img.loading = "lazy";
            const chip = document.createElement("span");
            chip.className = "mc-player";
            chip.append(img, p.name_clean);
            return chip;
        });
        if (!chips.length) {
            const empty = document.createElement("span");
            empty.className = "mc-empty";
            empty.textContent = onlineCount > 0 ? t.hidden : t.none;
            chips.push(empty);
        }
        document.getElementById("mc-players").replaceChildren(...chips);
    } catch (err) {
        console.error("mcstatus.io API error:", err);
        setBadge(t.statusUnavailable, "offline");
    }
}
fetchMinecraftStatus();
