const T = {
    en: { back: "← back", desc: "private minecraft server for friends and friends of their friends", status: "status",
        apply: "apply", applyDesc: "the application goes straight to the admin's telegram", nick: "minecraft nick", age: "age (optional)",
        applyTelegram: "Apply via Telegram",
        ideas: "a few words about you (optional)", agree: "by applying you agree to the rules below",
        retention: "Contact details, age and the message are cleared from the application database 90 days after a decision.",
        contact: "your telegram or discord", send: "send",
        sending: "sending...", sent: "sent! i'll get back to you",failed: "failed",
        deliveryFailed: "The application was saved, but Telegram could not be notified. Send it again with the same nickname and contact.",
        deliveryPending: "Telegram is still being notified. Wait a moment and try again.",
        captchaUnavailable: "Verification is unavailable. Try again or apply via Telegram.",
        none: "nobody online right now", hidden: "player names are hidden by the server",
        copied: "copied ✓", dcOnline: "online", dcMembers: "members", dcJoin: "join discord ↗", rulesTitle: "rules", duplicate: "an application with this nick already exists", many: "too many applications from your network, try tomorrow",
        rules: ["No griefing: don't break or steal other players' builds and items.", "No cheats, x-ray or exploiting bugs.", "Be respectful to everyone, no hate or spam in chat.", "Ask before building close to someone else's base.", "The admin's decisions can be appealed."] },
    ru: { back: "← назад", desc: "приватный майнкрафт-сервер для друзей и друзей их друзей", status: "статус",
        apply: "заявка", applyDesc: "заявка уходит прямо в телеграм админу", nick: "ник в майнкрафте", age: "возраст (необязательно)",
        applyTelegram: "Подать заявку через Telegram",
        ideas: "пара слов о себе (необязательно)", agree: "отправляя заявку, ты соглашаешься с правилами ниже",
        retention: "Контакт, возраст и текст заявки удаляются из базы через 90 дней после решения.",
        contact: "твой телеграм или дискорд", send: "отправить",
        sending: "отправляю...", sent: "отправлено! я отвечу", failed: "ошибка",
        deliveryFailed: "Заявка сохранена, но уведомление в Telegram не отправилось. Повтори отправку с тем же ником и контактом.",
        deliveryPending: "Уведомление в Telegram ещё отправляется. Подожди немного и попробуй снова.",
        captchaUnavailable: "Проверка недоступна. Попробуй ещё раз или подай заявку через Telegram.",
        none: "сейчас никого нет онлайн", hidden: "сервер скрывает ники игроков",
        copied: "скопировано ✓", dcOnline: "онлайн", dcMembers: "участников", dcJoin: "зайти в discord ↗", rulesTitle: "правила", duplicate: "заявка с таким ником уже есть", many: "слишком много заявок с вашей сети, попробуй завтра",
        rules: ["Без гриферства: не ломай и не своруй чужие постройки и вещи.", "Без читов, x-ray и использования багов.", "Уважай всех, без оскорблений и спама в чате.", "Спрашивай, прежде чем строить рядом с чужой базой.", "Решения админа можно обжаловать."] }
};
let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* приватный режим */ }
const lang = T[saved] ? saved : [...navigator.languages || [navigator.language]].map(l => String(l).slice(0, 2).toLowerCase()).find(l => T[l]) || "en";
const t = T[lang];
document.documentElement.lang = lang;
document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n]; });
document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t[el.dataset.i18nPh]; });
document.getElementById("srv-rules").append(...t.rules.map(text => Object.assign(document.createElement("li"), { textContent: text })));

// Тот же ключ "lang", что и на главной.
const nextLanguage = lang === "ru" ? "en" : "ru";
const langBtn = Object.assign(document.createElement("button"), { className: "theme-toggle lang-toggle", type: "button", textContent: nextLanguage.toUpperCase() });
langBtn.setAttribute("aria-label", lang === "ru" ? "Переключить на английский" : "Switch to Russian");
langBtn.addEventListener("click", () => {
    try { localStorage.setItem("lang", nextLanguage); } catch { /* приватный режим */ }
    location.reload();
});
document.body.append(langBtn);

const ipBtn = document.getElementById("ip-copy");
ipBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("play.curlz.xyz"); } catch { return; }
    ipBtn.textContent = t.copied;
    setTimeout(() => { ipBtn.textContent = "play.curlz.xyz"; }, 1500);
});

// Публичный API приглашения: счётчики участников без включения виджета на сервере
fetch("https://discord.com/api/v10/invites/XJTZtrzbRh?with_counts=true", { signal: AbortSignal.timeout(10000) })
    .then(res => res.ok ? res.json() : Promise.reject(res.status))
    .then(d => {
        document.getElementById("dc-online").textContent = d.approximate_presence_count;
        document.getElementById("dc-members").textContent = d.approximate_member_count;
        document.getElementById("discord-card").hidden = false;
    })
    .catch(err => console.error("discord invite error:", err));

const API = "https://shoutbox.curlz.xyz/apply";
const SITEKEY = "0x4AAAAAAFtGdMckXwpC0pjR"; // тот же публичный ключ, что в CONFIG.turnstileSiteKey
const form = document.getElementById("ap-form");
const status = document.getElementById("ap-status");
const btn = document.getElementById("ap-submit");

let theme = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
try { theme = localStorage.getItem("theme") || theme; } catch { /* приватный режим */ }
document.documentElement.dataset.theme = theme;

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
        sitekey: SITEKEY, theme, appearance: "interaction-only",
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
    const serverIp = "play.curlz.xyz";
    const statusBadge = document.getElementById("mc-status");
    const setBadge = (text, cls) => { statusBadge.textContent = text; statusBadge.className = `status-badge status-${cls}`; };
    try {
        const get = kind => fetch(`https://api.mcstatus.io/v2/status/${kind}/${serverIp}`, { signal: AbortSignal.timeout(10000) });
        let res = await get("java");
        let data = res.ok ? await res.json() : null;
        if (!data?.online) {
            const b = await get("bedrock").catch(() => null);
            if (b?.ok) { const bd = await b.json(); if (bd.online) data = bd; }
        }
        if (!data?.online) return setBadge("[offline]", "offline");

        const onlineCount = data.players?.online ?? 0;
        const maxCount = data.players?.max ?? 0;
        setBadge(maxCount > 0 ? `[online] (${onlineCount}/${maxCount})` : "[online]", "online");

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
        setBadge("[offline]", "offline");
    }
}
fetchMinecraftStatus();
