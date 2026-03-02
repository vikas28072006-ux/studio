
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getMedicineExplanation, AiGeneratedMedicineExplanationOutput } from "@/ai/flows/ai-generated-medicine-explanations";
import { SupportedLanguage, uiTranslations, languages } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pill, Activity, Ruler, Clock, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AppLogo } from "@/components/AppLogo";
import { usePillStorage } from "@/hooks/use-pill-storage";
import { toast } from "@/hooks/use-toast";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q");
  const urlLang = (searchParams.get("l") || "en") as SupportedLanguage;

  const storage = usePillStorage();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<AiGeneratedMedicineExplanationOutput | null>(null);

  const t = (key: string) => uiTranslations[key][urlLang] || uiTranslations[key]['en'];

  useEffect(() => {
    async function fetchData() {
      if (!query) return;
      setIsLoading(true);
      try {
        const langName = languages.find(l => l.code === urlLang)?.name || "English";
        
        const result = await getMedicineExplanation({ 
          medicineName: query,
          language: langName
        });
        
        setData(result);
      } catch (error: any) {
        console.error("Failed to fetch info", error);
        if (error.message === 'QUOTA_EXCEEDED') {
          toast({
            variant: "destructive",
            title: "System Busy",
            description: "AI search quota reached. Please wait a minute and try again."
          });
        } else {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not retrieve medicine information. Please try again."
          });
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [query, urlLang]);

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    storage.changeLang(newLang);
    const params = new URLSearchParams(searchParams.toString());
    params.set("l", newLang);
    router.replace(`/result?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 min-h-screen">
        <div className="flex flex-col items-center space-y-6">
          <div className="relative">
            <Loader2 className="h-20 w-20 text-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Pill className="h-8 w-8 text-primary/50" />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-slate-800">Analyzing Medication...</h2>
            <p className="text-slate-500 italic">Finding details for "{query}"</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="text-primary">
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <AppLogo iconSize={24} textSize="text-xl" className="flex-row" />
          </div>
          <LanguageSwitcher currentLang={urlLang} onLanguageChange={handleLanguageChange} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full px-4 py-8 sm:py-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-6">
          <div className="bg-primary/5 p-6 rounded-3xl">
            <Pill className="h-16 w-16 text-primary rotate-45" />
          </div>
          <div className="space-y-2">
            <p className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Medicine Identification</p>
            <h1 className="text-5xl font-black text-slate-800">{data?.nameOfPill}</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <ResultCard 
            icon={<Activity className="text-blue-500 h-8 w-8" />} 
            label={t('cause')} 
            value={data?.whyTakenCause || ""} 
          />
          <ResultCard 
            icon={<Ruler className="text-green-500 h-8 w-8" />} 
            label={t('dosage')} 
            value={data?.dosage || ""} 
          />
          <ResultCard 
            icon={<Clock className="text-orange-500 h-8 w-8" />} 
            label={t('prescribedTime')} 
            value={data?.prescribedTime || ""} 
          />
        </div>

        <Card className="bg-amber-50 border-amber-100 rounded-3xl overflow-hidden mt-8">
          <CardContent className="p-8 flex gap-4 text-amber-900 leading-relaxed">
            <AlertCircle className="h-6 w-6 shrink-0 text-amber-600" />
            <div className="space-y-1">
              <p className="font-bold">Medical Disclaimer</p>
              <p className="text-sm opacity-80">{t('disclaimer')}</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function ResultCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden bg-white">
      <CardContent className="p-8 flex flex-col gap-6 h-full">
        <div className="p-4 bg-slate-50 rounded-2xl w-fit">
          {icon}
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{label}</h3>
          <p className="text-xl font-bold text-slate-700 leading-relaxed">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center min-h-screen bg-slate-50"><Loader2 className="animate-spin text-primary h-12 w-12" /></div>}>
      <ResultContent />
    </Suspense>
  );
}
