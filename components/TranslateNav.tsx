"use client";

import { useEffect } from "react";

function onTranslateHost() {
  return window.location.hostname.endsWith(".translate.goog");
}

function keepTranslation(pathname: string, hash: string) {
  const next = new URL(window.location.href);
  next.pathname = pathname;
  next.hash = hash;
  return next;
}

function skipLink(a: HTMLAnchorElement, href: string) {
  if (a.target && a.target !== "_self") return true;
  if (a.hasAttribute("download")) return true;
  return /^(mailto:|tel:|javascript:|#)/i.test(href);
}

function internalUrl(a: HTMLAnchorElement) {
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  const { hostname, origin } = window.location;
  if (url.origin === origin) return url;
  if (url.hostname === "philiaprototype.vercel.app") return url;
  if (url.hostname === hostname) return url;
  return null;
}

export default function TranslateNav() {
  useEffect(() => {
    if (!onTranslateHost()) return;

    const decorate = () => {
      document.querySelectorAll("a[href]").forEach((node) => {
        const a = node as HTMLAnchorElement;
        const href = a.getAttribute("href");
        if (!href || skipLink(a, href)) return;
        const url = internalUrl(a);
        if (!url) return;
        const next = keepTranslation(url.pathname, url.hash);
        const rewritten = `${next.pathname}${next.search}${next.hash}`;
        if (href !== rewritten) a.setAttribute("href", rewritten);
      });
    };

    decorate();
    const observer = new MutationObserver(decorate);
    observer.observe(document.body, { childList: true, subtree: true });

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = (event.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || skipLink(a, href)) return;
      const url = internalUrl(a);
      if (!url) return;
      const next = keepTranslation(url.pathname, url.hash);
      if (next.href === window.location.href) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      window.location.assign(next.toString());
    };

    document.addEventListener("click", onClick, true);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
