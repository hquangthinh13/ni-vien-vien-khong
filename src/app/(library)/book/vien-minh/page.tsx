import { createAppTranslator } from "@/i18n/translator";
import { linkedDocumentMessages } from "@/features/linkedDocument/messages";
import type { Metadata } from "next";
import LinkedDocumentArchivePage from "@/features/linkedDocument/ui/LinkedDocumentArchivePage";
import { getAppLocale } from "@/shared/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, linkedDocumentMessages)("vienMinhBooksTitle") };
}

export default async function VienMinhListPage({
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
        category: "Sách Sư Ông Viên Minh",
        titleKey: "vienMinhBooksTitle",
      }}
    />
  );
}
