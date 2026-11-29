import { createAppTranslator } from "@/i18n/translator";
import { blogMessages } from "@/features/blog/messages";
import type { Blog } from "@/features/blog/model/blog.types";
import type { Locale } from "@/types/locale";
import RelatedContentList from "@/shared/layout/RelatedContentList";

interface RelatedBlogsSectionProps {
  blogs: Blog[];
  locale: Locale;
}

export default function RelatedBlogsSection({
  blogs,
  locale,
}: RelatedBlogsSectionProps) {
  return (
    <RelatedContentList
      title={createAppTranslator(locale, blogMessages)("relatedBlogs")}
      locale={locale}
      items={blogs.map((item) => ({
        key: item.documentId,
        href: `/blog/${item.slug}-${item.documentId}`,
        title: item.title,
        date: item.publishedAt,
      }))}
    />
  );
}
