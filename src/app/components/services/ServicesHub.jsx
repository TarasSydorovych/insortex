import Image from "next/image";
import { LuArrowDown, LuPhone, LuClock } from "react-icons/lu";
import Header from "../standartComponents/header";
import Footer from "../standartComponents/footer";
import StructuredData from "../StructuredData";
import { getTranslation } from "../../i18n";
import { allServices, hubMetadata, serviceCopy, serviceGuide } from "./catalog";
import { Breadcrumbs, Faq, Process, QuoteSection, ServiceCards, ServiceGuide } from "./Parts";
import styles from "./services.module.css";

export { hubMetadata };

export default async function ServicesHub({ lng }) {
  const { t } = await getTranslation(lng);
  const c = serviceCopy(lng);
  const services = allServices(lng);
  const featured = services[0];
  const seo = hubMetadata(lng);
  const breadcrumbs = [{ name: t("mainLink"), path: `/${lng}` }, { name: c.services, path: `/${lng}/services` }];
  return (
    <div className={styles.page}>
      <StructuredData lng={lng} t={t} path="/services" name={seo.title} description={seo.description} type="CollectionPage" images={[featured.image.src]} breadcrumbs={breadcrumbs} items={services.map(service => ({ name: service.name, path: `/services/${service.slug}` }))} />
      <Header t={t} lng={lng} />
      <main className={styles.container}>
        <Breadcrumbs items={breadcrumbs} label={c.breadcrumbs} />
        <section className={styles.hero} aria-labelledby="services-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>INSORTEX</p>
            <h1 id="services-title">{c.hubHeading}</h1>
            <p className={styles.lead}>{c.hubIntro}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#services">{c.choose}<LuArrowDown aria-hidden="true" /></a>
              <a className={styles.secondary} href="#quote">{c.quote}</a>
            </div>
            <ul className={styles.badges}><li>{c.location}</li><li>{c.quoteTime}</li></ul>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={featured.image}
              alt={featured.name}
              style={{ objectFit: "cover", objectPosition: featured.imagePosition }}
              sizes="(max-width: 900px) 96vw, 49vw"
              placeholder="blur"
              priority
            />
          </div>
        </section>
        <section className={styles.section} id="services" aria-labelledby="services-list"><h2 className={styles.sectionTitle} id="services-list">{c.choose}</h2><ServiceCards services={services} lng={lng} /></section>
        <ServiceGuide guide={serviceGuide("hub", lng)} lng={lng} />
        <section className={styles.section} aria-labelledby="services-cost"><h2 className={styles.sectionTitle} id="services-cost">{c.cost}</h2><div className={styles.priceLayout}><div className={styles.panel}><p className={styles.bodyCopy}>{c.priceIntro}</p><a className={styles.textLink} href="#quote">{c.quote}<LuArrowDown aria-hidden="true" /></a><a className={styles.contactPhone} href="tel:+380675771375"><LuPhone aria-hidden="true" />+38 (067) 577 13 75</a></div><div className={styles.timing}><div><LuClock aria-hidden="true" /><h3>{c.quoteTime}</h3><p>{c.quoteTimeNote}</p></div><div><h3>{c.turnaround}</h3><p>{c.turnaroundNote}</p></div></div></div></section>
        <Process title={c.process} steps={featured.process.steps} />
        <QuoteSection lng={lng} c={c} t={t} />
        <Faq questions={c.commonFaq} title={c.faq} />
      </main>
      <Footer t={t} lng={lng} />
    </div>
  );
}
