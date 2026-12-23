import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, ClipboardList, Users, Clock3, Settings, Smartphone, ArrowUpRight, Wallet } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const statusLabels: Record<string, string> = {
  pending: "قيد الانتظار",
  paid: "مدفوع",
  cancelled: "ملغي",
  failed: "فشل الدفع",
  refunded: "مسترد"
};

function money(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("ar-EG", { style: "currency", currency: currency || "EGP" }).format(amount / 100);
  } catch {
    return `${(amount / 100).toFixed(2)} ${currency || "EGP"}`;
  }
}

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

  const [books, orders, customers, pending, paid, recent] = await Promise.all([
    supabase.from("books").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "customer"),
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("orders").select("total_minor,currency").eq("status", "paid"),
    supabase.from("orders").select("id,order_number,customer_email,total_minor,currency,status,created_at").order("created_at", { ascending: false }).limit(6)
  ]);

  const paidTotals = new Map<string, number>();
  for (const order of paid.data ?? []) {
    paidTotals.set(order.currency, (paidTotals.get(order.currency) ?? 0) + order.total_minor);
  }

  const stats = [
    { label: "الكتب", value: books.count ?? 0, Icon: BookOpen },
    { label: "كل الطلبات", value: orders.count ?? 0, Icon: ClipboardList },
    { label: "حسابات العملاء", value: customers.count ?? 0, Icon: Users },
    { label: "طلبات قيد الانتظار", value: pending.count ?? 0, Icon: Clock3 }
  ];

  return (
    <div className="container">
      <div className="page-hero"><span className="admin-eyebrow">ZIYOX CONTROL CENTER</span><h1>لوحة إدارة ZIYOX</h1><p>إدارة إعدادات المتجر ومتابعة نشاطه من مكان واحد.</p></div>
      <div className="admin-stats">
        {stats.map(({ label, value, Icon }) => (
          <article className="admin-stat" key={label}>
            <span className="admin-icon"><Icon size={21} /></span>
            <span><strong>{value}</strong><small>{label}</small></span>
          </article>
        ))}
      </div>

      <section className="admin-section">
        <div className="section-head"><div><h2>ملخص المبيعات المؤكدة</h2><p>إجمالي الطلبات التي حالتها مدفوع فقط.</p></div></div>
        <article className="admin-stat" style={{ maxWidth: 420 }}>
          <span className="admin-icon"><Wallet size={21} /></span>
          <span>
            {paidTotals.size ? Array.from(paidTotals.entries()).map(([currency, total]) => <strong key={currency}>{money(total, currency)}</strong>) : <strong>لا توجد مبيعات مؤكدة</strong>}
            <small>{paid.data?.length ?? 0} طلب مدفوع</small>
          </span>
        </article>
      </section>

      <section className="admin-section">
        <div className="section-head">
          <div><h2>أحدث الطلبات</h2><p>آخر الطلبات المسجلة في المتجر.</p></div>
          <Link href="/admin/orders" className="text-link">عرض كل الطلبات <ArrowUpRight size={15} style={{ display: "inline", verticalAlign: "middle" }} /></Link>
        </div>
        {recent.data?.length ? (
          <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 16 }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse", background: "var(--surface)" }}>
              <thead><tr>{["رقم الطلب", "العميل", "الإجمالي", "الحالة", "التاريخ"].map((label) => <th key={label} style={{ padding: 14, textAlign: "right", borderBottom: "1px solid var(--line)", color: "var(--muted)", fontSize: 11 }}>{label}</th>)}</tr></thead>
              <tbody>{recent.data.map((order) => (
                <tr key={order.id}>
                  <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{order.order_number}</td>
                  <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{order.customer_email}</td>
                  <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{money(order.total_minor, order.currency)}</td>
                  <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{statusLabels[order.status] ?? order.status}</td>
                  <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{new Date(order.created_at).toLocaleDateString("ar-EG")}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <div className="empty-state"><ClipboardList /><h3>لا توجد طلبات حتى الآن</h3><p>ستظهر الطلبات الجديدة هنا بعد تفعيل إنشاء الطلبات.</p></div>}
      </section>

      <section className="admin-section">
        <div className="section-head"><div><h2>إعدادات المتجر</h2><p>إعدادات أساسية قبل تفعيل استقبال الطلبات.</p></div></div>
        <Link href="/admin/settings" className="admin-link-card">
          <span className="admin-icon"><Smartphone size={22} /></span>
          <span><strong>الدفع اليدوي — فودافون كاش</strong><small>إضافة رقم المحفظة وتعديل تعليمات الدفع والتحكم في التفعيل.</small></span>
          <Settings size={19} className="admin-link-arrow" />
        </Link>
      </section>
      <div className="admin-footnote">لا يتم اعتبار أي طلب مدفوعًا إلا بعد التحقق الفعلي من وصول التحويل إلى محفظة المتجر.</div>
    </div>
  );
}
