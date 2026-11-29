import type { Locale } from "@/types/locale";

export const poemMessages = {
  poems: { vi: "Thơ thiền", en: "Poems" },
  poemCollection: { vi: "Các bài thơ", en: "Poem collection" },
  poemCount: { vi: "bài thơ", en: "{count, plural, one {poem} other {poems}}" },
  noPoemsAvailableYet: { vi: "Hiện chưa có bài thơ nào.", en: "No poems available yet." },
  poem: { vi: "Thơ thiền", en: "Poem" },
  unknownAuthor: { vi: "Chưa có tác giả", en: "Unknown author" },
  poemNotFound: { vi: "Không tìm thấy bài thơ", en: "Poem not found" },
  poemInformationFromVienKhongNunnery: { vi: "Thông tin bài thơ tại Ni Viện Viên Không", en: "Poem information from Vien Khong Nunnery" },
  morePoems: { vi: "Đọc thêm", en: "More poems" },
} satisfies Record<string, Record<Locale, string>>;
