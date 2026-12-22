"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import Link from "next/link";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      setMessage("إعدادات الاتصال غير مكتملة. أضف متغيرات Supabase في إعدادات الاستضافة.");
      setBusy(false);
      return;
    }

    const supabase = createBrowserClient(url, key);
    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName.trim() },
          emailRedirectTo: `${window.location.origin}/library`
        }
      });
      if (error) setMessage(error.message);
      else if (data.session) window.location.href = "/library";
      else setMessage("تم إنشاء الحساب. راجع بريدك الإلكتروني لتأكيده قبل تسجيل الدخول.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else window.location.href = "/library";
    }
    setBusy(false);
  }

  return (
    <div className="container">
      <form className="auth-card" onSubmit={submit}>
        <h1>{mode === "login" ? "مرحباً بعودتك" : "أنشئ حسابك"}</h1>
        <p className="muted">{mode === "login" ? "سجّل الدخول للوصول إلى مكتبتك الرقمية." : "أنشئ حساباً لحفظ مشترياتك وكتبك الرقمية."}</p>
        {mode === "signup" && <>
          <label htmlFor="fullName">الاسم</label>
          <input id="fullName" className="form-input" value={fullName} onChange={e => setFullName(e.target.value)} required maxLength={80} autoComplete="name" />
        </>}
        <label htmlFor="email">البريد الإلكتروني</label>
        <input id="email" className="form-input" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" />
        <label htmlFor="password">كلمة المرور</label>
        <input id="password" className="form-input" type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="8 أحرف على الأقل" autoComplete={mode === "login" ? "current-password" : "new-password"} />
        <button className="btn-primary" disabled={busy}>{busy ? "جارٍ المعالجة..." : mode === "login" ? "تسجيل الدخول" : "إنشاء الحساب"}</button>
        {message && <p className="muted" role="status" aria-live="polite">{message}</p>}
        <button type="button" className="text-link" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}>
          {mode === "login" ? "ليس لديك حساب؟ أنشئ حساباً" : "لديك حساب بالفعل؟ سجّل الدخول"}
        </button>
        <Link href="/books" className="text-link">العودة إلى المتجر</Link>
      </form>
    </div>
  );
}
