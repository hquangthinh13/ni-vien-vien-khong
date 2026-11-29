"use client";

import { createAppTranslator } from "@/i18n/translator";
import { questionMessages } from "@/features/question/messages";
import { useMemo, useState, useTransition } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Button } from "@/shared/ui/button";
import { Textarea } from "@/shared/ui/textarea";
import { Input } from "@/shared/ui/input";
import type { Locale } from "@/types/locale";
import { createQuestion } from "../api/question.api";
import type { QuestionFormData } from "../model/question.types";

const buildFormSchema = (locale: Locale) =>
  z.object({
    fullName: z
      .string()
      .min(
        2,
        createAppTranslator(locale, questionMessages)("pleaseEnterYourFullName"),
      ),
    email: z
      .string()
      .email(
        createAppTranslator(locale, questionMessages)("invalidEmailAddress"),
      ),
    title: z
      .string()
      .min(
        5,
        createAppTranslator(locale, questionMessages)("titleTooShort"),
      ),
    questionContent: z
      .string()
      .min(
        10,
        createAppTranslator(locale, questionMessages)("theQuestionIsTooShort"),
      ),
    phoneNumber: z.string().optional().or(z.literal("")),
    address: z.string().optional().or(z.literal("")),
  });

type FormValues = z.infer<ReturnType<typeof buildFormSchema>>;

interface QuestionFormProps {
  locale: Locale;
}

export default function QuestionForm({ locale }: QuestionFormProps) {
  const [isPending, startTransition] = useTransition();
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);
  const schema = useMemo(() => buildFormSchema(locale), [locale]);
  const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      title: "",
      questionContent: "",
      phoneNumber: "",
      address: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    if (!captchaToken) {
      toast.error(
        createAppTranslator(locale, questionMessages)("pleaseVerifyThatYouAreNotARobot"),
      );
      return;
    }

    startTransition(async () => {
      try {
        const payload: QuestionFormData = {
          ...values,
          locale,
        };

        await createQuestion(payload);
        toast.success(
          createAppTranslator(locale, questionMessages)("questionSent"),
        );
        reset();
        setCaptchaToken(null);
        setCaptchaKey((currentKey) => currentKey + 1);
      } catch (error) {
        toast.error(
          createAppTranslator(locale, questionMessages)("submissionFailedPleaseCheckYourInformation"),
        );
        console.error("Submit Error:", error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="fullName">
            {createAppTranslator(locale, questionMessages)("fullName")}{" "}
            <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            {...register("fullName")}
            id="fullName"
            placeholder={createAppTranslator(locale, questionMessages)("fullNameNguyenVanA")}
            disabled={isPending}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName ? (
            <p className="input-error-message">{errors.fullName.message}</p>
          ) : null}
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="email">
              Email <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              {...register("email")}
              id="email"
              type="email"
              placeholder="example@gmail.com"
              disabled={isPending}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? (
              <p className="input-error-message">{errors.email.message}</p>
            ) : null}
          </Field>

          <Field>
            <FieldLabel htmlFor="phoneNumber">
              {createAppTranslator(locale, questionMessages)("phoneNumber")}
            </FieldLabel>
            <Input
              {...register("phoneNumber")}
              id="phoneNumber"
              placeholder="0123456789"
              disabled={isPending}
            />
          </Field>
        </div>

        <div className="my-1 h-px bg-border/60" />

        <Field>
          <FieldLabel htmlFor="title">
            {createAppTranslator(locale, questionMessages)("title")}{" "}
            <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            {...register("title")}
            id="title"
            placeholder={
              createAppTranslator(locale, questionMessages)("summarizeYourQuestion")
            }
            disabled={isPending}
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title ? (
            <p className="input-error-message">{errors.title.message}</p>
          ) : null}
        </Field>

        <Field>
          <FieldLabel htmlFor="questionContent">
            {createAppTranslator(locale, questionMessages)("questionContent")}{" "}
            <span className="text-destructive">*</span>
          </FieldLabel>
          <Textarea
            {...register("questionContent")}
            id="questionContent"
            placeholder={
              createAppTranslator(locale, questionMessages)("enterYourQuestionDetails")
            }
            className="min-h-28"
            disabled={isPending}
            aria-invalid={Boolean(errors.questionContent)}
          />
          {errors.questionContent ? (
            <p className="input-error-message">
              {errors.questionContent.message}
            </p>
          ) : null}
        </Field>

        <Field>
          <FieldLabel htmlFor="address">
            {createAppTranslator(locale, questionMessages)("address")}
          </FieldLabel>
          <Textarea
            {...register("address")}
            id="address"
            placeholder={
              createAppTranslator(locale, questionMessages)("enterYourAddress")
            }
            className="min-h-20"
            disabled={isPending}
          />
        </Field>

        <div className="flex w-full justify-center overflow-hidden py-1">
          {captchaSiteKey ? (
            <ReCAPTCHA
              key={captchaKey}
              sitekey={captchaSiteKey}
              onChange={setCaptchaToken}
              onExpired={() => setCaptchaToken(null)}
            />
          ) : (
            <p className="text-center text-xs text-destructive">
              {createAppTranslator(locale, questionMessages)("recaptchaIsNotConfiguredForThisForm")}
            </p>
          )}
        </div>

        <Field orientation="horizontal" className="pt-2">
          <div className="flex w-full flex-col gap-4 border-t border-border/60 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              {createAppTranslator(locale, questionMessages)("questionPrivacyNotice")}
            </p>
            <Button
              type="submit"
              disabled={isPending || !captchaSiteKey}
              className="self-start text-xs font-medium uppercase tracking-wider sm:self-auto"
            >
              <Send data-icon="inline-start" />
              {isPending
                ? createAppTranslator(locale, questionMessages)("sending")
                : createAppTranslator(locale, questionMessages)("submitQuestion")}
            </Button>
          </div>
        </Field>
      </FieldGroup>
    </form>
  );
}
