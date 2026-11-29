import type { Locale } from "@/types/locale";

export const contactMessages = {
  openInGoogleMaps: { vi: "Mở trong Google Maps", en: "Open in Google Maps" },
  mapToTheNunnery: { vi: "Bản đồ đến Ni Viện", en: "Map to the Nunnery" },
  directionsTitle: { vi: "Đường đến Ni Viện", en: "Directions to Nunnery" },
  mapCaption: { vi: "Nhấp vào bản đồ để nhận chỉ đường", en: "Click on the map for directions" },
  mapLocation: { vi: "Vị trí trên Google Maps", en: "Google Maps location" },
} satisfies Record<string, Record<Locale, string>>;
