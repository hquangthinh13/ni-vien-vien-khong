import { createAppTranslator } from "@/i18n/translator";
import { poemMessages } from "@/features/poem/messages";
import type { Metadata } from "next";
import { fetchPoems } from "@/features/poem/api/poem.api";
import PoemList from "@/features/poem/ui/PoemList";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";
import PageHeader from "@/shared/layout/PageHeader";
import PageShell from "@/shared/layout/PageShell";
import { getAppLocale } from "@/shared/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, poemMessages)("poems") };
}

export default async function PoemListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const locale = await getAppLocale();
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 9;

  const response = await fetchPoems({
    locale,
    pagination: {
      page: currentPage,
      pageSize,
    },
    sort: ["title:asc"],
    populate: "*",
  });

  const poems = Array.isArray(response.data) ? response.data : [];
  const meta = response.meta?.pagination;

  return (
    <PageShell>
      <AppBreadcrumb
        locale={locale}
        items={[
          { label: createAppTranslator(locale, poemMessages)("poems") },
        ]}
      />
      <PageHeader title={createAppTranslator(locale, poemMessages)("poems")} />

      <PoemList
        poems={poems}
        locale={locale}
        currentPage={currentPage}
        paginationMeta={meta}
      />
    </PageShell>
  );
}
