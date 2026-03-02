"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Droplet, Calendar, Plus, Edit2, Trash2, X, ShieldAlert, Heart, Activity } from "lucide-react";
import { MyInfo } from "@/hooks/use-pill-storage";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";

interface MyInfoSectionProps {
  myInfo: MyInfo | null;
  onUpdate: (info: MyInfo | null) => void;
  lang: SupportedLanguage;
}

export function MyInfoSection({ myInfo, onUpdate, lang }: MyInfoSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<MyInfo>(
    myInfo || { name: "", age: "", bloodGroup: "", familyNumber: "", secondaryNumber: "" }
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
                className="rounded-xl border-primary/10"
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
                placeholder="Primary Emergency Contact"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-xs font-bold uppercase text-muted-foreground ml-1">{t('secondaryNumber')}</Label>
              <Input 
                value={formData.secondaryNumber || ""} 
                onChange={(e) => setFormData({ ...formData, secondaryNumber: e.target.value })} 
                type="tel"
                className="rounded-xl border-primary/10"
                placeholder="Secondary Emergency Contact"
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
    <Card className="relative overflow-hidden border-2 border-slate-200 shadow-2xl bg-white rounded-3xl">
      {/* Top Accent Stripe */}
      <div className="absolute top-0 left-0 w-full h-2 flex">
        <div className="flex-1 bg-red-600" />
        <div className="flex-1 bg-blue-900" />
        <div className="flex-1 bg-emerald-800" />
      </div>

      <CardHeader className="flex flex-row items-center justify-between pb-4 pt-6 border-b-2 border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="bg-red-50 p-2.5 rounded-2xl border-2 border-red-100 shadow-sm">
            <Heart className="h-6 w-6 fill-red-600 text-red-600" />
          </div>
          <div>
            <CardTitle className="text-xl font-black tracking-tighter uppercase leading-none text-blue-900">
              Medical ID
            </CardTitle>
            <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-[0.2em] mt-1 flex items-center gap-1">
              <ShieldAlert size={10} className="text-emerald-700" />
              Verified Patient Data
            </p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-10 w-10 rounded-2xl bg-white text-blue-900 border-2 border-slate-200 shadow-sm transition-transform active:scale-95" 
          onClick={() => setIsEditing(true)}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Identity Section */}
          <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-slate-100 flex items-start gap-4 bg-white relative">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center border-2 border-blue-100 overflow-hidden shadow-inner">
                <User size={32} className="text-blue-900/60" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-emerald-600 w-4 h-4 rounded-full border-2 border-white shadow-sm" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('name')}</p>
              <h3 className="text-xl font-bold truncate max-w-[140px] leading-tight text-blue-900">{myInfo?.name}</h3>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded-md text-[9px] font-black uppercase tracking-wider border border-emerald-200">
                  Active Card
                </span>
              </div>
            </div>
            <Activity className="absolute bottom-2 right-2 h-12 w-12 text-slate-50 pointer-events-none" />
          </div>

          {/* Medical Data Details */}
          <div className="flex flex-col">
            <div className="grid grid-cols-2 divide-x-2 divide-slate-100 border-b-2 border-slate-100">
              {/* Age */}
              <div className="p-4 flex items-center gap-3 bg-white">
                <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center shadow-sm">
                  <Calendar size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-900/40 uppercase tracking-tighter">{t('age')}</p>
                  <p className="font-bold text-sm text-blue-900">{myInfo?.age}</p>
                </div>
              </div>

              {/* Blood Group */}
              <div className="p-4 flex items-center gap-3 bg-white">
                <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center shadow-sm">
                  <Droplet size={16} className="text-white fill-white/20" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-red-600/40 uppercase tracking-tighter">{t('bloodGroup')}</p>
                  <p className="font-bold text-sm text-red-700">{myInfo?.bloodGroup}</p>
                </div>
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="p-4 bg-white flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center shadow-sm">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-emerald-800/40 uppercase tracking-tighter">{t('familyNumber')}</p>
                  <p className="font-bold text-sm text-emerald-900">{myInfo?.familyNumber}</p>
                </div>
              </div>
              
              {myInfo?.secondaryNumber && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-sm">
                    <Phone size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-emerald-600/40 uppercase tracking-tighter">{t('secondaryNumber')}</p>
                    <p className="font-bold text-sm text-emerald-800">{myInfo?.secondaryNumber}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer Stripe */}
        <div className="bg-slate-50 px-6 py-3 flex items-center justify-between border-t-2 border-slate-100">
          <div className="flex gap-2">
            <div className="w-8 h-1 bg-red-600 rounded-full" />
            <div className="w-8 h-1 bg-blue-900 rounded-full" />
            <div className="w-8 h-1 bg-emerald-800 rounded-full" />
          </div>
          <p className="text-[9px] font-black tracking-[0.4em] uppercase text-slate-400">
            Health ID Passport v2.1
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
