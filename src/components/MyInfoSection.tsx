
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Droplet, Calendar, Plus, Edit2, Trash2, X, ShieldAlert, Heart, Activity } from "lucide-react";
import { MyInfo } from "@/hooks/use-pill-storage";
import { SupportedLanguage, uiTranslations } from "@/lib/translations";

/**
 * Professional Medical ID Card Component
 * Redesigned to look like a high-fidelity physical ID badge.
 */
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
        className="w-full h-48 border-dashed border-2 flex flex-col gap-4 text-slate-400 hover:text-primary hover:border-primary transition-all rounded-[2.5rem] bg-white shadow-sm"
        onClick={() => setIsEditing(true)}
      >
        <div className="bg-primary/10 p-4 rounded-full">
          <Plus className="h-8 w-8 text-primary" />
        </div>
        <span className="font-bold text-lg">{t('createMyInfo')}</span>
      </Button>
    );
  }

  if (isEditing) {
    return (
      <Card className="shadow-2xl border-primary/20 animate-in fade-in zoom-in-95 duration-300 rounded-[2.5rem] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-6 border-b bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2.5 rounded-xl">
              <ShieldAlert className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black text-slate-800">{t('emergencyDetails')}</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6 pt-8 p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">{t('name')}</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                className="rounded-2xl h-12 border-slate-200 focus:ring-primary shadow-sm"
                placeholder="Full Name"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">{t('age')}</Label>
              <Input 
                value={formData.age} 
                onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                type="number"
                className="rounded-2xl h-12 border-slate-200 focus:ring-primary shadow-sm"
                placeholder="Age"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">{t('bloodGroup')}</Label>
              <Input 
                value={formData.bloodGroup} 
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })} 
                className="rounded-2xl h-12 border-slate-200 focus:ring-primary shadow-sm"
                placeholder="e.g. O+"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">{t('familyNumber')}</Label>
              <Input 
                value={formData.familyNumber} 
                onChange={(e) => setFormData({ ...formData, familyNumber: e.target.value })} 
                type="tel"
                className="rounded-2xl h-12 border-slate-200 focus:ring-primary shadow-sm"
                placeholder="Primary Emergency Contact"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">{t('secondaryNumber')}</Label>
              <Input 
                value={formData.secondaryNumber || ""} 
                onChange={(e) => setFormData({ ...formData, secondaryNumber: e.target.value })} 
                type="tel"
                className="rounded-2xl h-12 border-slate-200 focus:ring-primary shadow-sm"
                placeholder="Secondary Emergency Contact (Optional)"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <Button className="flex-1 rounded-2xl h-14 text-lg font-black shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90" onClick={handleSave}>
              {t('save')}
            </Button>
            {myInfo && (
              <Button variant="outline" className="rounded-2xl h-14 border-destructive/20 text-destructive hover:bg-destructive/5" onClick={() => { onUpdate(null); setIsEditing(false); }}>
                <Trash2 className="h-5 w-5" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden border-2 border-slate-200 shadow-2xl bg-white rounded-[2.5rem] transition-all hover:shadow-primary/5">
      {/* Visual Identity Strip - Red, Dark Blue, Dark Green */}
      <div className="absolute top-0 left-0 w-full h-3 flex">
        <div className="flex-1 bg-red-600" />
        <div className="flex-1 bg-blue-900" />
        <div className="flex-1 bg-emerald-800" />
      </div>

      <CardHeader className="flex flex-row items-center justify-between pb-6 pt-10 px-8 border-b-2 border-slate-50 bg-slate-50/30">
        <div className="flex items-center gap-4">
          <div className="bg-red-50 p-3 rounded-[1.25rem] border-2 border-red-100 shadow-sm relative">
            <Heart className="h-7 w-7 fill-red-600 text-red-600" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-400 rounded-full animate-ping" />
          </div>
          <div>
            <CardTitle className="text-2xl font-black tracking-tight uppercase leading-none text-blue-900">
              Health Passport
            </CardTitle>
            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-[0.3em] mt-2 flex items-center gap-1.5">
              <ShieldAlert size={12} className="text-emerald-700" />
              Verified Digital ID
            </p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-12 w-12 rounded-2xl bg-white text-blue-900 border-2 border-slate-200 shadow-sm transition-transform active:scale-90" 
          onClick={() => setIsEditing(true)}
        >
          <Edit2 className="h-5 w-5" />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Identity Pane */}
          <div className="p-8 border-b-2 md:border-b-0 md:border-r-2 border-slate-50 flex items-center gap-6 bg-white relative">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center border-2 border-blue-100 overflow-hidden shadow-inner">
                <User size={40} className="text-blue-900/40" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-emerald-600 w-5 h-5 rounded-full border-4 border-white shadow-sm" />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('name')}</p>
              <h3 className="text-2xl font-black leading-none text-blue-900">{myInfo?.name}</h3>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg text-[9px] font-black uppercase tracking-wider border border-emerald-100">
                  Global ID Ready
                </span>
              </div>
            </div>
            <Activity className="absolute bottom-4 right-4 h-16 w-16 text-slate-100/50 pointer-events-none" />
          </div>

          {/* Core Stats Pane */}
          <div className="flex flex-col">
            <div className="grid grid-cols-2 divide-x-2 divide-slate-50 border-b-2 border-slate-50">
              {/* Age Slot - Dark Blue */}
              <div className="p-6 flex items-center gap-4 bg-white">
                <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center shadow-lg shadow-blue-900/10">
                  <Calendar size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-blue-900/40 uppercase tracking-widest">{t('age')}</p>
                  <p className="font-black text-lg text-blue-900 leading-none mt-1">{myInfo?.age}</p>
                </div>
              </div>

              {/* Blood Group Slot - Red */}
              <div className="p-6 flex items-center gap-4 bg-white">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/10">
                  <Droplet size={20} className="text-white fill-white/20" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-red-600/40 uppercase tracking-widest">{t('bloodGroup')}</p>
                  <p className="font-black text-lg text-red-700 leading-none mt-1">{myInfo?.bloodGroup}</p>
                </div>
              </div>
            </div>

            {/* Contacts Pane - Emerald Green */}
            <div className="p-6 bg-white flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center shadow-lg shadow-emerald-800/10">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-emerald-800/40 uppercase tracking-widest">{t('familyNumber')}</p>
                  <p className="font-black text-base text-emerald-950 mt-1">{myInfo?.familyNumber}</p>
                </div>
              </div>
              
              {myInfo?.secondaryNumber && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/10">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-emerald-600/40 uppercase tracking-widest">{t('secondaryNumber')}</p>
                    <p className="font-black text-base text-emerald-900 mt-1">{myInfo?.secondaryNumber}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Official Authentication Strip */}
        <div className="bg-slate-50/80 px-8 py-5 flex items-center justify-between border-t-2 border-slate-50">
          <div className="flex gap-3">
            <div className="w-10 h-1.5 bg-red-600 rounded-full" />
            <div className="w-10 h-1.5 bg-blue-900 rounded-full" />
            <div className="w-10 h-1.5 bg-emerald-800 rounded-full" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-[2px] bg-slate-200" />
            <p className="text-[9px] font-black tracking-[0.5em] uppercase text-slate-400">
              Ver. 4.0.2 / Encrypted
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface MyInfoSectionProps {
  myInfo: MyInfo | null;
  onUpdate: (info: MyInfo | null) => void;
  lang: SupportedLanguage;
}
