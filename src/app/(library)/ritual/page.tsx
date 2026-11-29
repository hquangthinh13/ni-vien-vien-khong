import { createAppTranslator } from "@/i18n/translator";
import { ritualMessages } from "@/features/ritual/messages";
﻿import { getAppLocale } from "@/shared/lib/i18n";
import RitualArchiveList from "@/features/ritual/ui/RitualArchiveList";
import { fetchRituals } from "@/features/ritual/api/ritual.api";
import { Metadata } from "next";
import PageShell from "@/shared/layout/PageShell";
import PageHeader from "@/shared/layout/PageHeader";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, ritualMessages)("ritualsAndCeremonies") };
}

export default async function RitualListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const locale = await getAppLocale();
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 12;

  const response = await fetchRituals({
    locale,
    pagination: {
      page: currentPage,
      pageSize,
    },
    sort: "createdAt:desc",
    populate: "*",
  });

  const docs = Array.isArray(response.data) ? response.data : [];
  const meta = response.meta?.pagination;

  return (
    <PageShell>
      <AppBreadcrumb locale={locale} items={[{ label: createAppTranslator(locale, ritualMessages)("ritualsAndCeremonies") }]} />
      <PageHeader title={createAppTranslator(locale, ritualMessages)("ritualsAndCeremonies")} />

      <RitualArchiveList
        rituals={docs}
        locale={locale}
        currentPage={currentPage}
        paginationMeta={meta}
      />
    </PageShell>
  );
}
