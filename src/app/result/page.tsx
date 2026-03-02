"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getMedicineExplanation, AiGeneratedMedicineExplanationOutput } from "@/ai/flows/ai-generated-medicine-explanations";
import { translateContent } from "@/ai/flows/dynamic-multi-language-translation";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pill, Activity, Ruler, Clock, Loader2, AlertCircle, Bookmark, BookmarkCheck } from "lucide-react";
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
  const [translatedData, setTranslatedData] = useState<any>(null);

  const t = (key: string) => uiTranslations[key][urlLang] || uiTranslations[key]['en'];

  useEffect(() => {
    async function fetchData() {
      if (!query) return;
      setIsLoading(true);
      try {
        const rawInfo = await getMedicineExplanation({ medicineName: query });
        setData(rawInfo);

        if (urlLang !== "en") {
          // Using unique delimiters to prevent split issues with translated punctuation
          const combinedText = `NAME_START${rawInfo.nameOfPill}NAME_END\nCAUSE_START${rawInfo.whyTakenCause}CAUSE_END\nDOSAGE_START${rawInfo.dosage}DOSAGE_END\nTIME_START${rawInfo.prescribedTime}TIME_END`;
          
          const translated = await translateContent({ 
            textToTranslate: combinedText, 
            targetLanguage: urlLang 
          });
          
          const extract = (start: string, end: string, fallback: string) => {
            const regex = new RegExp(`${start}(.*?)${end}`, 's');
            const match = translated.translatedText.match(regex);
            return match ? match[1].trim() : fallback;
          };

          setTranslatedData({
            name: extract('NAME_START', 'NAME_END', rawInfo.nameOfPill),
            cause: extract('CAUSE_START', 'CAUSE_END', rawInfo.whyTakenCause),
            dosage: extract('DOSAGE_START', 'DOSAGE_END', rawInfo.dosage),
            time: extract('TIME_START', 'TIME_END', rawInfo.prescribedTime),
          });
        } else {
          setTranslatedData(null);
        }
      } catch (error) {
        console.error("Failed to fetch info", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [query, urlLang]);

  const isSaved = data ? storage.cabinet.some((item: any) => item.name === data.nameOfPill) : false;

  const handleToggleCabinet = () => {
    if (!storage.user) {
      toast({
        title: t('loginRequired'),
        description: t('loginRequiredDesc'),
      });
      return;
    }
    if (isSaved) {
      storage.removeFromCabinet(data!.nameOfPill);
      toast({ title: t('removedFromCabinet') });
    } else {
      storage.addToCabinet(data);
      toast({ title: t('savedToCabinet') });
    }
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    storage.changeLang(newLang);
    const params = new URLSearchParams(searchParams.toString());
    params.set("l", newLang);
    router.replace(`/result?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
        <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse text-lg">{t('searchPlaceholder')}...</p>
      </div>
    );
  }

  const display = translatedData || {
    name: data?.nameOfPill,
    cause: data?.whyTakenCause,
    dosage: data?.dosage,
    time: data?.prescribedTime,
  };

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
          <Button 
            variant="ghost" 
            size="icon" 
            className={isSaved ? "text-accent" : "text-muted-foreground"} 
            onClick={handleToggleCabinet}
          >
            {isSaved ? <BookmarkCheck className="h-6 w-6" /> : <Bookmark className="h-6 w-6" />}
          </Button>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6 max-w-2xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-primary/5 p-8 rounded-3xl flex flex-col items-center text-center space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
            <Pill className="h-10 w-10 text-primary rotate-45" />
          </div>
          <h1 className="text-3xl font-bold text-primary">{display.name}</h1>
        </div>

        <div className="grid gap-4">
          <ResultCard 
            icon={<Activity className="text-blue-500" />} 
            label={t('cause')} 
            value={display.cause} 
          />
          <ResultCard 
            icon={<Ruler className="text-green-500" />} 
            label={t('dosage')} 
            value={display.dosage} 
          />
          <ResultCard 
            icon={<Clock className="text-orange-500" />} 
            label={t('prescribedTime')} 
            value={display.time} 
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
