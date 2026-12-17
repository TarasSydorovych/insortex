import AdminShell from "../components/admin/AdminShell";
import adminFont from "../components/admin/adminFont";
import css from "../components/admin/admin.module.css";

export const metadata = {
  title: "Адмінпанель INSORTEX",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="uk">
      <body className={`${adminFont.className} ${css.theme}`}>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
