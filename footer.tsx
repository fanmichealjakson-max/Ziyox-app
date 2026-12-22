import Link from "next/link";
import { BookOpen, Instagram, Mail } from "lucide-react";
export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Link href="/" className="brand footer-brand"><span className="brand-mark">Z</span><span>ZIYOX</span></Link>
        <p className="muted footer-about">مساحتك الجديدة لاكتشاف المعرفة. كتب رقمية مختارة، تصل إليك أينما كنت.</p></div>
      <div><h3>استكشف</h3><Link href="/books">كل الكتب</Link><Link href="/library">مكتبتي</Link><Link href="/orders">طلباتي</Link></div>
      <div><h3>معلومات</h3><Link href="/privacy">الخصوصية</Link><Link href="/refund">الاسترجاع</Link><Link href="/terms">الشروط والأحكام</Link><Link href="/contact">تواصل معنا</Link></div>
      <div><h3>ابقَ على تواصل</h3><a href="mailto:hello@ziyox.com"><Mail size={16}/> hello@ziyox.com</a><span className="muted">قريباً: مجتمع ZIYOX</span></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} ZIYOX. جميع الحقوق محفوظة.</span><span>صُنع للقارئ العربي ✦</span></div>
  </footer>;
}
