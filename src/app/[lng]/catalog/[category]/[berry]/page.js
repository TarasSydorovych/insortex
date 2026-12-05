import { notFound } from "next/navigation";
import { berryCategory, berryGroups } from "../../../../../lib/berryCatalog";
import BerryCategoryPage, { berryMetadata } from "../../../../components/catalog/berries/BerryCategoryPage";
import EquipmentCollectionPage, { equipmentCollectionMetadata } from "../../../../components/catalog/EquipmentCollectionPage";
import { equipmentCategoryForSlug } from "../../../../components/main/homeRefresh/equipmentData";
import "../../../../components/font/FuturaPT/stylesheet.css";
import "../../../../components/font/monrope/stylesheet.css";

function resolveGroup(lng, categorySlug, groupSlug) {
  const category = equipmentCategoryForSlug(lng, categorySlug);
  if (!category) notFound();
  const isBerry = category.slugs[lng] === berryCategory.slugs[lng];
  const groups = isBerry ? berryGroups : category.groups;
  const group = groups?.find(item => item.slugs[lng] === groupSlug);
  if (!group) notFound();
  return { category, group, isBerry };
}

export async function generateMetadata({ params }) {
  const { lng, category: categorySlug, berry: groupSlug } = await params;
  const { category, group, isBerry } = resolveGroup(lng, categorySlug, groupSlug);
  return isBerry ? berryMetadata(lng, group) : equipmentCollectionMetadata(lng, category, group);
}

export default async function EquipmentGroup({ params }) {
  const { lng, category: categorySlug, berry: groupSlug } = await params;
  const { category, group, isBerry } = resolveGroup(lng, categorySlug, groupSlug);
  return isBerry ? <BerryCategoryPage lng={lng} group={group} /> :
    <EquipmentCollectionPage lng={lng} category={category} group={group} />;
}
