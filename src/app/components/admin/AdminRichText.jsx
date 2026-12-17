"use client";

import { useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import css from "./admin.module.css";

export default function AdminRichText(props) {
  const [Editor, setEditor] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    import("react-quill")
      .then(({ default: Quill }) => {
        if (active) setEditor(() => Quill);
      })
      .catch((error) => {
        if (active) {
          console.error("Помилка завантаження редактора:", error);
          setFailed(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return (
      <p className={`${css.editorPlaceholder} ${css.errorMessage}`} role="alert">
        Не вдалося відкрити редактор. Оновіть сторінку.
      </p>
    );
  }
  if (!Editor) {
    return (
      <p className={css.editorPlaceholder} role="status">
        Завантажуємо редактор…
      </p>
    );
  }
  return <Editor {...props} />;
}
