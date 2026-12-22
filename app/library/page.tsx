import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatEGP } from "@/lib/types";

export default async function LibraryPage() {
  const supabase=await createClient();
  if(!supabase) return <div className="container"><div className="page-hero"><h1>مكتبتي</h1></div><div className="empty-state"><LockKeyhole/><h3>إعداد الاتصال مطلوب</h3><p>أضف متغيرات Supabase لتفعيل المكتبة.</p></div></div>;
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) return <div className="container"><div className="page-hero"><h1>مكتبتي</h1></div><div className="empty-state"><LockKeyhole/><h3>سجّل الدخول أولاً</h3><Link className="btn-primary" href="/login">تسجيل الدخول</Link></div></div>;
  const {data}=await supabase.from("library").select("id,granted_at,books(id,title,slug,file_format,price_minor)").order("granted_at",{ascending:false});
  return <div className="container"><div className="page-hero"><h1>مكتبتي الرقمية</h1><p>كل كتبك المشتراة في مكان واحد.</p></div>
    {data?.length ? <div className="book-grid" style={{paddingBottom:80}}>{data.map((item:any)=><article className="book-card" key={item.id}><div className="book-info"><span className="book-category">{item.books?.file_format}</span><h3>{item.books?.title}</h3><p className="muted">أُضيف إلى مكتبتك {new Date(item.granted_at).toLocaleDateString("ar-EG")}</p><span className="muted" style={{fontSize:11}}>ميزة التحميل الآمن ستُفعّل في مرحلة التسليم.</span></div></article>)}</div>:
    <div className="empty-state" style={{marginBottom:80}}><LockKeyhole/><h3>مكتبتك بانتظار أول كتاب</h3><p>بعد إتمام الشراء سيظهر كتابك هنا.</p><Link href="/books" className="btn-primary">اكتشف الكتب</Link></div>}
  </div>;
}
