"use client";

import { lazy, Suspense } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { normalizeLocale } from "@/types/locale";

const QuestionForm = lazy(() => import("./QuestionForm"));

export default function QuestionDialogTrigger({
  className,
}: {
  className: string;
}) {
  const locale = normalizeLocale(useLocale());
  const t = useTranslations("FloatingActions");
  const questionLabel = t("question");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className={className}
          aria-label={questionLabel}
          title={questionLabel}
        >
          <MessageCircleQuestion aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[90dvh] overflow-y-auto overscroll-contain sm:max-w-2xl"
        data-lenis-prevent
      >
        <DialogHeader className="pr-6">
          <DialogTitle>{questionLabel}</DialogTitle>
          <DialogDescription>
            {locale === "vi"
              ? "Vui lòng trình bày câu hỏi rõ ràng. Chúng tôi sẽ phản hồi trong thời gian sớm nhất."
              : "Please describe your question clearly. We will respond as soon as possible."}
          </DialogDescription>
        </DialogHeader>
        <Suspense
          fallback={
            <p role="status" className="text-sm text-muted-foreground">
              {locale === "vi" ? "Đang tải biểu mẫu…" : "Loading form…"}
            </p>
          }
        >
          <QuestionForm locale={locale} />
        </Suspense>
      </DialogContent>
    </Dialog>
  );
}
