"use client";

import { createAppTranslator } from "@/i18n/translator";
import { courseRegistrationMessages } from "@/features/courseRegistration/messages";
import React, { useEffect, useState, useTransition } from "react";
import {
  useForm,
  Controller,
  useWatch,
  Path,
  type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

// API & Types
import { fetchActivityByDocumentIdWithRegistrationForm } from "@/features/activity/api/activity.api";
import {
  Activity,
  RegistrationFormTemplate,
} from "@/features/activity/model/activity.types";
import { ComponentTypeEnum, FormSectionEnum } from "@/types/form-components";
import {
  IdIssueOrganisationEnum,
  MonasticTraditionEnum,
} from "@/types/form-templates";

// UI Components (Shadcn)
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { Textarea } from "@/shared/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/ui/input-group";
import { Checkbox } from "@/shared/ui/checkbox";
import type { Locale } from "@/types/locale";
import { Calendar } from "@/shared/ui/calendar";
import { Switch } from "@/shared/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { format, isValid, parseISO } from "date-fns";
import { Calendar as CalendarIcon, Clock2Icon, Send } from "lucide-react";
import { cn, isRichTextEmpty } from "@/shared/lib/utils";
import { vi, enGB } from "date-fns/locale";
import RichTextRenderer from "@/shared/layout/RichTextRenderer";
import type {
  CustomizedComponentWithDetails,
  RegistrationFormValues,
} from "./form/types";
import { createRegistrationFormSchema } from "./form/schema";
import {
  getFieldError,
  getSectionKey,
  mapCommitments,
  processDynamicSection,
  validateActivityAge,
} from "./form/utils";
import { submitActivityRegistration } from "./form/submit";

interface Props {
  documentId: string;
  locale: Locale;
  active: boolean;
  onClose?: () => void;
}

export default function ActivityRegistrationForm({
  documentId,
  locale,
  active,
  onClose,
}: Props) {
  const t = createAppTranslator(locale, courseRegistrationMessages);
  const [isPending, startTransition] = useTransition();
  const [template, setTemplate] = useState<RegistrationFormTemplate | null>(
    null,
  );
  const [activity, setActivity] = useState<Activity | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    shouldFocusError: true,
    resolver: zodResolver(
      createRegistrationFormSchema(locale),
    ) as Resolver<RegistrationFormValues>,
    defaultValues: {
      firstTimeRegistered: false,
      basic: {
        fullName: "",
        dob: "",
        gender: undefined,
        phoneNumber: "",
        email: "",
        address: "",
        ward: "",
        province: "",
        haveZalo: false,
        zaloName: "",
      },
      identityDetail: {
        IDNumber: "",
        issueAt: undefined,
        issueDate: "",
      },
      monasticDetail: {},
      relationDetail: {},
      routineDetail: {
        medicalConditions: false,
        foodAllergies: "",
        dietaryRequirement: undefined,
      },
      otherDetail: {},
      commitments: {},
      dynamicOthers: {},
    },
  });
  const watchZaloName = useWatch({
    control,
    name: "basic.zaloName",
  });
  useEffect(() => {
    if (watchZaloName && watchZaloName.trim() !== "") {
      setValue("basic.haveZalo", true);
    } else {
      setValue("basic.haveZalo", false);
    }
  }, [watchZaloName, setValue]);
  const watchTradition = useWatch({
    control,
    name: "monasticDetail.monasticTradition",
  });
  const watchIdIssueAt = useWatch({
    control,
    name: "identityDetail.issueAt",
  });
  useEffect(() => {
    async function loadTemplate() {
      try {
        const res = await fetchActivityByDocumentIdWithRegistrationForm({
          documentId,
        });
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        if (data && data.registrationForm) {
          setTemplate(data.registrationForm);
          setActivity(data);
          // When the activity is not included in the pending list, the
          // "first time registered" question is hidden and we submit it as true.
          if (data.pendingListIncluded === false) {
            setValue("firstTimeRegistered", true);
          }
        }
        // console.log(
        //   "Loaded registration form template:",
        //   data?.registrationForm,
        // );
        // console.log("Loaded activity data:", data);
      } catch {
        toast.error(createAppTranslator(locale, courseRegistrationMessages)("couldNotLoadRegistrationInformation"));
      }
    }
    loadTemplate();
  }, [documentId, setValue, locale]);

  const onSubmit = (values: RegistrationFormValues) => {
    const ageError = validateActivityAge(activity, values.basic.dob, locale);
    if (ageError) {
      toast.error(ageError);
      return;
    }

    const mappedCommitments = mapCommitments(
      template?.commitmentMessages,
      values.commitments,
    );

    const finalIdentityDetail = processDynamicSection(
      values.identityDetail,
      FormSectionEnum.Identity,
      template,
      values.dynamicOthers,
    );
    const finalMonasticDetail = processDynamicSection(
      values.monasticDetail,
      FormSectionEnum.Monastic,
      template,
      values.dynamicOthers,
    );
    const finalRelationDetail = processDynamicSection(
      values.relationDetail,
      FormSectionEnum.Relation,
      template,
      values.dynamicOthers,
    );
    const finalRoutineDetail = processDynamicSection(
      values.routineDetail,
      FormSectionEnum.Routine,
      template,
      values.dynamicOthers,
    );
    const finalOtherDetail = processDynamicSection(
      values.otherDetail,
      FormSectionEnum.Others,
      template,
      values.dynamicOthers,
    );

    startTransition(async () => {
      try {
        const status = await submitActivityRegistration({
          values,
          documentId,
          identityDetail: finalIdentityDetail,
          monasticDetail: finalMonasticDetail,
          relationDetail: finalRelationDetail,
          routineDetail: finalRoutineDetail,
          otherDetail: {
            ...finalOtherDetail,
            ...mappedCommitments,
          },
        });

        if (status === "active") {
          toast.success(t("registrationSuccess"));
        } else if (status === "pending") {
          toast.info(
            t("registrationWaitlisted"),
          );
        } else {
          toast.success(t("registrationDetailsSubmitted"));
        }

        reset();
        onClose?.();
      } catch {
        toast.error(
          t("registrationSubmissionFailed"),
        );
      }
    });
  };

  const hasCustomFieldsForSection = (section: FormSectionEnum) => {
    return template?.customizedComponents?.some(
      (comp) => comp.section === section,
    );
  };

  const renderSectionFields = (sectionName: FormSectionEnum) => {
    const fields =
      template?.customizedComponents.filter((c) => c.section === sectionName) ||
      [];
    const formKey = getSectionKey(sectionName);

    return fields.map((comp) => {
      const rhfKey = comp.attributeName || `field_${comp.id}`;

      const fieldPath = `${formKey}.${rhfKey}` as Path<RegistrationFormValues>;

      return renderDynamicField(
        comp as CustomizedComponentWithDetails,
        fieldPath,
        rhfKey,
      );
    });
  };
  const renderDynamicField = (
    comp: CustomizedComponentWithDetails,
    name: Path<RegistrationFormValues>,
    rhfKey: string,
  ) => {
    const fieldError = getFieldError(errors, name);
    switch (comp.type) {
      case ComponentTypeEnum.Number:
        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel htmlFor={name}>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Input
              type="number"
              {...register(name, {
                required: comp.isRequired ? t("thisFieldIsRequired") : false,
              })}
              placeholder={comp.label}
            />
            {fieldError && (
              <p className="input-error-message">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );

      case ComponentTypeEnum.Bool:
        return (
          <Field
            key={comp.id}
            className="col-span-full flex flex-row items-center"
          >
            <Controller
              control={control}
              name={name}
              rules={{
                required: comp.isRequired ? t("pleaseConfirm") : false,
              }}
              render={({ field }) => (
                <Switch
                  className="shrink-0 hover:cursor-pointer"
                  id={name}
                  checked={!!field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <FieldLabel htmlFor={name} className="cursor-pointer">
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            {fieldError && (
              <p className="input-error-message">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );
      case ComponentTypeEnum.LongText:
        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Textarea
              {...register(name, {
                required: comp.isRequired ? t("thisFieldIsRequired") : false,
              })}
              placeholder={comp.label}
            />
            {fieldError && (
              <p className="input-error-message">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );

      case ComponentTypeEnum.MultipleChoice: {
        const details = comp.multipleChoiceDetails;
        const isMulti = details?.multipleSelection;
        const hasOther = details?.haveOtherValue;

        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Controller
              control={control}
              name={name}
              rules={{
                validate: (value) => {
                  if (comp.isRequired) {
                    if (isMulti && (!value || (value as string[]).length === 0))
                      return t("selectAtLeastOneOption");
                    if (!isMulti && !value) return t("pleaseSelectAnOption");
                  }
                  return true;
                },
              }}
              render={({ field }) => {
                if (isMulti) {
                  const currentValues = Array.isArray(field.value)
                    ? (field.value as string[])
                    : [];
                  const isOtherChecked = currentValues.includes("__OTHER__");

                  return (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {details?.options.map((opt) => (
                          <div
                            key={opt.id}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={`${comp.id}-${opt.id}`}
                              checked={currentValues.includes(opt.label)}
                              onCheckedChange={(checked) => {
                                const newValues = checked
                                  ? [...currentValues, opt.label]
                                  : currentValues.filter(
                                      (v) => v !== opt.label,
                                    );
                                field.onChange(newValues);
                              }}
                            />
                            <label
                              htmlFor={`${comp.id}-${opt.id}`}
                              className="text-sm cursor-pointer"
                            >
                              {opt.label}
                            </label>
                          </div>
                        ))}
                        {hasOther && (
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`${comp.id}-other`}
                              checked={isOtherChecked}
                              onCheckedChange={(checked) => {
                                const newValues = checked
                                  ? [...currentValues, "__OTHER__"]
                                  : currentValues.filter(
                                      (v) => v !== "__OTHER__",
                                    );
                                field.onChange(newValues);
                              }}
                            />
                            <label
                              htmlFor={`${comp.id}-other`}
                              className="text-sm cursor-pointer italic text-muted-foreground"
                            >
                              {t("otherOption")}
                            </label>
                          </div>
                        )}
                      </div>
                      {isOtherChecked && (
                        <div>
                          <Input
                            placeholder={t("pleaseSpecify")}
                            {...register(
                              `dynamicOthers.${rhfKey}` as Path<RegistrationFormValues>,
                              {
                                required: t("pleaseProvideDetails"),
                              },
                            )}
                            className="mt-2 animate-in fade-in slide-in-from-top-1"
                          />
                          {errors.dynamicOthers?.[rhfKey] && (
                            <p className="input-error-message mt-1">
                              {errors.dynamicOthers[rhfKey]?.message}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }

                const isOtherSelected = field.value === "__OTHER__";
                return (
                  <div className="space-y-2">
                    <Select
                      onValueChange={(val) => {
                        field.onChange(val);
                        if (val !== "__OTHER__")
                          setValue(
                            `dynamicOthers.${rhfKey}` as Path<RegistrationFormValues>,
                            "",
                          );
                      }}
                      value={field.value as string}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder={t("selectAnOption")} />
                      </SelectTrigger>
                      <SelectContent position="popper">
                        {details?.options.map((opt) => (
                          <SelectItem key={opt.id} value={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                        {hasOther && (
                          <SelectItem
                            value="__OTHER__"
                            className="italic text-muted-foreground"
                          >
                            {t("otherOption")}
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    {isOtherSelected && (
                      <div>
                        <Input
                          placeholder={t("pleaseSpecify")}
                          {...register(
                            `dynamicOthers.${rhfKey}` as Path<RegistrationFormValues>,
                            {
                              required: t("pleaseProvideDetails"),
                            },
                          )}
                          className="animate-in fade-in slide-in-from-top-1"
                        />
                        {errors.dynamicOthers?.[rhfKey] && (
                          <p className="input-error-message mt-1">
                            {errors.dynamicOthers[rhfKey]?.message}{" "}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              }}
            />
            {fieldError && (
              <p className="input-error-message mt-1">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );
      }
      case ComponentTypeEnum.Date:
        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel htmlFor={name}>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Controller
              control={control}
              name={name}
              rules={{
                required: comp.isRequired ? t("pleaseSelectADate") : false,
              }}
              render={({ field }) => {
                const dateValue =
                  typeof field.value === "string"
                    ? parseISO(field.value)
                    : undefined;
                return (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start hover:cursor-pointer",
                          !field.value && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon />
                        {dateValue && isValid(dateValue) ? (
                          format(dateValue, "dd/MM/yyyy")
                        ) : (
                          <span>{t("selectADate")}</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={dateValue}
                        locale={locale === "vi" ? vi : enGB}
                        captionLayout="dropdown"
                        startMonth={new Date(1900, 0)}
                        endMonth={new Date(2100, 0)}
                        onSelect={(date) => {
                          field.onChange(
                            date ? format(date, "yyyy-MM-dd") : "",
                          );
                        }}
                        // disabled={(date) =>
                        //   date > new Date() || date < new Date("1900-01-01")
                        // }
                      />
                    </PopoverContent>
                  </Popover>
                );
              }}
            />
            {fieldError && (
              <p className="input-error-message mt-1">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );
      case ComponentTypeEnum.DateTime:
        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel htmlFor={name}>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Controller
              control={control}
              name={name}
              rules={{
                required: comp.isRequired ? t("selectADateAndTime") : false,
              }}
              render={({ field }) => {
                const dateValue =
                  typeof field.value === "string"
                    ? parseISO(field.value)
                    : undefined;
                const timeString =
                  dateValue && isValid(dateValue)
                    ? format(dateValue, "HH:mm")
                    : "";
                return (
                  <div className="flex flex-row gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "flex-1 md:flex-none flex justify-start hover:cursor-pointer",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon />
                          {dateValue && isValid(dateValue) ? (
                            format(dateValue, "dd/MM/yyyy")
                          ) : (
                            <span>{t("selectADate")}</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={dateValue}
                          locale={locale === "vi" ? vi : enGB}
                          captionLayout="dropdown"
                          startMonth={new Date(1900, 0)}
                          endMonth={new Date(2100, 0)}
                          onSelect={(date) => {
                            if (!date) return;
                            if (dateValue) {
                              date.setHours(dateValue.getHours());
                              date.setMinutes(dateValue.getMinutes());
                            }
                            field.onChange(
                              format(date, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX"),
                            );
                          }}
                        />
                      </PopoverContent>
                    </Popover>

                    <InputGroup className="flex flex-1">
                      <InputGroupInput
                        id="time-input"
                        type="time"
                        step="60"
                        defaultValue="10:30"
                        value={timeString}
                        className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                        onChange={(e) => {
                          const timeValue = e.target.value; // Kết quả trả về dạng "HH:mm", ví dụ: "14:30"
                          if (!timeValue) return;

                          // Tách giờ và phút ra từ chuỗi
                          const [hours, minutes] = timeValue
                            .split(":")
                            .map(Number);

                          // Nếu đã chọn ngày thì lấy ngày đó, nếu chưa thì mặc định lấy ngày hôm nay
                          const newDate =
                            dateValue && isValid(dateValue)
                              ? new Date(dateValue)
                              : new Date();

                          // Cập nhật giờ phút mới
                          newDate.setHours(hours);
                          newDate.setMinutes(minutes);

                          // Lưu vào form state
                          field.onChange(
                            format(newDate, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX"),
                          );
                        }}
                      />
                      <InputGroupAddon>
                        <Clock2Icon className="h-4 w-4 text-muted-foreground" />
                      </InputGroupAddon>
                    </InputGroup>
                  </div>
                );
              }}
            />
            {fieldError && (
              <p className="input-error-message mt-1">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );
      default:
        return (
          <Field key={comp.id} className="col-span-full">
            <FieldLabel htmlFor={name}>
              {comp.label}
              {comp.isRequired && <span className="text-destructive">*</span>}
            </FieldLabel>
            <Input
              {...register(name, {
                required: comp.isRequired ? t("thisFieldIsRequired") : false,
              })}
              placeholder={comp.label}
            />
            {fieldError && (
              <p className="input-error-message">
                {fieldError.message as string}
              </p>
            )}
          </Field>
        );
    }
  };
  // console.log("Current template state:", template);

  if (!template)
    return (
      <div className="text-center text-muted-foreground">
        {t("loadingForm")}
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto w-full">
      <form
        onSubmit={handleSubmit(onSubmit, () => {
          const firstError = document.querySelector("[aria-invalid='true']");
          firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
        })}
        className="space-y-8"
      >
        <div className="space-y-8">
          <section className="flex flex-col">
            <h1 className="text-2xl font-bold uppercase text-primary pb-2 border-b-2 mb-4 border-primary/80">
              {activity?.activityName}
            </h1>
            {template.registrationDescription &&
              !isRichTextEmpty(template.registrationDescription) && (
                <div className="w-full">
                  <RichTextRenderer
                    content={template.registrationDescription}
                  />
                </div>
              )}
            {activity?.ageRestricted && (
              <div className="w-full mt-6">
                <p className="text-base text-muted-foreground italic">
                  {activity.minAge != null && activity.maxAge != null
                    ? t("ageRange", { min: activity.minAge, max: activity.maxAge })
                    : activity.minAge != null
                      ? t("minimumAge", { min: activity.minAge })
                      : activity.maxAge != null
                        ? t("maximumAge", { max: activity.maxAge })
                        : t("ageRestriction")}

                </p>
              </div>
            )}
          </section>
          {/* Section: Thông tin cơ bản */}
          <div className="input-section">
            <h3 className="form-section-title">{t("personalInformation")}</h3>
            <Field className="col-span-full">
              <FieldLabel>
                {t("fullName")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                placeholder={t("enterFullName")}
                {...register("basic.fullName", {
                  required: t("fullNameIsRequired"),
                })}
              />
              {errors.basic?.fullName && (
                <p className="input-error-message">
                  {errors.basic.fullName.message}
                </p>
              )}
            </Field>
            <Field>
              <FieldLabel>
                {t("gender")} <span className="text-destructive">*</span>
              </FieldLabel>

              <Controller
                control={control}
                name="basic.gender"
                rules={{ required: t("genderIsRequired") }}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value ?? ""}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("selectAGender")} />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      <SelectItem value="Male">{t("male")}</SelectItem>
                      <SelectItem value="Female">{t("female")}</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.basic?.gender && (
                <p className="input-error-message">
                  {errors.basic.gender.message}
                </p>
              )}
            </Field>
            <Field className="">
              <FieldLabel htmlFor="dob">
                {t("dateOfBirth")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Controller
                control={control}
                name="basic.dob"
                rules={{ required: t("dateOfBirthIsRequired") }}
                render={({ field }) => {
                  const dateValue = field.value
                    ? parseISO(field.value)
                    : undefined;

                  return (
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          id="dob"
                          className={cn(
                            "w-full justify-start hover:cursor-pointer",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="" />
                          {dateValue && isValid(dateValue) ? (
                            format(dateValue, "dd/MM/yyyy")
                          ) : (
                            <span>{t("selectYourDateOfBirth")}</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={dateValue}
                          captionLayout="dropdown"
                          locale={locale === "vi" ? vi : enGB}
                          fromYear={1900}
                          toYear={new Date().getFullYear()}
                          onSelect={(date) => {
                            field.onChange(
                              date ? format(date, "yyyy-MM-dd") : "",
                            );
                          }}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                        />
                      </PopoverContent>
                    </Popover>
                  );
                }}
              />
              {errors.basic?.dob && (
                <p className="input-error-message">{t("pleaseSelectYourDateOfBirth")}</p>
              )}
            </Field>
            <Field>
              <FieldLabel>
                {t("phoneNumber")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                placeholder={t("enterPhoneNumber")}
                {...register("basic.phoneNumber", {
                  required: t("phoneNumberIsRequired"),
                })}
              />
              {errors.basic?.phoneNumber && (
                <p className="input-error-message">
                  {errors.basic.phoneNumber.message}
                </p>
              )}
            </Field>
            <Field>
              <FieldLabel>
                {t("email")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                type="email"
                placeholder={t("enterEmail")}
                {...register("basic.email", {
                  required: t("emailIsRequired"),
                })}
              />
              {errors.basic?.email && (
                <p className="input-error-message">
                  {errors.basic.email.message}
                </p>
              )}
            </Field>
            <Field className="col-span-full">
              <FieldLabel>
                {t("address")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Textarea
                placeholder={t("enterAddress")}
                {...register("basic.address", {
                  required: t("addressIsRequired"),
                })}
              />
              {errors.basic?.address && (
                <p className="input-error-message">
                  {errors.basic.address.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel>
                {t("wardOrCommune")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                placeholder={t("enterWardOrCommune")}
                {...register("basic.ward", {
                  required: t("wardOrCommuneIsRequired"),
                })}
              />
              {errors.basic?.ward && (
                <p className="input-error-message">
                  {errors.basic.ward.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel>
                {t("provinceOrCity")} <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                placeholder={t("enterProvinceOrCity")}
                {...register("basic.province", {
                  required: t("provinceOrCityIsRequired"),
                })}
              />
              {errors.basic?.province && (
                <p className="input-error-message">
                  {errors.basic.province.message}
                </p>
              )}
            </Field>

            <Field className="col-span-full">
              <FieldLabel className="text-sm font-semibold">
                {t("zaloDisplayName")}
                <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                {...register("basic.zaloName", {
                  required: t("zaloDisplayNameIsRequired"),
                })}
                placeholder={t("enterYourZaloDisplayName")}
              />
              {errors.basic?.zaloName && (
                <p className="input-error-message">
                  {errors.basic.zaloName.message}
                </p>
              )}
            </Field>

            {activity?.pendingListIncluded && (
              <div className="col-span-full flex items-start space-x-2 p-2 pl-0 rounded-lg bg-muted/20">
                <Controller
                  control={control}
                  name="firstTimeRegistered"
                  render={({ field }) => (
                    <Checkbox
                      id="firstTimeRegistered"
                      className="mt-1"
                      checked={!!field.value}
                      onCheckedChange={(checked) => {
                        field.onChange(checked);
                      }}
                    />
                  )}
                />
                <FieldLabel
                  htmlFor="firstTimeRegistered"
                  className="font-normal leading-relaxed cursor-pointer"
                >
                  {t("thisIsMyFirstEventAtVienKhongNunnery")}
                </FieldLabel>
              </div>
            )}
          </div>

          {/* Section: Identity*/}
          {(template.defaultIdentitySectionIncluded ||
            hasCustomFieldsForSection(FormSectionEnum.Identity)) && (
            <div className="input-section pt-6 border-t">
              <h3 className="form-section-title">{t("identityInformation")}</h3>

              {template.defaultIdentitySectionIncluded && (
                <>
                  <Field>
                    <FieldLabel>
                      {t("nationalIdNumber")}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      placeholder={t("enterNationalIdNumber")}
                      {...register("identityDetail.IDNumber", {
                        required: t("nationalIdNumberIsRequired"),
                      })}
                    />
                    {errors.identityDetail?.IDNumber && (
                      <p className="input-error-message">
                        {errors.identityDetail.IDNumber.message}
                      </p>
                    )}
                  </Field>

                  <Field className="">
                    <FieldLabel htmlFor="issueDate">
                      {t("dateOfIssue")}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Controller
                      control={control}
                      name="identityDetail.issueDate"
                      rules={{ required: t("dateOfIssueIsRequired") }}
                      render={({ field }) => {
                        const dateValue = field.value
                          ? parseISO(field.value)
                          : undefined;

                        return (
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                id="issueDate"
                                className={cn(
                                  "w-full justify-start hover:cursor-pointer",
                                  !field.value && "text-muted-foreground",
                                )}
                              >
                                <CalendarIcon className="" />
                                {dateValue && isValid(dateValue) ? (
                                  format(dateValue, "dd/MM/yyyy")
                                ) : (
                                  <span>{t("selectTheIdIssueDate")}</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={dateValue}
                                captionLayout="dropdown"
                                locale={locale === "vi" ? vi : enGB}
                                fromYear={1900}
                                toYear={new Date().getFullYear()}
                                onSelect={(date) => {
                                  field.onChange(
                                    date ? format(date, "yyyy-MM-dd") : "",
                                  );
                                }}
                                disabled={(date) =>
                                  date > new Date() ||
                                  date < new Date("1900-01-01")
                                }
                              />
                            </PopoverContent>
                          </Popover>
                        );
                      }}
                    />
                    {errors.identityDetail?.issueDate && (
                      <p className="input-error-message">
                        {errors.identityDetail.issueDate.message}
                      </p>
                    )}
                  </Field>

                  <Field className="col-span-full">
                    <FieldLabel>
                      {t("issuingAuthority")}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Controller
                      control={control}
                      name="identityDetail.issueAt"
                      rules={{
                        required: t("issuingAuthorityIsRequired"),
                      }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          {" "}
                          <SelectTrigger>
                            <SelectValue placeholder={t("selectAnIssuingAuthority")} />
                          </SelectTrigger>
                          <SelectContent position="popper">
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Bộ Công An"
                            >
                              {t("ministryOfPublicSecurity")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Cục Cảnh sát quản lý hành chính về trật tự xã hội"
                            >
                              {t("policeDepartmentForAdministrativeManagementOfSocialOrder")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Cục Cảnh sát đăng ký quản lý cư trú và dữ liệu Quốc gia về dân cư"
                            >
                              {t("policeDepartmentForResidenceRegistrationAndNationalPopulationData")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Khác"
                            >
                              {t("other")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />{" "}
                    {watchIdIssueAt === IdIssueOrganisationEnum.Other && (
                      <Input
                        className="mt-2 animate-in fade-in slide-in-from-top-1"
                        placeholder={t("enterYourIssuingAuthority")}
                        {...register("identityDetail.issueAtOther")}
                      />
                    )}
                    {errors.identityDetail?.issueAt && (
                      <p className="input-error-message">
                        {errors.identityDetail.issueAt.message}
                      </p>
                    )}
                  </Field>
                </>
              )}

              {renderSectionFields(FormSectionEnum.Identity)}
            </div>
          )}
          {(template.defaultMonasticSectionIncluded ||
            hasCustomFieldsForSection(FormSectionEnum.Monastic)) && (
            <div className="input-section pt-6 border-t">
              <h3 className="form-section-title">{t("monasticInformation")}</h3>
              {template.defaultMonasticSectionIncluded && (
                <>
                  <Field className="col-span-full">
                    <FieldLabel>{t("dharmaName")}</FieldLabel>
                    <Input
                      placeholder={t("enterDharmaName")}
                      {...register("monasticDetail.dharmaName")}
                    />
                  </Field>
                  <Field>
                    <FieldLabel>{t("ordinationStatus")}</FieldLabel>
                    <Controller
                      control={control}
                      name="monasticDetail.monasticRank"
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t("selectAnOrdinationStatus")} />
                          </SelectTrigger>
                          <SelectContent position="popper">
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Tỳ Kheo Ni"
                            >
                              {t("bhikkhuni")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Sadini"
                            >
                              Sadini
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Tu nữ"
                            >
                              {t("nun")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Cư sĩ nam"
                            >
                              {t("maleLayPractitioner")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Cư sĩ nữ"
                            >
                              {t("femaleLayPractitioner")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                  <Field>
                    <FieldLabel>{t("tradition")}</FieldLabel>
                    <Controller
                      control={control}
                      name="monasticDetail.monasticTradition"
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t("selectAMonasticTradition")} />
                          </SelectTrigger>
                          <SelectContent position="popper">
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Nam Tông"
                            >
                              {t("theravada")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Bắc Tông"
                            >
                              {t("mahayana")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Khất Sĩ"
                            >
                              {t("mendicantTradition")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Khác"
                            >
                              {t("other")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {watchTradition === MonasticTraditionEnum.Other && (
                      <Input
                        className="mt-2 animate-in fade-in slide-in-from-top-1"
                        placeholder={t("specifyYourTradition")}
                        {...register("monasticDetail.monasticTraditionOther")}
                      />
                    )}
                  </Field>
                  <Field className="">
                    <FieldLabel>{t("monastery")}</FieldLabel>
                    <Input
                      placeholder={t("enterTheNameOfYourMonasteryTempleOrNunnery")}
                      {...register("monasticDetail.currentMonastery")}
                    />
                  </Field>{" "}
                  <Field className="">
                    <FieldLabel>{t("yearsOfPractice")}</FieldLabel>
                    <Input
                      placeholder={t("enterYearsOfPractice")}
                      {...register("monasticDetail.yearsOfPractice")}
                      type="number"
                    />
                  </Field>
                </>
              )}
              {renderSectionFields(FormSectionEnum.Monastic)}
            </div>
          )}

          {(template.defaultRelationSectionIncluded ||
            hasCustomFieldsForSection(FormSectionEnum.Relation)) && (
            <div className="input-section pt-6 border-t">
              <h3 className="form-section-title">{t("contactInformation")}</h3>

              {template.defaultRelationSectionIncluded && (
                <>
                  <Field className="col-span-full">
                    <FieldLabel>
                      {t("emergencyContactName")}{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      placeholder={t("enterEmergencyContactName")}
                      {...register("relationDetail.fullName", {
                        required: t("emergencyContactNameIsRequired"),
                      })}
                    />{" "}
                    {errors.relationDetail?.fullName && (
                      <p className="input-error-message">
                        {errors.relationDetail.fullName.message}
                      </p>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel>
                      {t("emergencyContactPhoneNumber")}{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      placeholder={t("enterEmergencyContactPhoneNumber")}
                      {...register("relationDetail.phoneNumber", {
                        required:
                          t("emergencyContactPhoneNumberIsRequired"),
                      })}
                    />{" "}
                    {errors.relationDetail?.phoneNumber && (
                      <p className="input-error-message">
                        {errors.relationDetail.phoneNumber.message}
                      </p>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel>
                      {t("relationship")} <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      placeholder={t("enterRelationship")}
                      {...register("relationDetail.relationship", {
                        required:
                          t("relationshipToTheEmergencyContactIsRequired"),
                      })}
                    />{" "}
                    {errors.relationDetail?.relationship && (
                      <p className="input-error-message">
                        {errors.relationDetail.relationship.message}
                      </p>
                    )}
                  </Field>
                </>
              )}
              {renderSectionFields(FormSectionEnum.Relation)}
            </div>
          )}
          {(template.defaultRoutineSectionIncluded ||
            hasCustomFieldsForSection(FormSectionEnum.Routine)) && (
            <div className="input-section pt-6 border-t">
              <h3 className="form-section-title">{t("routineInformation")}</h3>

              {template.defaultRoutineSectionIncluded && (
                <>
                  <Field className="col-span-full">
                    <FieldLabel>
                      {t("dietaryRequirements")}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Controller
                      control={control}
                      name="routineDetail.dietaryRequirement"
                      rules={{
                        required:
                          t("dietaryRequirementsIsRequired"),
                      }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={(field.value as string) || ""}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t("selectADietaryPreference")} />
                          </SelectTrigger>
                          <SelectContent position="popper">
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Ăn chay"
                            >
                              {t("vegetarian")}
                            </SelectItem>
                            <SelectItem
                              className="hover:cursor-pointer"
                              value="Ăn thường"
                            >
                              {t("noDietaryPreference")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />{" "}
                    {errors.routineDetail?.dietaryRequirement && (
                      <p className="input-error-message">
                        {errors.routineDetail.dietaryRequirement.message}
                      </p>
                    )}
                  </Field>
                  <Field className="col-span-full">
                    <FieldLabel>
                      {t("foodAllergies")}{" "}
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Textarea
                      placeholder={t("enterFoodAllergies")}
                      {...register("routineDetail.foodAllergies", {
                        required:
                          t("foodAllergiesIsRequired"),
                      })}
                    />{" "}
                    {errors.routineDetail?.foodAllergies && (
                      <p className="input-error-message">
                        {errors.routineDetail.foodAllergies.message}
                      </p>
                    )}
                  </Field>
                  <div className="col-span-full flex items-center space-x-2">
                    <Controller
                      control={control}
                      name="routineDetail.medicalConditions"
                      render={({ field }) => (
                        <Switch
                          id="medicalConditions"
                          className="shrink-0 hover:cursor-pointer"
                          checked={!!field.value}
                          onCheckedChange={(checked) => {
                            field.onChange(checked);
                          }}
                        />
                      )}
                    />
                    <FieldLabel
                      htmlFor="medicalConditions"
                      className="cursor-pointer select-none"
                    >
                      {t("iHaveAHealthConditionTheOrganizersShouldKnowAbout")}
                    </FieldLabel>
                  </div>
                </>
              )}
              {renderSectionFields(FormSectionEnum.Routine)}
            </div>
          )}
          {/* Section: Dynamic Components */}
          {template.customizedComponents?.some(
            (comp) => comp.section === FormSectionEnum.Others,
          ) && (
            <div className="input-section pt-6 border-t">
              <h3 className="form-section-title">{t("additionalInformation")}</h3>
              <> {renderSectionFields(FormSectionEnum.Others)}</>
            </div>
          )}

          {template.commitmentMessages &&
            template.commitmentMessages.length > 0 && (
              <div className="col-span-full pt-6 border-t space-y-4">
                <h3 className="form-section-title">{t("participationCommitments")}</h3>
                <div className="space-y-2">
                  {template.commitmentMessages.map((msg) => (
                    <div key={msg.id} className="flex flex-col">
                      <div className="flex items-start space-x-2 p-2 pl-0 rounded-lg bg-muted/20">
                        <Controller
                          control={control}
                          name={
                            `commitments.${msg.id}` as unknown as Path<RegistrationFormValues>
                          }
                          rules={{
                            validate: (value) =>
                              value === true ||
                              t("youMustAgreeToThisCommitment"),
                          }}
                          render={({ field }) => (
                            <Checkbox
                              id={`commit-${msg.id}`}
                              className="mt-1"
                              checked={!!field.value}
                              onCheckedChange={field.onChange}
                            />
                          )}
                        />
                        <FieldLabel
                          htmlFor={`commit-${msg.id}`}
                          className="cursor-pointer font-normal leading-relaxed"
                        >
                          {msg.label}
                        </FieldLabel>
                      </div>
                      {errors.commitments?.[msg.id] && (
                        <span className="text-xs text-destructive">
                          {errors.commitments[msg.id]?.message}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          <div className="w-full justify-end flex">
            <Button
              size="lg"
              type="submit"
              className="hover:cursor-pointer uppercase font-sans"
              disabled={isPending || active === false}
            >
              {/* <Send /> */}
              {isPending ? t("processing") : t("register")}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
