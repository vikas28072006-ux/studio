
"use client";

import { Home, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none pb-safe">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-100 px-12 py-4 flex justify-around items-center pointer-events-auto shadow-[0_-8px_30px_rgba(0,0,0,0.08)] rounded-t-[2.5rem]">
        <button
          onClick={() => onTabChange("home")}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            activeTab === "home" ? "text-primary scale-110" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Home size={26} />
          <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
        </button>

        <button
          onClick={() => onTabChange("id")}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            activeTab === "id" ? "text-primary scale-110" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <UserCircle size={26} />
          <span className="text-[10px] font-black uppercase tracking-widest">Passport</span>
        </button>
      </div>
    </nav>
  );
}

interface BottomNavProps {
  activeTab: "home" | "id";
  onTabChange: (tab: "home" | "id") => void;
}
