"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AppLogo } from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { ArrowRight, Clock, Trash2, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PillIDApp() {
  const [view, setView] = useState<"splash" | "home">("splash");
  const storage = usePillStorage();
  const router = useRouter();

  if (!storage.hydrated) return null;

  const t = (key: string) => uiTranslations[key][storage.lang] || uiTranslations[key]['en'];

  const welcomeImg = PlaceHolderImages.find(img => img.id === 'welcome-graphic');

  const handleSearch = (name: string) => {
    storage.addHistory(name);
    router.push(`/result?q=${encodeURIComponent(name)}&l=${storage.lang}`);
  };

  if (view === "splash") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-between p-8 bg-gradient-to-b from-white to-[#ECF1F4] animate-in fade-in duration-700">
        <div className="flex-1 flex flex-col items-center justify-center space-y-12 w-full max-w-md">
          <AppLogo className="animate-in slide-in-from-top-4 duration-1000" iconSize={60} textSize="text-5xl" />
          
          <div className="relative w-full aspect-square max-w-[300px] overflow-hidden rounded-3xl shadow-2xl animate-in zoom-in-95 duration-1000 delay-300">
            <Image
              src={welcomeImg?.imageUrl || "https://picsum.photos/seed/welcome/600/600"}
              alt="Medical Graphic"
              fill
              className="object-cover"
              data-ai-hint="pills medicines serums"
            />
          </div>

          <p className="text-center text-xl text-muted-foreground font-medium max-w-[260px] animate-in fade-in duration-1000 delay-500">
            {t('tagline')}
          </p>
        </div>

        <Button 
          onClick={() => setView("home")}
          className="w-full max-w-sm h-16 rounded-2xl text-xl font-bold shadow-lg shadow-primary/25 animate-in slide-in-from-bottom-4 duration-1000 delay-700"
        >
          {t('enter')}
          <ArrowRight className="ml-2 h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background pb-12">
      <header className="px-6 py-6 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-40 border-b border-primary/5">
        <div className="flex items-center gap-3">
          <AppLogo iconSize={32} textSize="text-2xl" className="flex-row" />
        </div>
        <LanguageSwitcher 
          currentLang={storage.lang} 
          onLanguageChange={storage.changeLang} 
        />
      </header>

      <main className="flex-1 px-6 py-8 space-y-10 max-w-2xl mx-auto w-full">
        {/* Search Section */}
        <section className="space-y-4">
          <SearchSection lang={storage.lang} onSearch={handleSearch} />
        </section>

        {/* MyInfo Card */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-muted-foreground flex items-center gap-2">
            {t('emergencyDetails')}
          </h2>
          <MyInfoSection 
            myInfo={storage.myInfo} 
            onUpdate={storage.updateMyInfo} 
            lang={storage.lang} 
          />
        </section>

        {/* History Section */}
        {storage.history.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-muted-foreground flex items-center gap-2">
                <Clock className="h-5 w-5" /> {t('searchHistory')}
              </h2>
              <Button variant="ghost" size="sm" onClick={storage.clearHistory} className="text-muted-foreground h-8">
                <Trash2 className="h-4 w-4 mr-1" />
              </Button>
            </div>
            <div className="grid gap-2">
              {storage.history.map((item) => (
                <div 
                  key={item.timestamp}
                  className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-primary/5 hover:border-primary/20 transition-all group cursor-pointer"
                  onClick={() => handleSearch(item.name)}
                >
                  <span className="font-medium text-lg">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        storage.removeHistoryItem(item.timestamp);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <ChevronRight className="h-5 w-5 text-primary/40" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="mt-auto py-8 text-center text-xs text-muted-foreground border-t border-primary/5 bg-white/30">
        <p className="font-medium">© Copyrights belong to Vikas Katkoju</p>
        <p className="opacity-70">vikaskatkoju@gmail.com</p>
      </footer>
    </div>
  );
}