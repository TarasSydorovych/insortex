// "use client";
// import CategoryForm from "@/app/components/admin/category/categoryForm";
// import CategoryList from "@/app/components/admin/category/categoryList";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import css from "../../components/admin/admin.module.css";
// import BackMenu from "@/app/components/admin/backMenu";
// export default function CategoriesPage() {
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);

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

//   const handleSelectCategory = (category) => {
//     setSelectedCategory(category);
//   };
//   console.log("selectedCategory", selectedCategory);

//   return (
//     <div className={css.wrapAllAdmin}>
//       <BackMenu />
//       <div className={css.wrapCategoryAdm}>
//         <h1>Керування категоріями</h1>
//         <CategoryForm
//           selectedCategory={selectedCategory}
//           fetchCategories={fetchCategories}
//           clearSelection={() => setSelectedCategory(null)}
//           categories={categories}
//         />
//         <CategoryList
//           categories={categories}
//           onSelectCategory={handleSelectCategory}
//           fetchCategories={fetchCategories}
//         />
//       </div>
//     </div>
//   );
// }
"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import AdminPageHeader from "../../components/admin/AdminPageHeader";
import CategoryList from "../../components/admin/category/categoryList";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCategories = useCallback(async () => {
    setError("");
    try {
      const { data } = await axios.get("/api/category");
      setCategories(data);
    } catch (error) {
      console.error("Помилка завантаження категорій:", error);
      setError("Не вдалося завантажити категорії.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <>
      <AdminPageHeader section="categories" />
      <CategoryList
        categories={categories}
        status={loading ? "loading" : undefined}
        error={error}
        fetchCategories={fetchCategories}
      />
    </>
  );
}
