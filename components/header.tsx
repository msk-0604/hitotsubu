"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "TOP" },
  { href: "/concept", label: "CONCEPT" },
  { href: "/menu", label: "MENU" },
  { href: "/news", label: "NEWS" },
  { href: "/access", label: "ACCESS" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20">
        <Link href="/" className="font-serif text-lg tracking-[0.2em] text-paper md:text-xl">
          一粒一粒
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-paper md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="opacity-90 transition hover:opacity-100">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://booking.example.com"
            className="rounded-full border border-gold bg-gold px-4 py-2 text-xs font-semibold text-ink transition hover:opacity-90 md:px-5 md:text-sm"
          >
            ご予約はこちら
          </a>
          <button
            aria-label="メニューを開く"
            className="grid h-10 w-10 place-items-center rounded-md border border-white/20 text-paper md:hidden"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="space-y-1.5">
              <span className={clsx("block h-0.5 w-5 bg-paper transition", open && "translate-y-2 rotate-45")} />
              <span className={clsx("block h-0.5 w-5 bg-paper transition", open && "opacity-0")} />
              <span className={clsx("block h-0.5 w-5 bg-paper transition", open && "-translate-y-2 -rotate-45")} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4 text-sm text-paper">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
