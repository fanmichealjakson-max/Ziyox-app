"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import Link from "next/link";

export default function LoginPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if(!url||!key){setMessage("أضف إعدادات Supabase إلى ملف البيئة أولاً.");setBusy(false);return;}
    const supabase=createBrowserClient(url,key);
    const {error}=await supabase.auth.signInWithPassword({email,password});
    setMessage(error?.message ?? "تم تسجيل الدخول. يمكنك الانتقال إلى مكتبتك.");
    setBusy(false);
    if(!error) window.location.href="/library";
  }
  return <div className="container"><form className="auth-card" onSubmit={submit}>
    <h1>مرحباً بعودتك</h1><p className="muted">سجّل الدخول للوصول إلى مكتبتك الرقمية.</p>
    <label>البريد الإلكتروني</label><input className="form-input" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/>
    <label>كلمة المرور</label><input className="form-input" type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/>
    <button className="btn-primary" disabled={busy}>{busy?"جارٍ الدخول...":"تسجيل الدخول"}</button>
    {message&&<p className="muted" role="status">{message}</p>}
    <p className="muted" style={{fontSize:11,marginTop:18}}>إنشاء الحساب وتأكيد البريد يُفعّلان من إعدادات Supabase Auth.</p>
    <Link href="/books" className="text-link">العودة إلى المتجر</Link>
  </form></div>;
}
