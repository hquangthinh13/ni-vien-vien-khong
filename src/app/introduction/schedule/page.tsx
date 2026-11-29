import { createAppTranslator } from "@/i18n/translator";
import { introductionPageMessages } from "@/features/introductionPage/messages";
import { getAppLocale } from "@/shared/lib/i18n";
import { fetchIntroductionPage } from "@/features/introductionPage/api/introductionPage.api";
import IntroTimelineView from "@/features/introductionPage/ui/IntroTimelineView";
import PageHeader from "@/shared/layout/PageHeader";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, introductionPageMessages)("pageTitle") };
}

export default async function IntroductionPage() {
  const response = await fetchIntroductionPage({
    populate: "*",
  });

  const data = response.data;

  if (!data) return null;

  return (
    <div className="page-container">
      <PageHeader title={data.title} />
      <IntroTimelineView data={data} />
    </div>
  );
}
