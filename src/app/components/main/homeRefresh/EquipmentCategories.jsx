"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuApple, LuArmchair, LuArrowRight, LuBeef, LuCarrot, LuCherry,
  LuContainer, LuFactory, LuLeaf, LuRecycle, LuSearch, LuSettings, LuSnail, LuWheat, LuX,
} from "react-icons/lu";
import { localizedSlugs } from "../../../../utils/transliterate";
import { equipmentCategories, equipmentCategoryPath, equipmentProductIds } from "./equipmentData";
import homeCopy from "./homeCopy";
import styles from "./homeRefresh.module.css";

const icons = {
  berries: LuCherry,
  vegetables: LuCarrot,
  fruit: LuApple,
  food: LuContainer,
  meat: LuBeef,
  snails: LuSnail,
  nuts: LuLeaf,
  seeds: LuWheat,
  waste: LuRecycle,
  leisure: LuArmchair,
  components: LuSettings,
  conveyors: LuFactory,
};

const stopWords = new Set(["для", "з", "із", "зі", "та", "і", "й", "for", "and", "the", "of", "with", "do", "i", "oraz", "и", "из"]);

function localizedEquipment(records, lng) {
  const slugs = localizedSlugs(records, lng);
  return records.flatMap(record => {
    const id = String(record._id);
    const slug = slugs.get(id);
    if (!slug) return [];
    return [{ id, name: record.name[lng], href: `/${lng}/product/${slug}` }];
  });
}

function normalize(value) {
  return value.toLocaleLowerCase("uk").normalize("NFC")
    .replace(/[’'ʼ]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}


function findEquipment(products, query, categoryNames) {
  const normalized = normalize(query);
  const terms = normalized.split(" ").filter(term => term && !stopWords.has(term));
  if (!terms.length) return [];

  return products.filter(({ id, name }) => {
    const label = normalize(name);
    const keywords = [label, ...(categoryNames.get(id) || [])].join(" ");
    return terms.every(term => keywords.includes(term));
  }).sort((left, right) => (
    Number(normalize(right.name).startsWith(normalized)) -
    Number(normalize(left.name).startsWith(normalized))
  ));
}

export default function EquipmentCategories({ lng = "ua" }) {
  const copy = homeCopy(lng);
  const categoryNames = useMemo(() => {
    const names = new Map();
    for (const category of equipmentCategories) {
      for (const group of [category, ...(category.groups ?? [])]) {
        for (const id of equipmentProductIds(group)) {
          const keywords = names.get(id) || [];
          keywords.push(normalize(group.names[lng]));
          names.set(id, keywords);
        }
      }
    }
    return names;
  }, [lng]);
  const [products, setProducts] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState("catalogLoading");
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [view, setView] = useState(null);
  const catalogRequestPending = useRef(false);
  const dialog = useRef(null);
  const searchInput = useRef(null);
  const suggestionsList = useRef(null);
  const trigger = useRef(null);

  const matches = useMemo(() => findEquipment(products, query, categoryNames), [products, query, categoryNames]);
  const showSuggestions = suggestionsOpen && Boolean(query.trim());
  const catalogMessage = copy[catalogStatus];

  function loadLiveCatalog() {
    if (catalogRequestPending.current) return;
    catalogRequestPending.current = true;
    setCatalogStatus("catalogLoading");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch("/api/products", { cache: "no-store", signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Unable to load equipment");
        return response.json();
      })
      .then(data => {
        setProducts(localizedEquipment(data, lng));
        setCatalogStatus(null);
      })
      .catch(() => setCatalogStatus("catalogError"))
      .finally(() => {
        clearTimeout(timeout);
        catalogRequestPending.current = false;
      });
  }

  function openCatalog(nextView, opener) {
    loadLiveCatalog();
    setSuggestionsOpen(false);
    setView(nextView);
    trigger.current = opener;
    dialog.current.showModal();
  }

  function submitSearch(event) {
    event.preventDefault();
    if (!normalize(query)) {
      searchInput.current.focus();
      return;
    }
    openCatalog({ query: query.trim() }, searchInput.current);
  }

  function moveSuggestionFocus(event) {
    if (!showSuggestions) return;
    if (event.key === "Escape") {
      event.preventDefault();
      searchInput.current.focus();
      setSuggestionsOpen(false);
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    const links = Array.from(suggestionsList.current.querySelectorAll("a"));
    if (!links.length) return;
    event.preventDefault();
    const current = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown") links[Math.min(current + 1, links.length - 1)].focus();
    else if (current <= 0) searchInput.current.focus();
    else links[current - 1].focus();
  }

  const title = view ? `${copy.results} «${view.query}»` : "";
  const results = view ? findEquipment(products, view.query, categoryNames) : [];

  return (
    <section id="equipment" className={styles.equipment} aria-label={copy.categoriesLabel}>
      <div className={styles.equipmentInner}>
        <form
          className={styles.search}
          role="search"
          onSubmit={submitSearch}
          onKeyDown={moveSuggestionFocus}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false);
          }}
        >
          <LuSearch className={styles.searchIcon} aria-hidden="true" />
          <label htmlFor="equipment-query" className={styles.visuallyHidden}>{copy.search}</label>
          <input
            ref={searchInput}
            id="equipment-query"
            type="search"
            maxLength={120}
            placeholder={copy.placeholder}
            autoComplete="off"
            aria-controls="equipment-suggestions"
            value={query}
            onFocus={() => { loadLiveCatalog(); setSuggestionsOpen(true); }}
            onChange={event => { setQuery(event.target.value); setSuggestionsOpen(true); }}
          />
          <button type="submit">{copy.find}</button>
          <div id="equipment-suggestions" className={styles.suggestions} ref={suggestionsList} hidden={!showSuggestions}>
            {catalogMessage ? <p>{catalogMessage}</p> : matches.length ? (
              <ul aria-label={copy.suggestions}>
                {matches.slice(0, 6).map(({ id, name, href }) => (
                  <li key={id}><Link href={href} prefetch={false}>{name}</Link></li>
                ))}
              </ul>
            ) : <p>{copy.noSuggestions}</p>}
          </div>
          <span className={styles.visuallyHidden} role="status">
            {showSuggestions ? catalogMessage ?? `${copy.found} ${matches.length}` : ""}
          </span>
        </form>

        <ul className={styles.categoryGrid}>
          {equipmentCategories.map((category, index) => {
            const Icon = icons[category.id];
            return (
              <li key={category.id}>
                <Link className={styles.category} data-category={category.id} href={`/${lng}${equipmentCategoryPath(lng, category)}`} prefetch={false}>
                  {category.image && (
                    <Image
                      unoptimized src={category.image} alt="" fill
                      sizes="(max-width: 360px) 90vw, (max-width: 850px) 47vw, 24vw"
                      loading={index < 4 ? "eager" : "lazy"}
                    />
                  )}
                  <span className={styles.categoryCopy}>
                    <Icon aria-hidden="true" />
                    <strong>{category.names[lng]}</strong>
                    <span className={styles.categoryArrow} aria-hidden="true"><LuArrowRight /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="equipment-dialog-title"
        onClose={() => {
          setView(null);
          trigger.current?.focus();
          setSuggestionsOpen(false);
        }}
      >
        <div className={styles.dialogHeader}>
          <h2 id="equipment-dialog-title">{title}</h2>
          <form method="dialog">
            <button className={styles.dialogClose} type="submit" aria-label={copy.close}><LuX aria-hidden="true" /></button>
          </form>
        </div>
        {catalogMessage ? <p className={styles.empty} role="status">{catalogMessage}</p> : results.length ? (
          <ul className={styles.results}>
            {results.map(({ id, name, href }) => (
              <li key={id}><Link href={href} prefetch={false}>{name}<LuArrowRight aria-hidden="true" /></Link></li>
            ))}
          </ul>
        ) : <p className={styles.empty}>{copy.empty}</p>}
        <div className={styles.dialogFooter}>
          <Link href={`/${lng}/catalog`} prefetch={false}>{copy.allCatalog} <LuArrowRight aria-hidden="true" /></Link>
        </div>
      </dialog>
    </section>
  );
}
