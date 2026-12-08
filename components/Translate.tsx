"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TRANSLATE_LANGUAGES } from "@/lib/content";

function translateUrl(pageUrl: string, code?: string) {
  const params = new URLSearchParams({ sl: "en", u: pageUrl });
  if (code) params.set("tl", code);
  return `https://translate.google.com/translate?${params.toString()}`;
}

export default function Translate({ variant = "header" }: { variant?: "header" | "footer" }) {
  const pathname = usePathname();
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, [pathname]);

  if (variant === "footer") {
    return (
      <div className="translate-footer">
        <h2 className="footer-h">Translate</h2>
        <ul>
          {TRANSLATE_LANGUAGES.slice(0, 6).map((lang) => (
            <li key={lang.code}>
              <a href={pageUrl ? translateUrl(pageUrl, lang.code) : "#"} rel="noopener" target="_blank">
                {lang.label}
              </a>
            </li>
          ))}
          <li>
            <a href={pageUrl ? translateUrl(pageUrl) : "#"} rel="noopener" target="_blank">
              More languages
            </a>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <details className="translate">
      <summary className="navlink">Translate</summary>
      <ul className="translate-menu">
        {TRANSLATE_LANGUAGES.map((lang) => (
          <li key={lang.code}>
            <a href={pageUrl ? translateUrl(pageUrl, lang.code) : "#"} rel="noopener" target="_blank">
              {lang.label}
            </a>
          </li>
        ))}
        <li>
          <a href={pageUrl ? translateUrl(pageUrl) : "#"} rel="noopener" target="_blank">
            More languages
          </a>
        </li>
      </ul>
    </details>
  );
}
