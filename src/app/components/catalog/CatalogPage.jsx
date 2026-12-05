import { GoogleAnalytics } from "@next/third-parties/google";
import { equipmentCategories, equipmentCategoryPath, equipmentProductIds } from "../main/homeRefresh/equipmentData";
import { categoryProducts, categoryTrail } from "../../../lib/catalog";
import { catalogItems, plainText } from "../../../lib/seo";
import { sieveGuide, sieveModels, vibratingSievesSlug, walnutEquipmentCopy } from "../../../lib/catalogEquipmentCopy";
import { localizedSlugs } from "../../../utils/transliterate";
import StructuredData from "../StructuredData";
import Header from "../standartComponents/header";
import Footer from "../standartComponents/footer";
import Breadcrumbs from "./Breadcrumbs";
import CatalogBrowser from "./CatalogBrowser";
import VibratingSievesGuide, { VibratingSievesIntro } from "./VibratingSievesGuide";
import catalogCopy from "./catalogCopy";
import vibratingSievesOrderCopy from "./vibratingSievesOrderCopy";
import styles from "./catalog.module.css";

export default function CatalogPage({ categories, products, lng, t, selectedCategory }) {
  const copy = catalogCopy(lng);
  const categorySlugs = localizedSlugs(categories, lng);
  const productSlugs = localizedSlugs(products, lng);
  const ukrainianCategories = lng === "ua" ? categorySlugs : localizedSlugs(categories, "ua");
  const ukrainianProducts = lng === "ua" ? productSlugs : localizedSlugs(products, "ua");
  const guide = ukrainianCategories.get(String(selectedCategory?._id)) === vibratingSievesSlug
    ? sieveGuide[lng]
    : undefined;
  const order = guide ? vibratingSievesOrderCopy[lng] : undefined;
  const title = guide?.heading || selectedCategory?.name[lng] || copy.title;
  const trail = categoryTrail(categories, selectedCategory).filter(item => categorySlugs.has(String(item._id)));
  const breadcrumbs = [
    { name: t("mainLink"), path: `/${lng}` },
    { name: t("goToCatalog"), path: `/${lng}/catalog` },
    ...trail.map(item => ({ name: item.name[lng], path: `/${lng}/catalog/${categorySlugs.get(String(item._id))}` })),
  ];
  const visibleProducts = products
    .filter(product => productSlugs.has(String(product._id)))
    .map(product => {
      const correction = walnutEquipmentCopy(ukrainianProducts.get(String(product._id)), lng);
      if (!correction) return product;
      return {
        ...product,
        name: { ...product.name, [lng]: correction.name },
        shortDescription: { ...product.shortDescription, [lng]: correction.description },
      };
    });
  const displayedProducts = selectedCategory
    ? categoryProducts(visibleProducts, categories, selectedCategory)
    : visibleProducts;

  const productPath = id => "/" + lng + "/product/" + productSlugs.get(String(id));
  const productPaths = guide ? new Map(displayedProducts.map(product => [
    ukrainianProducts.get(String(product._id)), productPath(product._id),
  ])) : undefined;
  const numberFormat = new Intl.NumberFormat(lng === "ua" ? "uk" : lng);
  const models = guide ? sieveModels.flatMap(model => {
    const record = displayedProducts.find(product => ukrainianProducts.get(String(product._id)) === model.slug);
    if (!record) return [];
    const id = String(record._id);
    return [{
      id,
      key: model.key,
      name: record.name[lng],
      path: productPath(id),
      capacity: guide.upTo + " " + numberFormat.format(model.capacity) + " " + guide.mass,
      dimensions: model.dimensions + " " + guide.length,
    }];
  }) : [];
  const modelsById = new Map(models.map(model => [model.id, model]));
  const visibleIds = new Set(visibleProducts.map(product => String(product._id)));
  const industryNavigation = equipmentCategories.map(category => ({
    id: category.id,
    name: category.names[lng],
    path: `/${lng}${equipmentCategoryPath(lng, category)}`,
    depth: 0,
    count: equipmentProductIds(category).filter(id => visibleIds.has(id)).length,
  }));
  const typeNavigation = categories.filter(item => categorySlugs.has(String(item._id))).map(category => ({
    id: String(category._id),
    name: category.name[lng],
    path: `/${lng}/catalog/${categorySlugs.get(String(category._id))}`,
    depth: categoryTrail(categories, category).length - 1,
    count: categoryProducts(visibleProducts, categories, category).length,
  }));
  const cards = displayedProducts.map(product => ({
    _id: product._id,
    path: productPath(product._id),
    name: product.name,
    images: product.images,
    note: modelsById.get(String(product._id))?.capacity,
    purpose: order?.cardUses[modelsById.get(String(product._id))?.key],
    priceLabel: order?.price,
    searchText: `${product.name[lng]} ${plainText(product.shortDescription?.[lng]) || ""}`.toLocaleLowerCase(),
  }));
  const description = selectedCategory?.longdesc?.[lng];
  const path = selectedCategory ? `/catalog/${categorySlugs.get(String(selectedCategory._id))}` : "/catalog";

  return (
    <div className={styles.page}>
      <GoogleAnalytics gaId="G-DJMSC241E7" />
      <StructuredData
        lng={lng} t={t} path={path} name={title}
        description={guide?.description || selectedCategory?.ceodescriptions?.[lng] || description}
        type="CollectionPage" items={catalogItems(displayedProducts, lng, productSlugs)} breadcrumbs={breadcrumbs}
      />
      <Header t={t} lng={lng} />
      <main className={styles.container}>
        <Breadcrumbs items={breadcrumbs} lng={lng} />
        <div className={styles.heading}>
          <h1>{title}</h1>
          {guide && <VibratingSievesIntro guide={guide} canCompare={models.length > 0} />}
        </div>
        <CatalogBrowser
          key={path} lng={lng} products={cards} categories={[...industryNavigation, ...typeNavigation]} selectedId={selectedCategory?._id}
          labels={{ categories: t("forCatalogCat"), all: t("forCatalogAllProd"), empty: t("notProdInCat") }}
        />
        {guide ? <VibratingSievesGuide lng={lng} guide={guide} models={models} order={order} productPaths={productPaths} /> : plainText(description) && (
          <section className={styles.categoryDescription} aria-label={copy.categoryDetails}>
            <div className={styles.richText} dangerouslySetInnerHTML={{ __html: description.replace(/<(\/?)h1(\s|>)/gi, "<$1h2$2") }} />
          </section>
        )}
      </main>
      <Footer t={t} lng={lng} />
    </div>
  );
}
