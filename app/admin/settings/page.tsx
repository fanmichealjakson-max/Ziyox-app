import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Smartphone, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { savePaymentSettings } from "./actions";

type SettingsPageProps = {
  searchParams: Promise<{ saved?: string; error?: string }>;
};

export default async function AdminPaymentSettingsPage({ searchParams }: SettingsPageProps) {
  const params = await searchParams;
  const supabase = await createClient();

  if (!supabase) {
    return <div className="container"><div className="page-hero"><h1>إعدادات الدفع</h1><p>إعداد الاتصال بقاعدة البيانات مطلوب.</p></div></div>;
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin/settings");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_active || !["admin", "staff"].includes(profile.role)) redirect("/");

  const { data: settings } = await supabase
    .from("store_settings")
    .select("wallet_phone,payment_instructions,payment_enabled")
    .eq("id", true)
    .maybeSingle();

  const errors: Record<string, string> = {
    database: "تعذر الاتصال بقاعدة البيانات.",
    phone: "اكتب رقم محفظة مصري صحيحًا قبل تفعيل الدفع.",
    instructions: "تعليمات الدفع يجب أن تكون بين 10 و500 حرف.",
    save: "لم نتمكن من حفظ الإعدادات. حاول مرة أخرى."
  };

  return (
    <div className="container">
      <div className="page-hero">
        <Link href="/admin" className="text-link"><ArrowRight size={15} style={{ display: "inline", verticalAlign: "middle" }} /> العودة للوحة التحكم</Link>
        <h1>إعدادات الدفع</h1>
        <p>إدارة بيانات الدفع اليدوي عبر فودافون كاش.</p>
      </div>

      {params.saved === "1" && <div className="admin-notice success">تم حفظ إعدادات الدفع بنجاح.</div>}
      {params.error && <div className="admin-notice error">{errors[params.error] ?? "ليس لديك صلاحية تنفيذ هذا الإجراء."}</div>}

      <form action={savePaymentSettings} className="admin-panel admin-form">
        <div className="admin-panel-heading">
          <span className="admin-icon"><Smartphone size={20} /></span>
          <div><h2>فودافون كاش</h2><p>أدخل بيانات المحفظة التي يديرها صاحب حساب بالغ مسؤول عن المتجر.</p></div>
        </div>

        <label className="admin-label" htmlFor="wallet_phone">رقم المحفظة</label>
        <input
          id="wallet_phone"
          name="wallet_phone"
          className="form-input"
          type="tel"
          inputMode="numeric"
          autoComplete="off"
          placeholder="01xxxxxxxxx"
          defaultValue={settings?.wallet_phone ?? ""}
          maxLength={11}
        />

        <label className="admin-label" htmlFor="payment_instructions">تعليمات الدفع للعميل</label>
        <textarea
          id="payment_instructions"
          name="payment_instructions"
          className="form-input admin-textarea"
          rows={4}
          maxLength={500}
          defaultValue={settings?.payment_instructions ?? "حوّل المبلغ إلى محفظة فودافون كاش، ثم أرسل رقم العملية لتأكيد الطلب."}
          required
        />

        <label className="admin-toggle">
          <input type="checkbox" name="payment_enabled" defaultChecked={settings?.payment_enabled ?? false} />
          <span><strong>تفعيل فودافون كاش</strong><small>عند التفعيل، يمكن إظهار بيانات الدفع للعملاء في صفحة الدفع.</small></span>
        </label>

        <button className="btn-primary" type="submit">حفظ الإعدادات</button>
      </form>

      <section className="admin-panel admin-help">
        <div className="admin-panel-heading">
          <span className="admin-icon"><ShieldCheck size={20} /></span>
          <div><h2>معلومة مهمة عن كود USSD</h2><p>كود تحويل الأموال العام هو <bdi dir="ltr">*9*7#</bdi>.</p></div>
        </div>
        <p>الكود يفتح قائمة التحويل فقط؛ العميل يراجع رقم المستلم والمبلغ بنفسه ويؤكد العملية من محفظته. لا تعتبر الطلب مدفوعًا لمجرد فتح شاشة الاتصال أو إرسال صورة إيصال.</p>
        <p className="muted">لا تطلب من العميل الرقم السري للمحفظة أو رمز التحقق لمرة واحدة. تحقق من وصول المبلغ إلى المحفظة قبل تسليم الكتاب.</p>
      </section>
    </div>
  );
}
