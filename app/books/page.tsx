import type { Metadata } from "next";
import { BookCard } from "@/components/book-card";
import { getBooks } from "@/lib/books";
import { Search } from "lucide-react";

export const metadata: Metadata = { title: "كل الكتب" };

export default async function BooksPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q: rawQuery } = await searchParams;
  const q = rawQuery?.trim() || "";
  const books = await getBooks({ search: q || undefined });

  return (
    <div className="container">
      <div className="page-hero"><h1>مكتبة ZIYOX</h1><p>ابحث عن كتابك القادم، واستكشف عناوين تناسب فضولك.</p></div>
      <form className="search-form" action="/books">
        <input name="q" defaultValue={q} placeholder="ابحث باسم الكتاب..." aria-label="ابحث باسم الكتاب" />
        <button className="btn-primary" type="submit"><Search size={17} /> بحث</button>
      </form>
      {q && <p className="muted">نتائج البحث عن: {q}</p>}
      {books.length ? (
        <div className="book-grid" style={{ paddingBottom: 80 }}>{books.map(book => <BookCard key={book.id} book={book} />)}</div>
      ) : (
        <div className="empty-state" style={{ marginBottom: 80 }}>
          <Search size={28} /><h3>لم نعثر على كتب مطابقة</h3>
          <p>جرّب كلمة بحث أخرى أو عد لاحقاً للاطلاع على الإصدارات الجديدة.</p>
        </div>
      )}
    </div>
  );
}
