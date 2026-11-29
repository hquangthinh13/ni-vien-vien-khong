import { getAvailableArchiveCategories } from "@/shared/lib/archive-categories";
import React from "react";
import { getAppLocale } from "@/shared/lib/i18n";
import CalligraphyList from "@/features/calligraphy/ui/CalligraphyList";
import { fetchCalligraphiesByCategory } from "@/features/calligraphy/api/calligraphy.api";
import type { CalligraphyCategory } from "@/types/categories";
import { Metadata } from "next";
import PageShell from "@/shared/layout/PageShell";
import PageHeader from "@/shared/layout/PageHeader";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";

export const metadata: Metadata = {
  title: "Thư pháp thư họa",
};

export default async function CaligraphyPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const locale = await getAppLocale();
  const { category: categorySlug, page: pageSlug } = await searchParams;
  const currentPage = Number(pageSlug) || 1;

  const categoryMapping: Record<string, CalligraphyCategory> = {
    "kinh-phap-cu": "Kinh Pháp Cú",
    "kinh-tung": "Kinh Tụng",
    "chu-de-khac": "Chủ Đề Khác",
    all: "Tất cả",
  };
  const initialCategory = categoryMapping[categorySlug || ""] || "Tất cả";

  const fetchPage = (category: CalligraphyCategory, page: number) =>
    fetchCalligraphiesByCategory({
      locale,
      category,
      pagination: { page, pageSize: 12 },
      populate: ["coverImage", "relatedCalligraphies"],
    });
  const categoryPromise = getAvailableArchiveCategories(
    Object.values(categoryMapping).filter((category) => category !== "Tất cả"),
    (category) =>
      fetchCalligraphiesByCategory({ locale, category, pagination: { page: 1, pageSize: 1 } }),
  );
  const [availableCategories, res] = await Promise.all([
    categoryPromise,
    fetchPage(initialCategory, currentPage),
  ]);

  const initialData = Array.isArray(res.data) ? res.data : [];
  const paginationMeta = res.meta?.pagination;

  return (
    <PageShell>
      <AppBreadcrumb locale={locale} items={[{ label: locale === "vi" ? "Thư pháp thư họa" : "Calligraphy" }]} />
      <PageHeader title={locale === "vi" ? "Thư pháp thư họa" : "Calligraphy"} />
      <CalligraphyList
        key={`${initialCategory}-${currentPage}`}
        initialCategory={initialCategory}
        availableCategories={availableCategories}
        locale={locale}
        paginationMeta={paginationMeta}
        currentPage={currentPage}
        initialCalligraphies={initialData}
      />
    </PageShell>
  );
}
