"use client";

import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatEGP } from "@/lib/types";

export default function CartPage() {
  const { items, ready, removeItem, clear } = useCart();
  const total = items.reduce((sum, item) => sum + item.price_minor, 0);

  return (
    <div className="container">
      <div className="page-hero"><h1>سلة المشتريات</h1><p>راجع اختياراتك قبل إتمام الشراء.</p></div>
      {!ready ? <div className="empty-state">جارٍ تحميل السلة...</div> : !items.length ? (
        <div className="empty-state" style={{ marginBottom: 80 }}>
          <ShoppingBag size={30} /><h3>سلتك فارغة حالياً</h3><p>أضف الكتب التي ترغب في قراءتها لتظهر هنا.</p>
          <Link href="/books" className="btn-primary">تصفّح الكتب</Link>
        </div>
      ) : (
        <div style={{ paddingBottom: 80 }}>
          <div style={{ display: "grid", gap: 14 }}>
            {items.map(item => (
              <article key={item.id} className="book-card" style={{ display: "flex", alignItems: "center", gap: 18, padding: 18 }}>
                <div style={{ flex: 1 }}>
                  <Link href={`/books/${item.slug}`}><h3>{item.title}</h3></Link>
                  <p className="muted">{item.file_format} · {formatEGP(item.price_minor)}</p>
                </div>
                <button className="btn-secondary" type="button" onClick={() => removeItem(item.id)} aria-label={`إزالة ${item.title}`}><Trash2 size={16} /> إزالة</button>
              </article>
            ))}
          </div>
          <div className="newsletter" style={{ marginTop: 24 }}>
            <div><h2>الإجمالي: {formatEGP(total)}</h2><p>الأسعار بالجنيه المصري.</p></div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn-secondary" type="button" onClick={clear}>إفراغ السلة</button>
              <button className="btn-primary" type="button" disabled title="سيُفعّل بعد ربط بوابة الدفع">الدفع غير متاح حالياً</button>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 12 }}>لم يتم خصم أي مبلغ. إتمام الشراء سيُفعّل بعد إعداد بوابة الدفع والتحقق من الطلبات على الخادم.</p>
        </div>
      )}
    </div>
  );
}
