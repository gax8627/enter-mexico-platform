"use client";

import React, { createContext, useContext, useState } from "react";
import en from "@/dictionaries/en.json";
import es from "@/dictionaries/es.json";

type Dictionary = typeof en;
type Language = "en" | "es";

interface LanguageContextType {
  lang: Language;
  dict: Dictionary;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getInitialLang(): Language {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") return saved;
  }
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLang);

  const setLanguage = (newLang: Language) => {
    setLang(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", newLang);
      document.documentElement.lang = newLang;
    }
  };

  const dict = lang === "en" ? en : es;

  return (
    <LanguageContext.Provider value={{ lang, dict, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
