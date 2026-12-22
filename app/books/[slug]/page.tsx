import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, Download, ShieldCheck } from "lucide-react";
import { getBookBySlug } from "@/lib/books";
import { formatEGP } from "@/lib/types";
import { AddToCartButton } from "@/components/add-to-cart-button";

export default async function BookDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  return (
    <div className="container">
      <div style={{ paddingTop: 28 }}><Link href="/books" className="text-link"><ArrowRight size={15} style={{ display: "inline" }} /> العودة للمكتبة</Link></div>
      <div className="detail-layout">
        <div className="detail-cover">{book.cover_path ? <img src={book.cover_path} alt={`غلاف ${book.title}`} /> : <div className="cover-placeholder"><BookOpen size={48} /><span>ZIYOX</span></div>}</div>
        <div className="detail-copy">
          <div className="detail-meta"><span className="meta-chip">{book.categories?.[0]?.name_ar ?? "كتاب رقمي"}</span><span className="meta-chip">{book.file_format}</span>{book.page_count && <span className="meta-chip">{book.page_count} صفحة</span>}</div>
          <h1>{book.title}</h1><div className="muted">بقلم {book.author || "مؤلف مستقل"}</div>
          <p>{book.description}</p>
          <div className="detail-price">{formatEGP(book.price_minor)}</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <AddToCartButton item={{ id: book.id, title: book.title, slug: book.slug, price_minor: book.price_minor, currency: book.currency, file_format: book.file_format, cover_path: book.cover_path }} />
            {book.sample_path && <a href={book.sample_path} target="_blank" rel="noreferrer" className="btn-secondary"><Download size={16} /> اقرأ عينة مجانية</a>}
          </div>
          <div style={{ display: "flex", gap: 9, alignItems: "center", marginTop: 25, color: "var(--muted)", fontSize: 12 }}><ShieldCheck size={18} color="var(--accent)" /> تحميل رقمي آمن بعد تأكيد الدفع.</div>
        </div>
      </div>
    </div>
  );
}
