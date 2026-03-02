"use client";

import { useState, useEffect } from "react";
import { SupportedLanguage } from "@/lib/translations";

export interface MyInfo {
  name: string;
  age: string;
  bloodGroup: string;
  familyNumber: string;
  secondaryNumber?: string;
}

export interface SearchHistoryItem {
  name: string;
  timestamp: number;
}

export function usePillStorage() {
  const [localLang, setLocalLang] = useState<SupportedLanguage>("en");
  const [localHistory, setLocalHistory] = useState<SearchHistoryItem[]>([]);
  const [localMyInfo, setLocalMyInfo] = useState<MyInfo | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("pill_id_lang") as SupportedLanguage;
    const savedHistory = localStorage.getItem("pill_id_history");
    const savedInfo = localStorage.getItem("pill_id_info");

    if (savedLang) setLocalLang(savedLang);
    if (savedHistory) setLocalHistory(savedHistory ? JSON.parse(savedHistory) : []);
    if (savedInfo) setLocalMyInfo(savedInfo ? JSON.parse(savedInfo) : null);
    
    setIsReady(true);
  }, []);

  const changeLang = (newLang: SupportedLanguage) => {
    setLocalLang(newLang);
    localStorage.setItem("pill_id_lang", newLang);
  };

  const addHistory = (name: string) => {
    const newItem = { name, timestamp: Date.now() };
    const newHistory = [newItem, ...localHistory.filter(h => h.name !== name)].slice(0, 10);
    setLocalHistory(newHistory);
    localStorage.setItem("pill_id_history", JSON.stringify(newHistory));
  };

  const updateMyInfo = (info: MyInfo | null) => {
    setLocalMyInfo(info);
    if (info) {
      localStorage.setItem("pill_id_info", JSON.stringify(info));
    } else {
      localStorage.removeItem("pill_id_info");
    }
  };

  return {
    lang: localLang,
    changeLang,
    history: localHistory,
    addHistory,
    myInfo: localMyInfo,
    updateMyInfo,
    hydrated: isReady,
    user: null
  };
}
