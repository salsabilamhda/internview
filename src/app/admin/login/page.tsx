import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/auth";
import AdminLoginForm from "@/components/AdminLoginForm";

export const metadata = {
  title: "Login Admin — InternView | JTI Polinema",
  description: "Masuk ke Panel Pengelola InternView JTI Polinema",
};

export default async function AdminLoginPage() {
  const session = await verifyAdminSession();

  // Jika admin sudah login sebelumnya, langsung arahkan ke dashboard
  if (session.isAuthenticated) {
    redirect("/admin");
  }

  return <AdminLoginForm />;
}
