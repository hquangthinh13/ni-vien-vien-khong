import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
import ArchiveCategoryRail from "@/shared/layout/archive/ArchiveCategoryRail";
import type { Locale } from "@/types/locale";

interface CourseYearRailProps {
  years: number[];
  currentYear?: number;
  locale: Locale;
  onSelect: (year?: number) => void;
}

export default function CourseYearRail({
  years,
  currentYear,
  locale,
  onSelect,
}: CourseYearRailProps) {
  const sortedYears = [...new Set(years)].sort((a, b) => b - a);

  return (
    <ArchiveCategoryRail
      label={createAppTranslator(locale, activityMessages)("yearNamToChuc")}
      sticky={false}
      items={[
        { value: "all", label: createAppTranslator(locale, activityMessages)("allYears") },
        ...sortedYears.map((year) => ({ value: String(year), label: String(year) })),
      ]}
      activeValue={currentYear ? String(currentYear) : "all"}
      onSelect={(value) => onSelect(value === "all" ? undefined : Number(value))}
    />
  );
}
