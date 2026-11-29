import { fetchIntroductionPage } from "@/features/introductionPage/api/introductionPage.api";
import IntroTimelineView from "@/features/introductionPage/ui/IntroTimelineView";
import PageHeader from "@/shared/layout/PageHeader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thời Khóa Tu Tập",
};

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
