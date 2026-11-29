import type { Locale } from "@/types/locale";

export const videoMessages = {
  relatedDharmaTalks: { vi: "Pháp thoại liên quan", en: "Related Dharma Talks" },
  dharmaTalks: { vi: "Các bài pháp thoại", en: "Dharma talks" },
  videoCount: { vi: "video", en: "{count, plural, one {video} other {videos}}" },
  dharmaTalk: { vi: "Pháp thoại", en: "Dharma talk" },
  noDharmaTalksAvailableYet: { vi: "Hiện chưa có pháp thoại nào.", en: "No dharma talks available yet." },
  video: { vi: "Pháp thoại", en: "Video" },
  dharmaTalkPhapThoai: { vi: "Pháp thoại", en: "Dharma Talk" },
  pageTitle: { vi: "Pháp thoại", en: "Dharma Talks" },
  dharmaTalkNotFound: { vi: "Không tìm thấy pháp thoại", en: "Dharma talk not found" },
  siteDharmaTalks: { vi: "Danh sách pháp thoại tại Ni Viện Viên Không", en: "Dharma talks from Vien Khong Nunnery" },
} satisfies Record<string, Record<Locale, string>>;
