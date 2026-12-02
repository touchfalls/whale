import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import letterboxd from "./letterboxd-proxy.js";
import shoutbox from "./shoutbox.js";

function database(t) {
    const sqlite = new DatabaseSync(":memory:");
    t.after(() => sqlite.close());
    for (const file of ["schema.sql", "migrations/0001_application_delivery.sql", "migrations/0002_application_retention.sql"]) {
        sqlite.exec(readFileSync(new URL(file, import.meta.url), "utf8"));
    }
    return {
        sqlite,
        DB: {
            prepare: sql => ({
                bind(...values) {
                    const statement = sqlite.prepare(sql);
                    return { first: async () => statement.get(...values) ?? null, run: async () => statement.run(...values) };
                }
            })
        }
    };
}

test("Telegram failure can be retried on the same row, with one active delivery", async t => {
    const { sqlite, DB } = database(t);
    const env = { DB, TURNSTILE_SECRET: "fixture", TG_BOT_TOKEN: "fixture", TG_CHAT_ID: "fixture" };
    let attempts = 0;
    const started = Promise.withResolvers();
    const delivered = Promise.withResolvers();
    t.mock.method(globalThis, "fetch", async url => {
        if (url.startsWith("https://challenges.cloudflare.com/")) return Response.json({ success: true });
        assert.ok(url.endsWith("/sendMessage"));
        if (++attempts === 1) throw new TypeError("Test network failure");
        started.resolve();
        await delivered.promise;
        return Response.json({ ok: true });
    });

    const apply = (contact = "fixture-contact", nick = "Player") => shoutbox.fetch(new Request("https://worker.test/apply", {
        method: "POST",
        headers: { "CF-Connecting-IP": "192.0.2.1" },
        body: JSON.stringify({ nick, contact, token: "fixture" })
    }), env, {});
    assert.equal((await apply()).status, 502);
    const first = sqlite.prepare("SELECT id, notified_at FROM applications").get();
    assert.equal(first.notified_at, null);
    assert.equal((await apply("another-contact")).status, 409);

    const retry = apply("fixture-contact", "player");
    try {
        await started.promise;
        const concurrent = await apply();
        assert.equal(concurrent.status, 409);
        assert.equal((await concurrent.json()).error, "delivery pending");
    } finally {
        delivered.resolve();
    }
    assert.equal((await retry).status, 201);
    const [row] = sqlite.prepare("SELECT id, notified_at FROM applications").all();
    assert.equal(row.id, first.id);
    assert.ok(row.notified_at > 0);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM applications").get().n, 1);
    assert.equal((await apply()).status, 409);
    assert.equal(attempts, 2);
});

test("retention clears only applications resolved at least 90 days ago", async t => {
    const { sqlite, DB } = database(t);
    const now = Math.floor(Date.now() / 1000);
    const insert = sqlite.prepare(
        "INSERT INTO applications (nick, nick_lc, age, contact, source, ideas, tg, ip_hash, ts, status, resolved_at) " +
        "VALUES (?, ?, 28, 'contact', 'source', 'message', 1, 'hash', ?, ?, ?)"
    );
    insert.run("Old", "old", now - 180 * 86400, "accepted", now - 91 * 86400);
    insert.run("Recent", "recent", now - 180 * 86400, "rejected", now - 89 * 86400);
    insert.run("Pending", "pending", now - 180 * 86400, "pending", null);
    await shoutbox.scheduled({ cron: "17 3 * * *" }, { DB });
    const rows = sqlite.prepare("SELECT nick, status, age, contact, source, ideas, tg, ip_hash FROM applications ORDER BY id").all();
    assert.deepEqual(Object.values(rows[0]), ["Old", "accepted", 0, "", "", "", 0, ""]);
    assert.deepEqual(rows.slice(1).map(row => row.contact), ["contact", "contact"]);
});

test("retired visit endpoint has no dependency on the database", async () => {
    const response = await shoutbox.fetch(new Request("https://worker.test/hit", { method: "POST" }), {}, {});
    assert.equal(response.status, 410);
});

test("Letterboxd response remains readable while direct navigation treats it as text", async t => {
    const html = "<h1>Test fixture</h1>";
    t.mock.method(globalThis, "fetch", async () => new Response(html));
    const response = await letterboxd.fetch(new Request("https://worker.test/film/the-mist/"));
    assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-robots-tag"), "noindex");
    assert.equal(await response.text(), html);
});
