"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setIsLeaving(true), 1400);
    const hideTimer = setTimeout(() => setIsVisible(false), 1750);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={clsx(
        "fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-300",
        isLeaving ? "opacity-0" : "opacity-100"
      )}
    >
      <p className="animate-pulse text-2xl tracking-[0.25em] text-paper md:text-3xl">一粒一粒</p>
    </div>
  );
}
