"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Droplet, Calendar, Plus, Edit2, Trash2, X } from "lucide-react";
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
        className="w-full h-24 border-dashed border-2 flex flex-col gap-2 text-muted-foreground hover:text-primary hover:border-primary transition-all rounded-xl"
        onClick={() => setIsEditing(true)}
      >
        <Plus className="h-6 w-6" />
        <span>{t('createMyInfo')}</span>
      </Button>
    );
  }

  if (isEditing) {
    return (
      <Card className="shadow-md border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-bold text-primary">{t('emergencyDetails')}</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>{t('name')}</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
              />
            </div>
            <div className="space-y-1">
              <Label>{t('age')}</Label>
              <Input 
                value={formData.age} 
                onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                type="number"
              />
            </div>
            <div className="space-y-1">
              <Label>{t('bloodGroup')}</Label>
              <Input 
                value={formData.bloodGroup} 
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })} 
              />
            </div>
            <div className="space-y-1">
              <Label>{t('familyNumber')}</Label>
              <Input 
                value={formData.familyNumber} 
                onChange={(e) => setFormData({ ...formData, familyNumber: e.target.value })} 
                type="tel"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button className="flex-1" onClick={handleSave}>{t('save')}</Button>
            {myInfo && (
              <Button variant="destructive" onClick={() => { onUpdate(null); setIsEditing(false); }}>
                <Trash2 className="h-4 w-4 mr-2" /> {t('remove')}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-primary/5 border-primary/20 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
        <CardTitle className="text-lg font-bold text-primary flex items-center gap-2">
          <User className="h-5 w-5" /> {t('myInfoCard')}
        </CardTitle>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={() => setIsEditing(true)}>
            <Edit2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-y-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{t('name')}</p>
            <p className="font-semibold text-sm">{myInfo?.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Calendar className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{t('age')}</p>
            <p className="font-semibold text-sm">{myInfo?.age}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Droplet className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{t('bloodGroup')}</p>
            <p className="font-semibold text-sm">{myInfo?.bloodGroup}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Phone className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{t('familyNumber')}</p>
            <p className="font-semibold text-sm">{myInfo?.familyNumber}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}