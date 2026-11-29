"use client";

import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
import { useState } from "react";
import type { CourseCategory } from "@/types/categories";
import type { Locale } from "@/types/locale";
import ArchiveFilterSheet from "@/shared/layout/archive/ArchiveFilterSheet";
import CourseYearRail from "./CourseYearRail";
import CourseCategoryRail, {
  getCourseCategoryLabel,
} from "./CourseCategoryRail";

interface CourseFilterSheetProps {
  activeCategory: CourseCategory;
  availableCategories: CourseCategory[];
  currentYear?: number;
  years: number[];
  locale: Locale;
  total: number;
  onCategorySelect: (category: CourseCategory) => void;
  onYearSelect: (year?: number) => void;
}

export default function CourseFilterSheet({
  activeCategory,
  availableCategories,
  currentYear,
  years,
  locale,
  total,
  onCategorySelect,
  onYearSelect,
}: CourseFilterSheetProps) {
  const [open, setOpen] = useState(false);
  const showCategories = availableCategories.length > 1;
  const showYears = years.length > 0 || Boolean(currentYear);
  if (!showCategories && !showYears) return null;

  const selectCategory = (category: CourseCategory) => {
    onCategorySelect(category);
    setOpen(false);
  };
  const selectYear = (year?: number) => {
    onYearSelect(year);
    setOpen(false);
  };

  return (
    <ArchiveFilterSheet
      open={open}
      onOpenChange={setOpen}
      side="right"
      triggerLabel={createAppTranslator(locale)("filters")}
      title={createAppTranslator(locale, activityMessages)("filterRetreats")}
      description={
        createAppTranslator(locale, activityMessages)("chooseACategoryAndYear")
      }
      summary={
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-primary">
            {getCourseCategoryLabel(activeCategory, locale)}
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {currentYear
              ? `${createAppTranslator(locale, activityMessages)("year")} ${currentYear} · `
              : ""}
            {total}{" "}
            {createAppTranslator(locale, activityMessages)("retreatCount", { count: total })}
          </p>
        </div>
      }
    >
      <div className="flex flex-col gap-8">
        {showCategories && (
          <CourseCategoryRail
            activeCategory={activeCategory}
            availableCategories={availableCategories}
            locale={locale}
            total={total}
            onSelect={selectCategory}
            compact
          />
        )}
        {showYears && (
          <CourseYearRail
            years={years}
            currentYear={currentYear}
            locale={locale}
            onSelect={selectYear}
          />
        )}
      </div>
    </ArchiveFilterSheet>
  );
}
