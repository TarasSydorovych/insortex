import Link from "next/link";
import { LuArrowLeft, LuPlus } from "react-icons/lu";
import { sections } from "./sections";
import css from "./admin.module.css";

export default function AdminPageHeader({ title, section, editor = false }) {
  const item = sections.find(({ href }) => href === `/admin/${section}`);

  return (
    <header className={css.pageHeader}>
      {editor && (
        <Link className={css.backLink} href={item.href}>
          <LuArrowLeft aria-hidden="true" /> {item.backLabel}
        </Link>
      )}
      <div className={css.pageHeading}>
        <h1>{title || item.title}</h1>
        {!editor && (
          <Link className={css.primaryButton} href={`${item.href}/add`}>
            <LuPlus aria-hidden="true" /> {item.createLabel}
          </Link>
        )}
      </div>
    </header>
  );
}
