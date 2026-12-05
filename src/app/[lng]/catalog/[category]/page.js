import { notFound } from "next/navigation";
import { berryCategory } from "../../../../lib/berryCatalog";
import BerryCategoryPage, { berryMetadata } from "../../../components/catalog/berries/BerryCategoryPage";
import EquipmentCollectionPage, { equipmentCollectionMetadata } from "../../../components/catalog/EquipmentCollectionPage";
import { equipmentCategoryForSlug } from "../../../components/main/homeRefresh/equipmentData";
import { catalogRecord, getCatalogData } from "../../../../lib/catalog";
import { pageMetadata, slugPaths } from "../../../../lib/seo";
import { sieveGuide, vibratingSievesSlug } from "../../../../lib/catalogEquipmentCopy";
import { getTranslation } from "../../../i18n";
import CatalogPage from "../../../components/catalog/CatalogPage";
import "../../../components/font/FuturaPT/stylesheet.css";
import "../../../components/font/monrope/stylesheet.css";

export async function generateMetadata({ params }) {
  const { lng, category } = await params;
  if (category === berryCategory.slugs[lng]) return berryMetadata(lng);
  const equipmentCategory = equipmentCategoryForSlug(lng, category);
  if (equipmentCategory) return equipmentCollectionMetadata(lng, equipmentCategory);
  const { categories } = await getCatalogData();
  const record = catalogRecord(categories, lng, category);
  if (!record) return { title: "Category not found", robots: { index: false, follow: true } };
  const paths = slugPaths("catalog", record, categories);
  const guide = paths.ua === "/ua/catalog/" + vibratingSievesSlug ? sieveGuide[lng] : undefined;
  return pageMetadata(lng, `/catalog/${category}`, {
    title: guide?.title || record.seotitle?.[lng] || record.name[lng],
    description: guide?.description || record.ceodescriptions?.[lng] || record.longdesc?.[lng],
    paths,
    images: record.image ? [record.image] : [],
  });
}

export default async function CategoryPage({ params }) {
  const { lng, category } = await params;
  if (category === berryCategory.slugs[lng]) return <BerryCategoryPage lng={lng} />;
  const equipmentCategory = equipmentCategoryForSlug(lng, category);
  if (equipmentCategory) return <EquipmentCollectionPage lng={lng} category={equipmentCategory} />;
  const { categories, products } = await getCatalogData();
  const selectedCategory = catalogRecord(categories, lng, category);
  if (!selectedCategory) notFound();
  const { t } = await getTranslation(lng);
  return <CatalogPage categories={categories} products={products} selectedCategory={selectedCategory} lng={lng} t={t} />;
}
