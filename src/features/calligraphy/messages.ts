import type { Locale } from "@/types/locale";

export const calligraphyMessages = {
  calligraphy: { vi: "Thư pháp thư họa", en: "Calligraphy" },
  filterWorks: { vi: "Lọc tác phẩm", en: "Filter works" },
  chooseACalligraphyTheme: { vi: "Chọn chủ đề thư pháp muốn xem.", en: "Choose a calligraphy theme." },
  themes: { vi: "Chủ đề", en: "Themes" },
  workCount: { vi: "tác phẩm", en: "{count, plural, one {work} other {works}}" },
  noCalligraphyFound: { vi: "Không tìm thấy tác phẩm nào.", en: "No calligraphy found." },
  allWorks: { vi: "Tất cả", en: "All works" },
  dhammapada: { vi: "Kinh Pháp Cú", en: "Dhammapada" },
  chanting: { vi: "Kinh Tụng", en: "Chanting" },
  otherThemes: { vi: "Chủ Đề Khác", en: "Other themes" },
  loading: { vi: "Đang tải dữ liệu...", en: "Loading…" },
  relatedWorks: { vi: "Tác phẩm liên quan", en: "Related works" },
  noRelatedWorks: { vi: "Không có bài liên quan.", en: "No related works." },
  noDataAvailable: { vi: "Không có dữ liệu.", en: "No data available." },
  untitled: { vi: "Chưa có tiêu đề", en: "Untitled" },
} satisfies Record<string, Record<Locale, string>>;
