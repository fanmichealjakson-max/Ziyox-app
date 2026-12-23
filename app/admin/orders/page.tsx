import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ClipboardList } from "lucide-react";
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

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  if (!supabase) return <div className="container"><div className="page-hero"><h1>طلبات المتجر</h1><p>إعداد الاتصال بقاعدة البيانات مطلوب.</p></div></div>;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin/orders");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_active || !["admin", "staff"].includes(profile.role)) redirect("/");

  const { data: orders, error } = await supabase
    .from("orders")
    .select("id,order_number,customer_email,total_minor,currency,status,created_at,paid_at")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="container">
      <div className="page-hero">
        <Link href="/admin" className="text-link"><ArrowRight size={15} style={{ display: "inline", verticalAlign: "middle" }} /> العودة للوحة التحكم</Link>
        <h1>طلبات المتجر</h1>
        <p>متابعة أحدث 100 طلب مسجل في ZIYOX.</p>
      </div>
      {error ? (
        <div className="admin-notice error">تعذر تحميل الطلبات. تحقق من صلاحيات قراءة الطلبات في قاعدة البيانات.</div>
      ) : orders?.length ? (
        <div style={{ paddingBottom: 80, overflowX: "auto", border: "1px solid var(--line)", borderRadius: 16 }}>
          <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", background: "var(--surface)" }}>
            <thead><tr>{["رقم الطلب", "البريد الإلكتروني", "الإجمالي", "الحالة", "تاريخ الطلب", "تاريخ الدفع"].map((label) => <th key={label} style={{ padding: 14, textAlign: "right", borderBottom: "1px solid var(--line)", color: "var(--muted)", fontSize: 11 }}>{label}</th>)}</tr></thead>
            <tbody>{orders.map((order) => (
              <tr key={order.id}>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{order.order_number}</td>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{order.customer_email}</td>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{money(order.total_minor, order.currency)}</td>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{statusLabels[order.status] ?? order.status}</td>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{new Date(order.created_at).toLocaleString("ar-EG")}</td>
                <td style={{ padding: 14, borderBottom: "1px solid var(--line)", fontSize: 12 }}>{order.paid_at ? new Date(order.paid_at).toLocaleString("ar-EG") : "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state" style={{ marginBottom: 80 }}><ClipboardList /><h3>لا توجد طلبات حتى الآن</h3><p>ستظهر الطلبات هنا بمجرد بدء تسجيلها.</p><Link href="/admin" className="btn-primary">العودة للوحة التحكم</Link></div>
      )}
    </div>
  );
}
