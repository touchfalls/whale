{
    const load = document.createElement("script");
    load.src = "https://mc.yandex.ru/metrika/tag.js";
    load.async = true;
    window.ym = window.ym || function (...args) {
        (window.ym.a ||= []).push(args);
    };
    window.ym.l = Date.now();
    window.ym(114267165, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
    document.head.append(load);
}
