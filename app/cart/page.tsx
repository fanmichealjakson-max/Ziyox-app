import Link from "next/link";
import { ShoppingBag } from "lucide-react";
export default function CartPage() {
 return <div className="container"><div className="page-hero"><h1>سلة المشتريات</h1><p>راجع اختياراتك قبل إتمام الشراء.</p></div>
 <div className="empty-state" style={{marginBottom:80}}><ShoppingBag size={30}/><h3>سلتك فارغة حالياً</h3><p>أضف الكتب التي ترغب في قراءتها لتظهر هنا.</p><Link href="/books" className="btn-primary">تصفّح الكتب</Link></div></div>;
}
