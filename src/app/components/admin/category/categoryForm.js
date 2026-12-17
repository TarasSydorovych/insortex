// import { useState, useEffect } from "react";
// import axios from "axios";
// import css from "../admin.module.css";
// import Swal from "sweetalert2";
// export default function CategoryForm({
//   selectedCategory,
//   fetchCategories,
//   clearSelection,
// }) {
//   const [formState, setFormState] = useState({
//     name: { ua: "", en: "", ru: "", pl: "" },
//     parent: "",
//     properties: [],
//     shorttitle: { ua: "", en: "", ru: "", pl: "" },
//     longdesc: { ua: "", en: "", ru: "", pl: "" },
//     seotitle: { ua: "", en: "", ru: "", pl: "" },
//     ceodescriptions: { ua: "", en: "", ru: "", pl: "" },
//     image: "",
//   });

//   useEffect(() => {
//     if (selectedCategory) {
//       setFormState({
//         name: selectedCategory.name || { ua: "", en: "", ru: "", pl: "" },
//         parent: selectedCategory.parent?._id || "",
//         properties: selectedCategory.properties || [],
//         shorttitle: selectedCategory.shorttitle || {
//           ua: "",
//           en: "",
//           ru: "",
//           pl: "",
//         },
//         longdesc: selectedCategory.longdesc || {
//           ua: "",
//           en: "",
//           ru: "",
//           pl: "",
//         },
//         seotitle: selectedCategory.seotitle || {
//           ua: "",
//           en: "",
//           ru: "",
//           pl: "",
//         },
//         ceodescriptions: selectedCategory.ceodescriptions || {
//           ua: "",
//           en: "",
//           ru: "",
//           pl: "",
//         },
//         image: selectedCategory.image || "",
//       });
//     }
//   }, [selectedCategory]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (selectedCategory) {
//         await axios.put(`/api/category?id=${selectedCategory._id}`, formState);
//         Swal.fire({
//           icon: "success",
//           title: "Категорія оновлена!",
//           text: "Категорію успішно оновлено.",
//         });
//       } else {
//         await axios.post("/api/category", formState);
//         console.log("Entered");

//         Swal.fire({
//           icon: "success",
//           title: "Категорія додана!",
//           text: "Нова категорія успішно додана.",
//         });
//       }
//       clearSelection();
//       fetchCategories();
//     } catch (error) {
//       console.error("Error saving category", error);
//       Swal.fire({
//         icon: "error",
//         title: "Помилка!",
//         text: "Сталася помилка під час збереження категорії.",
//       });
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className={css.formPanel}>
//       {/* Назва категорії на різних мовах */}
//       <div className={css.fieldGrid}>
//         {["ua", "en", "ru", "pl"].map((lang) => (
//           <div key={lang} className={css.field}>
//             <label className={css.fieldLabel}>
//               Назва категорії ({lang.toUpperCase()})
//             </label>
//             <input
//               type="text"
//               className={css.inputInCate}
//               value={formState.name[lang]}
//               onChange={(e) =>
//                 setFormState({
//                   ...formState,
//                   name: { ...formState.name, [lang]: e.target.value },
//                 })
//               }
//               required
//             />
//           </div>
//         ))}
//       </div>
//       {/* Short Title на різних мовах */}
//       <div className={css.fieldGrid}>
//         {["ua", "en", "ru", "pl"].map((lang) => (
//           <div key={lang} className={css.field}>
//             <label className={css.fieldLabel}>
//               Short Title ({lang.toUpperCase()})
//             </label>
//             <input
//               type="text"
//               className={css.inputInCate}
//               value={formState.shorttitle[lang]}
//               onChange={(e) =>
//                 setFormState({
//                   ...formState,
//                   shorttitle: {
//                     ...formState.shorttitle,
//                     [lang]: e.target.value,
//                   },
//                 })
//               }
//             />
//           </div>
//         ))}
//       </div>
//       {/* Long Description на різних мовах */}{" "}
//       <div className={css.fieldGrid}>
//         {["ua", "en", "ru", "pl"].map((lang) => (
//           <div key={lang} className={css.field}>
//             <label className={css.fieldLabel}>
//               Long Description ({lang.toUpperCase()})
//             </label>
//             <textarea
//               className={css.textAreaInCate}
//               value={formState.longdesc[lang]}
//               onChange={(e) =>
//                 setFormState({
//                   ...formState,
//                   longdesc: { ...formState.longdesc, [lang]: e.target.value },
//                 })
//               }
//             />
//           </div>
//         ))}
//       </div>
//       {/* SEO Title на різних мовах */}{" "}
//       <div className={css.fieldGrid}>
//         {["ua", "en", "ru", "pl"].map((lang) => (
//           <div key={lang} className={css.field}>
//             <label className={css.fieldLabel}>
//               SEO Title ({lang.toUpperCase()})
//             </label>
//             <input
//               type="text"
//               className={css.inputInCate}
//               value={formState.seotitle[lang]}
//               onChange={(e) =>
//                 setFormState({
//                   ...formState,
//                   seotitle: { ...formState.seotitle, [lang]: e.target.value },
//                 })
//               }
//             />
//           </div>
//         ))}
//       </div>
//       {/* SEO Description на різних мовах */}{" "}
//       <div className={css.fieldGrid}>
//         {["ua", "en", "ru", "pl"].map((lang) => (
//           <div key={lang} className={css.field}>
//             <label className={css.fieldLabel}>
//               SEO Description ({lang.toUpperCase()})
//             </label>
//             <textarea
//               className={css.textAreaInCate}
//               value={formState.ceodescriptions[lang]}
//               onChange={(e) =>
//                 setFormState({
//                   ...formState,
//                   ceodescriptions: {
//                     ...formState.ceodescriptions,
//                     [lang]: e.target.value,
//                   },
//                 })
//               }
//             />
//           </div>
//         ))}
//       </div>
//       <div className={css.field}>
//         <label className={css.fieldLabel}>Image URL</label>
//         <input
//           type="text"
//           value={formState.image}
//           onChange={(e) =>
//             setFormState({ ...formState, image: e.target.value })
//           }
//         />
//       </div>
//       <button type="submit">
//         {selectedCategory ? "Оновити категорію" : "Додати категорію"}
//       </button>
//     </form>
//   );
// }
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import css from "../admin.module.css";
import Swal from "sweetalert2";
import AdminRichText from "../AdminRichText";

// Налаштування інструментів панелі
const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }], // Додаємо підтримку для h1, h2, h3
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "list",
  "bullet",
  "link",
  "image",
];

export default function CategoryForm({
  selectedCategory,
  fetchCategories,
  clearSelection,
  categories = [], // Список категорій для вибору батьківської
}) {
  // Ініціалізація стану форми
  const [formState, setFormState] = useState({
    name: { ua: "", en: "", ru: "", pl: "" },
    parent: "",
    properties: [],
    shorttitle: { ua: "", en: "", ru: "", pl: "" },
    longdesc: { ua: "", en: "", ru: "", pl: "" }, // Довгий опис з підтримкою HTML
    seotitle: { ua: "", en: "", ru: "", pl: "" },
    ceodescriptions: { ua: "", en: "", ru: "", pl: "" },
    image: "",
  });

  // Оновлення стану форми при виборі категорії
  useEffect(() => {
    if (selectedCategory) {
      setFormState({
        name: selectedCategory.name || { ua: "", en: "", ru: "", pl: "" },
        parent: selectedCategory.parent?._id || "",
        properties: selectedCategory.properties || [],
        shorttitle: selectedCategory.shorttitle || {
          ua: "",
          en: "",
          ru: "",
          pl: "",
        },
        longdesc: selectedCategory.longdesc || {
          ua: "",
          en: "",
          ru: "",
          pl: "",
        },
        seotitle: selectedCategory.seotitle || {
          ua: "",
          en: "",
          ru: "",
          pl: "",
        },
        ceodescriptions: selectedCategory.ceodescriptions || {
          ua: "",
          en: "",
          ru: "",
          pl: "",
        },
        image: selectedCategory.image || "",
      });
    }
  }, [selectedCategory]);

  // Очищення форми
  const resetForm = () => {
    setFormState({
      name: { ua: "", en: "", ru: "", pl: "" },
      parent: "",
      properties: [],
      shorttitle: { ua: "", en: "", ru: "", pl: "" },
      longdesc: { ua: "", en: "", ru: "", pl: "" },
      seotitle: { ua: "", en: "", ru: "", pl: "" },
      ceodescriptions: { ua: "", en: "", ru: "", pl: "" },
      image: "",
    });
  };

  // Обробка змін в полі `longdesc` з перевіркою на дублювання значення
  const handleLongDescChange = useCallback(
    (lang, value) => {
      if (formState.longdesc[lang] !== value) {
        setFormState((prevState) => ({
          ...prevState,
          longdesc: { ...prevState.longdesc, [lang]: value },
        }));
      }
    },
    [formState.longdesc]
  );

  // Обробка сабміту форми
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedCategory) {
        await axios.put(`/api/category?id=${selectedCategory._id}`, formState);
        Swal.fire({
          icon: "success",
          title: "Категорія оновлена!",
          text: "Категорію успішно оновлено.",
        });
      } else {
        await axios.post("/api/category", formState);
        Swal.fire({
          icon: "success",
          title: "Категорія додана!",
          text: "Нова категорія успішно додана.",
        });
      }
      // clearSelection();
      fetchCategories(); // Оновлення списку категорій після збереження
      resetForm(); // Очищення форми після сабміту
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Помилка!",
        text: `Сталася помилка під час збереження категорії: ${
          error.message || error.toString()
        }`,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={css.formPanel}>
      <section className={css.formSection}>
        <h2>Основні дані</h2>
        <div className={css.fieldGrid}>
          {["ua", "en", "ru", "pl"].map((lang) => (
            <div key={lang} className={css.field}>
              <label
                className={css.fieldLabel}
                htmlFor={"category-name-" + lang}
              >
                Назва категорії ({lang.toUpperCase()})
              </label>
              <input
                id={"category-name-" + lang}
                type="text"
                value={formState.name[lang]}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    name: { ...formState.name, [lang]: e.target.value },
                  })
                }
                required
              />
            </div>
          ))}
        </div>
        <div className={css.fieldGrid}>
          <div className={css.field}>
            <label className={css.fieldLabel} htmlFor="category-parent">
              Батьківська категорія
            </label>
            <select
              id="category-parent"
              value={formState.parent}
              onChange={(e) =>
                setFormState({ ...formState, parent: e.target.value })
              }
            >
              <option value="">Без батьківської категорії</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name.ua}
                </option>
              ))}
            </select>
          </div>
          <div className={css.field}>
            <label className={css.fieldLabel} htmlFor="category-image">
              URL зображення
            </label>
            <input
              id="category-image"
              type="text"
              value={formState.image}
              onChange={(e) =>
                setFormState({ ...formState, image: e.target.value })
              }
            />
          </div>
        </div>
      </section>
      <section className={css.formSection}>
        <h2>Опис категорії</h2>
        <div className={css.fieldGrid}>
          {["ua", "en", "ru", "pl"].map((lang) => (
            <div key={lang} className={css.field}>
              <label
                className={css.fieldLabel}
                htmlFor={"category-short-" + lang}
              >
                Короткий заголовок ({lang.toUpperCase()})
              </label>
              <input
                id={"category-short-" + lang}
                type="text"
                value={formState.shorttitle[lang]}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    shorttitle: {
                      ...formState.shorttitle,
                      [lang]: e.target.value,
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
        <div className={css.fieldGrid}>
          {["ua", "en", "ru", "pl"].map((lang) => (
            <div
              key={lang}
              className={css.field}
              role="group"
              aria-labelledby={"category-long-" + lang}
            >
              <span className={css.fieldLabel} id={"category-long-" + lang}>
                Довгий опис ({lang.toUpperCase()})
              </span>
              <AdminRichText
                theme="snow"
                value={formState.longdesc[lang]}
                onChange={(value) => handleLongDescChange(lang, value)}
                modules={modules}
                formats={formats}
              />
            </div>
          ))}
        </div>
      </section>
      <section className={css.formSection}>
        <h2>SEO</h2>
        <div className={css.fieldGrid}>
          {["ua", "en", "ru", "pl"].map((lang) => (
            <div key={lang} className={css.field}>
              <label
                className={css.fieldLabel}
                htmlFor={"category-seo-title-" + lang}
              >
                SEO заголовок ({lang.toUpperCase()})
              </label>
              <input
                id={"category-seo-title-" + lang}
                type="text"
                value={formState.seotitle[lang]}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    seotitle: { ...formState.seotitle, [lang]: e.target.value },
                  })
                }
              />
            </div>
          ))}
        </div>
        <div className={css.fieldGrid}>
          {["ua", "en", "ru", "pl"].map((lang) => (
            <div key={lang} className={css.field}>
              <label
                className={css.fieldLabel}
                htmlFor={"category-seo-description-" + lang}
              >
                SEO опис ({lang.toUpperCase()})
              </label>
              <textarea
                id={"category-seo-description-" + lang}
                value={formState.ceodescriptions[lang]}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    ceodescriptions: {
                      ...formState.ceodescriptions,
                      [lang]: e.target.value,
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </section>
      <div className={css.formActions}>
        <button type="submit" className={css.primaryButton}>
          {selectedCategory ? "Оновити категорію" : "Додати категорію"}
        </button>
      </div>
    </form>
  );
}
