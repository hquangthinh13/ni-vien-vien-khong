"use client";

import { useLocale } from "next-intl";
import { createAppTranslator } from "@/i18n/translator";
import { normalizeLocale } from "@/types/locale";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, SearchAlert, Home } from "lucide-react";
import lineOrnament from "@/public/ornament-01.svg";
import MotionWrapper from "@/shared/motion/MotionWrapper";
import { Button } from "@/shared/ui/button";
import { motion } from "framer-motion";

export default function RegistrationSuccessPage() {
  const t = createAppTranslator(normalizeLocale(useLocale()));
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center">
      <MotionWrapper delay={0.1} className="flex flex-col items-center gap-4">
        <div className="relative flex items-center justify-center w-20 h-20 rounded-full border border-red-800/30">
          <SearchAlert className="w-8 h-8 text-red-800 stroke-[1.5px]" />
          <motion.div
            className="absolute -inset-2 border border-red-800/50 rounded-full"
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* <div className="absolute -inset-4 border border-red-800/5 rounded-full" /> */}
        </div>
      </MotionWrapper>
      <div className="text-center mt-8 space-y-6">
        <MotionWrapper delay={0.2}>
          <h1 className="font-bold text-2xl uppercase tracking-widest text-red-800">
            {t("pageNotFound")}
          </h1>
        </MotionWrapper>
        {/* <MotionWrapper
          delay={0.5}
          className="flex justify-center opacity-30 rotate-180"
        >
          <Image src={lineOrnament} alt="Ornament" className="w-auto h-4" />
        </MotionWrapper> */}
        <MotionWrapper delay={0.3} className="space-y-4 max-w-md mx-auto">
          <p className="text-sm text-muted-foreground italic">
            {t("thePageYouAreLookingForDoesNotExistOrHasBeenRemoved")}
          </p>
        </MotionWrapper>
      </div>
      <MotionWrapper
        delay={0.4}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-12"
      >
        <Button
          variant="outline"
          onClick={() => typeof window !== "undefined" && window.history.back()}
          className="hover:cursor-pointer"
        >
          <ArrowLeft size={16} />
          {t("goBack")}
        </Button>{" "}
        <Button variant="default" asChild className="hover:cursor-pointer">
          <Link href="/" className="flex items-center gap-2">
            <Home size={16} /> {t("returnHome")}
          </Link>
        </Button>
      </MotionWrapper>
    </div>
  );
}
