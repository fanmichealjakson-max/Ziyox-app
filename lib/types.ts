export type Book = {
  id: string;
  title: string;
  slug: string;
  author: string | null;
  description: string;
  price_minor: number;
  compare_at_minor: number | null;
  currency: string;
  cover_path: string | null;
  file_format: "PDF" | "EPUB";
  page_count: number | null;
  is_featured: boolean;
  published_at: string | null;
  categories?: { name_ar: string; slug: string }[] | null;
};

export function formatEGP(minor: number) {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2
  }).format(minor / 100);
}
