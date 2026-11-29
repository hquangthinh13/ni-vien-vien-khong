import { activityMessages } from "@/features/activity/messages";
import { createAppTranslator } from "@/i18n/translator";
import { getAvailableArchiveCategories } from "@/shared/lib/archive-categories";
import React from "react";
import {
  fetchCoursesByCategory,
  fetchAllCourseYears,
} from "@/features/activity/api/activity.api";
import { getAppLocale } from "@/shared/lib/i18n";
import type { CourseCategory } from "@/types/categories";
import CourseList from "@/features/activity/ui/CourseList";
import { Metadata } from "next";
import PageShell from "@/shared/layout/PageShell";
import PageHeader from "@/shared/layout/PageHeader";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, activityMessages)("pageTitle") };
}

export default async function CoursePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string; year?: string }>;
}) {
  const locale = await getAppLocale();
  const {
    category: categorySlug,
    page: pageSlug,
    year: yearSlug,
  } = await searchParams;

  const currentYear = yearSlug ? Number(yearSlug) : undefined;
  const currentPage = Number(pageSlug) || 1;

  const categoryMapping: Record<string, CourseCategory> = {
    "mua-he": "Khóa Tu Mùa Hè",
    "xuat-gia-gieo-duyen": "Khóa Tu Xuất Gia Gieo Duyên",
    thien: "Khóa Thiền",
    all: "Tất cả",
    khac: "Khác",
  };
  const initialCategory = categoryMapping[categorySlug || ""] || "Tất cả";

  const fetchPage = (category: CourseCategory, page: number) =>
    fetchCoursesByCategory({
      locale,
      pagination: { page, pageSize: 9 },
      sort: ["activityStartDate:desc"],
      populate: ["coverImage", "courseContent"],
      category,
      year: currentYear,
    });
  const categoryPromise = getAvailableArchiveCategories(
    Object.values(categoryMapping).filter((category) => category !== "Tất cả"),
    (category) =>
      fetchCoursesByCategory({ locale, category, pagination: { page: 1, pageSize: 1 } }),
  );
  const [availableCategories, response, availableYears] = await Promise.all([
    categoryPromise,
    fetchPage(initialCategory, currentPage),
    fetchAllCourseYears(),
  ]);

  const initialActivities = Array.isArray(response.data) ? response.data : [];
  const paginationMeta = response.meta?.pagination;

  return (
    <PageShell>
      <AppBreadcrumb locale={locale} items={[{ label: createAppTranslator(locale)("courses") }]} />
      <PageHeader title={createAppTranslator(locale)("courses")} />
      <div className="flex w-full flex-1 flex-col items-stretch">
        <CourseList
          key={`${initialCategory}-${currentPage}`}
          initialCourses={initialActivities}
          initialCategory={initialCategory}
          availableCategories={availableCategories}
          locale={locale}
          paginationMeta={paginationMeta}
          currentPage={currentPage}
          availableYears={availableYears}
          currentYear={currentYear}
        />
      </div>
    </PageShell>
  );
}
