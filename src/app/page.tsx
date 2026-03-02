"use client";

import { useState } from "react";
import { AppLogo } from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { BottomNav } from "@/components/BottomNav";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { ArrowRight, Pill, FlaskConical, Droplet } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PillIDApp() {
  const [view, setView] = useState<"splash" | "home">("splash");
  const [activeTab, setActiveTab] = useState<"home" | "id">("home");
  const storage = usePillStorage();
  const router = useRouter();

  if (!storage.hydrated) return null;

  const t = (key: string) => uiTranslations[key][storage.lang] || uiTranslations[key]['en'];

  const handleSearch = (name: string) => {
    storage.addHistory(name);
    router.push(`/result?q=${encodeURIComponent(name)}&l=${storage.lang}`);
  };

  if (view === "splash") {
    return (
      <div className="flex-1 flex flex-col items-center justify-between p-8 bg-gradient-to-b from-white to-[#ECF1F4] animate-in fade-in duration-700 relative overflow-hidden h-full">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <Pill className="absolute top-[15%] left-[10%] h-16 w-16 text-primary animate-float-slow" />
          <FlaskConical className="absolute top-[25%] right-[15%] h-20 w-20 text-secondary animate-float-medium" />
          <Pill className="absolute bottom-[35%] left-[15%] h-10 w-10 text-primary animate-float-medium rotate-90" />
          <Droplet className="absolute bottom-[20%] right-[20%] h-14 w-14 text-secondary animate-float-slow" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-12 w-full relative z-10">
          <AppLogo className="animate-in slide-in-from-top-4 duration-1000" iconSize={80} textSize="text-6xl" />
          <p className="text-center text-xl text-muted-foreground font-medium max-w-[260px] animate-in fade-in duration-1000 delay-500">
            {t('tagline')}
          </p>
        </div>

        <div className="w-full space-y-4 relative z-10">
          <Button 
            onClick={() => setView("home")}
            className="w-full h-16 rounded-2xl text-xl font-bold shadow-lg shadow-primary/25"
          >
            {t('enter')}
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative pb-20">
      <header className="px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <AppLogo iconSize={24} textSize="text-xl" className="flex-row" />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher 
            currentLang={storage.lang} 
            onLanguageChange={storage.changeLang} 
          />
        </div>
      </header>

      <main className="flex-1 px-4 py-6 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        {activeTab === "home" ? (
          <section className="space-y-6">
            <div className="space-y-2 px-1">
              <h2 className="text-2xl font-black tracking-tight text-slate-800">
                Hello, {storage.myInfo?.name?.split(' ')[0] || 'User'}
              </h2>
              <p className="text-slate-500 text-sm font-medium">What medicine are you looking for today?</p>
            </div>
            <SearchSection lang={storage.lang} onSearch={handleSearch} />
            
            {/* Quick Actions or Tips could go here for better mobile feel */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
              <div className="flex items-center gap-3 text-primary">
                 <div className="p-2 bg-primary/10 rounded-xl">
                   <FlaskConical size={20} />
                 </div>
                 <h3 className="font-bold text-slate-800">Safety Tip</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                Always check the expiry date on your medicine strip before use.
              </p>
            </div>
          </section>
        ) : (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-slate-400 flex items-center gap-2 px-1 uppercase tracking-widest text-xs">
              Personal ID Card
            </h2>
            <MyInfoSection 
              myInfo={storage.myInfo} 
              onUpdate={storage.updateMyInfo} 
              lang={storage.lang} 
            />
          </section>
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
