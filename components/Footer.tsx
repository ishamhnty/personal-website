export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-slate-400 font-mono">
          © {new Date().getFullYear()} Isha Mohanty
        </p>
        <p className="text-xs text-slate-300 font-mono">
          Designed & built with Next.js + Framer Motion
        </p>
      </div>
    </footer>
  );
}
