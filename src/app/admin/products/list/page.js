"use client"; // Додаємо на початку файлу

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { confirmProductDeletion } from "../../../components/admin/confirmProductDeletion";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // Використовуємо для навігації

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal);
    return () => controller.abort();
  }, []);

  const fetchProducts = async (signal) => {
    try {
      const response = await fetch("/api/products", { cache: "no-store", signal });
      if (!response.ok) throw new Error("Не вдалося завантажити товари");
      setProducts(await response.json());
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Помилка при завантаженні товарів:", error);
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  const deleteProduct = (product) =>
    confirmProductDeletion(product, (id) => {
      setProducts((current) => current.filter((item) => item._id !== id));
    });

  // Функція для редагування товару
  const editProduct = (productId) => {
    router.push(`/admin/products/edit/${productId}`); // Перенаправлення на сторінку редагування
  };

  if (loading) {
    return <div>Завантаження...</div>;
  }

  return (
    <div>
      <h1>Список товарів</h1>
      <ul>
        {products.map((product) => (
          <li key={product._id} style={{ marginBottom: "20px" }}>
            <h2>{product.name.ua}</h2>
            <p>{product.shortDescription?.ua || "Опис відсутній"}</p>
            <button onClick={() => deleteProduct(product)}>Видалити</button>
            <button
              onClick={() => editProduct(product._id)}
              style={{ marginLeft: "10px" }}
            >
              Редагувати
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
