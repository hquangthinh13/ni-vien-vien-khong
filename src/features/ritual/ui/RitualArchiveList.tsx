import { createAppTranslator } from "@/i18n/translator";
import { ritualMessages } from "@/features/ritual/messages";
import type { Ritual } from "../model/ritual.types";
import type { Locale } from "@/types/locale";
import ArchivePageLayout from "@/shared/layout/archive/ArchivePageLayout";
import ArchiveResultsHeader from "@/shared/layout/archive/ArchiveResultsHeader";
import DocumentArchiveList from "@/shared/layout/archive/DocumentArchiveList";
import EmptyState from "@/shared/layout/EmptyState";
import Pagination from "@/shared/layout/Pagination";

interface RitualArchiveListProps {
  rituals: Ritual[];
  locale: Locale;
  currentPage: number;
  paginationMeta?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export default function RitualArchiveList({
  rituals,
  locale,
  currentPage,
  paginationMeta,
}: RitualArchiveListProps) {
  const total = paginationMeta?.total ?? rituals.length;

  return (
    <ArchivePageLayout>
      <ArchiveResultsHeader
        title={createAppTranslator(locale, ritualMessages)("ritualCollection")}
        total={total}
        countLabel={
          createAppTranslator(locale, ritualMessages)("ritualCount", { count: total })
        }
      />

      <div className="mt-4">
        {rituals.length > 0 ? (
          <DocumentArchiveList
            locale={locale}
            items={rituals.map((ritual) => ({
              key: ritual.documentId,
              href: `/ritual/${ritual.documentId}`,
              title: ritual.title,
              date: ritual.publishedAt || ritual.createdAt,
              meta: createAppTranslator(locale, ritualMessages)("ritual"),
            }))}
          />
        ) : (
          <EmptyState
            message={
              createAppTranslator(locale, ritualMessages)("noRitualDocumentsAvailableYet")
            }
          />
        )}
      </div>

      {paginationMeta ? (
        <Pagination
          currentPage={currentPage}
          pageCount={paginationMeta.pageCount}
          locale={locale}
          className="mt-10 border-t border-border/80 pt-6"
        />
      ) : null}
    </ArchivePageLayout>
  );
}
