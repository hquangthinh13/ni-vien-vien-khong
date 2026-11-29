import { createRegistrationFormSchema } from "../src/features/courseRegistration/ui/form/schema";
import assert from "node:assert/strict";
import { createAppTranslator } from "../src/i18n/translator";
import getMenuConfig from "../src/shared/lib/menu-config";
import { normalizeLocale } from "../src/types/locale";

const feature = {
  home: { vi: "Về trang chính", en: "Homepage" },
  itemCount: { vi: "{count} mục", en: "{count, plural, one {# item} other {# items}}" },
};

const vi = createAppTranslator("vi", feature);
const en = createAppTranslator("en", feature);
assert.equal(vi("home"), "Về trang chính");
assert.equal(en("home"), "Homepage");
assert.equal(vi("back"), "Quay lại");
assert.equal(en("back"), "Back");
assert.equal(vi("itemCount", { count: 2 }), "2 mục");
assert.equal(en("itemCount", { count: 1 }), "1 item");
assert.equal(en("itemCount", { count: 2 }), "2 items");
assert.equal(normalizeLocale("invalid"), "vi");
assert.equal(normalizeLocale(undefined), "vi");

const links = (items: ReturnType<typeof getMenuConfig>): string[] =>
  items.flatMap((item) => item.href ? [item.href] : links(item.items ?? []));
assert.deepEqual(links(getMenuConfig("vi")), links(getMenuConfig("en")));
assert.ok(links(getMenuConfig("en")).includes("/introduction/past-and-present"));
assert.equal(getMenuConfig("en")[0].title, "About");

const registration = {
  firstTimeRegistered: true,
  basic: { fullName: "Test", dob: "2000-01-01", gender: "Female", phoneNumber: "0123456789", haveZalo: false },
  identityDetail: { issueAt: "Bộ Công An" },
  monasticDetail: {},
  relationDetail: {},
  routineDetail: { dietaryRequirement: "Ăn chay" },
  otherDetail: {},
  commitments: {},
  dynamicOthers: {},
};
for (const locale of ["vi", "en"] as const) {
  const schema = createRegistrationFormSchema(locale);
  assert.deepEqual(schema.parse(registration), registration);
  const invalid = schema.safeParse({ ...registration, basic: { ...registration.basic, dob: "" } });
  assert.equal(invalid.success, false);
  assert.equal(invalid.error?.issues[0].message, locale === "vi"
    ? "Ngày sinh là thông tin bắt buộc"
    : "Date of birth is required");
}
