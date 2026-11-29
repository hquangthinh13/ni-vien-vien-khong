import type { Locale } from "@/types/locale";

export const ritualMessages = {
  ritualsAndCeremonies: { vi: "Nghi thức nghi lễ", en: "Rituals and Ceremonies" },
  ritualCollection: { vi: "Danh mục nghi thức", en: "Ritual collection" },
  ritualCount: { vi: "nghi thức", en: "{count, plural, one {ritual} other {rituals}}" },
  ritual: { vi: "Nghi thức", en: "Ritual" },
  noRitualDocumentsAvailableYet: { vi: "Hiện chưa có nghi thức nào.", en: "No ritual documents available yet." },
  rituals: { vi: "Nghi thức nghi lễ", en: "Rituals" },
  ritualNghiThucNghiLe: { vi: "Nghi thức nghi lễ", en: "Ritual" },
  ritualNotFound: { vi: "Không tìm thấy nghi thức", en: "Ritual not found" },
  ritualInformationFromVienKhongNunnery: { vi: "Thông tin nghi thức tại Ni Viện Viên Không", en: "Ritual information from Vien Khong Nunnery" },
  relatedRituals: { vi: "Nghi thức liên quan", en: "Related rituals" },
} satisfies Record<string, Record<Locale, string>>;
