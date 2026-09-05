import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminDashboard from "@/components/AdminDashboard";
import { getAllReviews } from "@/lib/data-service";

export const metadata = {
  title: "Admin Dashboard — InternView | JTI Polinema",
  description: "Panel pengelolaan dan evaluasi ulasan magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang.",
};

export default async function AdminPage() {
  const reviews = await getAllReviews();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="mx-auto max-w-6xl">
          <AdminDashboard initialReviews={reviews} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
