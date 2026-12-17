import Link from "next/link";
import { LuArrowRight, LuPlus } from "react-icons/lu";
import { sections } from "../components/admin/sections";
import css from "../components/admin/admin.module.css";

export default function AdminHomePage() {
  return (
    <>
      <header className={css.overviewHeader}>
        <h1>Керування сайтом</h1>
        <p>
          Оновлюйте каталог обладнання, публікуйте статті й додавайте
          реалізовані проєкти.
        </p>
      </header>
      <div className={css.overviewGrid}>
        {sections.map(
          ({ href, title, description, createLabel, icon: Icon }) => (
            <article key={href} className={css.overviewCard}>
              <span className={css.sectionIcon}>
                <Icon aria-hidden="true" />
              </span>
              <h2>
                <Link href={href}>
                  {title}
                  <LuArrowRight aria-hidden="true" />
                </Link>
              </h2>
              <p>{description}</p>
              <Link className={css.secondaryButton} href={`${href}/add`}>
                <LuPlus aria-hidden="true" /> {createLabel}
              </Link>
            </article>
          ),
        )}
      </div>
    </>
  );
}
