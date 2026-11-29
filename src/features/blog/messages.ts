import type { Locale } from "@/types/locale";

export const blogMessages = {
  blog: { vi: "Chia sẻ", en: "Blog" },
  latestReflections: { vi: "Các bài chia sẻ", en: "Latest reflections" },
  postCount: { vi: "bài viết", en: "{count, plural, one {post} other {posts}}" },
  noReflectionsAvailableYet: { vi: "Hiện chưa có bài chia sẻ nào.", en: "No reflections available yet." },
  relatedBlogs: { vi: "Bài viết liên quan", en: "Related blogs" },
  articleNotFound: { vi: "Không tìm thấy bài viết", en: "Article not found" },
  reflectionsFromVienKhongNunnery: { vi: "Chia sẻ từ Ni Viện Viên Không", en: "Reflections from Vien Khong Nunnery" },
} satisfies Record<string, Record<Locale, string>>;
