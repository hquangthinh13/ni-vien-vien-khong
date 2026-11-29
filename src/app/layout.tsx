import { createAppTranslator } from "@/i18n/translator";
﻿import type { Metadata, Viewport } from "next";
import {
  EB_Garamond,
  Oswald,
  Lora,
  Montserrat,
  Merriweather,
  Merriweather_Sans,
  Style_Script,
  IBM_Plex_Sans,
} from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import Footer from "@/shared/layout/Footer";
import { ScrollProgress } from "@/shared/ui/scroll-progress";

import ScrollToTopButton from "@/shared/layout/ScrollToTopButton";
import { Toaster } from "sonner";
import MotionWrapper from "@/shared/motion/MotionWrapper";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { getAppLocale } from "@/shared/lib/i18n";
import SmoothScrollProvider from "@/shared/motion/SmoothScrollProvider";
import Navbar from "@/shared/layout/Navbar";

const fontMono = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-mono",
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: "--font-montserrat",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin", "vietnamese"],
  variable: "--font-merriweather",
  display: "swap",
});

const merriweatherSans = Merriweather_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-merriweather-sans",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "vietnamese"],
  variable: "--font-oswald",
  display: "swap",
});

const styleScript = Style_Script({
  subsets: ["latin"],
  variable: "--font-script",
  weight: "400",
  display: "swap",
});

const baseUrl = "https://vienkhongni.com";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  const t = createAppTranslator(locale);
  return {
    title: {
      default: t("siteName"),
      template: `%s | ${t("siteName")}`,
    },
    description:
      t("siteDescription"),
    keywords: [
      t("siteName"),
      t("venerableLieuPhap"),
      t("nunnery"),
      t("vienKhong"),
      t("retreats"),
      t("summerRetreats"),
      t("retreatRegistration"),
      t("buddhistQA"),
      t("meditationRetreats"),
      t("temporaryOrdinationRetreats"),
    ],
    openGraph: {
      title: t("siteName"),
      description:
        t("siteDescription"),
      url: baseUrl,
      siteName: t("siteName"),
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: t("siteName"),
        },
      ],
      locale: { vi: "vi_VN", en: "en_US" }[locale],
      phoneNumbers: ["+84 974 469 963"],
      emails: ["lieuphap@gmail.com", "nivienvienkhong2019@gmail.com"],
      type: "website",
      countryName: "Vietnam",
    },
    alternates: {
      canonical: baseUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    metadataBase: new URL(baseUrl),
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getAppLocale();

  return (
    <html
      lang={locale}
      className={`${fontMono.variable} ${oswald.variable} ${montserrat.variable} ${merriweather.variable} ${merriweatherSans.variable} ${styleScript.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background [--desktop-navbar-height:calc(3.5rem_+_1px)]">
        <NextIntlClientProvider locale={locale} messages={null}>
          <Navbar /> <ScrollToTopButton />
          <ScrollProgress className="h-1" />
          <main className="flex-1">{children}</main>{" "}
          <Toaster position="top-right" richColors /> <SpeedInsights />{" "}
          <Analytics />
          <MotionWrapper>
            <Footer />
          </MotionWrapper>
          <SmoothScrollProvider />{" "}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
