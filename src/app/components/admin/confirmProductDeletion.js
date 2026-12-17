import Swal from "sweetalert2";

export async function confirmProductDeletion(product, onRemove) {
  const name = product.name?.ua || "Товар без назви";
  const query = new URLSearchParams({ id: product._id });
  const { isConfirmed, value: status } = await Swal.fire({
    title: "Видалити товар?",
    text: "«" + name + "» буде видалено назавжди.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#972f30",
    confirmButtonText: "Видалити",
    cancelButtonText: "Скасувати",
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    allowEscapeKey: () => !Swal.isLoading(),
    preConfirm: async () => {
      try {
        const response = await fetch("/api/products?" + query, { method: "DELETE" });
        if (response.status === 204) return 204;
        if (response.status === 404) {
          const error = await response.json().catch(() => null);
          if (error?.code === "PRODUCT_NOT_FOUND") return 404;
        }
        Swal.showValidationMessage("Сервер не підтвердив видалення. Спробуйте ще раз.");
      } catch {
        Swal.showValidationMessage("Не вдалося з’єднатися із сервером. Спробуйте ще раз.");
      }
      return false;
    },
  });

  if (!isConfirmed) return;
  onRemove(product._id);
  if (status === 204) {
    await Swal.fire({ title: "Товар видалено", text: name, icon: "success" });
  } else {
    await Swal.fire({
      title: "Товар уже відсутній",
      text: "Запису про товар «" + name + "» немає в базі. Список оновлено.",
      icon: "info",
    });
  }
}
