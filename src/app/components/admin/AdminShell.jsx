import BackMenu from "./backMenu";
import ProtectedRoute from "../protectedRoute";
import css from "./admin.module.css";

export default function AdminShell({ children }) {
  return (
    <ProtectedRoute
      fallback={
        <p className={css.loadingScreen} role="status">
          Завантажуємо адмінпанель…
        </p>
      }
    >
      <div className={css.shell}>
        <a className={css.skipLink} href="#admin-content">
          Перейти до вмісту
        </a>
        <BackMenu />
        <main id="admin-content" className={css.content} tabIndex={-1}>
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
