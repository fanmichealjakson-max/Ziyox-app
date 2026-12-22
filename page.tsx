import Link from "next/link";
import { ArrowLeft, BookOpen, Brain, BriefcaseBusiness, Sparkles, Feather } from "lucide-react";
import { BookCard } from "@/components/book-card";
import { getBooks, getCategories } from "@/lib/books";

export default async function HomePage() {
  const [featured, latest, categories] = await Promise.all([
    getBooks({ featured: true, limit: 4 }), getBooks({ limit: 4 }), getCategories()
  ]);
  return <>
    <section className="hero"><div className="container"><div className="hero-panel">
      <div className="hero-content"><span className="eyebrow"><Sparkles size={14}/> مكتبتك الرقمية تبدأ من هنا</span>
        <h1>أفكار جديدة.<br/><span>آفاق بلا حدود.</span></h1>
        <p>اكتشف عالماً من الكتب الرقمية المختارة بعناية. معرفة تلهمك، وتجربة قراءة تليق بك، في أي وقت ومن أي مكان.</p>
        <Link href="/books" className="btn-primary">اكتشف الكتب <ArrowLeft size={17}/></Link>
      </div>
    </div></div></section>

    <section className="section"><div className="container">
      <div className="section-head"><div><h2>اختيارات ZIYOX</h2><p>كتب مميزة اخترناها لتبدأ رحلتك.</p></div><Link className="text-link" href="/books">عرض كل الكتب ←</Link></div>
      {featured.length ? <div className="book-grid">{featured.map(book => <BookCard key={book.id} book={book}/>)}</div> :
        <div className="empty-state"><BookOpen size={30}/><h3>قريباً نضيف أول اختياراتنا</h3><p>نعمل على تجهيز مكتبة رقمية مميزة لك.</p></div>}
    </div></section>

    <section className="section" id="categories"><div className="container">
      <div className="section-head"><div><h2>تصفّح حسب اهتمامك</h2><p>مسارات متنوعة لتجد ما تبحث عنه.</p></div></div>
      <div className="category-grid">
        {(categories.length ? categories.slice(0,8) : [
          {id:"1",name_ar:"تطوير الذات",slug:"personal-growth"},
          {id:"2",name_ar:"الأعمال والمال",slug:"business"},
          {id:"3",name_ar:"التقنية",slug:"technology"},
          {id:"4",name_ar:"الأدب والروايات",slug:"literature"}
        ]).map((c,i) => {
          const icons = [Brain,BriefcaseBusiness,BookOpen,Feather]; const Icon = icons[i%4];
          return <Link href={`/books?category=${c.slug}`} className="category-tile" key={c.id}><span className="category-icon"><Icon size={20}/></span><span><strong>{c.name_ar}</strong><small>اكتشف الكتب</small></span></Link>;
        })}
      </div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-head"><div><h2>وصل حديثاً</h2><p>أحدث الإضافات إلى مكتبتنا.</p></div><Link className="text-link" href="/books">اكتشف المزيد ←</Link></div>
      {latest.length ? <div className="book-grid">{latest.map(book => <BookCard key={book.id} book={book}/>)}</div> :
        <div className="empty-state"><Sparkles size={28}/><h3>المحتوى الجديد في الطريق</h3><p>تابعنا لاكتشاف أحدث الإصدارات.</p></div>}
    </div></section>
    <section className="container"><div className="newsletter"><div><h2>كل قراءة بداية لحكاية جديدة</h2><p>ابدأ باستكشاف مكتبة ZIYOX الرقمية اليوم.</p></div><Link href="/books" className="btn-primary">تصفّح المكتبة <ArrowLeft size={16}/></Link></div></section>
  </>;
}
