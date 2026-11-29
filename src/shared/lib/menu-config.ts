import type { sharedMessages } from "@/i18n/shared-messages";
import { createAppTranslator } from "@/i18n/translator";
import type { Locale } from "@/types/locale";

export interface MenuItem {
  title: string;
  href?: string;
  items?: MenuItem[];
}

type MenuEntry = Omit<MenuItem, "title" | "items"> & {
  label: keyof typeof sharedMessages;
  items?: MenuEntry[];
};

const navigation: MenuEntry[] = [
  {
    label: "navigationAbout",
    items: [
      {
        label: "navigationHistory",
        href: "/introduction/past-and-present"
      },
      {
        label: "navigationScenery",
        href: "/introduction/scenery-of-vien-khong"
      },
      {
        label: "navigationSchedule",
        href: "/introduction/schedule"
      },
      {
        label: "navigationMonasteries",
        href: "/introduction/other-monasteries"
      }
    ]
  },
  {
    label: "footerFeaturedNews",
    href: "/activity"
  },
  {
    label: "courses",
    href: "/course"
  },
  {
    label: "navigationLibrary",
    items: [
      {
        label: "navigationScriptures",
        items: [
          {
            label: "navigationVietnamese",
            items: [
              {
                label: "navigationSutta",
                href: "/scriptures/sutta"
              },
              {
                label: "navigationVinaya",
                href: "/scriptures/vinaya"
              },
              {
                label: "navigationAbhidhamma",
                href: "/scriptures/abhidhamma"
              }
            ]
          },
          {
            label: "navigationEnglish",
            href: "https://sutamphap.com/category/english-articles/articles/"
          }
        ]
      },
      {
        label: "navigationBooks",
        items: [
          {
            label: "booksByHoTong",
            href: "/book/first-patriarch"
          },
          {
            label: "booksByVienMinh",
            href: "/book/vien-minh"
          },
          {
            label: "paliLearningMaterials",
            href: "/book/pali-docs"
          },
          {
            label: "otherBookCategories",
            href: "/book/others"
          }
        ]
      },
      {
        label: "navigationBlog",
        href: "/blog"
      },
      {
        label: "dharmaTalks",
        href: "/video"
      },
      {
        label: "navigationRituals",
        href: "/ritual"
      },
      {
        label: "footerFeaturedCalligraphy",
        href: "/calligraphy"
      },
      {
        label: "navigationPoems",
        href: "/poem"
      },
      {
        label: "navigationQuestions",
        href: "/question"
      }
    ]
  },
  {
    label: "navigationVisit",
    items: [
      {
        label: "navigationRules",
        href: "/rule"
      },
      {
        label: "navigationDirections",
        href: "/contact"
      }
    ]
  }
];

export default function getMenuConfig(locale: Locale): MenuItem[] {
  const t = createAppTranslator(locale);
  const translate = ({ label, href, items }: MenuEntry): MenuItem => ({
    title: t(label),
    href,
    items: items?.map(translate),
  });

  return navigation.map(translate);
}
