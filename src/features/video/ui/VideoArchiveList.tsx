import { createAppTranslator } from "@/i18n/translator";
import { videoMessages } from "@/features/video/messages";
import type { VideoPlaylist } from "../model/video.types";
import type { Locale } from "@/types/locale";
import { getImageUrl } from "@/shared/lib/api";
import ArchivePageLayout from "@/shared/layout/archive/ArchivePageLayout";
import ArchiveResultsHeader from "@/shared/layout/archive/ArchiveResultsHeader";
import EditorialMediaCard from "@/shared/layout/archive/EditorialMediaCard";
import EmptyState from "@/shared/layout/EmptyState";
import Pagination from "@/shared/layout/Pagination";

interface VideoArchiveListProps {
  videos: VideoPlaylist[];
  locale: Locale;
  currentPage: number;
  paginationMeta?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export default function VideoArchiveList({
  videos,
  locale,
  currentPage,
  paginationMeta,
}: VideoArchiveListProps) {
  const total = paginationMeta?.total ?? videos.length;

  return (
    <ArchivePageLayout>
      <ArchiveResultsHeader
        title={createAppTranslator(locale, videoMessages)("dharmaTalks")}
        total={total}
        countLabel={createAppTranslator(locale, videoMessages)("videoCount", { count: total })}
      />

      <div className="mt-6">
        {videos.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <EditorialMediaCard
                key={video.documentId}
                locale={locale}
                item={{
                  key: video.documentId,
                  href: `/video/${video.documentId}`,
                  title: video.title,
                  imageUrl: getImageUrl(video.coverImage, "medium"),
                  imageAlt: video.coverImage?.alternativeText || video.title,
                  excerpt: video.description,
                  category: createAppTranslator(locale, videoMessages)("dharmaTalk"),
                  date: video.publishedAt,
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            message={
              createAppTranslator(locale, videoMessages)("noDharmaTalksAvailableYet")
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
