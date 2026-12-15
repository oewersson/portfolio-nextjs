"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { focusRing } from "./styles";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const isDarkNow = () => document.documentElement.classList.contains("dark");
const isDarkOnServer = () => true;

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, isDarkOnServer);

  // Em desenvolvimento o React pode recriar a classe do <html>; reaplica a escolha salva.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("theme") === "light") {
        document.documentElement.classList.remove("dark");
      }
    } catch {}
  }, []);

  function toggle() {
    const nextIsDark = !isDarkNow();
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {}
  }

  const label = isDark ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900 ${focusRing}`}
    >
      <span aria-hidden="true" className="hidden dark:inline">
        ☀️
      </span>
      <span aria-hidden="true" className="dark:hidden">
        🌙
      </span>
    </button>
  );
}
