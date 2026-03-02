
"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Camera, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { aiPoweredSearchSuggestions } from "@/ai/flows/ai-powered-search-suggestions";
import { scanIdentifyMedicine } from "@/ai/flows/ai-enhanced-scan-identification";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";

interface SearchSectionProps {
  lang: SupportedLanguage;
  onSearch: (name: string) => void;
}

export function SearchSection({ lang, onSearch }: SearchSectionProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = (key: string) => uiTranslations[key][lang] || uiTranslations[key]['en'];

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length < 3) {
        setSuggestions([]);
        return;
      }
      setIsSuggesting(true);
      try {
        const result = await aiPoweredSearchSuggestions({ query });
        setSuggestions(result.suggestions || []);
      } catch (error) {
        console.error("Failed to fetch suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsSuggesting(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 800);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleScanClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        const result = await scanIdentifyMedicine({ imageDataUri: base64 });
        if (result.medicineName && result.medicineName !== "UNKNOWN") {
          onSearch(result.medicineName);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Scan failed", error);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="w-full space-y-2 relative">
      <div className="relative flex items-center">
        <div className="absolute left-4 text-muted-foreground">
          <Search className="h-5 w-5" />
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="pl-12 pr-20 h-16 rounded-[1.5rem] bg-white shadow-sm border-none ring-1 ring-primary/10 focus-visible:ring-primary text-lg font-medium"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && query) {
              onSearch(query);
              setSuggestions([]);
            }
          }}
        />
        <div className="absolute right-2 flex items-center gap-1">
          {isScanning ? (
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          ) : (
            <>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-12 w-12 text-primary hover:bg-primary/10 rounded-2xl"
                onClick={handleScanClick}
              >
                <Camera className="h-7 w-7" />
              </Button>
            </>
          )}
        </div>
      </div>

      {isSuggesting && (
        <div className="absolute z-50 w-full bg-white rounded-2xl shadow-2xl border border-primary/5 mt-2 py-4 flex justify-center animate-in fade-in zoom-in-95">
           <Loader2 className="h-6 w-6 animate-spin text-primary/50" />
        </div>
      )}

      {!isSuggesting && suggestions.length > 0 && (
        <div className="absolute z-50 w-full bg-white rounded-2xl shadow-2xl border border-primary/5 mt-2 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              className="w-full text-left px-5 py-4 hover:bg-primary/5 transition-colors text-base border-b border-slate-50 last:border-0 flex items-center gap-4 group"
              onClick={() => {
                setQuery(suggestion);
                onSearch(suggestion);
                setSuggestions([]);
              }}
            >
              <Search className="h-4 w-4 text-slate-300 group-hover:text-primary" />
              <span className="font-semibold text-slate-700">{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
