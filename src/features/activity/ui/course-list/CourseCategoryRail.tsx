import { activityMessages } from "@/features/activity/messages";
import { createAppTranslator } from "@/i18n/translator";
import type { CourseCategory } from "@/types/categories";
import type { Locale } from "@/types/locale";
import ArchiveCategoryRail from "@/shared/layout/archive/ArchiveCategoryRail";

const COURSE_CATEGORIES: CourseCategory[] = [
  "Tất cả",
  "Khóa Tu Mùa Hè",
  "Khóa Tu Xuất Gia Gieo Duyên",
  "Khóa Thiền",
  "Khác",
];

const categoryMessageKeys: Record<CourseCategory, keyof typeof activityMessages> = {
  "Tất cả": "allRetreats",
  "Khóa Tu Mùa Hè": "summerRetreats",
  "Khóa Tu Xuất Gia Gieo Duyên": "monasticRetreats",
  "Khóa Thiền": "meditationRetreats",
  "Khác": "others",
};

export function getCourseCategoryLabel(
  category: CourseCategory,
  locale: Locale,
) {
  return createAppTranslator(locale, activityMessages)(categoryMessageKeys[category]);
}

interface CourseCategoryRailProps {
  activeCategory: CourseCategory;
  availableCategories: CourseCategory[];
  locale: Locale;
  total: number;
  onSelect: (category: CourseCategory) => void;
  compact?: boolean;
}

export default function CourseCategoryRail({
  activeCategory,
  availableCategories,
  locale,
  total,
  onSelect,
  compact = false,
}: CourseCategoryRailProps) {
  return (
    <ArchiveCategoryRail
      label={createAppTranslator(locale)("categories")}
      items={COURSE_CATEGORIES
        .filter(
          (category) =>
            category === "Tất cả" ||
            category === activeCategory ||
            availableCategories.includes(category),
        )
        .map((category) => ({
          value: category,
          label: getCourseCategoryLabel(category, locale),
        }))}
      activeValue={activeCategory}
      activeTotal={total}
      onSelect={onSelect}
      compact={compact}
      sticky={false}
    />
  );
}
