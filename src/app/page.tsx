"use client";

import { useState } from "react";
import { AppLogo } from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { ArrowRight, LogIn, User as UserIcon, Pill, FlaskConical, Droplet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/firebase";
import { signOut, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PillIDApp() {
  const [view, setView] = useState<"splash" | "home">("splash");
  const storage = usePillStorage();
  const router = useRouter();
  const auth = useAuth();

  if (!storage.hydrated) return null;

  const t = (key: string) => uiTranslations[key][storage.lang] || uiTranslations[key]['en'];

  const handleSearch = (name: string) => {
    storage.addHistory(name);
    router.push(`/result?q=${encodeURIComponent(name)}&l=${storage.lang}`);
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (view === "splash" && !storage.user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-between p-8 bg-gradient-to-b from-white to-[#ECF1F4] animate-in fade-in duration-700 relative overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <Pill className="absolute top-[15%] left-[10%] h-16 w-16 text-primary animate-float-slow" />
          <FlaskConical className="absolute top-[25%] right-[15%] h-20 w-20 text-secondary animate-float-medium" />
          <Pill className="absolute bottom-[35%] left-[15%] h-10 w-10 text-primary animate-float-medium rotate-90" />
          <Droplet className="absolute bottom-[20%] right-[20%] h-14 w-14 text-secondary animate-float-slow" />
          <Pill className="absolute top-[40%] right-[30%] h-8 w-8 text-primary/50 animate-float-slow -rotate-12" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-12 w-full max-w-md relative z-10">
          <AppLogo className="animate-in slide-in-from-top-4 duration-1000" iconSize={80} textSize="text-6xl" />
          
          <p className="text-center text-xl text-muted-foreground font-medium max-w-[260px] animate-in fade-in duration-1000 delay-500">
            {t('tagline')}
          </p>
        </div>

        <div className="w-full max-w-sm space-y-4 relative z-10">
          <Button 
            onClick={() => setView("home")}
            className="w-full h-16 rounded-2xl text-xl font-bold shadow-lg shadow-primary/25"
          >
            {t('enter')}
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
          <Button 
            variant="outline" 
            onClick={handleLogin}
            className="w-full h-12 rounded-xl border-primary/20 text-primary font-semibold bg-white/50 backdrop-blur-sm"
          >
            <LogIn className="mr-2 h-5 w-5" />
            Sign in with Google
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background pb-12">
      <header className="px-6 py-4 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-40 border-b border-primary/5">
        <div className="flex items-center gap-3">
          <AppLogo iconSize={24} textSize="text-xl" className="flex-row" />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher 
            currentLang={storage.lang} 
            onLanguageChange={storage.changeLang} 
          />
          {storage.user ? (
            <Avatar className="h-8 w-8 border-2 border-primary/10 cursor-pointer" onClick={handleLogout}>
              <AvatarImage src={storage.user.photoURL || ""} />
              <AvatarFallback><UserIcon className="h-4 w-4" /></AvatarFallback>
            </Avatar>
          ) : (
            <Button variant="ghost" size="icon" onClick={handleLogin}>
              <LogIn className="h-5 w-5 text-primary" />
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1 px-6 py-6 space-y-8 max-w-2xl mx-auto w-full">
        <section className="space-y-4">
          <SearchSection lang={storage.lang} onSearch={handleSearch} />
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-muted-foreground flex items-center gap-2 px-1">
            {t('emergencyDetails')}
          </h2>
          <MyInfoSection 
            myInfo={storage.myInfo} 
            onUpdate={storage.updateMyInfo} 
            lang={storage.lang} 
          />
        </section>
      </main>

      <footer className="mt-auto py-8 text-center text-xs text-muted-foreground border-t border-primary/5 bg-white/30">
        <p className="font-medium">© {new Date().getFullYear()} Pill ID Assistant</p>
        <p className="opacity-70">vikaskatkoju@gmail.com</p>
      </footer>
    </div>
  );
}
