"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import QuestionDialogTrigger from "@/features/question/ui/QuestionDialogTrigger";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { animate } from "framer-motion";

const floatingButtonClass =
  "rounded-full h-16 w-16 shadow-md cursor-pointer pointer-events-auto opacity-70 hover:opacity-100";

const ScrollToTopButton = () => {
  const t = useTranslations("FloatingActions");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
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
      {visible && (
        <Button
          size="icon-lg"
          className={floatingButtonClass}
          variant="outline"
          aria-label={t("scrollToTop")}
          onClick={scrollToTop}
        >
          <ArrowUp aria-hidden="true" />
        </Button>
      )}
    </div>
  );
};

export default ScrollToTopButton;
