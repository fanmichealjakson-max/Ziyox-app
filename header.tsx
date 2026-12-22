import Link from "next/link";
import { BookOpen, Search, ShoppingBag, UserRound } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link href="/" className="brand" aria-label="ZIYOX الرئيسية">
        <span className="brand-mark">Z</span><span>ZIYOX</span>
      </Link>
      <nav className="main-nav">
        <Link href="/books">اكتشف الكتب</Link><Link href="/#categories">التصنيفات</Link>
        <Link href="/library">مكتبتي</Link><Link href="/orders">طلباتي</Link>
      </nav>
      <div className="nav-actions">
        <Link href="/books" className="icon-button" aria-label="البحث"><Search size={18}/></Link>
        <Link href="/cart" className="icon-button" aria-label="السلة"><ShoppingBag size={18}/></Link>
        <Link href="/login" className="icon-button" aria-label="حسابي"><UserRound size={18}/></Link>
        <ThemeToggle/>
      </div>
    </div>
  </header>;
}
