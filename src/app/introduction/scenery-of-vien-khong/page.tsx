
import { createAppTranslator } from "@/i18n/translator";
import { sceneryPageMessages } from "@/features/sceneryPage/messages";
﻿import React from "react";
import Image from "next/image";
import lineOrnament from "@/public/ornament-00.svg";
import PageHeader from "@/shared/layout/PageHeader";
import RichTextRenderer from "@/shared/layout/RichTextRenderer";
import type { SceneryPageAttributes } from "@/features/sceneryPage/model/sceneryPage.types";
import { getAppLocale } from "@/shared/lib/i18n";
import { fetchSceneryPage } from "@/features/sceneryPage/api/sceneryPage.api";
import { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, sceneryPageMessages)("pageTitle") };
}
export default async function PastAndPresentPage() {
  const locale = await getAppLocale();

  let data: SceneryPageAttributes | null = null;

  try {
    const fullResponse = await fetchSceneryPage({
      locale,
      populate: "*",
    });
    data = fullResponse.data;
  } catch (error) {
    console.error("Fetch error:", error);
  }

  return (
    <div className="page-container">
      <div className="flex flex-col lg:flex-row gap-12">
        <article className="w-full">
          <PageHeader
            variant="editorial"
            label={createAppTranslator(locale)("introduction")}
            title={
              data?.title ||
                (createAppTranslator(locale, sceneryPageMessages)("sceneryOfVienKhong"))
            }
          />

          <RichTextRenderer content={data?.content || []} />
          <div className="opacity-80 flex w-full justify-center my-8">
            <Image src={lineOrnament} alt={createAppTranslator(locale, sceneryPageMessages)("ornament")} className="w-auto h-4" />
          </div>
        </article>
      </div>
    </div>
  );
}
