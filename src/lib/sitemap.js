import { berryCategory, berryGroups, berryPaths } from "./berryCatalog";
import { languages } from "../app/i18n/settings";
import { equipmentCategories, equipmentCategoryHasContent, equipmentCategoryPaths } from "../app/components/main/homeRefresh/equipmentData";
import { isoDate, languageTag, localePath, siteUrl, slugPaths, translatedRecordPaths } from "./seo";

const siteUpdatedOn = "2026-11-21";
const equipmentUpdatedOn = "2026-12-01";

export const staticSitemapPaths = [
  "", "/about", "/catalog", "/works", "/blog", "/contact",
  "/services", "/services/frezerna-porizka-chpu", "/services/gnuttya-rubka-valcyuvannya",
  "/services/lazerna-porizka-metalu-poltava", "/services/zvaryuvannya",
  "/partners", "/partners/bibp", "/partners/ozontech",
  "/financing", "/financing/edilo", "/financing/weagro",
];

function localizedEntries(paths, record) {
  const entries = Object.entries(paths);
  if (!entries.length) return [];
  const alternates = Object.fromEntries(entries.map(([lng, path]) => [languageTag(lng), siteUrl(path)]));
  alternates["x-default"] = siteUrl(paths.ua ?? paths.en ?? entries[0][1]);
  const modified = isoDate(record?.updatedAt) ?? isoDate(record?.createdAt);
  const lastModified = modified && modified > siteUpdatedOn ? modified : siteUpdatedOn;
  return entries.map(([, path]) => ({
    url: siteUrl(path),
    alternates: { languages: alternates },
    lastModified,
  }));
}

export function sitemapEntries({ products, categories, blogs, works }) {
  return [
    ...staticSitemapPaths.flatMap(path => localizedEntries(
      Object.fromEntries(languages.map(lng => [lng, localePath(lng, path)])),
    )),
    ...[undefined, ...berryGroups].flatMap(group => localizedEntries(berryPaths(group), berryCategory)),
    ...equipmentCategories.filter(category => category.id !== "berries").flatMap(category => (
      [undefined, ...(category.groups ?? [])]
        .filter(group => equipmentCategoryHasContent(group ?? category, products, works))
        .flatMap(group => localizedEntries(equipmentCategoryPaths(category, group), { updatedAt: equipmentUpdatedOn }))
    )),
    ...categories.flatMap(record => localizedEntries(slugPaths("catalog", record, categories), record)),
    ...products.flatMap(record => localizedEntries(slugPaths("product", record, products), record)),
    ...blogs.flatMap(record => localizedEntries(
      translatedRecordPaths(`/blog/${record._id}`, record.translations), record,
    )),
    ...works.flatMap(record => localizedEntries(
      translatedRecordPaths(`/works/${record._id}`, record.translations), record,
    )),
  ];
}
