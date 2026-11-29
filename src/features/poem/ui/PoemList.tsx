import { createAppTranslator } from "@/i18n/translator";
import { poemMessages } from "@/features/poem/messages";
import type { Poem } from "@/features/poem/model/poem.types";
import type { Locale } from "@/types/locale";
import EmptyState from "@/shared/layout/EmptyState";
import Pagination from "@/shared/layout/Pagination";
import ArchivePageLayout from "@/shared/layout/archive/ArchivePageLayout";
import ArchiveResultsHeader from "@/shared/layout/archive/ArchiveResultsHeader";
import PoemEditorialGrid from "./poem-list/PoemEditorialGrid";

interface PoemListProps {
  poems: Poem[];
  locale: Locale;
  currentPage: number;
  paginationMeta?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export default function PoemList({
  poems,
  locale,
  currentPage,
  paginationMeta,
}: PoemListProps) {
  const total = paginationMeta?.total ?? poems.length;

  return (
    <ArchivePageLayout>
      <ArchiveResultsHeader
        title={createAppTranslator(locale, poemMessages)("poemCollection")}
        total={total}
        countLabel={
          createAppTranslator(locale, poemMessages)("poemCount", { count: total })
        }
      />

        <div className="mt-6">
          {poems.length > 0 ? (
            <PoemEditorialGrid poems={poems} locale={locale} />
          ) : (
            <EmptyState
              message={
                createAppTranslator(locale, poemMessages)("noPoemsAvailableYet")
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
