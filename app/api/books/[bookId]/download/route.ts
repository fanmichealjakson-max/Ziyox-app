import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await params;
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Storage is not configured." }, { status: 503 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const { data: ownedBook, error: ownershipError } = await supabase
    .from("library")
    .select("id")
    .eq("book_id", bookId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (ownershipError || !ownedBook) {
    return NextResponse.json({ error: "This book is not in your library." }, { status: 403 });
  }

  await supabase.from("download_logs").insert({
    book_id: params.bookId,
    library_id: ownedBook.id,
    user_id: user.id
  });

  const { data: book, error: bookError } = await supabase
    .from("books")
    .select("file_path,title,file_format")
    .eq("id", bookId)
    .maybeSingle();

  if (bookError || !book?.file_path) {
    return NextResponse.json({ error: "The book file is not available." }, { status: 404 });
  }

  const { data: signed, error: signingError } = await supabase
    .storage
    .from("book-files")
    .createSignedUrl(book.file_path, 300, { download: true });

  if (signingError || !signed?.signedUrl) {
    return NextResponse.json({ error: "Unable to create a secure download link." }, { status: 500 });
  }

  return NextResponse.redirect(signed.signedUrl, {
    headers: { "Cache-Control": "private, no-store, max-age=0" }
  });
}
