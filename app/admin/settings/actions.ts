"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function savePaymentSettings(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) redirect("/admin/settings?error=database");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin/settings");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.is_active || !["admin", "staff"].includes(profile.role)) {
    redirect("/admin?error=forbidden");
  }

  const phone = String(formData.get("wallet_phone") ?? "").trim();
  const instructions = String(formData.get("payment_instructions") ?? "").trim();
  const enabled = formData.get("payment_enabled") === "on";

  if (enabled && !/^01[0125][0-9]{8}$/.test(phone)) {
    redirect("/admin/settings?error=phone");
  }
  if (instructions.length < 10 || instructions.length > 500) {
    redirect("/admin/settings?error=instructions");
  }

  const { error } = await supabase.from("store_settings").upsert({
    id: true,
    payment_method: "vodafone_cash",
    wallet_phone: phone || null,
    payment_instructions: instructions,
    payment_enabled: enabled,
    updated_at: new Date().toISOString()
  }, { onConflict: "id" });

  if (error) redirect("/admin/settings?error=save");

  revalidatePath("/admin");
  revalidatePath("/admin/settings");
  revalidatePath("/checkout");
  redirect("/admin/settings?saved=1");
}
