"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

function translatedHref(href: string) {
  const dest = new URL(href, window.location.origin);
  const next = new URL(window.location.href);
  next.pathname = dest.pathname;
  next.hash = dest.hash;
  return next;
}

export default function Link({ href, onClick, ...props }: ComponentProps<typeof NextLink>) {
  return (
    <NextLink
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (typeof href !== "string") return;
        if (!window.location.hostname.endsWith(".translate.goog")) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        window.location.assign(translatedHref(href).toString());
      }}
      {...props}
    />
  );
}
