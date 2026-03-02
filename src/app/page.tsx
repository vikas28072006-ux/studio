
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
  Pill, 
  FlaskConical, 
  Droplet, 
  Search, 
  ShieldCheck, 
  Smartphone, 
  Globe2,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  ShieldAlert,
  Menu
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
      {/* Professional Web Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button onClick={() => setActiveTab("home")} className="hover:opacity-80 transition-opacity">
              <AppLogo iconSize={28} textSize="text-2xl" className="flex-row" />
            </button>
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setActiveTab("home")}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-all relative py-2",
                  activeTab === "home" ? "text-primary" : "text-slate-500 hover:text-primary"
                )}
              >
                Home
                {activeTab === "home" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />}
              </button>
              <button 
                onClick={() => setActiveTab("id")}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-all relative py-2",
                  activeTab === "id" ? "text-primary" : "text-slate-500 hover:text-primary"
                )}
              >
                Medical ID
                {activeTab === "id" && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />}
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher 
              currentLang={storage.lang} 
              onLanguageChange={storage.changeLang} 
            />
            <Button className="hidden sm:flex rounded-full px-8 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95">
              Sign In
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu size={24} />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === "home" ? (
          <>
            {/* High-End Hero Section */}
            <section className="relative pt-24 pb-32 overflow-hidden bg-slate-50">
              {/* Background Graphics / Moving Objects */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <Pill className="absolute top-[10%] left-[5%] h-32 w-32 text-primary/10 animate-float-slow" />
                <FlaskConical className="absolute top-[40%] right-[8%] h-48 w-48 text-secondary/10 animate-float-medium" />
                <Droplet className="absolute bottom-[10%] left-[15%] h-24 w-24 text-primary/10 animate-float-medium rotate-90" />
                <div className="absolute top-[20%] right-[25%] w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[20%] left-[20%] w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-700" />
              </div>

              <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-white shadow-sm border border-slate-200 text-primary rounded-full text-sm font-bold mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
                  <ShieldCheck size={18} />
                  <span>Verified Medical Information Database</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-5xl mx-auto mb-8">
                  {t('tagline')}
                </h1>
                <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-16 leading-relaxed">
                  The world's most intelligent companion for medicine identification and personal health records.
                </p>
                
                <div className="max-w-3xl mx-auto w-full mb-12">
                  <div className="bg-white p-2 rounded-[2rem] shadow-2xl shadow-primary/10 border border-slate-100">
                    <SearchSection lang={storage.lang} onSearch={handleSearch} />
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-medium">
                    <span className="text-slate-400">Popular:</span>
                    <button onClick={() => handleSearch('Paracetamol')} className="px-4 py-1.5 bg-slate-100 hover:bg-primary/10 hover:text-primary rounded-full transition-colors">Paracetamol</button>
                    <button onClick={() => handleSearch('Amoxicillin')} className="px-4 py-1.5 bg-slate-100 hover:bg-primary/10 hover:text-primary rounded-full transition-colors">Amoxicillin</button>
                    <button onClick={() => handleSearch('Metformin')} className="px-4 py-1.5 bg-slate-100 hover:bg-primary/10 hover:text-primary rounded-full transition-colors">Metformin</button>
                  </div>
                </div>

                <div className="pt-16 border-t border-slate-200/50 flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                  <Stethoscope className="h-10 w-10" />
                  <div className="w-px h-10 bg-slate-300 hidden md:block" />
                  <Smartphone className="h-10 w-10" />
                  <div className="w-px h-10 bg-slate-300 hidden md:block" />
                  <Globe2 className="h-10 w-10" />
                  <div className="w-px h-10 bg-slate-300 hidden md:block" />
                  <FlaskConical className="h-10 w-10" />
                </div>
              </div>
            </section>

            {/* Feature Highlights */}
            <section className="py-32 bg-white">
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-16">
                  <FeatureCard 
                    icon={<Search className="text-primary w-10 h-10" />}
                    title="Precision Search"
                    description="Our AI-driven database ensures you find the exact medication even with partial names or complex spellings."
                  />
                  <FeatureCard 
                    icon={<Smartphone className="text-secondary w-10 h-10" />}
                    title="Visual Scanner"
                    description="Proprietary OCR technology allows you to identify pills and syrup labels by simply uploading a photo."
                  />
                  <FeatureCard 
                    icon={<Globe2 className="text-emerald-500 w-10 h-10" />}
                    title="Localized Intelligence"
                    description="Medicine descriptions and safety guides are automatically translated into 10+ local languages."
                  />
                </div>
              </div>
            </section>

            {/* Safety & Trust Section */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
              <div className="absolute right-0 top-0 w-1/3 h-full bg-primary/20 blur-[120px] rounded-full -mr-40" />
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                  <div className="space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black leading-tight">Your health is our <br/><span className="text-primary">highest priority.</span></h2>
                    <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                      Pill ID combines cutting-edge AI with trusted medical data to provide instant clarity when you need it most.
                    </p>
                    <div className="space-y-6">
                      <div className="flex gap-4 items-start">
                        <div className="p-2 bg-primary/20 rounded-lg text-primary mt-1">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold">Encrypted Storage</h4>
                          <p className="text-slate-400">All medical ID information is stored locally on your device.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="p-2 bg-primary/20 rounded-lg text-primary mt-1">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold">24/7 Availability</h4>
                          <p className="text-slate-400">Access your saved medical info even when you are offline.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
                    <div className="aspect-video rounded-2xl bg-slate-800 flex items-center justify-center group cursor-pointer overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-xl group-hover:scale-110 transition-transform">
                        <ChevronRight size={32} />
                      </div>
                      <p className="absolute bottom-6 left-6 font-bold text-sm tracking-widest uppercase">Watch How It Works</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Medical ID dedicated view */
          <section className="py-24 bg-slate-50 min-h-[calc(100vh-80px)]">
            <div className="max-w-4xl mx-auto px-4 space-y-12">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-xs font-black uppercase tracking-widest">
                  <ShieldAlert size={14} />
                  Emergency Preparedness
                </div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">The Medical ID Passport</h2>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                  A professional-grade emergency identity card that speaks for you when you can't. Store critical info securely on your device.
                </p>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <MyInfoSection 
                  myInfo={storage.myInfo} 
                  onUpdate={storage.updateMyInfo} 
                  lang={storage.lang} 
                />
              </div>

              <div className="bg-amber-50 border border-amber-100 p-8 rounded-3xl flex gap-6 items-start max-w-2xl mx-auto">
                <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
                  <ShieldAlert size={28} />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-amber-900">Privacy Notice</h4>
                  <p className="text-sm text-amber-800/80 leading-relaxed">
                    This data is stored **only** in your browser's local storage. It is never uploaded to our servers, ensuring your medical privacy is completely under your control.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Modern Corporate Footer */}
      <footer className="bg-slate-950 text-slate-500 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2 space-y-8">
              <AppLogo iconSize={24} textSize="text-2xl" className="flex-row items-start" />
              <p className="text-lg max-w-sm leading-relaxed text-slate-400">
                Pill ID is pioneering the future of digital patient empowerment through intelligent medicine tracking and emergency medical identification.
              </p>
              <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                    <Globe2 size={20} />
                 </div>
                 <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                    <Smartphone size={20} />
                 </div>
                 <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                    <Stethoscope size={20} />
                 </div>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Resources</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="hover:text-primary cursor-pointer transition-colors">Medicine Database</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Emergency Protocol</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Scan Methodology</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Developer API</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Support</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="hover:text-primary cursor-pointer transition-colors">Privacy Center</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contact Expert</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Help Documentation</li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} Pill ID Global Health. All rights reserved.</p>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
              <span className="cursor-pointer hover:text-white">Status: All Systems Operational</span>
              <span className="cursor-pointer hover:text-white">Security: 256-bit AES</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group space-y-8">
      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center shadow-sm group-hover:bg-primary/5 group-hover:-translate-y-2 transition-all duration-300">
        {icon}
      </div>
      <div className="space-y-4">
        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
