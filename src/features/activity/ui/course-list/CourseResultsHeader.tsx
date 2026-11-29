import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
import type { CourseCategory } from "@/types/categories";
import type { Locale } from "@/types/locale";
import ArchiveResultsHeader from "@/shared/layout/archive/ArchiveResultsHeader";
import { getCourseCategoryLabel } from "./CourseCategoryRail";

interface CourseResultsHeaderProps {
  activeCategory: CourseCategory;
  currentYear?: number;
  locale: Locale;
  total: number;
  onClear: () => void;
}

export default function CourseResultsHeader({
  activeCategory,
  currentYear,
  locale,
  total,
  onClear,
}: CourseResultsHeaderProps) {
  const hasFilters = activeCategory !== "Tất cả" || Boolean(currentYear);

  return (
    <ArchiveResultsHeader
      title={getCourseCategoryLabel(activeCategory, locale)}
      total={total}
      countLabel={
        createAppTranslator(locale, activityMessages)("retreatCount", { count: total })
      }
      meta={
        currentYear ? (
          <p className="font-mono text-xs text-muted-foreground">
            {createAppTranslator(locale, activityMessages)("year")} {currentYear}
          </p>
        ) : undefined
      }
      clearLabel={
        hasFilters
          ? createAppTranslator(locale, activityMessages)("clearFilters")
          : undefined
      }
      onClear={hasFilters ? onClear : undefined}
    />
  );
}
