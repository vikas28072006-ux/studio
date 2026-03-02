"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Camera, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { aiPoweredSearchSuggestions } from "@/ai/flows/ai-powered-search-suggestions";
import { scanIdentifyMedicine } from "@/ai/flows/ai-enhanced-scan-identification";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";
import { useRouter } from "next/navigation";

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
  const router = useRouter();

  const t = (key: string) => uiTranslations[key][lang] || uiTranslations[key]['en'];

  useEffect(() => {
    const fetchSuggestions = async () => {
      // Increased minimum character count to 3 to reduce API calls
      if (query.trim().length < 3) {
        setSuggestions([]);
        return;
      }
      setIsSuggesting(true);
      try {
        const result = await aiPoweredSearchSuggestions({ query });
        setSuggestions(result.suggestions || []);
      } catch (error) {
        // Silently fail for suggestions if quota is hit
        console.error("Failed to fetch suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsSuggesting(false);
      }
    };

    // Increased debounce time to 1000ms to be more conservative with API quota
    const timeoutId = setTimeout(fetchSuggestions, 1000);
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
        <div className="absolute left-3 text-muted-foreground">
          <Search className="h-5 w-5" />
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="pl-10 pr-20 h-14 rounded-2xl bg-white shadow-sm border-none ring-1 ring-primary/10 focus-visible:ring-primary text-lg"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && query) onSearch(query);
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
                className="h-10 w-10 text-primary hover:bg-primary/10 rounded-xl"
                onClick={handleScanClick}
              >
                <Camera className="h-6 w-6" />
              </Button>
            </>
          )}
        </div>
      </div>

      {isSuggesting && (
        <div className="absolute z-50 w-full bg-white rounded-xl shadow-xl border border-primary/5 mt-1 py-4 flex justify-center">
           <Loader2 className="h-5 w-5 animate-spin text-primary/50" />
        </div>
      )}

      {!isSuggesting && suggestions.length > 0 && (
        <div className="absolute z-50 w-full bg-white rounded-xl shadow-xl border border-primary/5 mt-1 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              className="w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors text-base border-b border-primary/5 last:border-0 flex items-center gap-3"
              onClick={() => {
                setQuery(suggestion);
                onSearch(suggestion);
                setSuggestions([]);
              }}
            >
              <Search className="h-4 w-4 text-muted-foreground" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
