import { createTranslator } from "next-intl";
import { normalizeLocale, type Locale } from "@/types/locale";
import { sharedMessages } from "./shared-messages";

type Catalog = Record<string, Record<Locale, string>>;

export function createAppTranslator<Feature extends Catalog = Record<never, never>>(
  locale: Locale | undefined,
  featureMessages?: Feature,
) {
  const language = normalizeLocale(locale);
  const messages = Object.fromEntries(
    Object.entries({ ...sharedMessages, ...featureMessages }).map(([key, copy]) => [
      key,
      copy[language],
    ]),
  );
  const translate = createTranslator({ locale: language, messages });

  return (
    key: Extract<keyof Feature | keyof typeof sharedMessages, string>,
    values?: Parameters<typeof translate>[1],
  ) => translate(key, values);
}
