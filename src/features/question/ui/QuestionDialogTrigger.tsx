"use client";

import { createAppTranslator } from "@/i18n/translator";
import { questionMessages } from "@/features/question/messages";
import { lazy, Suspense } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { useLocale } from "next-intl";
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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

const QuestionForm = lazy(() => import("./QuestionForm"));

export default function QuestionDialogTrigger({
  className,
}: {
  className: string;
}) {
  const locale = normalizeLocale(useLocale());
  const questionLabel = createAppTranslator(locale, questionMessages)("askQuestion");

  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              className={className}
              aria-label={questionLabel}
            >
              <MessageCircleQuestion aria-hidden="true" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent side="left" sideOffset={8}>
          {questionLabel}
        </TooltipContent>
      </Tooltip>
      <DialogContent
        className="max-h-[90dvh] overflow-y-auto overscroll-contain sm:max-w-2xl"
        data-lenis-prevent
      >
        <DialogHeader className="pr-6">
          <DialogTitle>{questionLabel}</DialogTitle>
          <DialogDescription>
            {createAppTranslator(locale, questionMessages)("questionDialogDescription")}
          </DialogDescription>
        </DialogHeader>
        <Suspense
          fallback={
            <p role="status" className="text-sm text-muted-foreground">
              {createAppTranslator(locale, questionMessages)("loadingForm")}
            </p>
          }
        >
          <QuestionForm locale={locale} />
        </Suspense>
      </DialogContent>
    </Dialog>
  );
}
