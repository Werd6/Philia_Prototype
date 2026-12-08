"use client";

import { TRANSLATE_LANGUAGES } from "@/lib/content";

const GOOG_PARAMS = ["_x_tr_sl", "_x_tr_tl", "_x_tr_hl", "_x_tr_pto", "_x_tr_hist", "_x_tr_sch"];

function originalPageUrl() {
  const loc = window.location;
  const params = new URLSearchParams(loc.search);

  if (loc.hostname.endsWith(".translate.goog")) {
    const encoded = loc.hostname.replace(/\.translate\.goog$/, "");
    const host = encoded.replace(/--/g, "\0").replace(/-/g, ".").replace(/\0/g, "-");
    for (const key of GOOG_PARAMS) params.delete(key);
    const qs = params.toString();
    return `https://${host}${loc.pathname}${qs ? `?${qs}` : ""}`;
  }

  const nested = params.get("u");
  if (nested && loc.hostname.includes("translate.google")) {
    return nested;
  }

  return `${loc.origin}${loc.pathname}${loc.search}`;
}

function translateHref(code?: string) {
  const original = originalPageUrl();
  if (code === "en") return original;
  if (code && window.location.hostname.endsWith(".translate.goog")) {
    const next = new URL(window.location.href);
    next.searchParams.set("_x_tr_sl", "en");
    next.searchParams.set("_x_tr_tl", code);
    return next.toString();
  }
  const params = new URLSearchParams({ sl: "en", u: original });
  if (code) params.set("tl", code);
  return `https://translate.google.com/translate?${params.toString()}`;
}

function openTranslated(code?: string) {
  const url = translateHref(code);
  const here = window.location.href;
  if (url === here || url === `${window.location.origin}${window.location.pathname}${window.location.search}`) return;
  (window.top ?? window).location.assign(url);
}

function LanguageButtons({ all = false }: { all?: boolean }) {
  const langs = all ? TRANSLATE_LANGUAGES : TRANSLATE_LANGUAGES.slice(0, 6);
  return (
    <>
      {langs.map((lang) => (
        <li key={lang.code}>
          <button type="button" className="notranslate" lang={lang.code} onClick={() => openTranslated(lang.code)}>
            {lang.label}
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={() => openTranslated()}>
          More languages
        </button>
      </li>
    </>
  );
}

export default function Translate({ variant = "header" }: { variant?: "header" | "footer" }) {
  if (variant === "footer") {
    return (
      <div className="translate-footer notranslate">
        <h2 className="footer-h">Translate</h2>
        <ul>
          <LanguageButtons />
        </ul>
      </div>
    );
  }

  return (
    <details className="translate notranslate">
      <summary className="navlink">Translate</summary>
      <ul className="translate-menu">
        <LanguageButtons all />
      </ul>
    </details>
  );
}
