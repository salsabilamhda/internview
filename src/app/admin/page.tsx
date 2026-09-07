import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import { getAllReviews, getIndustries } from "@/lib/data-service";
import { verifyAdminSession } from "@/lib/auth";

export const metadata = {
  title: "Admin Dashboard — InternView | JTI Polinema",
  description:
    "Panel pengelolaan dan evaluasi ulasan magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang.",
};

export default async function AdminPage() {
  const session = await verifyAdminSession();

  // Jika belum terotentikasi, alihkan ke halaman login admin
  if (!session.isAuthenticated) {
    redirect("/admin/login");
  }

  const [reviews, industries] = await Promise.all([
    getAllReviews(),
    getIndustries(),
  ]);

  return (
    <AdminDashboard
      initialReviews={reviews}
      initialIndustries={industries}
      adminUsername={session.username}
    />
  );
}
