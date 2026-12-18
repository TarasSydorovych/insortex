import { LuX } from "react-icons/lu";
import {
  catalogPlacementKey,
  equipmentCategories,
} from "../main/homeRefresh/equipmentData";
import css from "./admin.module.css";

const placementNames = new Map(equipmentCategories.flatMap(category => [
  [category.id, category.names.ua],
  ...(category.groups ?? []).map(group => [
    catalogPlacementKey(category, group),
    `${category.names.ua} → ${group.names.ua}`,
  ]),
]));

export default function ProductCatalogFields({
  categories,
  category,
  placements,
  onCategoryChange,
  onPlacementsChange,
  disabled,
}) {
  const selected = new Set(placements);

  return (
    <section className={css.formSection} aria-labelledby="product-catalog-heading">
      <h2 id="product-catalog-heading">Розміщення в каталозі</h2>
      <div className={css.fieldGrid}>
        <div className={css.field}>
          <label className={css.fieldLabel} htmlFor="product-category">Тип обладнання</label>
          <select
            id="product-category"
            value={category}
            onChange={event => onCategoryChange(event.target.value)}
            disabled={disabled}
            required
          >
            <option value="">Оберіть тип обладнання</option>
            {categories.map(item => (
              <option key={item._id} value={item._id}>{item.name.ua}</option>
            ))}
          </select>
        </div>
        <div className={css.field}>
          <label className={css.fieldLabel} htmlFor="product-placement">Додати розділ або підкатегорію</label>
          <select
            id="product-placement"
            value=""
            aria-describedby="product-placement-help"
            disabled={disabled}
            onChange={event => {
              const key = event.target.value;
              if (key && !selected.has(key)) onPlacementsChange([...placements, key]);
            }}
          >
            <option value="">Оберіть розділ за призначенням</option>
            {equipmentCategories.map(item => item.groups?.length ? (
              <optgroup key={item.id} label={item.names.ua}>
                <option value={item.id} disabled={selected.has(item.id)}>Загальний розділ</option>
                {item.groups.map(group => {
                  const key = catalogPlacementKey(item, group);
                  return <option key={key} value={key} disabled={selected.has(key)}>{group.names.ua}</option>;
                })}
              </optgroup>
            ) : (
              <option key={item.id} value={item.id} disabled={selected.has(item.id)}>{item.names.ua}</option>
            ))}
          </select>
          <p id="product-placement-help" className={css.fieldHelp}>
            Можна додати кілька розділів. Вибір підкатегорії також показує товар у її батьківському розділі.
          </p>
          {placements.length > 0 && (
            <ul className={css.placementList} aria-label="Вибрані розділи">
              {placements.map(key => {
                const name = placementNames.get(key) ?? key;
                return (
                  <li key={key}>
                    <span>{name}</span>
                    <button
                      type="button"
                      aria-label={`Прибрати «${name}»`}
                      disabled={disabled}
                      onClick={() => onPlacementsChange(placements.filter(item => item !== key))}
                    >
                      <LuX aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
