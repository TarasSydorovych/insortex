// "use client";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import CategoryForm from "@/app/components/admin/category/categoryForm";
// import css from "../../../components/admin/admin.module.css";
// import { useRouter } from "next/navigation"; // Використовуємо новий хук для навігації
// import "../../../components/font/FuturaPT/stylesheet.css";
// import "../../../components/font/monrope/stylesheet.css";
// import BackMenu from "@/app/components/admin/backMenu";

// export default function EditCategoryPage({ params }) {
//   const { id } = params;
//   const [category, setCategory] = useState(null);
//   const router = useRouter();
//   const [categories, setCategories] = useState([]);

//   const fetchCategories = async () => {
//     try {
//       const res = await axios.get("/api/category");
//       setCategories(res.data);
//     } catch (error) {
//       console.error("Error fetching categories", error);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   return (
//     <div className={css.wrapAllAdmin}>
//       <BackMenu />
//       <div className={css.wrapCategoryAdm}>
//         <div className={css.wrapMainButton}>
//           <h1 className={css.enterH1}>Редагувати категорію</h1>
//           <button
//             className={css.enterButtonInNew}
//             onClick={() => router.push("/admin/categories")}
//           >
//             Назад
//           </button>
//         </div>
//         {category && (
//           <CategoryForm
//             setCategory={setCategory}
//             categories={categories}
//             selectedCategory={category}
//             fetchCategories={() => router.push("/admin/categories")}
//           />
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import CategoryForm from "../../../components/admin/category/categoryForm";
import css from "../../../components/admin/admin.module.css";

export default function EditCategoryPage() {
  const { id } = useParams();
  const router = useRouter();
  const [record, setRecord] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      axios.get("/api/category", { params: { id }, signal }),
      axios.get("/api/category", { signal }),
    ])
      .then(([category, categories]) => {
        setRecord({ id, category: category.data, categories: categories.data });
      })
      .catch((error) => {
        if (!signal.aborted) {
          console.error("Помилка завантаження категорії:", error);
          setError({
            id,
            text:
              error.response?.status === 404
                ? "Категорію не знайдено."
                : "Не вдалося завантажити категорію.",
          });
        }
      });
    return () => controller.abort();
  }, [id]);

  return (
    <>
      <AdminPageHeader
        section="categories"
        title="Редагувати категорію"
        editor
      />
      {error?.id === id ? (
        <p className={`${css.messagePanel} ${css.errorMessage}`} role="alert">
          {error.text}
        </p>
      ) : record?.id !== id ? (
        <p className={css.messagePanel} role="status">
          Завантажуємо категорію…
        </p>
      ) : (
        <CategoryForm
          key={id}
          selectedCategory={record.category}
          categories={record.categories}
          fetchCategories={() => router.push("/admin/categories")}
        />
      )}
    </>
  );
}
