"use client";

import { createAppTranslator } from "@/i18n/translator";
import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Icon } from "@iconify/react";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { normalizeLocale, SUPPORTED_LOCALES } from "@/types/locale";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const router = useRouter();
  const locale = normalizeLocale(useLocale());
  const [currentLocale, setOptimisticLocale] = useOptimistic(locale);
  const [isPending, startTransition] = useTransition();

  const toggleLanguage = () => {
    const currentIndex = SUPPORTED_LOCALES.indexOf(currentLocale);
    const newLocale =
      SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length];
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000; samesite=lax`;

    startTransition(() => {
      setOptimisticLocale(newLocale);
      router.refresh();
    });
  };

  const t = createAppTranslator(currentLocale);
  const languageLabel = t("languageName");

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      disabled={isPending}
      aria-busy={isPending}
      aria-label={`${t("language")}: ${languageLabel}`}
      className={cn(
        "hover:bg-accent/0 px-0 text-xs",
        className,
      )}
    >
      <Icon
        icon={currentLocale === "vi" ? "circle-flags:vn" : "circle-flags:us"}
      />
      <span>{languageLabel}</span>
    </Button>
  );
}

export default LanguageSwitcher;
