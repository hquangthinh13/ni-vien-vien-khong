import { createAppTranslator } from "@/i18n/translator";
import { ritualMessages } from "@/features/ritual/messages";
import type { Ritual } from "../model/ritual.types";
import { DEFAULT_LOCALE, type Locale } from "@/types/locale";
import RelatedContentList from "@/shared/layout/RelatedContentList";

interface RelatedRitualsProps {
  rituals: Ritual[];
  locale?: Locale;
}

export default function RelatedRitualsSection({
  rituals,
  locale,
}: RelatedRitualsProps) {
  const localeToUse = locale ?? DEFAULT_LOCALE;

  return (
    <RelatedContentList
      title={
        createAppTranslator(localeToUse, ritualMessages)("relatedRituals")
      }
      locale={localeToUse}
      items={rituals.map((item) => ({
        key: item.documentId,
        href: `/ritual/${item.documentId}`,
        title: item.title,
        date: item.publishedAt,
      }))}
    />
  );
}
