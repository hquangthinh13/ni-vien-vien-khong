import { createAppTranslator } from "@/i18n/translator";
import { useLocale } from "next-intl";
import { normalizeLocale } from "@/types/locale";
import Image from "next/image";
import ornament from "@/public/ornament-01.svg";

export default function DetailDivider() {
  const t = createAppTranslator(normalizeLocale(useLocale()));
  return (
    <div className="my-12 flex w-full justify-center opacity-80">
      <Image src={ornament} alt={t("ornament")} className="h-6 w-auto" />
    </div>
  );
}
