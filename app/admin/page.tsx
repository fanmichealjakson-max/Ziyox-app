import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, ClipboardList, Users, Clock3 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  if (!supabase) {
    return <div className="container"><div className="page-hero"><h1>لوحة الإدارة</h1><p>إعداد الاتصال بقاعدة البيانات مطلوب.</p></div></div>;
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_active || !["admin", "staff"].includes(profile.role)) {
    return (
      <div className="container">
        <div className="page-hero"><h1>لوحة الإدارة</h1><p>هذه الصفحة مخصصة لفريق إدارة المتجر.</p></div>
        <div className="empty-state" style={{ marginBottom: 80 }}><h3>ليس لديك صلاحية الوصول</h3><p>إذا كنت مسؤول المتجر، يجب أن يعيّن مالك المشروع دورك من لوحة Supabase بشكل آمن.</p><Link href="/" className="btn-primary">العودة للمتجر</Link></div>
      </div>
    );
  }

  const [books, orders, customers, pending] = await Promise.all([
    supabase.from("books").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "pending")
  ]);

  const stats = [
    { label: "الكتب", value: books.count ?? 0, Icon: BookOpen },
    { label: "كل الطلبات", value: orders.count ?? 0, Icon: ClipboardList },
    { label: "حسابات العملاء", value: customers.count ?? 0, Icon: Users },
    { label: "طلبات قيد الانتظار", value: pending.count ?? 0, Icon: Clock3 }
  ];

  return (
    <div className="container">
      <div className="page-hero"><h1>لوحة إدارة ZIYOX</h1><p>ملخص سريع لحالة المتجر.</p></div>
      <div className="category-grid" style={{ paddingBottom: 80 }}>
        {stats.map(({ label, value, Icon }) => (
          <article className="category-tile" key={label}>
            <span className="category-icon"><Icon size={21} /></span>
            <span><strong>{value}</strong><small>{label}</small></span>
          </article>
        ))}
      </div>
      <div className="empty-state" style={{ marginBottom: 80 }}>
        <h3>إدارة المحتوى والطلبات</h3>
        <p>هذه نسخة عرض آمنة. أدوات إضافة الكتب وتعديل الطلبات ستُفعّل بعد استكمال اختبارات الصلاحيات وتدفق الدفع.</p>
      </div>
    </div>
  );
}
