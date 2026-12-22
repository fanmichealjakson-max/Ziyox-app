import Link from "next/link";
import { LockKeyhole, Download } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function LibraryPage() {
  const supabase = await createClient();
  if (!supabase) return <Empty title="إعداد الاتصال مطلوب" description="أضف إعدادات Supabase في إعدادات الاستضافة لتفعيل المكتبة." />;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <Empty title="سجّل الدخول أولاً" description="سجّل الدخول للوصول إلى الكتب التي تملكها." login />;

  const { data, error } = await supabase
    .from("library")
    .select("id,granted_at,books(id,title,slug,file_format)")
    .order("granted_at", { ascending: false });

  return (
    <div className="container">
      <div className="page-hero"><h1>مكتبتي الرقمية</h1><p>كل كتبك المشتراة في مكان واحد.</p></div>
      {error ? <div className="empty-state" style={{ marginBottom: 80 }}><h3>تعذر تحميل المكتبة</h3><p>حاول تحديث الصفحة بعد قليل.</p></div> :
        data?.length ? (
          <div className="book-grid" style={{ paddingBottom: 80 }}>
            {data.map((item: any) => item.books && (
              <article className="book-card" key={item.id}>
                <div className="book-info">
                  <span className="book-category">{item.books.file_format}</span>
                  <h3>{item.books.title}</h3>
                  <p className="muted">أُضيف إلى مكتبتك {new Date(item.granted_at).toLocaleDateString("ar-EG")}</p>
                  <a className="btn-primary" href={`/api/books/${item.books.id}/download`}>
                    <Download size={16} /> تحميل الكتاب
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state" style={{ marginBottom: 80 }}>
            <LockKeyhole /><h3>مكتبتك بانتظار أول كتاب</h3><p>بعد تأكيد الشراء وإضافة الكتاب إلى حسابك سيظهر هنا.</p>
            <Link href="/books" className="btn-primary">اكتشف الكتب</Link>
          </div>
        )}
    </div>
  );
}

function Empty({ title, description, login = false }: { title: string; description: string; login?: boolean }) {
  return (
    <div className="container">
      <div className="page-hero"><h1>مكتبتي</h1></div>
      <div className="empty-state" style={{ marginBottom: 80 }}>
        <LockKeyhole /><h3>{title}</h3><p>{description}</p>
        {login && <Link className="btn-primary" href="/login">تسجيل الدخول</Link>}
      </div>
    </div>
  );
}
