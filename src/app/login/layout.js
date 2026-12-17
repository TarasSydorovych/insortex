import adminFont from "../components/admin/adminFont";
import css from "../components/admin/admin.module.css";

export const metadata = {
  title: "Вхід до адмінпанелі INSORTEX",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }) {
  return (
    <html lang="uk">
      <body className={`${adminFont.className} ${css.theme}`}>{children}</body>
    </html>
  );
}
