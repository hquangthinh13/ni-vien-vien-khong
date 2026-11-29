import { createAppTranslator } from "@/i18n/translator";
import { poemMessages } from "@/features/poem/messages";
import type { Poem } from "@/features/poem/model/poem.types";
import type { Locale } from "@/types/locale";
import { getImageUrl } from "@/shared/lib/api";
import { extractPoemPreviewContent, extractPreviewContent } from "@/shared/lib/utils";
import EditorialMediaCard from "@/shared/layout/archive/EditorialMediaCard";

interface PoemArchiveCardProps {
  poem: Poem;
  locale: Locale;
  variant?: "featured" | "standard";
}

export default function PoemArchiveCard({
  poem,
  locale,
  variant = "standard",
}: PoemArchiveCardProps) {
  const label =
    poem.author || (createAppTranslator(locale, poemMessages)("unknownAuthor"));
  return (
    <EditorialMediaCard
      locale={locale}
      variant={variant}
      item={{
        key: poem.documentId,
        href: `/poem/${poem.documentId}`,
        title: poem.title,
        imageUrl: getImageUrl(poem.coverImage, "medium"),
        imageAlt: poem.coverImage?.alternativeText || poem.title,
        excerpt: extractPoemPreviewContent(poem.content),
        category: label,
        date: poem.publishedAt,
      }}
    />
  );
}
