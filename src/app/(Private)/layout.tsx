import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AppHeader from "@/components/hoc/LayoutComponent/AppHeader";
import { User } from "@/types/authType";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get("user")?.value;
  const tokenCookie = cookieStore.get("token")?.value;

  if (!userCookie || !tokenCookie) {
    redirect("/login");
  }

  let user: User;
  try {
    user = JSON.parse(userCookie) as User;
  } catch {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <AppHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
