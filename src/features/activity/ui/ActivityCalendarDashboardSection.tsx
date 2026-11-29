import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
﻿import type { Locale } from "@/types/locale";
import ActivityCalendarDashboard from "./ActivityCalendarDashboard";

interface ActivityCalendarDashboardSectionProps {
  locale: Locale;
}

export default function ActivityCalendarDashboardSection({
  locale,
}: ActivityCalendarDashboardSectionProps) {
  return (
    <section className="w-full">
      <div className="flex w-full flex-col items-start">
        <h2 className="home-page-section-title mb-4">
          {createAppTranslator(locale, activityMessages)("monthlyActivityCalendar")}
        </h2>
      </div>

      <ActivityCalendarDashboard locale={locale} />
    </section>
  );
}
