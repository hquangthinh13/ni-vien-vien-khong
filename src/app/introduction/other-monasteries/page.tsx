import { createAppTranslator } from "@/i18n/translator";
import { monasteryPageMessages } from "@/features/monasteryPage/messages";
﻿import React from "react";
import { fetchMonasteryPage } from "@/features/monasteryPage/api/monasteryPage.api";

import { getAppLocale } from "@/shared/lib/i18n";
import PageHeader from "@/shared/layout/PageHeader";
import TextMotionWrapper from "@/shared/motion/TextMotionWrapper";
import { Metadata } from "next";
import { MonasteryPageResponse } from "@/features/monasteryPage/model/monasteryPage.types";
import MonasteryList from "@/features/monasteryPage/ui/MonasteryList";
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, monasteryPageMessages)("otherMonasteries") };
}

export default async function MonasteryPage() {
  const locale = await getAppLocale();

  const response = (await fetchMonasteryPage({
    locale,
    populate: ["monasteries.coverImage", "coverImage"],
  })) as MonasteryPageResponse;

  const monasteries = response.data?.monasteries || [];

  return (
    <div className="page-container">
      <TextMotionWrapper delay={0.2}>
        <PageHeader title={createAppTranslator(locale, monasteryPageMessages)("otherMonasteries")} />
      </TextMotionWrapper>
      {/* <TextMotionWrapper delay={0.3} className="mt-8">
        <p className="text-muted-foreground text-justify">
          {response.data?.content}
        </p>
      </TextMotionWrapper> */}
      <MonasteryList items={monasteries} />{" "}
    </div>
  );
}
