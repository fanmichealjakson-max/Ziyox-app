import { createClient } from "@/lib/supabase/server";
import type { Book } from "@/lib/types";

export async function getBooks(options?: { featured?: boolean; limit?: number; search?: string }) {
  const supabase = await createClient();
  if (!supabase) return [] as Book[];
  let query = supabase.from("books")
    .select("id,title,slug,author,description,price_minor,compare_at_minor,currency,cover_path,file_format,page_count,is_featured,published_at,categories(name_ar,slug)")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (options?.featured) query = query.eq("is_featured", true);
  if (options?.search) query = query.ilike("title", `%${options.search}%`);
  if (options?.limit) query = query.limit(options.limit);
  const { data, error } = await query;
  if (error) {
    console.error("Unable to load books:", error.message);
    return [] as Book[];
  }
  return (data ?? []) as unknown as Book[];
}

export async function getBookBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("books")
    .select("id,title,slug,author,description,price_minor,compare_at_minor,currency,cover_path,sample_path,file_format,page_count,is_featured,published_at,categories(name_ar,slug)")
    .eq("slug", slug).eq("is_published", true).maybeSingle();
  return data;
}

export async function getCategories() {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase.from("categories")
    .select("id,name_ar,slug").eq("is_active", true).order("sort_order");
  return data ?? [];
}
