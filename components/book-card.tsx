import Link from "next/link";
import { ArrowUpLeft, BookOpen } from "lucide-react";
import type { Book } from "@/lib/types";
import { formatEGP } from "@/lib/types";

export function BookCard({ book }: { book: Book }) {
  return <article className="book-card">
    <Link href={`/books/${book.slug}`} className="book-cover">
      {book.cover_path
        ? <img src={book.cover_path} alt={`غلاف ${book.title}`} />
        : <div className="cover-placeholder"><BookOpen size={34}/><span>ZIYOX</span></div>}
      {book.is_featured && <span className="cover-tag">اختيارنا</span>}
    </Link>
    <div className="book-info">
      <span className="book-category">{book.categories?.name_ar ?? book.file_format}</span>
      <Link href={`/books/${book.slug}`}><h3>{book.title}</h3></Link>
      <p className="muted">{book.author || "مؤلف مستقل"}</p>
      <div className="book-bottom"><strong>{formatEGP(book.price_minor)}</strong><Link href={`/books/${book.slug}`} className="round-arrow" aria-label={`عرض ${book.title}`}><ArrowUpLeft size={17}/></Link></div>
    </div>
  </article>;
}
