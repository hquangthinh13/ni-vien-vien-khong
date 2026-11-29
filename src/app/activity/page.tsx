import { createAppTranslator } from "@/i18n/translator";
import { activityMessages } from "@/features/activity/messages";
import { getAvailableArchiveCategories } from "@/shared/lib/archive-categories";
import { fetchActivitiesByCategory } from "@/features/activity/api/activity.api";
import { getAppLocale } from "@/shared/lib/i18n";
import type { ActivityCategory as ActivityCategoryType } from "@/types/categories";
import ActivityList from "@/features/activity/ui/ActivityList";
import { Metadata } from "next";
import PageShell from "@/shared/layout/PageShell";
import PageHeader from "@/shared/layout/PageHeader";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, activityMessages)("activities") };
}

export default async function ActivityPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const locale = await getAppLocale();
  const { category: categorySlug, page: pageSlug } = await searchParams;

  const currentPage = Number(pageSlug) || 1;
  const categoryMapping: Record<string, ActivityCategoryType> = {
    domestic: "Phật Sự Trong Nước",
    international: "Phật Sự Nước Ngoài",
    "dharma-class": "Lớp Học Phật Pháp",
    others: "Tin Tức Khác",
    all: "Tất cả",
  };
  const initialCategory = categoryMapping[categorySlug || ""] || "Tất cả";

  const fetchPage = (category: ActivityCategoryType, page: number) =>
    fetchActivitiesByCategory({
      locale,
      pagination: { page, pageSize: 9 },
      sort: ["publishedAt:desc"],
      populate: ["coverImage", "courseContent"],
      category,
    });
  const categoryPromise = getAvailableArchiveCategories(
    Object.values(categoryMapping).filter((category) => category !== "Tất cả"),
    (category) =>
      fetchActivitiesByCategory({ locale, category, pagination: { page: 1, pageSize: 1 } }),
  );
  const [availableCategories, response] = await Promise.all([
    categoryPromise,
    fetchPage(initialCategory, currentPage),
  ]);

  const initialActivities = Array.isArray(response.data) ? response.data : [];
  const paginationMeta = response.meta?.pagination;

  return (
    <PageShell>
      <AppBreadcrumb locale={locale} items={[{ label: createAppTranslator(locale, activityMessages)("activities") }]} />
      <PageHeader title={createAppTranslator(locale, activityMessages)("activities")} />
      <ActivityList
        key={`${initialCategory}-${currentPage}`}
        initialActivities={initialActivities}
        initialCategory={initialCategory}
        availableCategories={availableCategories}
        paginationMeta={paginationMeta}
        locale={locale}
        currentPage={currentPage}
      />
    </PageShell>
  );
}
