"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import AdminPageHeader from "./AdminPageHeader";
import AdminRecords from "./AdminRecords";

const publications = {
  blog: {
    api: "/api/blogs",
    title: "Блог",
    subject: "статтю",
    removed: "Статтю видалено.",
  },
  works: {
    api: "/api/works",
    title: "Наші роботи",
    subject: "роботу",
    removed: "Роботу видалено.",
  },
};

export default function AdminPublicationList({ section }) {
  const { api, title, subject, removed } = publications[section];
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRecords = useCallback(
    async (signal) => {
      try {
        const { data } = await axios.get(api, { signal });
        setRecords(data.data);
        setError("");
      } catch (error) {
        if (!signal?.aborted) {
          console.error("Помилка завантаження записів:", error);
          setError("Не вдалося завантажити записи.");
        }
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [api],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchRecords(controller.signal);
    return () => controller.abort();
  }, [fetchRecords]);

  async function deleteRecord(id) {
    const record = records.find((record) => record._id === id);
    const { isConfirmed } = await Swal.fire({
      title: `Видалити ${subject}?`,
      text: record?.translations?.ua?.title,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#972f30",
      confirmButtonText: "Видалити",
      cancelButtonText: "Скасувати",
    });
    if (!isConfirmed) return;

    try {
      await axios.delete(api, { params: { id } });
      Swal.fire("Видалено", removed, "success");
      fetchRecords();
    } catch (error) {
      Swal.fire("Помилка", `Не вдалося видалити ${subject}.`, "error");
    }
  }

  return (
    <>
      <AdminPageHeader section={section} />
      <AdminRecords
        title={title}
        status={loading ? "loading" : undefined}
        error={error}
        onDelete={deleteRecord}
        rows={records.map((record) => ({
          id: record._id,
          name: record.translations?.ua?.title || "Без назви",
          href: `/admin/${section}/edit/${record._id}`,
        }))}
      />
    </>
  );
}
