
import { Pill } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  className?: string;
  iconSize?: number;
  textSize?: string;
}

export function AppLogo({ className, iconSize = 40, textSize = "text-3xl" }: AppLogoProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative">
        <div className="bg-primary rounded-full p-2 shadow-lg">
          <Pill size={iconSize} className="text-white transform rotate-45" />
        </div>
        <div className="absolute -bottom-1 -right-1 bg-secondary w-4 h-4 rounded-full border-2 border-white" />
      </div>
      <h1 className={cn("font-bold tracking-tight text-primary font-headline", textSize)}>
        Pill ID
      </h1>
    </div>
  );
}
