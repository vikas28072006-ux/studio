"use client";

import { useState, useEffect, useMemo } from "react";
import { SupportedLanguage } from "@/lib/translations";
import { useUser, useFirestore, useCollection, useDoc } from "@/firebase";
import { doc, setDoc, deleteDoc, collection, query, orderBy, limit } from "firebase/firestore";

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

export interface CabinetItem {
  name: string;
  addedAt: number;
  cause?: string;
  dosage?: string;
  timing?: string;
}

export function usePillStorage() {
  const { user, loading: authLoading } = useUser();
  const db = useFirestore();

  // Local state for non-auth users or initial load
  const [localLang, setLocalLang] = useState<SupportedLanguage>("en");
  const [localHistory, setLocalHistory] = useState<SearchHistoryItem[]>([]);
  const [localMyInfo, setLocalMyInfo] = useState<MyInfo | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Firestore Data
  const userProfileRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [db, user]);
  const { data: userProfile } = useDoc(userProfileRef);

  const historyQuery = useMemo(() => user ? query(
    collection(db, "users", user.uid, "history"),
    orderBy("timestamp", "desc"),
    limit(10)
  ) : null, [db, user]);
  const { data: remoteHistory = [] } = useCollection(historyQuery);

  const cabinetQuery = useMemo(() => user ? query(
    collection(db, "users", user.uid, "cabinet"),
    orderBy("addedAt", "desc")
  ) : null, [db, user]);
  const { data: remoteCabinet = [] } = useCollection(cabinetQuery);

  useEffect(() => {
    if (!user) {
      const savedLang = localStorage.getItem("pill_id_lang") as SupportedLanguage;
      const savedHistory = localStorage.getItem("pill_id_history");
      const savedInfo = localStorage.getItem("pill_id_info");

      if (savedLang) setLocalLang(savedLang);
      if (savedHistory) setLocalHistory(savedHistory ? JSON.parse(savedHistory) : []);
      if (savedInfo) setLocalMyInfo(savedInfo ? JSON.parse(savedInfo) : null);
    }
    setIsReady(true);
  }, [user]);

  const lang = userProfile?.lang || localLang;
  const history = user ? remoteHistory : localHistory;
  const myInfo = user ? userProfile : localMyInfo;
  const cabinet = user ? remoteCabinet : [];

  const changeLang = (newLang: SupportedLanguage) => {
    if (user && userProfileRef) {
      setDoc(userProfileRef, { lang: newLang }, { merge: true });
    } else {
      setLocalLang(newLang);
      localStorage.setItem("pill_id_lang", newLang);
    }
  };

  const addHistory = (name: string) => {
    if (user) {
      const historyId = name.toLowerCase().replace(/\s+/g, '-');
      const docRef = doc(db, "users", user.uid, "history", historyId);
      setDoc(docRef, { name, timestamp: Date.now() });
    } else {
      const newItem = { name, timestamp: Date.now() };
      const newHistory = [newItem, ...localHistory.filter(h => h.name !== name)].slice(0, 10);
      setLocalHistory(newHistory);
      localStorage.setItem("pill_id_history", JSON.stringify(newHistory));
    }
  };

  const clearHistory = async () => {
    if (user) {
      // In a real app, clearing history for user might involve deleting all docs in the collection
    } else {
      setLocalHistory([]);
      localStorage.removeItem("pill_id_history");
    }
  };

  const removeHistoryItem = (timestamp: number, name?: string) => {
    if (user && name) {
      const historyId = name.toLowerCase().replace(/\s+/g, '-');
      deleteDoc(doc(db, "users", user.uid, "history", historyId));
    } else {
      const newHistory = localHistory.filter(h => h.timestamp !== timestamp);
      setLocalHistory(newHistory);
      localStorage.setItem("pill_id_history", JSON.stringify(newHistory));
    }
  };

  const updateMyInfo = (info: MyInfo | null) => {
    if (user && userProfileRef) {
      setDoc(userProfileRef, info || {}, { merge: true });
    } else {
      setLocalMyInfo(info);
      if (info) {
        localStorage.setItem("pill_id_info", JSON.stringify(info));
      } else {
        localStorage.removeItem("pill_id_info");
      }
    }
  };

  const addToCabinet = (medicine: any) => {
    if (!user) return;
    const medicineId = medicine.nameOfPill.toLowerCase().replace(/\s+/g, '-');
    const docRef = doc(db, "users", user.uid, "cabinet", medicineId);
    setDoc(docRef, {
      name: medicine.nameOfPill,
      addedAt: Date.now(),
      cause: medicine.whyTakenCause,
      dosage: medicine.dosage,
      timing: medicine.prescribedTime
    });
  };

  const removeFromCabinet = (name: string) => {
    if (!user) return;
    const medicineId = name.toLowerCase().replace(/\s+/g, '-');
    deleteDoc(doc(db, "users", user.uid, "cabinet", medicineId));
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
    cabinet,
    addToCabinet,
    removeFromCabinet,
    hydrated: isReady && !authLoading,
    user
  };
}
