"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { storage } from "../../../../../lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import AdminRichText from "../../../../components/admin/AdminRichText";
import css from "../../../../components/admin/styles/addStyle.module.css";
import AdminPageHeader from "../../../../components/admin/AdminPageHeader";
import admin from "../../../../components/admin/admin.module.css";

// Налаштування інструментів панелі
const modules = {
  toolbar: [
    [{ header: [2, 3, false] }],
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
};

export default function EditWork() {
  const [workData, setWorkData] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const router = useRouter();
  const { id } = useParams();

  useEffect(() => {
    const fetchWork = async () => {
      try {
        const response = await axios.get(`/api/works?id=${id}`);
        setWorkData(response.data.data);
        setSelectedPhotos(response.data.data.photos);
      } catch (error) {
        console.error("Помилка при отриманні роботи:", error);
        setLoadError("Не вдалося завантажити запис.");
      }
    };

    fetchWork();
  }, [id]);

  const handleInputChange = (e, lang, field) => {
    setWorkData((prevState) => ({
      ...prevState,
      translations: {
        ...prevState.translations,
        [lang]: {
          ...prevState.translations[lang],
          [field]: e.target.value,
        },
      },
    }));
  };

  const handleQuillChange = (value, lang) => {
    setWorkData((prevState) => ({
      ...prevState,
      translations: {
        ...prevState.translations,
        [lang]: {
          ...prevState.translations[lang],
          longDescription: value,
        },
      },
    }));
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    const photoPreviews = files.map((file) => URL.createObjectURL(file));

    setSelectedPhotos((prevPhotos) => [...prevPhotos, ...photoPreviews]);
    setWorkData((prevWorkData) => ({
      ...prevWorkData,
      photos: [...prevWorkData.photos, ...files],
    }));
  };

  const uploadPhotos = async (files) => {
    const promises = files.map((file) => {
      const storageRef = ref(storage, `works/${file.name}`);
      return uploadBytes(storageRef, file).then(async (snapshot) => {
        const downloadURL = await getDownloadURL(snapshot.ref);
        return downloadURL;
      });
    });
    return Promise.all(promises);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Оновлення...",
      text: "Будь ласка, зачекайте, оновлення триває",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const photoURLs = await uploadPhotos(
        workData.photos.filter((file) => file instanceof File)
      );

      const formData = {
        translations: workData.translations,
        videoId: workData.videoId,
        photos: [
          ...selectedPhotos.filter((photo) => typeof photo === "string"),
          ...photoURLs,
        ],
      };

      await axios.put(`/api/works?id=${id}`, formData);

      Swal.fire({
        icon: "success",
        title: "Успіх!",
        text: "Робота успішно оновлена!",
      });

      router.push("/admin/works");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Помилка!",
        text: "Сталася помилка при оновленні роботи. Спробуйте ще раз.",
      });
    } finally {
      setLoading(false);
      Swal.close();
    }
  };

  if (loadError || !workData) {
    return (
      <>
        <AdminPageHeader section="works" title="Редагувати роботу" editor />
        {loadError ? (
          <p className={`${admin.messagePanel} ${admin.errorMessage}`} role="alert">{loadError}</p>
        ) : (
          <p className={admin.messagePanel} role="status">Завантажуємо запис…</p>
        )}
      </>
    );
  }
  const handleRemovePhoto = (index) => {
    setSelectedPhotos((prevPhotos) => prevPhotos.filter((_, i) => i !== index));
    setWorkData((prevWorkData) => ({
      ...prevWorkData,
      photos: prevWorkData.photos.filter((_, i) => i !== index),
    }));
  };

  return (
    <>
      <AdminPageHeader section="works" title="Редагувати роботу" editor />
      <form
        onSubmit={handleSubmit}
        className={css.productForm}
        aria-busy={loading}
      >
        <div className={admin.fieldGrid}>
          {["ua", "en", "pl", "ru"].map((lang) => (
            <section key={lang} className={css.translation}>
              <h2>
                {lang === "en"
                  ? "Англійська версія"
                  : lang === "pl"
                    ? "Польська версія"
                    : lang === "ru"
                      ? "Російська версія"
                      : "Українська версія"}
              </h2>
              <div>
                <label htmlFor={"publication-title-" + lang}>Назва</label>
                <input
                  id={"publication-title-" + lang}
                  type="text"
                  value={workData.translations[lang].title}
                  onChange={(e) => handleInputChange(e, lang, "title")}
                  required
                />
              </div>
              <div>
                <label htmlFor={"publication-seo-title-" + lang}>
                  SEO-заголовок
                </label>
                <input
                  id={"publication-seo-title-" + lang}
                  type="text"
                  value={workData.translations[lang].seotitle}
                  onChange={(e) => handleInputChange(e, lang, "seotitle")}
                  required
                />
              </div>
              <div>
                <label htmlFor={"publication-seo-description-" + lang}>
                  SEO опис
                </label>
                <input
                  id={"publication-seo-description-" + lang}
                  type="text"
                  value={workData.translations[lang].seodescription}
                  onChange={(e) => handleInputChange(e, lang, "seodescription")}
                  required
                />
              </div>
              <div>
                <label htmlFor={"publication-short-" + lang}>
                  Короткий опис
                </label>
                <textarea
                  id={"publication-short-" + lang}
                  value={workData.translations[lang].shortDescription}
                  onChange={(e) =>
                    handleInputChange(e, lang, "shortDescription")
                  }
                  required
                />
              </div>
              <div role="group" aria-labelledby={"publication-long-" + lang}>
                <h3 id={"publication-long-" + lang}>Довгий опис</h3>
                <AdminRichText
                  theme="snow"
                  value={workData.translations[lang].longDescription}
                  onChange={(value) => handleQuillChange(value, lang)}
                  modules={modules}
                />
              </div>
            </section>
          ))}
        </div>

        <section className={css.media}>
          <h2>Зображення та відео</h2>
          <div className={admin.field}>
            <label htmlFor="publication-video">
              Ідентифікатор відео YouTube
            </label>
            <input
              type="text"
              id="publication-video"
              value={workData.videoId}
              onChange={(e) =>
                setWorkData({ ...workData, videoId: e.target.value })
              }
              required
            />
          </div>
          <div className={admin.field}>
            <label htmlFor="publication-photos">Фото</label>
            <input
              id="publication-photos"
              type="file"
              multiple
              onChange={handlePhotoChange}
            />
          </div>

          {selectedPhotos.length > 0 && (
            <div className={css.selectedPhotosContainer}>
              {selectedPhotos.map((photo, index) => (
                <div key={index} className={css.photoWrapper}>
                  <img
                    src={
                      typeof photo === "string"
                        ? photo
                        : URL.createObjectURL(photo)
                    }
                    alt={`Фото ${index + 1}`}
                    className={css.photoPreview}
                  />
                  <button
                    type="button"
                    className={css.deletePhotoButton}
                    aria-label={`Видалити фото ${index + 1}`}
                    onClick={() => handleRemovePhoto(index)}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className={admin.formActions}>
          <button type="submit" disabled={loading} className={css.submitButton}>
            {loading ? "Оновлення..." : "Зберегти зміни"}
          </button>
        </div>
      </form>
    </>
  );
}
