"use client";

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
      triggerLabel={locale === "vi" ? "Bộ lọc" : "Filters"}
      title={locale === "vi" ? "Lọc khóa tu" : "Filter retreats"}
      description={
        locale === "vi"
          ? "Chọn danh mục và năm tổ chức."
          : "Choose a category and year."
      }
      summary={
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-primary">
            {getCourseCategoryLabel(activeCategory, locale)}
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {currentYear
              ? `${locale === "vi" ? "Năm" : "Year"} ${currentYear} · `
              : ""}
            {total}{" "}
            {locale === "vi"
              ? "khóa tu"
              : total === 1
                ? "retreat"
                : "retreats"}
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
