
"use client";

import { Home, UserCircle, Search, History } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Mobile Bottom Navigation Bar
 * Optimized for thumb navigation in a mobile app environment.
 */
export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-md bg-white border-t border-slate-100 px-8 py-3 flex justify-around items-center pointer-events-auto shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => onTabChange("home")}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            activeTab === "home" ? "text-primary scale-110" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Home size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </button>
        
        {/* Central Search Visual Indicator */}
        <div className="w-12 h-12 -mt-10 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 text-white animate-in zoom-in-0 duration-500">
           <Search size={24} />
        </div>

        <button
          onClick={() => onTabChange("id")}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-300",
            activeTab === "id" ? "text-primary scale-110" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <UserCircle size={24} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">My ID</span>
        </button>
      </div>
    </nav>
  );
}

interface BottomNavProps {
  activeTab: "home" | "id";
  onTabChange: (tab: "home" | "id") => void;
}
