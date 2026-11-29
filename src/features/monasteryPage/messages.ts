import type { Locale } from "@/types/locale";

export const monasteryPageMessages = {
  otherMonasteries: { vi: "Các tu viện khác", en: "Other Monasteries" },
  address: { vi: "Địa chỉ", en: "Address" },
  openingHours: { vi: "Giờ mở cửa", en: "Opening Hours" },
  closed: { vi: "Đóng cửa", en: "Closed" },
} satisfies Record<string, Record<Locale, string>>;
