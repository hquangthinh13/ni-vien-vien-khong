import { createAppTranslator } from "@/i18n/translator";
import { linkedDocumentMessages } from "@/features/linkedDocument/messages";
import type { Metadata } from "next";
import LinkedDocumentArchivePage from "@/features/linkedDocument/ui/LinkedDocumentArchivePage";
import { getAppLocale } from "@/shared/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, linkedDocumentMessages)("abhidhammaTitle") };
}

export default async function AbhidhammaListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const locale = await getAppLocale();
  const { page } = await searchParams;

  return (
    <LinkedDocumentArchivePage
      locale={locale}
      currentPage={Number(page) || 1}
      config={{
        category: "Tạng Vi Diệu Pháp",
        titleKey: "abhidhammaTitle",
      }}
    />
  );
}
