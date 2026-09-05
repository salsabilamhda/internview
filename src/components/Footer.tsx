export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E2E8F0] bg-[#F8FAFC] py-5 sm:py-6 mt-auto">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] font-body">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="font-display font-bold text-[#0F172A]">InternView</span>
          <span>•</span>
          <span>JTI Politeknik Negeri Malang</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline text-[#94A3B8]">© {new Date().getFullYear()}</span>
        </div>

        <p className="text-[#94A3B8] text-center sm:text-right">
          Ulasan 100% anonim & identitas mahasiswa terlindungi.
        </p>
      </div>
    </footer>
  );
}
