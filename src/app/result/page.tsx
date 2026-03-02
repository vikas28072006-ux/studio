"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getMedicineExplanation, AiGeneratedMedicineExplanationOutput } from "@/ai/flows/ai-generated-medicine-explanations";
import { SupportedLanguage, uiTranslations, languages } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pill, Activity, Ruler, Clock, Loader2, AlertCircle, FlaskConical, Droplet, Stethoscope } from "lucide-react";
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
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white to-[#ECF1F4] relative overflow-hidden">
        {/* Animated Background Elements for Loading */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <Pill className="absolute top-[20%] left-[15%] h-12 w-12 text-primary animate-float-slow" />
          <FlaskConical className="absolute top-[30%] right-[20%] h-16 w-16 text-secondary animate-float-medium" />
          <Droplet className="absolute bottom-[25%] left-[20%] h-10 w-10 text-primary animate-float-medium" />
          <Stethoscope className="absolute bottom-[30%] right-[15%] h-14 w-14 text-secondary animate-float-slow" />
          <Pill className="absolute top-[50%] left-[45%] h-8 w-8 text-primary/40 animate-float-slow rotate-45" />
        </div>

        <div className="relative z-10 flex flex-col items-center space-y-6">
          <div className="relative">
            <Loader2 className="h-16 w-16 text-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Pill className="h-6 w-6 text-primary/50" />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-primary animate-pulse">
              {t('searchPlaceholder').replace('...', '')}
            </h2>
            <p className="text-muted-foreground max-w-[200px] mx-auto text-sm italic">
              AI is analyzing medical data for "{query}"...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="p-4 flex items-center justify-between border-b sticky top-0 bg-white z-10">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-primary">
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <AppLogo iconSize={24} textSize="text-xl" className="flex-row hidden sm:flex" />
        </div>
        
        <div className="flex items-center gap-2">
          <LanguageSwitcher 
            currentLang={urlLang} 
            onLanguageChange={handleLanguageChange} 
          />
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6 max-w-2xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-primary/5 p-8 rounded-3xl flex flex-col items-center text-center space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
            <Pill className="h-10 w-10 text-primary rotate-45" />
          </div>
          <h1 className="text-3xl font-bold text-primary">{data?.nameOfPill}</h1>
        </div>

        <div className="grid gap-4">
          <ResultCard 
            icon={<Activity className="text-blue-500" />} 
            label={t('cause')} 
            value={data?.whyTakenCause || ""} 
          />
          <ResultCard 
            icon={<Ruler className="text-green-500" />} 
            label={t('dosage')} 
            value={data?.dosage || ""} 
          />
          <ResultCard 
            icon={<Clock className="text-orange-500" />} 
            label={t('prescribedTime')} 
            value={data?.prescribedTime || ""} 
          />
        </div>

        <Card className="bg-muted/30 border-none mt-8">
          <CardContent className="p-4 flex gap-3 text-sm text-muted-foreground leading-relaxed">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{t('disclaimer')}</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function ResultCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <Card className="border-primary/5 shadow-sm overflow-hidden">
      <CardContent className="p-5 flex items-start gap-4">
        <div className="p-3 bg-muted/50 rounded-xl">
          {icon}
        </div>
        <div className="space-y-1 flex-1">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{label}</h3>
          <p className="text-lg font-medium leading-relaxed">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
      <ResultContent />
    </Suspense>
  );
}
