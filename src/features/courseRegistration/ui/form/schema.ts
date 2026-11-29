import type { Locale } from "@/types/locale";
import { createAppTranslator } from "@/i18n/translator";
import { courseRegistrationMessages } from "@/features/courseRegistration/messages";
import * as z from "zod";

export function createRegistrationFormSchema(locale: Locale) {
  const t = createAppTranslator(locale, courseRegistrationMessages);
  const basicSchema = z.object({
    fullName: z.string().min(1, t("nameIsRequired")),
    dob: z.string().min(1, t("dateOfBirthIsRequired")),
    gender: z.enum(["Male", "Female"]).optional(),
    phoneNumber: z.string().min(1, t("phoneNumberIsRequired")),
    email: z
      .string()
      .optional()
      .or(z.literal(""))
      .refine(
        (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        t("enterAValidEmailAddress"),
      ),
    address: z.string().optional(),
    ward: z.string().optional(),
    province: z.string().optional(),
    haveZalo: z.boolean(),
    zaloName: z.string().optional(),
  });

  const dynamicRecordSchema = z.record(
    z.string(),
    z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]).optional(),
  );

  return z.object({
    firstTimeRegistered: z.boolean(),
    basic: basicSchema,
    identityDetail: dynamicRecordSchema,
    monasticDetail: dynamicRecordSchema,
    relationDetail: dynamicRecordSchema,
    routineDetail: dynamicRecordSchema,
    otherDetail: dynamicRecordSchema,
    commitments: z.record(z.string(), z.boolean()),
    dynamicOthers: z.record(z.string(), z.string()),
  });
}
