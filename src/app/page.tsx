
"use client";

import { useState } from "react";
import { AppLogo } from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { SearchSection } from "@/components/SearchSection";
import { MyInfoSection } from "@/components/MyInfoSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { uiTranslations } from "@/lib/translations";
import { 
  ArrowRight, 
  Pill, 
  FlaskConical, 
  Droplet, 
  Search, 
  ShieldCheck, 
  Smartphone, 
  Globe2,
  CheckCircle2,
  Stethoscope
} from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function PillIDWebsite() {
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
    <div className="flex-1 flex flex-col bg-white">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <AppLogo iconSize={28} textSize="text-2xl" className="flex-row" />
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setActiveTab("home")}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-all",
                  activeTab === "home" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-500 hover:text-primary"
                )}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveTab("id")}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-all",
                  activeTab === "id" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-500 hover:text-primary"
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
            <Button variant="outline" className="hidden sm:flex border-primary text-primary hover:bg-primary/5 rounded-full px-6">
              Sign In
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === "home" ? (
          <>
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
              <div className="absolute inset-0 pointer-events-none opacity-5">
                <Pill className="absolute top-20 left-[10%] h-32 w-32 text-primary animate-float-slow" />
                <FlaskConical className="absolute top-40 right-[15%] h-48 w-48 text-secondary animate-float-medium" />
                <Droplet className="absolute bottom-20 left-[20%] h-24 w-24 text-primary animate-float-medium rotate-90" />
              </div>

              <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
                  <ShieldCheck size={16} />
                  Trusted by 50,000+ Users Globally
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto mb-6">
                  {t('tagline')}
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                  Your intelligent companion for medicine identification, dosage guides, and emergency medical records. All in one secure place.
                </p>
                
                <div className="max-w-2xl mx-auto w-full mb-16">
                  <SearchSection lang={storage.lang} onSearch={handleSearch} />
                  <p className="mt-4 text-sm text-slate-400">Try searching: <span className="text-primary cursor-pointer hover:underline" onClick={() => handleSearch('Paracetamol')}>Paracetamol</span>, <span className="text-primary cursor-pointer hover:underline" onClick={() => handleSearch('Amoxicillin')}>Amoxicillin</span></p>
                </div>

                <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
                  <Stethoscope className="h-8 w-8" />
                  <Smartphone className="h-8 w-8" />
                  <Globe2 className="h-8 w-8" />
                  <FlaskConical className="h-8 w-8" />
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-12">
                  <FeatureCard 
                    icon={<Search className="text-primary" />}
                    title="Intelligent Search"
                    description="Advanced AI-powered search suggestions and fuzzy logic to find any medication instantly."
                  />
                  <FeatureCard 
                    icon={<Smartphone className="text-secondary" />}
                    title="Label Scanner"
                    description="Simply take a photo of your medicine strip or bottle to get instant identification and details."
                  />
                  <FeatureCard 
                    icon={<Globe2 className="text-emerald-500" />}
                    title="Multi-Language Support"
                    description="Access medical information in your preferred local language for better understanding."
                  />
                </div>
              </div>
            </section>

            {/* Safety Tips Grid */}
            <section className="py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-black text-slate-900 mb-4">Safety & Guidelines</h2>
                  <p className="text-slate-500">Helping you manage your medications responsibly.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex gap-6 items-start">
                    <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-slate-800">Check Expiry Dates</h3>
                      <p className="text-slate-600 leading-relaxed">Always verify the manufacturing and expiry dates on the medicine strip or bottle before consumption.</p>
                    </div>
                  </div>
                  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex gap-6 items-start">
                    <div className="p-4 bg-secondary/10 rounded-2xl text-secondary">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-slate-800">Store Correctly</h3>
                      <p className="text-slate-600 leading-relaxed">Keep all medications in a cool, dry place away from direct sunlight and strictly out of reach of children.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="py-20 bg-slate-50 min-h-[calc(100vh-80px)]">
            <div className="max-w-3xl mx-auto px-4 space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Your Digital Medical Passport</h2>
                <p className="text-xl text-slate-500">Keep your critical medical information accessible for emergency responders.</p>
              </div>
              <div className="bg-white p-2 rounded-[3rem] shadow-2xl">
                <MyInfoSection 
                  myInfo={storage.myInfo} 
                  onUpdate={storage.updateMyInfo} 
                  lang={storage.lang} 
                />
              </div>
              <div className="text-center pt-8">
                <p className="text-sm text-slate-400 italic">This information is stored locally on your device for maximum privacy.</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Corporate Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-6">
            <AppLogo iconSize={24} textSize="text-2xl" className="flex-row items-start" />
            <p className="text-lg max-w-sm"> Empowering patients with intelligent medicine identification and emergency medical records. </p>
            <div className="flex gap-4">
               {/* Social Icons Placeholder */}
               <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary transition-colors cursor-pointer" />
               <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary transition-colors cursor-pointer" />
               <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary transition-colors cursor-pointer" />
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Product</h4>
            <ul className="space-y-4">
              <li className="hover:text-white cursor-pointer transition-colors">Medicine Search</li>
              <li className="hover:text-white cursor-pointer transition-colors">OCR Scanner</li>
              <li className="hover:text-white cursor-pointer transition-colors">Medical ID</li>
              <li className="hover:text-white cursor-pointer transition-colors">API Access</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4">
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Support</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-center text-sm">
          <p>© {new Date().getFullYear()} Pill ID Global Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="space-y-6 group">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl transition-transform group-hover:-translate-y-2 duration-300 shadow-sm">
        {icon}
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black text-slate-800">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
