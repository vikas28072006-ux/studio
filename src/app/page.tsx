
"use client";

import { useState } from "react";
import { AppLogo } from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { ArrowRight, Pill, FlaskConical, Droplet, Home, UserCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function PillIDWebsite() {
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
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white to-slate-100 relative overflow-hidden h-screen">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <Pill className="absolute top-[15%] left-[10%] h-32 w-32 text-primary animate-float-slow" />
          <FlaskConical className="absolute top-[25%] right-[15%] h-40 w-40 text-secondary animate-float-medium" />
          <Pill className="absolute bottom-[35%] left-[15%] h-24 w-24 text-primary animate-float-medium rotate-90" />
          <Droplet className="absolute bottom-[20%] right-[20%] h-28 w-28 text-secondary animate-float-slow" />
        </div>

        <div className="max-w-2xl w-full flex flex-col items-center space-y-12 relative z-10 text-center">
          <AppLogo iconSize={80} textSize="text-7xl" />
          <p className="text-2xl text-slate-600 font-medium max-w-lg leading-relaxed">
            {t('tagline')}
          </p>
          <Button 
            onClick={() => setView("home")}
            size="lg"
            className="h-16 px-12 rounded-2xl text-xl font-bold shadow-xl shadow-primary/25 hover:scale-105 transition-transform"
          >
            {t('enter')}
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <AppLogo iconSize={24} textSize="text-xl" className="flex-row" />
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setActiveTab("home")}
                className={cn(
                  "text-sm font-bold uppercase tracking-wider transition-colors",
                  activeTab === "home" ? "text-primary" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveTab("id")}
                className={cn(
                  "text-sm font-bold uppercase tracking-wider transition-colors",
                  activeTab === "id" ? "text-primary" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Medical ID
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher 
              currentLang={storage.lang} 
              onLanguageChange={storage.changeLang} 
            />
            <div className="md:hidden flex gap-2">
               <Button variant="ghost" size="icon" onClick={() => setActiveTab("home")} className={activeTab === "home" ? "text-primary" : ""}>
                 <Home size={20} />
               </Button>
               <Button variant="ghost" size="icon" onClick={() => setActiveTab("id")} className={activeTab === "id" ? "text-primary" : ""}>
                 <UserCircle size={20} />
               </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full px-4 py-8 sm:py-12 space-y-12">
        {activeTab === "home" ? (
          <section className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-slate-800">
                Hello, {storage.myInfo?.name?.split(' ')[0] || 'User'}
              </h2>
              <p className="text-xl text-slate-500">What medicine are you looking for today?</p>
            </div>
            
            <div className="max-w-2xl mx-auto w-full">
              <SearchSection lang={storage.lang} onSearch={handleSearch} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-primary">
                   <div className="p-3 bg-primary/10 rounded-2xl">
                     <FlaskConical size={24} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800">Safety Tip</h3>
                </div>
                <p className="text-slate-600 leading-relaxed italic text-lg">
                  Always check the expiry date on your medicine strip before use.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-secondary">
                   <div className="p-3 bg-secondary/10 rounded-2xl">
                     <Pill size={24} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800">Usage Note</h3>
                </div>
                <p className="text-slate-600 leading-relaxed italic text-lg">
                  Keep medications out of reach of children and in a cool, dry place.
                </p>
              </div>
            </div>
          </section>
        ) : (
          <section className="max-w-2xl mx-auto w-full space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black text-slate-800">Your Medical ID</h2>
              <p className="text-slate-500">Your essential emergency information in one place.</p>
            </div>
            <MyInfoSection 
              myInfo={storage.myInfo} 
              onUpdate={storage.updateMyInfo} 
              lang={storage.lang} 
            />
          </section>
        )}
      </main>

      <footer className="mt-auto py-8 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AppLogo iconSize={20} textSize="text-lg" className="flex-row opacity-50 grayscale" />
          <p className="mt-4 text-sm text-slate-400">© {new Date().getFullYear()} Pill ID. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
