"use client";

import { createAppTranslator } from "@/i18n/translator";
import { normalizeLocale } from "@/types/locale";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import QuestionDialogTrigger from "@/features/question/ui/QuestionDialogTrigger";
import { useLocale } from "next-intl";
import { Button } from "@/shared/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { animate } from "framer-motion";

const floatingButtonClass =
  "size-14 rounded-full shadow-md pointer-events-auto opacity-70 hover:opacity-100";

const ScrollToTopButton = () => {
  const t = createAppTranslator(normalizeLocale(useLocale()));
  const [canScrollToTop, setCanScrollToTop] = useState(false);
  const scrollLabel = t("scrollToTop");

  useEffect(() => {
    const handleScroll = () => {
      setCanScrollToTop(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    animate(window.scrollY, 0, {
      type: "spring",
      stiffness: 100,
      damping: 20,
      onUpdate: (latest) => window.scrollTo(0, latest),
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 pointer-events-none">
      <QuestionDialogTrigger className={floatingButtonClass} />
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="pointer-events-auto inline-flex">
            <Button
              type="button"
              size="icon-lg"
              className={floatingButtonClass}
              variant="outline"
              aria-label={scrollLabel}
              disabled={!canScrollToTop}
              onClick={scrollToTop}
            >
              <ArrowUp aria-hidden="true" />
            </Button>
          </span>
        </TooltipTrigger>
        <TooltipContent side="left" sideOffset={8}>
          {scrollLabel}
        </TooltipContent>
      </Tooltip>
    </div>
  );
};

export default ScrollToTopButton;
