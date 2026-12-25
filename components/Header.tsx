"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_ITEMS, SITE } from "@/lib/site";

function currentMatch(pathname: string, category: string | null): string {
  if (pathname.startsWith("/about")) {
    return "about";
  }
  if (pathname.startsWith("/posts")) {
    return "";
  }
  if (pathname === "/" && category) {
    return category;
  }
  if (pathname === "/") {
    return "home";
  }
  return "";
}

export function Header() {
  const pathname = usePathname();
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search);
      setCategory(params.get("category"));
    };

    const wrapHistory = (method: "pushState" | "replaceState") => {
      const original = window.history[method];
      window.history[method] = function (...args) {
        const result = original.apply(this, args);
        sync();
        return result;
      };
      return original;
    };

    const originalPush = wrapHistory("pushState");
    const originalReplace = wrapHistory("replaceState");
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hub:category", sync);
    return () => {
      window.history.pushState = originalPush;
      window.history.replaceState = originalReplace;
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hub:category", sync);
    };
  }, [pathname]);

  const active = currentMatch(pathname, category);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          <span className="moon-mark" aria-hidden="true" />
          <span className="brand-name">{SITE.shortName}</span>
        </Link>
        <nav className="site-nav" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={active === item.match ? "is-active" : undefined}
              onClick={() => {
                window.setTimeout(() => {
                  window.dispatchEvent(new Event("hub:category"));
                }, 0);
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
