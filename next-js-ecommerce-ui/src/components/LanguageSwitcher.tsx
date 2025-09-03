'use client';

import { useEffect, useState } from 'react';
import { parseCookies, setCookie } from 'nookies';
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const LanguageSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>();
  const [languageConfig, setLanguageConfig] = useState<{languages: any[], defaultLanguage: string}>();
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const cookies = parseCookies();
    const existingLang = cookies['googtrans'];
    let langValue;

    if (existingLang) {
      const sp = existingLang.split('/');
      if (sp.length > 2) langValue = sp[2];
    }

    if (global.__GOOGLE_TRANSLATION_CONFIG__ && !langValue) {
      langValue = global.__GOOGLE_TRANSLATION_CONFIG__.defaultLanguage;
    }

    if (langValue) setCurrentLanguage(langValue);
    if (global.__GOOGLE_TRANSLATION_CONFIG__)
      setLanguageConfig(global.__GOOGLE_TRANSLATION_CONFIG__);
  }, [mounted]);

  if (!mounted) return null;

  if (!currentLanguage || !languageConfig) return null;

  const confirmLanguageChange = () => {
    if (selectedLang) {
      setCookie(null, 'googtrans', `/auto/${selectedLang}`);
      window.location.reload();
    }
  };

  return (
    <>
      <select
        onChange={(e) => {
          const lang = e.target.value;
          if (lang !== currentLanguage) {
            setSelectedLang(lang);
            setShowConfirm(true);
          }
        }}
        className=" px-2 py-1 rounded cursor-pointer"
        value={currentLanguage}
      >
        {languageConfig.languages.map((ld) => (
          <option key={`lang_${ld.name}`} value={ld.name}>
            {ld.flag} {ld.title}
          </option>
        ))}
      </select>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="text-center max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Are you sure to change the language?
            </DialogTitle>
            <p className="text-xs text-muted-foreground mt-1">
              The browser will refresh to get translated content.
            </p>
          </DialogHeader>
          <DialogFooter className="flex flex-col-reverse sm:flex-row justify-center gap-3 sm:gap-4 mt-6 w-full">
            <Button
              variant="outline"
              className="w-full sm:w-28"
              onClick={() => {
                setShowConfirm(false);
                setSelectedLang(null);
              }}
            >
              No
            </Button>
            <Button
              className="w-full sm:w-28 bg-green-600 hover:bg-green-700 text-white"
              onClick={confirmLanguageChange}
            >
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
