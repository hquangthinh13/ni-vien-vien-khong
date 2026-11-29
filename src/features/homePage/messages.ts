import type { Locale } from "@/types/locale";

export const homePageMessages = {
  foreword: { vi: "Lời ngỏ", en: "Foreword" },
  loadingActivityCalendar: { vi: "Đang tải lịch hoạt động...", en: "Loading activity calendar..." },
  latestActivities: { vi: "Tin tức mới nhất", en: "Latest Activities" },
  listenToTeachings: { vi: "Nghe bài giảng Phật pháp", en: "Listen to teachings" },
  scheduleRegistration: { vi: "Lịch tu và đăng ký", en: "Schedule & registration" },
  askReadAnswers: { vi: "Gửi câu hỏi, đọc giải đáp", en: "Ask & read answers" },
  coverImage: { vi: "Ảnh bìa", en: "Cover image" },
  ornament: { vi: "Họa tiết trang trí", en: "Ornament" },
} satisfies Record<string, Record<Locale, string>>;
