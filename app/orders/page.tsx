import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function OrdersPage() {
 const supabase=await createClient();
 if(!supabase) return <Empty/>;
 const {data:{user}}=await supabase.auth.getUser();
 if(!user) return <Empty login/>;
 const {data}=await supabase.from("orders").select("id,order_number,status,total_minor,currency,created_at").order("created_at",{ascending:false});
 return <div className="container"><div className="page-hero"><h1>طلباتي</h1><p>تابع حالة مشترياتك الرقمية.</p></div>
 {data?.length ? <div style={{paddingBottom:80,overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",background:"var(--surface)"}}><thead><tr>{["رقم الطلب","التاريخ","الإجمالي","الحالة"].map(x=><th key={x} style={{padding:16,textAlign:"right",borderBottom:"1px solid var(--line)"}}>{x}</th>)}</tr></thead><tbody>{data.map(o=><tr key={o.id}>{[o.order_number,new Date(o.created_at).toLocaleDateString("ar-EG"),`${(o.total_minor/100).toFixed(2)} ${o.currency}`,o.status].map((x,i)=><td key={i} style={{padding:16,borderBottom:"1px solid var(--line)"}}>{x}</td>)}</tr>)}</tbody></table></div>:<Empty/>}
 </div>;
}
function Empty({login=false}:{login?:boolean}) { return <div className="container"><div className="page-hero"><h1>طلباتي</h1></div><div className="empty-state" style={{marginBottom:80}}><ClipboardList/><h3>{login?"سجّل الدخول لمتابعة طلباتك":"لا توجد طلبات حتى الآن"}</h3><Link href={login?"/login":"/books"} className="btn-primary">{login?"تسجيل الدخول":"اكتشف الكتب"}</Link></div></div>; }
