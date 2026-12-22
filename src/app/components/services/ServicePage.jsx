import Image from "next/image";
import Link from "next/link";
import { LuArrowDown, LuArrowUpRight, LuPhone, LuClock } from "react-icons/lu";
import Header from "../standartComponents/header";
import Footer from "../standartComponents/footer";
import StructuredData, { organizationReference } from "../StructuredData";
import { getTranslation } from "../../i18n";
import { allServices, getService, serviceCopy, serviceMetadata } from "./catalog";
import { Breadcrumbs, CheckList, Faq, Process, QuoteSection, ServiceCards, ServiceGuide } from "./Parts";
import styles from "./services.module.css";

export { serviceMetadata };

export default async function ServicePage({ lng, slug }) {
  const { t } = await getTranslation(lng);
  const c = serviceCopy(lng);
  const service = getService(slug, lng);
  const seo = serviceMetadata(lng, slug);
  const path = `/services/${slug}`;
  const breadcrumbs = [
    { name: t("mainLink"), path: `/${lng}` },
    { name: c.services, path: `/${lng}/services` },
    { name: service.name, path: `/${lng}${path}` },
  ];
  const related = allServices(lng).filter(item => item.slug !== slug);

  return (
    <div className={styles.page}>
      <StructuredData lng={lng} t={t} path={path} name={seo.title} description={seo.description} breadcrumbs={breadcrumbs} images={[service.heroImage.src]}
        entity={{ "@type": "Service", name: service.heading, description: service.intro, serviceType: service.name, provider: organizationReference, areaServed: { "@type": "Country", name: "Ukraine" } }} />
      <Header t={t} lng={lng} />
      <main className={styles.container}>
        <Breadcrumbs items={breadcrumbs} label={c.breadcrumbs} />
        <section className={styles.hero} aria-labelledby="service-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>INSORTEX</p>
            <h1 id="service-title">{service.heading}</h1><p className={styles.lead}>{service.intro}</p>
            <div className={styles.actions}><a className={styles.primary} href="#quote">{c.quote}<LuArrowDown aria-hidden="true" /></a><a className={styles.secondary} href="tel:+380675771375"><LuPhone aria-hidden="true" />{c.call}</a></div>
            <ul className={styles.badges}><li>{c.location}</li><li>{c.quoteTime}</li></ul>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={service.heroImage}
              alt={service.name}
              style={{ objectFit: service.heroFit, objectPosition: service.heroPosition }}
              sizes="(max-width: 900px) 96vw, 49vw"
              priority
              placeholder="blur"
            />
          </div>
        </section>
        <nav className={styles.sectionNav} aria-label={service.name}><a href="#capabilities">{c.capabilities}</a><a href="#files">{c.files}</a><a href="#cost">{c.cost}</a><a href="#guide">{c.guideLabel}</a><a href="#faq">{c.faq}</a></nav>
        <section className={styles.section} id="capabilities" aria-labelledby="service-capabilities">
          <h2 className={styles.sectionTitle} id="service-capabilities">{c.capabilities}</h2>
          <div className={styles.twoColumns}>
            <div className={styles.panel}><h3>{service.materialHeading}</h3><dl className={styles.specList}>{service.materials.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.value}</dd></div>)}</dl>{service.materialNote && <p className={styles.note}>{service.materialNote}</p>}</div>
            <div className={styles.panel}><h3>{c.specs}</h3><dl className={styles.specList}>{service.specs.list.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></div>
          </div>
          <p className={styles.note}>{c.technicalNote}</p>
        </section>
        <section className={styles.section} id="files" aria-labelledby="service-files">
          <div className={styles.twoColumns}>
            <div className={styles.panel}><h2 className={styles.panelTitle} id="service-files">{c.files}</h2><CheckList items={service.specs.files} /></div>
            <div className={styles.panel}><h2 className={styles.panelTitle}>{c.applications}</h2><CheckList items={service.applications} /></div>
          </div>
        </section>
        <section className={styles.section} id="cost" aria-labelledby="service-cost">
          <h2 className={styles.sectionTitle} id="service-cost">{service.costHeading}</h2>
          <div className={styles.priceLayout}><div className={styles.panel}><p className={styles.bodyCopy}>{c.priceIntro}</p><CheckList items={service.priceFactors} /></div><div className={styles.timing}><div><LuClock aria-hidden="true" /><h3>{c.quoteTime}</h3><p>{c.quoteTimeNote}</p></div><div><h3>{c.turnaround}</h3><p>{c.turnaroundNote}</p></div></div></div>
        </section>
        <Process title={c.process} steps={service.process.steps} />
        <QuoteSection lng={lng} c={c} t={t} slug={slug} />
        <section className={styles.section} aria-labelledby="service-delivery"><div className={styles.twoColumns}><div className={styles.panel}><h2 className={styles.panelTitle} id="service-delivery">{service.delivery.title}</h2><CheckList items={service.delivery.items} /></div><div className={styles.panel}><h2 className={styles.panelTitle}>{c.why}</h2><CheckList items={service.why} /></div></div></section>
        <ServiceGuide guide={service.guide} lng={lng} />
        <Faq title={c.faq} questions={service.questions} />
        <section className={styles.section} aria-labelledby="service-related"><div className={styles.sectionHeading}><h2 className={styles.sectionTitle} id="service-related">{c.related}</h2><Link className={styles.textLink} href={`/${lng}/services`}>{c.services}<LuArrowUpRight aria-hidden="true" /></Link></div><ServiceCards services={related} lng={lng} compact /></section>
      </main>
      <Footer t={t} lng={lng} />
    </div>
  );
}
