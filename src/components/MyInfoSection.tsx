"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Droplet, Calendar, Plus, Edit2, Trash2, X, ShieldAlert, Heart, Activity } from "lucide-react";
import { MyInfo } from "@/hooks/use-pill-storage";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";

interface MyInfoSectionProps {
  myInfo: MyInfo | null;
  onUpdate: (info: MyInfo | null) => void;
  lang: SupportedLanguage;
}

export function MyInfoSection({ myInfo, onUpdate, lang }: MyInfoSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<MyInfo>(
    myInfo || { name: "", age: "", bloodGroup: "", familyNumber: "" }
  );

  const t = (key: string) => uiTranslations[key][lang] || uiTranslations[key]['en'];

  const handleSave = () => {
    if (!formData.name) return;
    onUpdate(formData);
    setIsEditing(false);
  };

  if (!myInfo && !isEditing) {
    return (
      <Button 
        variant="outline" 
        className="w-full h-32 border-dashed border-2 flex flex-col gap-3 text-muted-foreground hover:text-primary hover:border-primary transition-all rounded-2xl bg-white/50 backdrop-blur-sm"
        onClick={() => setIsEditing(true)}
      >
        <div className="bg-primary/10 p-3 rounded-full">
          <Plus className="h-6 w-6 text-primary" />
        </div>
        <span className="font-semibold">{t('createMyInfo')}</span>
      </Button>
    );
  }

  if (isEditing) {
    return (
      <Card className="shadow-xl border-primary/20 animate-in fade-in zoom-in-95 duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b bg-muted/30">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg font-bold text-primary">{t('emergencyDetails')}</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)} className="rounded-full">
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold uppercase text-muted-foreground ml-1">{t('name')}</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                className="rounded-xl border-primary/10 focus:ring-primary"
                placeholder="Full Name"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold uppercase text-muted-foreground ml-1">{t('age')}</Label>
              <Input 
                value={formData.age} 
                onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                type="number"
                className="rounded-xl border-primary/10"
                placeholder="Age"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold uppercase text-muted-foreground ml-1">{t('bloodGroup')}</Label>
              <Input 
                value={formData.bloodGroup} 
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })} 
                className="rounded-xl border-primary/10"
                placeholder="e.g. O+"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold uppercase text-muted-foreground ml-1">{t('familyNumber')}</Label>
              <Input 
                value={formData.familyNumber} 
                onChange={(e) => setFormData({ ...formData, familyNumber: e.target.value })} 
                type="tel"
                className="rounded-xl border-primary/10"
                placeholder="Emergency Contact"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button className="flex-1 rounded-xl h-12 text-base font-bold shadow-lg shadow-primary/20" onClick={handleSave}>
              {t('save')}
            </Button>
            {myInfo && (
              <Button variant="outline" className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5" onClick={() => { onUpdate(null); setIsEditing(false); }}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden border-none shadow-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white rounded-3xl group">
      {/* Design Elements */}
      <div className="absolute top-0 right-0 p-6 opacity-10">
        <Activity size={120} className="text-white" />
      </div>
      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      <CardHeader className="flex flex-row items-center justify-between pb-4 relative z-10 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
            <Heart className="h-6 w-6 fill-white text-white" />
          </div>
          <div>
            <CardTitle className="text-lg font-black tracking-tight uppercase leading-none">
              Emergency ID
            </CardTitle>
            <p className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] mt-1">
              Medical Information
            </p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-10 w-10 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-transform active:scale-95" 
          onClick={() => setIsEditing(true)}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="p-0 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Identity Section */}
          <div className="p-6 border-b md:border-b-0 md:border-r border-white/10 flex items-start gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center border-2 border-white/30 overflow-hidden backdrop-blur-md">
                <User size={32} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-green-400 w-4 h-4 rounded-full border-2 border-primary shadow-sm" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">{t('name')}</p>
              <h3 className="text-xl font-bold truncate max-w-[140px] leading-tight">{myInfo?.name}</h3>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="px-2 py-0.5 bg-green-500/30 text-green-100 rounded-md text-[9px] font-bold uppercase tracking-wider border border-green-400/30">
                  Active Profile
                </span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-3 md:grid-cols-1 divide-x md:divide-x-0 md:divide-y divide-white/10">
            {/* Age - Blue/Teal Theme */}
            <div className="p-4 md:px-6 md:py-3 flex md:items-center gap-3 justify-center md:justify-start flex-col md:flex-row bg-blue-400/10">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center mx-auto md:mx-0">
                <Calendar size={16} className="text-blue-200" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[9px] font-bold text-white/50 uppercase tracking-tighter">{t('age')}</p>
                <p className="font-bold text-sm">{myInfo?.age}</p>
              </div>
            </div>

            {/* Blood Group - Red Theme */}
            <div className="p-4 md:px-6 md:py-3 flex md:items-center gap-3 justify-center md:justify-start flex-col md:flex-row bg-red-400/20">
              <div className="w-8 h-8 rounded-lg bg-red-500/40 flex items-center justify-center mx-auto md:mx-0 border border-red-400/30">
                <Droplet size={16} className="text-white fill-white/80" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[9px] font-bold text-white/50 uppercase tracking-tighter">{t('bloodGroup')}</p>
                <p className="font-bold text-sm text-red-50">{myInfo?.bloodGroup}</p>
              </div>
            </div>

            {/* Emergency Contact - Green/Emerald Theme */}
            <div className="p-4 md:px-6 md:py-3 flex md:items-center gap-3 justify-center md:justify-start flex-col md:flex-row bg-emerald-400/10">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center mx-auto md:mx-0">
                <Phone size={16} className="text-emerald-200" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[9px] font-bold text-white/50 uppercase tracking-tighter">ICE Contact</p>
                <p className="font-bold text-sm">{myInfo?.familyNumber}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-black/20 px-6 py-2.5 flex items-center justify-between border-t border-white/5">
          <div className="flex gap-1.5">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="w-1 h-3 bg-white/20 rounded-full" />
            ))}
          </div>
          <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40 flex items-center gap-2">
            <ShieldAlert size={10} />
            Digital Health Passport
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
