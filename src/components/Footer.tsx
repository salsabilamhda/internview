export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E2E8F0] bg-[#F8FAFC] py-5 sm:py-6 mt-auto">
      <div className="w-full px-5 sm:px-8 lg:px-12 flex items-center justify-center sm:justify-between gap-2.5 text-xs text-[#64748B] font-body">
        <div className="flex items-center gap-1.5 text-center">
          <span>JTI Politeknik Negeri Malang</span>
          <span className="text-[#94A3B8]">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
