import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
import type { Activity } from "../model/activity.types";
import type { Locale } from "@/types/locale";
import RelatedContentList from "@/shared/layout/RelatedContentList";

interface RelatedActivitiesProps {
  activities: Activity[];
  locale: Locale;
}

export default function RelatedActivitiesSection({
  activities,
  locale,
}: RelatedActivitiesProps) {
  return (
    <RelatedContentList
      title={createAppTranslator(locale, activityMessages)("relatedActivities")}
      locale={locale}
      items={activities.map((item) => ({
        key: item.documentId,
        href: `/activity/${item.slug}-${item.documentId}`,
        title: item.activityName || createAppTranslator(locale, activityMessages)("relatedUntitledActivity"),
        date: item.publishedAt || item.createdAt,
      }))}
    />
  );
}
