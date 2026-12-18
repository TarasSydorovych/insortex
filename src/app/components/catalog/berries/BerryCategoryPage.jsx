import { GoogleAnalytics } from "@next/third-parties/google";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { berryCategory, berryEquipment, berryGroups, berryPath, berryPaths } from "../../../../lib/berryCatalog";
import { getCatalogData } from "../../../../lib/catalog";
import { getPublications } from "../../../../lib/publications";
import { catalogItems, imageUrls, localePath, pageMetadata, plainText } from "../../../../lib/seo";
import { localizedSlugs } from "../../../../utils/transliterate";
import { getTranslation } from "../../../i18n";
import StructuredData from "../../StructuredData";
import Header from "../../standartComponents/header";
import Footer from "../../standartComponents/footer";
import Breadcrumbs from "../Breadcrumbs";
import CatalogBrowser from "../CatalogBrowser";
import { equipmentProducts } from "../../main/homeRefresh/equipmentData";
import catalogStyles from "../catalog.module.css";
import BerryContactForm from "./BerryContactForm";
import berryCopy from "./copy";
import styles from "./berryCategory.module.css";

export function berryMetadata(lng, group) {
  const { parent, groups } = berryCopy[lng];
  const content = group ? groups[group.id] : parent;
  return pageMetadata(lng, berryPath(lng, group), {
    title: content.heading + " | INSORTEX",
    description: content.description,
    paths: berryPaths(group),
    images: [berryCategory.image],
  });
}

export default async function BerryCategoryPage({ lng, group }) {
  const { parent, groups, labels } = berryCopy[lng];
  const groupContent = group ? groups[group.id] : undefined;
  const content = groupContent ?? parent;
  const caseIds = (group ?? berryCategory).caseIds ?? [];
  const [{ products }, { t }, works] = await Promise.all([
    getCatalogData(),
    getTranslation(lng),
    caseIds.length ? getPublications("works") : [],
  ]);
  const localizedPath = berryPath(lng, group);
  const parentPath = localePath(lng, berryPath(lng));
  const breadcrumbs = [
    { name: t("mainLink"), path: localePath(lng) },
    { name: t("goToCatalog"), path: localePath(lng, "/catalog") },
    { name: parent.heading, path: parentPath },
  ];
  if (group) breadcrumbs.push({ name: content.name, path: localePath(lng, localizedPath) });

  const productSlugs = localizedSlugs(products, lng);
  const visibleProducts = equipmentProducts(products, berryCategory, group)
    .filter(product => productSlugs.has(String(product._id)));
  const cards = visibleProducts.map(product => ({
    _id: product._id,
    path: localePath(lng, "/product/" + productSlugs.get(String(product._id))),
    name: product.name,
    images: product.images,
    searchText: (product.name[lng] + " " + (plainText(product.shortDescription?.[lng]) ?? "")).toLocaleLowerCase(),
  }));
  const productsById = new Map(visibleProducts.map(product => [String(product._id), product]));
  const selection = groupContent?.selection.rows.map(([task, models, criteria]) => ({
    task,
    criteria,
    machines: models.flatMap(key => {
      const id = berryEquipment[key];
      const product = productsById.get(id);
      return product ? [{
        path: localePath(lng, "/product/" + productSlugs.get(id)),
        name: product.name[lng],
      }] : [];
    }),
  })).filter(row => row.machines.length) ?? [];
  const [checklistHeading, ...checklist] = groupContent?.checklist ?? [];
  const pageImage = group ? imageUrls(cards[0]?.images)?.[0] : berryCategory.image;
  const projects = caseIds.flatMap(id => {
    const record = works.find(item => item._id === id);
    const title = plainText(record?.translations?.[lng]?.title);
    return title ? [{ id, title, photo: imageUrls(record.photos)?.[0] }] : [];
  });

  return (
    <div className={catalogStyles.page}>
      <GoogleAnalytics gaId="G-DJMSC241E7" />
      <StructuredData
        lng={lng} t={t} path={localizedPath} name={content.heading} description={content.description}
        type="CollectionPage" items={catalogItems(visibleProducts, lng, productSlugs)}
        breadcrumbs={breadcrumbs} images={[pageImage]}
      />
      <Header t={t} lng={lng} languagePaths={berryPaths(group)} />
      <main className={catalogStyles.container}>
        <Breadcrumbs items={breadcrumbs} lng={lng} />
        <section className={styles.hero}>
          {!group && (
            <Image src={berryCategory.image} fill sizes="100vw" priority alt="" />
          )}
          <div className={styles.heroCopy}>
            <h1>{content.heading}</h1>
            <p>{content.intro}</p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#berry-contact">{labels.contactLink}<LuArrowRight aria-hidden="true" /></a>
              {group && <a className={styles.heroLink} href="#selection-guide">{labels.viewGuide}</a>}
            </div>
          </div>
        </section>

        {!group && (
          <section className={styles.section} aria-labelledby="berry-groups">
            <h2 id="berry-groups">{labels.chooseBerry}</h2>
            <ul className={styles.groupGrid}>
              {berryGroups.map(item => (
                <li key={item.id}>
                  <Link href={localePath(lng, berryPath(lng, item))} prefetch={false}>
                    <span><strong>{groups[item.id].name}</strong><span>{groups[item.id].summary}</span></span>
                    <LuArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.section} id="equipment" aria-labelledby="berry-equipment">
          <h2 id="berry-equipment">{labels.equipment}</h2>
          <CatalogBrowser lng={lng} products={cards} productHeading="h3" labels={{ empty: t("notProdInCat") }} />
        </section>

        {projects.length > 0 && (
          <section className={styles.section} aria-labelledby="berry-projects">
            <h2 id="berry-projects">{labels.projects}</h2>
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

        {groupContent && (
          <article id="selection-guide" className={styles.guide}>
            <div className={styles.guideCopy}>
              <h2>{groupContent.guideTitle}</h2>
              {groupContent.sections.map(([heading, ...paragraphs]) => (
                <section key={heading}>
                  <h3>{heading}</h3>
                  {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </section>
              ))}
              <section>
                <h3>{checklistHeading}</h3>
                <ul className={styles.checklist}>
                  {checklist.map(item => <li key={item}>{item}</li>)}
                </ul>
              </section>
              {selection.length > 0 && (
                <section>
                  <h3 id="berry-equipment-table">{groupContent.selection.title}</h3>
                  <div className={styles.tableWrap} tabIndex={0} role="region" aria-labelledby="berry-equipment-table">
                    <table aria-labelledby="berry-equipment-table">
                      <thead><tr>{labels.selectionColumns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                      <tbody>
                        {selection.map(({ task, machines, criteria }) => (
                          <tr key={task}>
                            <th scope="row">{task}</th>
                            <td>
                              <ul className={styles.tableEquipment}>
                                {machines.map(({ path, name }) => <li key={path}><Link href={path} prefetch={false}>{name}</Link></li>)}
                              </ul>
                            </td>
                            <td>{criteria}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
            <nav className={styles.related} aria-label={labels.chooseBerry}>
              <h3>{labels.chooseBerry}</h3>
              <ul>
                <li><Link href={parentPath} prefetch={false}>{parent.heading}</Link></li>
                {berryGroups.filter(item => item !== group).map(item => (
                  <li key={item.id}><Link href={localePath(lng, berryPath(lng, item))} prefetch={false}>{groups[item.id].name}</Link></li>
                ))}
              </ul>
              <div className={styles.sectionLinks}>
                <a href="#equipment">{labels.viewEquipment}</a>
                <a href="#berry-faq">FAQ</a>
              </div>
            </nav>
          </article>
        )}

        <section className={styles.faq} id="berry-faq" aria-labelledby="berry-faq-title">
          <h2 id="berry-faq-title">{labels.questions}</h2>
          <div className={styles.faqList}>
            {content.questions.map(([question, answer]) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.contact} id="berry-contact" tabIndex={-1} aria-labelledby="berry-contact-title">
          <div>
            <h2 id="berry-contact-title">{labels.contact}</h2>
            <p>{labels.contactDescription}</p>
            <a className={styles.contactPhone} href="tel:+380675771375">+38 (067) 577 13 75</a>
          </div>
          <BerryContactForm lng={lng} equipment={content.heading} labels={labels.form} />
        </section>
      </main>
      <Footer t={t} lng={lng} />
    </div>
  );
}
