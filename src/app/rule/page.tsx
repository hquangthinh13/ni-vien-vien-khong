
import { createAppTranslator } from "@/i18n/translator";
import { rulePageMessages } from "@/features/rulePage/messages";
﻿import React from "react";
import Image from "next/image";
import lineOrnament from "@/public/ornament-00.svg";
import PageHeader from "@/shared/layout/PageHeader";

import RichTextRenderer from "@/shared/layout/RichTextRenderer";
import { fetchRulePage } from "@/features/rulePage/api/rulePage.api";
import { getAppLocale } from "@/shared/lib/i18n";
import { notFound } from "next/navigation";
import { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, rulePageMessages)("pageTitle") };
}
export default async function RulePage() {
  const locale = await getAppLocale();

  const fullResponse = await fetchRulePage({
    locale,
    populate: "*",
  });
  const data = fullResponse.data || null;
  if (!data) {
    notFound();
  }
  return (
    <div className="page-container">
      <PageHeader title={data.title} />

      <div className="prose prose-lg max-w-none">
        <RichTextRenderer content={data?.content || []} />
      </div>

      <div className="opacity-80 flex w-full justify-center my-8">
        <Image src={lineOrnament} alt={createAppTranslator(locale, rulePageMessages)("ornament")} className="w-auto h-4" />
      </div>
    </div>
  );
}
