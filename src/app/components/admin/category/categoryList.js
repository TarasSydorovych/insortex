// import axios from "axios"; // Додаємо імпорт для axios

// export default function CategoryList({
//   categories,
//   onSelectCategory,
//   fetchCategories,
// }) {
//   const handleDelete = async (id) => {
//     if (confirm("Ви впевнені, що хочете видалити цю категорію?")) {
//       await axios.delete(`/api/category?id=${id}`);
//       fetchCategories();
//     }
//   };

//   return (
//     <table>
//       <thead>
//         <tr>
//           <th>Назва (UA)</th>
//           <th>Назва (EN)</th>
//           <th>Дії</th>
//         </tr>
//       </thead>
//       <tbody>
//         {categories.map((category) => (
//           <tr key={category._id}>
//             <td>{category.name.ua}</td>
//             <td>{category.name.en}</td>
//             <td>
//               <button onClick={() => onSelectCategory(category)}>
//                 Редагувати
//               </button>
//               <button onClick={() => handleDelete(category._id)}>
//                 Видалити
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }
import axios from "axios";
import Swal from "sweetalert2";
import AdminRecords from "../AdminRecords";

export default function CategoryList({
  categories,
  status,
  error,
  fetchCategories,
}) {
  async function handleDelete(id) {
    const category = categories.find((category) => category._id === id);
    const { isConfirmed } = await Swal.fire({
      title: "Видалити категорію?",
      text: category?.name?.ua,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#972f30",
      confirmButtonText: "Видалити",
      cancelButtonText: "Скасувати",
    });
    if (!isConfirmed) return;

    try {
      await axios.delete("/api/category", { params: { id } });
      fetchCategories();
    } catch (error) {
      Swal.fire("Помилка", "Не вдалося видалити категорію.", "error");
    }
  }

  return (
    <AdminRecords
      title="Категорії"
      detailLabel="Назва (EN)"
      status={status}
      error={error}
      onDelete={handleDelete}
      rows={categories.map((category) => ({
        id: category._id,
        name: category.name?.ua || "Категорія без назви",
        href: "/admin/categories/" + category._id,
        detail: category.name?.en,
      }))}
    />
  );
}
