import AdminDashboard from "@/components/AdminDashboard";
import { getAllReviews, getIndustries } from "@/lib/data-service";

export const metadata = {
  title: "Admin Dashboard — InternView | JTI Polinema",
  description: "Panel pengelolaan dan evaluasi ulasan magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang.",
};

export default async function AdminPage() {
  const [reviews, industries] = await Promise.all([
    getAllReviews(),
    getIndustries(),
  ]);

  return <AdminDashboard initialReviews={reviews} initialIndustries={industries} />;
}
