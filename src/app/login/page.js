"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { LuArrowLeft } from "react-icons/lu";
import { auth } from "../../lib/firebase";
import logo from "../img/logoInsortexNewWhite.png";
import css from "../components/admin/admin.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signInWithGoogle() {
    setError("");
    setPending(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push("/admin");
    } catch (error) {
      if (error.code !== "auth/popup-closed-by-user") {
        setError("Не вдалося увійти через Google. Спробуйте ще раз.");
      }
      setPending(false);
    }
  }

  return (
    <main className={css.login}>
      <div className={css.loginCard}>
        <div className={css.loginBrand}>
          <Image src={logo} alt="INSORTEX" width={164} priority />
        </div>
        <div className={css.loginBody}>
          <h1>Вхід до адмінпанелі</h1>
          <p>Використайте Google-акаунт, якому надано доступ.</p>
          <button
            className={css.secondaryButton}
            type="button"
            onClick={signInWithGoogle}
            disabled={pending}
          >
            <FcGoogle aria-hidden="true" />{" "}
            {pending ? "Вхід…" : "Увійти через Google"}
          </button>
          {error && (
            <p className={css.errorMessage} role="alert">
              {error}
            </p>
          )}
          <Link className={css.backLink} href="/ua">
            <LuArrowLeft aria-hidden="true" /> На головну
          </Link>
        </div>
      </div>
    </main>
  );
}
