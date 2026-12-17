"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  LuArrowUpRight,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuX,
} from "react-icons/lu";
import { auth } from "../../../lib/firebase";
import logo from "../../img/logoInsortexNewWhite.png";
import { sections } from "./sections";
import css from "./admin.module.css";

const navigation = [
  { href: "/admin", title: "Огляд", icon: LuLayoutDashboard },
  ...sections,
];

export default function BackMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    setLogoutError(false);
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Помилка при виході:", error);
      setLogoutError(true);
      setSigningOut(false);
    }
  }

  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <aside className={css.sidebar} onKeyDown={closeOnEscape}>
      <div className={css.sidebarHeading}>
        <Link
          className={css.brand}
          href="/admin"
          onClick={() => setOpen(false)}
        >
          <Image src={logo} alt="INSORTEX" width={148} priority />
          <span>Адмінпанель</span>
        </Link>
        <button
          ref={toggle}
          className={css.menuToggle}
          type="button"
          aria-controls="admin-navigation"
          aria-expanded={open}
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          onClick={() => setOpen(!open)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>
      <div id="admin-navigation" className={css.sidebarBody} data-open={open}>
        <nav aria-label="Розділи адмінпанелі">
          {navigation.map(({ href, title, icon: Icon }) => {
            const active =
              href === "/admin"
                ? pathname === href || pathname === "/admin/dashboard"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={css.navLink}
                aria-current={
                  active ? (pathname === href ? "page" : "location") : undefined
                }
                onClick={() => setOpen(false)}
              >
                <Icon aria-hidden="true" />
                {title}
              </Link>
            );
          })}
        </nav>
        <div className={css.sidebarActions}>
          <Link
            className={css.navLink}
            href="/ua"
            onClick={() => setOpen(false)}
          >
            <LuArrowUpRight aria-hidden="true" /> Відкрити сайт
          </Link>
          <button
            className={css.navLink}
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
          >
            <LuLogOut aria-hidden="true" /> {signingOut ? "Виходимо…" : "Вийти"}
          </button>
          {logoutError && (
            <p className={css.logoutError} role="alert">
              Не вдалося вийти. Спробуйте ще раз.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
