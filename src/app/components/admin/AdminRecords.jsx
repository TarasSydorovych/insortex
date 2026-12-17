import Link from "next/link";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import css from "./admin.module.css";

export default function AdminRecords({
  title,
  rows,
  detailLabel,
  status,
  error,
  onDelete,
}) {
  if (status === "loading") {
    return (
      <p className={css.messagePanel} role="status">
        Завантажуємо записи…
      </p>
    );
  }
  if (error) {
    return (
      <p className={`${css.messagePanel} ${css.errorMessage}`} role="alert">
        {error}
      </p>
    );
  }
  if (!rows.length) {
    return (
      <p className={css.messagePanel} role="status">
        Записів поки немає.
      </p>
    );
  }

  return (
    <div className={css.tablePanel}>
      <table className={css.table} aria-label={title} role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              Назва (UA)
            </th>
            {detailLabel && (
              <th scope="col" role="columnheader">
                {detailLabel}
              </th>
            )}
            <th scope="col" role="columnheader">
              Дії
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ id, name, detail, href }) => (
            <tr key={id} role="row">
              <th scope="row" role="rowheader">
                <Link href={href}>{name}</Link>
              </th>
              {detailLabel && (
                <td role="cell">
                  <span className={css.detailLabel} aria-hidden="true">
                    {detailLabel}
                  </span>
                  {detail || "—"}
                </td>
              )}
              <td role="cell">
                <div className={css.rowActions}>
                  <Link
                    className={css.secondaryButton}
                    href={href}
                    aria-label={`Редагувати «${name}»`}
                  >
                    <LuPencil aria-hidden="true" /> Редагувати
                  </Link>
                  <button
                    className={css.dangerButton}
                    type="button"
                    onClick={() => onDelete(id)}
                    aria-label={`Видалити «${name}»`}
                  >
                    <LuTrash2 aria-hidden="true" /> Видалити
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
