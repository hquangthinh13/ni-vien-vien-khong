import { createAppTranslator } from "@/i18n/translator";
import { contactMessages } from "@/features/contact/messages";
﻿import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import EmbeddedMap from "@/features/contact/ui/EmbeddedMap";
import { fetchContactPageFields } from "@/features/contact/api/contactPage.api";
import { getAppLocale } from "@/shared/lib/i18n";
import { Metadata } from "next";
import PageHeader from "@/shared/layout/PageHeader";
import { Button } from "@/shared/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, contactMessages)("directionsTitle") };
}

const Contact = async () => {
  const locale = await getAppLocale();

  const fieldsResponse = await fetchContactPageFields({
    locale,
    fields: ["address", "phoneNumber", "emailPrimary", "emailSecondary"],
  });
  const t = createAppTranslator(locale, contactMessages);
  const tFooter = createAppTranslator(locale);
  const openMapLabel =
    createAppTranslator(locale, contactMessages)("openInGoogleMaps");
  const mapDirectionsLink =
    "https://www.google.com/maps/place/Ni+Vi%E1%BB%87n+Vi%C3%AAn+Kh%C3%B4ng+(Therav%C4%81da)/@10.5594248,107.1068609,15z";

  const contactDetails = [
    {
      icon: MapPin,
      label: tFooter("address"),
      value: fieldsResponse.data?.address,
      href: undefined,
    },
    {
      icon: Phone,
      label: tFooter("phone"),
      value: fieldsResponse.data?.phoneNumber,
      href: fieldsResponse.data?.phoneNumber
        ? `tel:${fieldsResponse.data.phoneNumber.replace(/\s+/g, "")}`
        : undefined,
    },
    {
      icon: Mail,
      label: tFooter("email"),
      value: fieldsResponse.data?.emailPrimary,
      href: fieldsResponse.data?.emailPrimary
        ? `mailto:${fieldsResponse.data.emailPrimary}`
        : undefined,
    },
    {
      icon: Mail,
      label: tFooter("email") + " 2",
      value: fieldsResponse.data?.emailSecondary,
      href: fieldsResponse.data?.emailSecondary
        ? `mailto:${fieldsResponse.data.emailSecondary}`
        : undefined,
    },
  ];

  return (
    <div className="page-container pb-16 md:pb-20">
      <PageHeader title={t("directionsTitle")} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-start">
        {/* <div className="lg:col-span-5">
          <div className="rounded-2xl border border-primary/10 bg-card p-5 md:p-6 shadow-sm">
            <div className="space-y-5">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary/80 group-hover:bg-primary/15 transition-colors duration-300">
                    <item.icon size={18} strokeWidth={1.6} />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="block text-base md:text-lg font-serif text-foreground hover:text-primary transition-colors duration-200 break-words"
                      >
                        {item.value}
                      </Link>
                    ) : (
                      <p className="text-base md:text-lg font-serif text-foreground break-words">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div> */}

        <div className="lg:col-span-full">
          <div className="rounded-xl border border-primary/10 bg-card shadow-sm overflow-hidden">
            <EmbeddedMap
              iframeTitle={
                createAppTranslator(locale, contactMessages)("mapToTheNunnery")
              }
              className="min-w-0 md:min-w-0 w-full h-80 lg:h-105 aspect-auto"
            />
            {/* <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground italic">
                * {t("mapCaption")}
              </p>
              <Button asChild variant="outline" size="sm" className="h-8 text-xs">
                <Link
                  href={mapDirectionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={openMapLabel}
                >
                  {openMapLabel}
                </Link>
              </Button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
