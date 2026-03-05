import { redirect } from "next/navigation";
import { createClient } from "@repo/supabase/server"; // or your server-side client

export default async function RootPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
