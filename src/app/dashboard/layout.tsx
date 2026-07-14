import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/dashboard/nav";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, plan")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex min-h-screen">
      <DashboardNav
        userName={profile?.full_name ?? user.email ?? "User"}
        plan={profile?.plan ?? "free"}
      />
      <main className="flex-1 overflow-auto bg-[#fafafa]">{children}</main>
    </div>
  );
}
