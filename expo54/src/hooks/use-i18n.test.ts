import { matchLocale } from "./use-i18n";

test("exact matches", () => {
  expect(matchLocale(["es"])).toEqual("es");
  expect(matchLocale(["pt-BR"])).toEqual("pt-BR");
  expect(matchLocale(["zh-Hans"])).toEqual("zh-Hans");
});

test("regional tags fall back to the base language", () => {
  expect(matchLocale(["es-AR"])).toEqual("es");
  expect(matchLocale(["es-419"])).toEqual("es");
  expect(matchLocale(["es-ES"])).toEqual("es");
  expect(matchLocale(["fr-CA"])).toEqual("fr");
  expect(matchLocale(["de-DE"])).toEqual("de");
  expect(matchLocale(["zh-Hans-CN"])).toEqual("zh-Hans");
});

test("preference order is respected", () => {
  expect(matchLocale(["xx-YY", "es-MX", "fr"])).toEqual("es");
  expect(matchLocale(["fr-FR", "es"])).toEqual("fr");
});

test("unsupported or empty falls back to english", () => {
  expect(matchLocale([])).toEqual("en");
  expect(matchLocale(["xx-YY"])).toEqual("en");
  expect(matchLocale(["_test"])).toEqual("en");
});
