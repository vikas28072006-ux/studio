
"use client";

import { useState } from "react";
import { AppLogo } from "@/components/AppLogo";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { BottomNav } from "@/components/BottomNav";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { 
  Pill, 
  FlaskConical, 
  Droplet, 
  ShieldCheck, 
  ShieldAlert
} from "lucide-react";
import { useRouter } from "next/navigation";

/**
 * Main Mobile App Container
 * Handles the home screen and navigation to the Medical ID section.
 */
export default function PillIDMobileApp() {
  const [activeTab, setActiveTab] = useState<"home" | "id">("home");
  const storage = usePillStorage();
  const router = useRouter();

  if (!storage.hydrated) return null;

  const t = (key: string) => uiTranslations[key][storage.lang] || uiTranslations[key]['en'];

  const handleSearch = (name: string) => {
    storage.addHistory(name);
    router.push(`/result?q=${encodeURIComponent(name)}&l=${storage.lang}`);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative overflow-hidden min-h-screen font-sans">
      {/* Background Animated Graphics - Moving Medical Objects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 z-0">
        <Pill className="absolute top-[10%] left-[5%] h-32 w-32 text-primary animate-float-slow" />
        <FlaskConical className="absolute top-[40%] right-[8%] h-48 w-48 text-secondary animate-float-medium" />
        <Droplet className="absolute bottom-[20%] left-[15%] h-24 w-24 text-primary animate-float-medium rotate-90" />
      </div>

      <main className="flex-1 flex flex-col relative z-10 pb-24">
        {activeTab === "home" ? (
          <div className="flex-1 flex flex-col p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col items-center text-center pt-12 space-y-4">
              <AppLogo iconSize={48} textSize="text-4xl" />
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white shadow-sm border border-slate-200 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck size={14} />
                <span>Verified Medical Intelligence</span>
              </div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-tight pt-4">
                {t('tagline')}
              </h2>
            </div>

            <div className="bg-white p-2 rounded-[2rem] shadow-xl shadow-primary/5 border border-slate-100">
              <SearchSection lang={storage.lang} onSearch={handleSearch} />
            </div>

            {storage.history.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-2">{t('searchHistory')}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {storage.history.slice(0, 4).map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSearch(item.name)}
                      className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-left hover:border-primary/50 transition-all flex items-center gap-3 group"
                    >
                      <div className="bg-primary/5 p-2 rounded-lg group-hover:bg-primary/10 transition-colors">
                        <Pill size={16} className="text-primary" />
                      </div>
                      <span className="font-bold text-slate-700 truncate">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-600/20">
              <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-black leading-tight">Emergency Ready?</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Fill out your Medical ID to ensure responders have critical info when every second counts.
                </p>
                <button 
                  onClick={() => setActiveTab("id")}
                  className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-transform"
                >
                  Setup Passport
                </button>
              </div>
              <ShieldAlert className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10 rotate-12" />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-2 pt-8">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Health Passport</h2>
              <p className="text-slate-500 text-sm">Your emergency identity, stored securely on device.</p>
            </div>
            
            <MyInfoSection 
              myInfo={storage.myInfo} 
              onUpdate={storage.updateMyInfo} 
              lang={storage.lang} 
            />

            <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex gap-4 items-start">
              <ShieldAlert className="text-amber-600 shrink-0" size={24} />
              <p className="text-xs text-amber-800 leading-relaxed font-medium">
                <strong>Privacy First:</strong> Your medical details are stored locally in your browser. They are never uploaded or shared without your consent.
              </p>
            </div>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
