"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICTIONARY, type Dictionary } from "@/data/dictionary";
import type { Locale, ThemeMode } from "@/types/portfolio";

interface PortfolioContextValue {
  theme: ThemeMode;
  locale: Locale;
  t: Dictionary;
  toggleTheme: () => void;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const doc = document.documentElement;
      const currentTheme =
        doc.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const currentLocale = doc.getAttribute("lang") === "ar" ? "ar" : "en";
      setTheme(currentTheme);
      setLocaleState(currentLocale);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.setAttribute("lang", next);
    document.documentElement.setAttribute("dir", next === "ar" ? "rtl" : "ltr");
    try {
      localStorage.setItem("portfolio-locale", next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "ar" : "en");
  };

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        locale,
        t: DICTIONARY[locale],
        toggleTheme,
        toggleLocale,
        setLocale,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
