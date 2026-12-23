import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuChevronRight, LuCheck, LuMail, LuPhone, LuMapPin, LuClock } from "react-icons/lu";
import QuoteForm from "./QuoteForm";
import { allServices, quoteOptions } from "./catalog";
import styles from "./services.module.css";

export function Breadcrumbs({ items, label }) {
  return <nav className={styles.breadcrumbs} aria-label={label}><ol>{items.map((item, index) => (
    <li key={item.path}>{index > 0 && <LuChevronRight aria-hidden="true" />}{index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}</li>
  ))}</ol></nav>;
}
export function ServiceCards({ services, lng, compact = false }) {
  return <div className={compact ? styles.relatedCards : styles.serviceCards}>{services.map(service => (
    <Link className={styles.serviceCard} href={`/${lng}/services/${service.slug}`} key={service.slug}>
      <div className={styles.cardImage}>
        <Image
          src={service.image}
          alt={service.name}
          style={{ objectFit: "cover", objectPosition: service.imagePosition }}
          sizes={compact ? "(max-width: 620px) 96vw, 32vw" : "(max-width: 700px) 96vw, 49vw"}
        />
      </div>
      <div className={styles.cardCopy}><h3>{service.name}<span aria-hidden="true"><LuArrowUpRight /></span></h3>{!compact && <p>{service.description}</p>}</div>
    </Link>
  ))}</div>;
}
export function Process({ steps, title }) {
  return <section className={styles.section} aria-labelledby="service-process"><h2 className={styles.sectionTitle} id="service-process">{title}</h2><ol className={styles.process}>{steps.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></section>;
}
export function Faq({ questions, title }) {
  return <section className={styles.section} id="faq" aria-labelledby="service-faq"><h2 className={styles.sectionTitle} id="service-faq">{title}</h2><div className={styles.faq}>{questions.map(([question, answer]) => <details key={question}><summary>{question}<LuChevronRight aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>;
}
export function ServiceGuide({ guide, lng }) {
  const services = allServices(lng);
  return (
    <section className={styles.section} id="guide" aria-labelledby="service-guide">
      <h2 className={styles.sectionTitle} id="service-guide">{guide.title}</h2>
      <div className={styles.guideGrid}>
        {guide.sections.map(section => (
          <div className={`${styles.panel} ${styles.guidePanel}`} key={section.heading}>
            <h3>{section.heading}</h3>
            <div className={styles.guideText}>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            {section.related.length > 0 && <ul className={styles.guideLinks}>{section.related.map(slug => {
              const service = services.find(item => item.slug === slug);
              return <li key={slug}><Link className={styles.textLink} href={`/${lng}/services/${slug}`}>{service.name}<LuArrowUpRight aria-hidden="true" /></Link></li>;
            })}</ul>}
          </div>
        ))}
      </div>
    </section>
  );
}
export function CheckList({ items }) {
  return <ul className={styles.checkList}>{items.map(item => <li key={item}><LuCheck aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}
export function QuoteSection({ lng, c, t, slug }) {
  const services = quoteOptions(lng);
  const title = slug ? services.find(service => service.slug === slug).name : c.services;
  const mail = `mailto:insortex@gmail.com?subject=${encodeURIComponent(`${c.quoteFor}: ${title}`)}`;
  return (
    <section className={styles.quoteSection} id="quote" aria-labelledby="service-quote">
      <div className={styles.quoteCopy}>
        <p className={styles.eyebrow}>INSORTEX</p>
        <h2 id="service-quote">{c.quoteHeading}</h2><p>{c.quoteText}</p>
        <div className={styles.contactLinks}>
          <a href="tel:+380675771375"><LuPhone aria-hidden="true" /><span>+38 (067) 577 13 75</span></a>
          <a href={mail}><LuMail aria-hidden="true" /><span>{c.emailDrawing}<small>insortex@gmail.com</small></span></a>
          <Link href={`/${lng}/contact`}><LuMapPin aria-hidden="true" /><span>{t("realAdres")}</span></Link>
          <p><LuClock aria-hidden="true" /><span>{c.hours}</span></p>
        </div>
        <p className={styles.responseTime}>{c.quoteTime}</p>
        <div className={styles.trustLinks}><Link href={`/${lng}/about`}>{c.about}<LuArrowUpRight aria-hidden="true" /></Link><Link href={`/${lng}/contact`}>{c.contact}<LuArrowUpRight aria-hidden="true" /></Link></div>
      </div>
      <QuoteForm key={slug || "hub"} lng={lng} labels={c} services={services} selectedSlug={slug} />
    </section>
  );
}
