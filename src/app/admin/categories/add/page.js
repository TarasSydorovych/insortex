"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import CategoryForm from "../../../components/admin/category/categoryForm";
import css from "../../../components/admin/admin.module.css";

export default function AddCategoryPage() {
  const [categories, setCategories] = useState(null);
  const [error, setError] = useState("");

  const fetchCategories = useCallback(async (signal) => {
    try {
      const { data } = await axios.get("/api/category", { signal });
      setCategories(data);
      setError("");
    } catch (error) {
      if (!signal?.aborted) {
        console.error("Помилка завантаження категорій:", error);
        setError("Не вдалося завантажити категорії.");
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories(controller.signal);
    return () => controller.abort();
  }, [fetchCategories]);

  return (
    <>
      <AdminPageHeader section="categories" title="Додати категорію" editor />
      {error && (
        <p className={`${css.messagePanel} ${css.errorMessage}`} role="alert">
          {error}
        </p>
      )}
      {!error && !categories && (
        <p className={css.messagePanel} role="status">
          Завантажуємо категорії…
        </p>
      )}
      {categories && (
        <CategoryForm
          categories={categories}
          fetchCategories={fetchCategories}
        />
      )}
    </>
  );
}
