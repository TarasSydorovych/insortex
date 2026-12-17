"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AdminPageHeader from "./AdminPageHeader";
import AdminRecords from "./AdminRecords";
import { confirmProductDeletion } from "./confirmProductDeletion";

export default function AdminProductList({ showDescriptions = false }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function fetchProducts() {
      try {
        const response = await fetch("/api/products", {
          cache: "no-store",
          signal,
        });
        if (!response.ok) throw new Error("Не вдалося завантажити товари");
        setProducts(await response.json());
      } catch (error) {
        if (!signal.aborted) {
          console.error("Помилка завантаження товарів:", error);
          setError("Не вдалося завантажити товари.");
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    async function fetchCategories() {
      try {
        const { data } = await axios.get("/api/category", { signal });
        setCategories(data);
      } catch (error) {
        if (!signal.aborted) {
          console.error("Помилка завантаження категорій:", error);
          setCategoryError(true);
        }
      }
    }

    fetchProducts();
    if (!showDescriptions) fetchCategories();
    return () => controller.abort();
  }, [showDescriptions]);

  function deleteProduct(id) {
    const product = products.find((product) => product._id === id);
    return confirmProductDeletion(product, (deletedId) => {
      setProducts((current) =>
        current.filter((item) => item._id !== deletedId),
      );
    });
  }

  const categoryNames = new Map(
    categories.map(({ _id, name }) => [_id, name?.ua]),
  );
  return (
    <>
      <AdminPageHeader section="products" />
      <AdminRecords
        title="Товари"
        detailLabel={showDescriptions ? "Короткий опис" : "Категорія"}
        status={loading ? "loading" : undefined}
        error={error}
        onDelete={deleteProduct}
        rows={products.map((product) => ({
          id: product._id,
          name: product.name?.ua || "Товар без назви",
          href: "/admin/products/edit/" + product._id,
          detail: showDescriptions
            ? product.shortDescription?.ua || "Опис відсутній"
            : categoryNames.get(product.category) ||
              (categoryError ? "Недоступна" : "Без категорії"),
        }))}
      />
    </>
  );
}
