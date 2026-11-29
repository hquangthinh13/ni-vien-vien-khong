import Image from "next/image";
import lineOrnament from "@/public/ornament-00.svg";
import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  label?: string;
  variant?: "default" | "editorial";
}

export default function PageHeader({
  title,
  label,
  variant = "default",
}: PageHeaderProps) {
  return (
    <header className="mb-10 flex w-full flex-col items-center gap-2 text-center">
      {label && <p className="page-label">{label}</p>}
      <h1
        className={cn(
          "text-2xl font-bold leading-tight",
          variant === "editorial" ? "md:text-4xl" : "md:text-3xl",
        )}
      >
        {title}
      </h1>
      <Image
        src={lineOrnament}
        alt=""
        className="mt-6 h-4 w-auto max-w-full -scale-y-100 object-contain opacity-80"
      />
    </header>
  );
}
