import { GoogleAnalytics } from "@next/third-parties/google";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { getCatalogData } from "../../../lib/catalog";
import { walnutEquipmentCopy } from "../../../lib/catalogEquipmentCopy";
import { getPublications } from "../../../lib/publications";
import { catalogItems, imageUrls, localePath, pageMetadata, plainText } from "../../../lib/seo";
import { localizedSlugs } from "../../../utils/transliterate";
import { getTranslation } from "../../i18n";
import StructuredData from "../StructuredData";
import Header from "../standartComponents/header";
import Footer from "../standartComponents/footer";
import Breadcrumbs from "./Breadcrumbs";
import CatalogBrowser from "./CatalogBrowser";
import BerryContactForm from "./berries/BerryContactForm";
import styles from "./berries/berryCategory.module.css";
import catalogStyles from "./catalog.module.css";
import equipmentCollectionCopy from "./equipmentCollectionCopy";
import {
  equipmentCategoryHasContent, equipmentCategoryPath, equipmentCategoryPaths,
  equipmentProductIds, equipmentProjectIds,
} from "../main/homeRefresh/equipmentData";

export async function equipmentCollectionMetadata(lng, category, group) {
  const selection = group ?? category;
  const path = equipmentCategoryPath(lng, category, group);
  const [{ products }, works] = await Promise.all([
    getCatalogData(),
    equipmentProjectIds(selection).length ? getPublications("works") : [],
  ]);
  const metadata = pageMetadata(lng, path, {
    title: `${selection.names[lng]} | INSORTEX`,
    paths: equipmentCategoryPaths(category, group),
    images: category.image ? [category.image] : undefined,
  });
  if (!equipmentCategoryHasContent(selection, products, works)) {
    metadata.robots = { index: false, follow: true };
  }
  return metadata;
}

export default async function EquipmentCollectionPage({ lng, category, group }) {
  const selection = group ?? category;
  const heading = selection.names[lng];
  const copy = equipmentCollectionCopy(lng, category, group);
  const projectIds = equipmentProjectIds(selection);
  const [{ products }, { t }, works] = await Promise.all([
    getCatalogData(),
    getTranslation(lng),
    projectIds.length ? getPublications("works") : [],
  ]);
  const path = equipmentCategoryPath(lng, category, group);
  const paths = equipmentCategoryPaths(category, group);
  const breadcrumbs = [
    { name: t("mainLink"), path: localePath(lng) },
    { name: t("goToCatalog"), path: localePath(lng, "/catalog") },
    { name: category.names[lng], path: localePath(lng, equipmentCategoryPath(lng, category)) },
  ];
  if (group) breadcrumbs.push({ name: heading, path: localePath(lng, path) });

  const productSlugs = localizedSlugs(products, lng);
  const ukrainianSlugs = lng === "ua" ? productSlugs : localizedSlugs(products, "ua");
  const byId = new Map(products.map(product => [String(product._id), product]));
  const visibleProducts = equipmentProductIds(selection).flatMap(id => {
    const product = byId.get(id);
    if (!productSlugs.has(id) || !product) return [];
    const correction = walnutEquipmentCopy(ukrainianSlugs.get(id), lng);
    return [correction ? { ...product, name: { ...product.name, [lng]: correction.name } } : product];
  });
  const cards = visibleProducts.map(product => ({
    _id: product._id,
    path: localePath(lng, "/product/" + productSlugs.get(String(product._id))),
    name: product.name,
    images: product.images,
    searchText: `${product.name[lng]} ${plainText(product.shortDescription?.[lng]) ?? ""}`.toLocaleLowerCase(),
  }));
  const pageImage = category.image ?? imageUrls(cards[0]?.images)?.[0];
  const projects = projectIds.flatMap(id => {
    const project = works.find(item => String(item._id) === id);
    const title = plainText(project?.translations?.[lng]?.title);
    return title ? [{ id, title, photo: imageUrls(project.photos)?.[0] }] : [];
  });

  return (
    <div className={catalogStyles.page}>
      <GoogleAnalytics gaId="G-DJMSC241E7" />
      <StructuredData
        lng={lng} t={t} path={path} name={heading} type="CollectionPage"
        items={catalogItems(visibleProducts, lng, productSlugs)} breadcrumbs={breadcrumbs} images={[pageImage]}
      />
      <Header t={t} lng={lng} languagePaths={paths} />
      <main className={catalogStyles.container}>
        <Breadcrumbs items={breadcrumbs} lng={lng} />
        <section className={styles.hero}>
          {pageImage && <Image src={pageImage} fill sizes="100vw" priority alt="" />}
          <div className={styles.heroCopy}>
            <h1>{heading}</h1>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#collection-contact">
                {copy.contactLink}<LuArrowRight aria-hidden="true" />
              </a>
              {cards.length > 0 && <a className={styles.heroLink} href="#equipment">{copy.viewEquipment}</a>}
            </div>
          </div>
        </section>
        {!group && category.groups?.length > 0 && (
          <section className={styles.section} aria-labelledby="collection-groups">
            <h2 id="collection-groups">{copy.groups}</h2>
            <ul className={styles.groupGrid} style={{ "--group-columns": category.groups.length }}>
              {category.groups.map(child => {
                const summary = copy.subcategories[child.slugs.en]?.summary;
                return (
                  <li key={child.slugs.ua}>
                    <Link href={localePath(lng, equipmentCategoryPath(lng, category, child))} prefetch={false}>
                      <span>
                        <strong>{child.names[lng]}</strong>
                        {summary && <span>{summary}</span>}
                      </span>
                      <LuArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        <section className={styles.section} id="equipment" aria-labelledby="collection-equipment">
          <h2 id="collection-equipment">{copy.equipment}</h2>
          {cards.length > 0
            ? <CatalogBrowser lng={lng} products={cards} productHeading="h3" labels={{ empty: copy.empty }} />
            : <div className={catalogStyles.empty}><p>{copy.empty}</p></div>}
        </section>
        {projects.length > 0 && (
          <section className={styles.section} aria-labelledby="collection-projects">
            <h2 id="collection-projects">{copy.projects}</h2>
            <ul className={styles.projectGrid}>
              {projects.map(({ id, title, photo }) => (
                <li key={id}>
                  <Link href={localePath(lng, "/works/" + id)} prefetch={false}>
                    {photo && (
                      <div className={styles.projectImage}>
                        <Image src={photo} fill sizes="(max-width: 600px) 94vw, (max-width: 950px) 46vw, 30vw" alt="" />
                      </div>
                    )}
                    <span className={styles.projectTitle}>{title}<LuArrowRight aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className={styles.contact} id="collection-contact" tabIndex={-1} aria-labelledby="collection-contact-title">
          <div>
            <h2 id="collection-contact-title">{copy.contact}</h2>
            <p>{copy.contactDescription}</p>
            <a className={styles.contactPhone} href="tel:+380675771375">+38 (067) 577 13 75</a>
          </div>
          <BerryContactForm equipment={heading} lng={lng} labels={copy.form} labelledBy="collection-contact-title" />
        </section>
      </main>
      <Footer t={t} lng={lng} />
    </div>
  );
}
