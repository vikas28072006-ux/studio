"use client";

import { useState, useEffect } from "react";
import { SupportedLanguage } from "@/lib/translations";

export interface MyInfo {
  name: string;
  age: string;
  bloodGroup: string;
  familyNumber: string;
}

export interface SearchHistoryItem {
  name: string;
  timestamp: number;
}

export function usePillStorage() {
  const [lang, setLang] = useState<SupportedLanguage>("en");
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [myInfo, setMyInfo] = useState<MyInfo | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("pill_id_lang") as SupportedLanguage;
    const savedHistory = localStorage.getItem("pill_id_history");
    const savedInfo = localStorage.getItem("pill_id_info");

    if (savedLang) setLang(savedLang);
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    if (savedInfo) setMyInfo(JSON.parse(savedInfo));
    setHydrated(true);
  }, []);

  const changeLang = (newLang: SupportedLanguage) => {
    setLang(newLang);
    localStorage.setItem("pill_id_lang", newLang);
  };

  const addHistory = (name: string) => {
    const newItem = { name, timestamp: Date.now() };
    const newHistory = [newItem, ...history.filter(h => h.name !== name)].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem("pill_id_history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("pill_id_history");
  };

  const removeHistoryItem = (timestamp: number) => {
    const newHistory = history.filter(h => h.timestamp !== timestamp);
    setHistory(newHistory);
    localStorage.setItem("pill_id_history", JSON.stringify(newHistory));
  };

  const updateMyInfo = (info: MyInfo | null) => {
    setMyInfo(info);
    if (info) {
      localStorage.setItem("pill_id_info", JSON.stringify(info));
    } else {
      localStorage.removeItem("pill_id_info");
    }
  };

  return {
    lang,
    changeLang,
    history,
    addHistory,
    clearHistory,
    removeHistoryItem,
    myInfo,
    updateMyInfo,
    hydrated
  };
}